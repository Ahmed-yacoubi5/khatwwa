import React, { useState, useEffect, useRef } from 'react';
import { AncestralPractice, Language } from '../types';
import { translations } from '../data/translations';
import {
  Camera,
  MapPin,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Compass,
  ShieldCheck,
  Eye,
  Loader2,
  Lock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProofModalProps {
  practice: AncestralPractice;
  lang: Language;
  onClose: () => void;
  onSubmitProof: (points: number, co2Saved: number, note: string) => void;
}

interface GpsLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

interface AiVerificationResult {
  isValid: boolean;
  confidenceScore: number;
  reasonFr: string;
  reasonAr: string;
  detectedElements: string[];
  locationAssessmentFr: string;
  locationAssessmentAr: string;
  awardedPoints: number;
  co2SavedKg: number;
}

export const ProofModal: React.FC<ProofModalProps> = ({
  practice,
  lang,
  onClose,
  onSubmitProof,
}) => {
  const t = translations[lang];

  // Camera & Video Refs
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // States
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');

  // GPS Location State
  const [location, setLocation] = useState<GpsLocation | null>(null);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [isGpsLoading, setIsGpsLoading] = useState<boolean>(true);

  // User note & AI State
  const [note, setNote] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<AiVerificationResult | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  // Initialize camera stream
  const startCamera = async (mode: 'environment' | 'user' = facingMode) => {
    try {
      setCameraError(null);
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }

      const newStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: mode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      // Try fallback to any video device
      try {
        const fallbackStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
        setStream(fallbackStream);
        if (videoRef.current) {
          videoRef.current.srcObject = fallbackStream;
        }
      } catch (fallbackErr) {
        setCameraError(
          lang === 'fr'
            ? 'Accès à la caméra refusé ou indisponible. Veuillez autoriser la caméra pour valider votre action.'
            : 'تعذر الوصول إلى الكاميرا. يرجى التثبت من إعطاء الإذن لتأكيد إنجازك.'
        );
      }
    }
  };

  // Fetch GPS location
  const fetchGpsLocation = () => {
    setIsGpsLoading(true);
    setGpsError(null);

    if (!('geolocation' in navigator)) {
      setGpsError(
        lang === 'fr'
          ? 'Le service de géolocalisation n\'est pas pris en charge.'
          : 'خدمة تحديد الموقع غير مدعومة.'
      );
      setIsGpsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: Math.round(pos.coords.accuracy),
          timestamp: pos.timestamp,
        });
        setIsGpsLoading(false);
      },
      (err) => {
        console.warn('GPS Error:', err);
        setGpsError(
          lang === 'fr'
            ? 'GPS non détecté ou désactivé. Activation recommandée pour la validation IA.'
            : 'تعذر تحديد موقع GPS. يوصى بتفعيله لضمان التثبت الذكي.'
        );
        setIsGpsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  // Lifecycle
  useEffect(() => {
    startCamera('environment');
    fetchGpsLocation();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Make sure video srcObject stays connected when video element mounts
  useEffect(() => {
    if (videoRef.current && stream && !capturedPhoto) {
      videoRef.current.srcObject = stream;
    }
  }, [stream, capturedPhoto]);

  // Capture Photo from Canvas
  const handleSnapPhoto = () => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current || document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      setCapturedPhoto(dataUrl);

      // Stop stream to save battery while reviewing
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
        setStream(null);
      }
    }
  };

  const handleRetake = () => {
    setCapturedPhoto(null);
    setAiResult(null);
    setSubmissionError(null);
    startCamera(facingMode);
  };

  const handleToggleFacingMode = () => {
    const nextMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextMode);
    startCamera(nextMode);
  };

  // Submit to Gemini AI Verification API
  const handleVerifyWithAi = async () => {
    if (!capturedPhoto) return;

    setIsAnalyzing(true);
    setSubmissionError(null);

    try {
      const response = await fetch('/api/verify-proof', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageBase64: capturedPhoto,
          location,
          practice,
          userNote: note,
          lang,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de la vérification par l\'IA.');
      }

      const result: AiVerificationResult = await response.json();
      setAiResult(result);

      if (result.isValid) {
        onSubmitProof(result.awardedPoints, result.co2SavedKg, note);
      }
    } catch (err: any) {
      console.error('Verification error:', err);
      setSubmissionError(
        err.message ||
          (lang === 'fr'
            ? 'Impossible de communiquer avec le serveur d\'analyse IA.'
            : 'تعذر الاتصال بخادم التحليل بالذكاء الاصطناعي.')
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="bg-white rounded-t-[32px] sm:rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-slate-100 relative max-h-[92vh] flex flex-col my-auto"
        >
          {/* Mobile Handle */}
          <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden" />

          {/* Modal Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-800 shrink-0 shadow-2xs">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                    {lang === 'fr' ? 'Validation Anti-Fraude IA' : 'التحقق الذكي المباشر'}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] tracking-wide uppercase">
                    Caméra + GPS
                  </span>
                </div>
                <p className="text-xs font-bold text-emerald-700">
                  {practice.title[lang]} (+{practice.points} {t.ecoPoints})
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Hidden Canvas */}
          <canvas ref={canvasRef} className="hidden" />

          {/* MAIN CONTENT WORKFLOW */}
          <div className="space-y-4 overflow-y-auto pr-0.5">
            {/* Anti-cheating Security Notice */}
            <div className="p-3 bg-slate-900 text-slate-100 rounded-2xl text-xs flex items-center gap-2.5 shadow-sm border border-slate-800">
              <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
              <p className="text-[11px] leading-relaxed">
                {lang === 'fr'
                  ? 'Capture en direct requise : Les photos de galerie sont bloquées pour garantir l\'authenticité des points. L\'IA valide le lieu et la photo.'
                  : 'التقاط مباشر فقط: تمنع صور المعرض لمنع الغش. يتحقق الذكاء الاصطناعي من الصورة والموقع المباشر.'}
              </p>
            </div>

            {/* LIVE CAMERA VIEWFINDER (When no photo captured yet) */}
            {!capturedPhoto && (
              <div className="space-y-3">
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-4/3 sm:aspect-16/10 shadow-lg border-2 border-slate-900 group">
                  {cameraError ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white space-y-3 bg-slate-900">
                      <Camera className="w-12 h-12 text-red-400" />
                      <p className="text-xs font-semibold text-slate-200 leading-relaxed max-w-xs">
                        {cameraError}
                      </p>
                      <button
                        onClick={() => startCamera(facingMode)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>{lang === 'fr' ? 'Réessayer la caméra' : 'إعادة محاولة الكاميرا'}</span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                      />

                      {/* Camera Viewfinder Overlay Frame */}
                      <div className="absolute inset-0 border-2 border-emerald-400/30 rounded-2xl pointer-events-none flex items-center justify-center">
                        <div className="w-48 h-48 sm:w-64 sm:h-64 border border-dashed border-white/60 rounded-xl flex items-center justify-center">
                          <span className="text-[11px] font-bold text-white/80 bg-slate-900/60 backdrop-blur-xs px-2.5 py-1 rounded-md">
                            {lang === 'fr' ? 'Cadrez votre pratique' : 'ضع الممارسة في الإطار'}
                          </span>
                        </div>
                      </div>

                      {/* GPS Live Badge Bar */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                        <div className="bg-slate-900/85 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 border border-white/10 shadow-md">
                          <MapPin className={`w-3.5 h-3.5 ${location ? 'text-emerald-400 animate-pulse' : 'text-amber-400'}`} />
                          {isGpsLoading ? (
                            <span>{lang === 'fr' ? 'GPS en cours...' : 'جاري تحديد GPS...'}</span>
                          ) : location ? (
                            <span className="truncate max-w-[200px]">
                              GPS: {location.latitude.toFixed(3)}, {location.longitude.toFixed(3)} (±{location.accuracy}m)
                            </span>
                          ) : (
                            <span className="text-amber-300">
                              {lang === 'fr' ? 'GPS non disponible' : 'GPS غير متاح'}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={handleToggleFacingMode}
                          className="pointer-events-auto p-2 rounded-xl bg-slate-900/80 backdrop-blur-md text-white hover:bg-slate-800 border border-white/20 transition-colors"
                          title="Changer de caméra"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Camera Snap Shutter Button */}
                      <div className="absolute bottom-4 inset-x-0 flex items-center justify-center">
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={handleSnapPhoto}
                          type="button"
                          className="w-16 h-16 rounded-full bg-white/90 hover:bg-white p-1 shadow-2xl flex items-center justify-center border-4 border-emerald-500 cursor-pointer group"
                        >
                          <div className="w-12 h-12 rounded-full bg-emerald-600 group-hover:bg-emerald-700 transition-colors flex items-center justify-center text-white">
                            <Camera className="w-6 h-6" />
                          </div>
                        </motion.button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* CAPTURED PHOTO REVIEW & AI VERIFICATION */}
            {capturedPhoto && !aiResult && (
              <div className="space-y-3">
                <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500 shadow-md aspect-4/3 sm:aspect-16/10 bg-slate-950">
                  <img
                    src={capturedPhoto}
                    alt="Preuve en direct"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-900/90 text-emerald-200 text-[11px] font-extrabold px-3 py-1 rounded-xl backdrop-blur-md border border-emerald-500/40 flex items-center gap-1.5 shadow-md">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{lang === 'fr' ? 'Photo en direct capturée' : 'صورة تيار مباشر'}</span>
                  </div>

                  {location && (
                    <div className="absolute bottom-3 left-3 right-3 bg-slate-900/90 text-slate-200 text-[10px] font-mono px-3 py-1.5 rounded-xl backdrop-blur-md border border-slate-700 flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <Compass className="w-3 h-3 text-emerald-400" />
                        <span>Lat: {location.latitude.toFixed(4)}° N, Long: {location.longitude.toFixed(4)}° E</span>
                      </span>
                      <span className="text-emerald-400 font-extrabold">GPS OK</span>
                    </div>
                  )}
                </div>

                {/* Retake or User Note */}
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleRetake}
                    disabled={isAnalyzing}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors disabled:opacity-50"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{lang === 'fr' ? 'Reprendre la photo' : 'إعادة التقاط الصورة'}</span>
                  </button>

                  <span className="text-[11px] font-bold text-slate-500">
                    {lang === 'fr' ? 'Prêt pour validation Gemini' : 'جاهز للتحليل بالذكاء الاصطناعي'}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'fr' ? 'Commentaires facultatifs :' : 'ملاحظات إضافية:'}
                  </label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t.proofDescriptionPlaceholder}
                    rows={2}
                    disabled={isAnalyzing}
                    className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 disabled:opacity-60"
                  />
                </div>

                {submissionError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{submissionError}</span>
                  </div>
                )}

                {/* Submit button */}
                <div className="pt-1 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isAnalyzing}
                    className="px-4 py-2.5 rounded-xl text-slate-600 text-xs font-semibold hover:bg-slate-100"
                  >
                    Annuler
                  </button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={handleVerifyWithAi}
                    disabled={isAnalyzing}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center gap-2 disabled:opacity-75"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>{lang === 'fr' ? 'Analyse IA & GPS en cours...' : 'جاري التحليل والتدقيق بالذكاء الاصطناعي...'}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 fill-white" />
                        <span>{lang === 'fr' ? 'Lancer l\'Analyse IA' : 'بدء التحقق بالذكاء الاصطناعي'}</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            )}

            {/* RESULT OF AI VERIFICATION */}
            {aiResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4 py-2"
              >
                {aiResult.isValid ? (
                  /* SUCCESS RESULT CARD */
                  <div className="p-5 bg-gradient-to-br from-emerald-500/10 via-emerald-50 to-teal-50 border-2 border-emerald-500 rounded-2xl text-slate-900 space-y-3 shadow-md">
                    <div className="flex items-center justify-between border-b border-emerald-200/80 pb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shadow-sm">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-black text-slate-900 text-base">
                            {lang === 'fr' ? 'Action Validée avec Succès !' : 'تم اعتماد الإنجاز بنجاح!'}
                          </h4>
                          <span className="text-xs font-bold text-emerald-700">
                            Indice de confiance IA : {aiResult.confidenceScore}%
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-black text-emerald-800 block">
                          +{aiResult.awardedPoints} {t.ecoPoints}
                        </span>
                        <span className="text-[10px] font-bold text-emerald-600">
                          -{aiResult.co2SavedKg} kg CO2
                        </span>
                      </div>
                    </div>

                    {/* AI Explanation */}
                    <div className="space-y-2 text-xs">
                      <p className="font-semibold text-slate-800 leading-relaxed bg-white/80 p-3 rounded-xl border border-emerald-100">
                        🤖 {lang === 'fr' ? aiResult.reasonFr : aiResult.reasonAr}
                      </p>

                      {/* Detected visual items */}
                      {aiResult.detectedElements && aiResult.detectedElements.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap pt-1">
                          <span className="text-[11px] font-bold text-slate-600">
                            {lang === 'fr' ? 'Éléments détectés :' : 'العناصر المكتشفة:'}
                          </span>
                          {aiResult.detectedElements.map((elem, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-lg bg-emerald-200/60 text-emerald-900 font-extrabold text-[10px]"
                            >
                              ✓ {elem}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Location Assessment */}
                      <div className="p-2.5 bg-emerald-100/50 rounded-xl text-[11px] font-semibold text-emerald-900 flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{lang === 'fr' ? aiResult.locationAssessmentFr : aiResult.locationAssessmentAr}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all mt-2"
                    >
                      {lang === 'fr' ? 'Fermer et accumuler mes points' : 'إغلاق ومتابعة الرصيد'}
                    </button>
                  </div>
                ) : (
                  /* REJECTED / FRAUD DETECTED CARD */
                  <div className="p-5 bg-red-50 border-2 border-red-300 rounded-2xl text-slate-900 space-y-3 shadow-md">
                    <div className="flex items-center gap-3 border-b border-red-200 pb-3">
                      <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
                        <XCircle className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-red-900 text-base">
                          {lang === 'fr' ? 'Preuve Non Validée par l\'IA' : 'لم يتم الاعتماد من الذكاء الاصطناعي'}
                        </h4>
                        <span className="text-xs font-semibold text-red-700">
                          {lang === 'fr' ? 'Confiance de détection :' : 'درجة الثقة:'} {aiResult.confidenceScore}%
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      <p className="font-semibold text-red-800 leading-relaxed bg-white/90 p-3 rounded-xl border border-red-200">
                        ⚠️ {lang === 'fr' ? aiResult.reasonFr : aiResult.reasonAr}
                      </p>

                      <div className="p-2.5 bg-red-100/80 rounded-xl text-[11px] font-semibold text-red-900 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                        <span>{lang === 'fr' ? aiResult.locationAssessmentFr : aiResult.locationAssessmentAr}</span>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleRetake}
                        className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>{lang === 'fr' ? 'Reprendre une photo en direct' : 'إعادة التقاط صورة مباشرة'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
