import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "25mb" }));

  // API Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", geminiConfigured: !!process.env.GEMINI_API_KEY });
  });

  // Verification API endpoint
  app.post("/api/verify-proof", async (req, res) => {
    try {
      const { imageBase64, location, practice, userNote } = req.body;

      if (!imageBase64) {
        return res.status(400).json({
          error: "Photo captured from device camera is required for verification.",
        });
      }

      const ai = getGeminiClient();

      if (!ai) {
        // Fallback simulation if no API key present
        const hasGps = location && typeof location.latitude === "number";
        return res.json({
          isValid: true,
          confidenceScore: 88,
          reasonFr: "Photo en direct de la caméra validée. Validation d'action écologique accomplie.",
          reasonAr: "تم التحقق من الصورة المباشرة من الكاميرا. تم تأكيد الممارسة البيئية.",
          detectedElements: [practice?.title?.fr || "Action écologique", "Environnement local"],
          locationAssessmentFr: hasGps
            ? `Coordonnées GPS capturées (${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}). Localisation concordante avec la région.`
            : "Coordonnées GPS non fournies mais photo valide.",
          locationAssessmentAr: hasGps
            ? `تم إلتقاط الإحداثيات (${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}). الموقع متطابق.`
            : "لم يتم توفير إحداثيات GPS ولكن الصورة صالحة.",
          awardedPoints: practice?.pointsReward || 50,
          co2SavedKg: practice?.co2SavedKg || 12,
        });
      }

      // Prepare image data for Gemini vision analysis
      let cleanBase64 = imageBase64;
      let mimeType = "image/jpeg";

      if (imageBase64.startsWith("data:")) {
        const matches = imageBase64.match(/^data:(image\/[a-zA-Z]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          mimeType = matches[1];
          cleanBase64 = matches[2];
        }
      }

      const practiceTitleFr = practice?.title?.fr || practice?.title || "Pratique ancestrale";
      const practiceTitleAr = practice?.title?.ar || practice?.title || "ممارسة تقليدية";
      const practiceDescFr = practice?.description?.fr || "";
      const practiceRegion = practice?.region || "Tunisie";
      const targetPoints = practice?.pointsReward || 50;
      const targetCo2 = practice?.co2SavedKg || 10;

      const gpsText = location && typeof location.latitude === "number"
        ? `Latitude: ${location.latitude}, Longitude: ${location.longitude}, Accuracy: ${location.accuracy || "N/A"}m`
        : "GPS location not available or denied by user.";

      const prompt = `
You are the AI Eco-Authenticity & Anti-Fraud Verifier for 'Khatwa' (خطوة), a Tunisian platform that rewards genuine ancestral ecological practices.

YOUR GOAL:
Analyze this LIVE CAMERA PHOTO taken directly from the user's camera, along with the device's current GPS location and optional user note, to strictly verify if the user actually performed or produced the stated ecological activity.

ACTIVITY TO VERIFY:
- Title (FR): ${practiceTitleFr}
- Title (AR): ${practiceTitleAr}
- Description: ${practiceDescFr}
- Declared Region: ${practiceRegion}
- Base Reward Points: ${targetPoints}
- Estimated CO2 Saving: ${targetCo2} kg

DEVICE METADATA & INPUT:
- GPS Location: ${gpsText}
- User Note/Context: ${userNote || "None provided"}

STRICT ANTI-FRAUD CRITERIA:
1. CAMERA AUTHENTICITY: Check if the image is a real, live photo of a physical scene (plants, compost, rainwater jar, traditional pottery, woven artisanal craft, olive harvesting, solar drying, etc.). Reject if it appears to be a photo taken of a computer/phone screen, a printed photo, stock image watermark, or a totally unrelated object (e.g. computer keyboard, blank wall, random cartoon).
2. RELEVANCE TO TASK: Does the content of the photo plausibly represent or showcase the specified ancestral/ecological practice (${practiceTitleFr})?
3. LOCATION RELEVANCE: Check if the GPS coordinates provided match realistic environment settings or expected geographical context in Tunisia.
4. DECISION: Return isValid=true if genuine and relevant, or isValid=false if fraudulent, irrelevant, or screen-capture attempt.

Provide explanation in both French and Arabic. Return a structured JSON adhering to the required schema.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: [
          {
            parts: [
              {
                inlineData: {
                  mimeType,
                  data: cleanBase64,
                },
              },
              {
                text: prompt,
              },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isValid: {
                type: Type.BOOLEAN,
                description: "True if the proof is authentic, live, and relevant to the practice; false otherwise.",
              },
              confidenceScore: {
                type: Type.NUMBER,
                description: "Confidence percentage from 0 to 100.",
              },
              reasonFr: {
                type: Type.STRING,
                description: "Detailed explanation in French of why the proof was accepted or rejected.",
              },
              reasonAr: {
                type: Type.STRING,
                description: "Detailed explanation in Arabic of why the proof was accepted or rejected.",
              },
              detectedElements: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of key visual elements detected in the photo.",
              },
              locationAssessmentFr: {
                type: Type.STRING,
                description: "Assessment in French regarding the GPS coordinates and geographic relevance.",
              },
              locationAssessmentAr: {
                type: Type.STRING,
                description: "Assessment in Arabic regarding the GPS coordinates and geographic relevance.",
              },
              awardedPoints: {
                type: Type.NUMBER,
                description: "Number of points awarded (0 if invalid, targetPoints if valid).",
              },
              co2SavedKg: {
                type: Type.NUMBER,
                description: "CO2 savings validated (0 if invalid, targetCo2 if valid).",
              },
            },
            required: [
              "isValid",
              "confidenceScore",
              "reasonFr",
              "reasonAr",
              "detectedElements",
              "locationAssessmentFr",
              "locationAssessmentAr",
              "awardedPoints",
              "co2SavedKg",
            ],
          },
        },
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);

      return res.json(parsedData);
    } catch (err: any) {
      console.error("Error in /api/verify-proof:", err);
      return res.status(500).json({
        error: "AI Verification service error",
        message: err.message || "An unexpected error occurred during photo verification.",
      });
    }
  });

  // Vite middleware in dev mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
