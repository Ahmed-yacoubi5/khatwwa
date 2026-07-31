export type Language = 'fr' | 'ar';

export type CategoryKey = 'water' | 'habitat' | 'agriculture' | 'crafts' | 'energy';

export interface AncestralPractice {
  id: string;
  title: { fr: string; ar: string };
  arabicTerm?: string; // e.g. "مجل", "طابية", "طَفال"
  category: CategoryKey;
  region: { fr: string; ar: string };
  points: number;
  co2SavedKg: number;
  summary: { fr: string; ar: string };
  description: { fr: string; ar: string };
  steps: { fr: string[]; ar: string[] };
  climateImpact: { fr: string; ar: string };
  image: string;
  difficulty: 'facile' | 'moyen' | 'avance';
}

export interface CulturalReward {
  id: string;
  title: { fr: string; ar: string };
  type: 'theatre' | 'festival' | 'museum' | 'heritage';
  location: { fr: string; ar: string };
  date: { fr: string; ar: string };
  pointsRequired: number;
  discountPercentage: number; // 100 for gratuit, 50 for -50%, etc.
  originalPriceTND: number;
  image: string;
  organizer: { fr: string; ar: string };
  description: { fr: string; ar: string };
  seatsRemaining: number;
}

export interface Product {
  id: string;
  name: { fr: string; ar: string };
  category: 'solar' | 'construction' | 'artisanal';
  priceTND: number;
  bonusPoints: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: { fr: string; ar: string };
  ecoBenefits: { fr: string; ar: string };
  inStock: boolean;
  artisanOrBrand: { fr: string; ar: string };
  commissionPercent?: number;
}

export interface Workshop {
  id: string;
  title: { fr: string; ar: string };
  category: 'cosmetic' | 'cleaning' | 'construction' | 'agriculture';
  instructor: { fr: string; ar: string };
  priceTND: number;
  durationHours: number;
  bonusPoints: number;
  city: { fr: string; ar: string };
  date: string;
  seatsTotal: number;
  seatsBooked: number;
  image: string;
  description: { fr: string; ar: string };
  learningOutcome: { fr: string; ar: string };
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  city: string;
  actionTitle: { fr: string; ar: string };
  pointsEarned: number;
  co2SavedKg: number;
  timeAgo: { fr: string; ar: string };
  likes: number;
  comments: number;
  image?: string;
  verified: boolean;
}

export interface UserProfile {
  name: string;
  city: string;
  pointsBalance: number;
  totalPointsEarned: number;
  co2SavedKg: number;
  completedActionsCount: number;
  redeemedTicketsCount: number;
  badges: Array<{ id: string; name: { fr: string; ar: string }; icon: string }>;
}

export interface CartItem {
  id: string;
  type: 'product' | 'workshop';
  item: Product | Workshop;
  quantity: number;
}

export interface RedeemedTicket {
  id: string;
  reward: CulturalReward;
  qrCodeSeed: string;
  redeemedAt: string;
  ticketCode: string;
  status: 'valid' | 'used';
}
