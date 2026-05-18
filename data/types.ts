// Content type definitions for JAS Nutri-Fit

export interface Trainer {
  id: string;
  name: string;
  slug: string;
  photo: string;
  role: string;
  bio: string;
  quote?: string;
  countryOfOrigin?: string; // ISO 2-letter code (e.g., 'DO', 'MX', 'PR')
  languages: ('en' | 'es')[];
  specialties: string[];
  certifications?: string[];
  order: number;
}

export interface Job {
  id: string;
  title: string;
  slug: string;
  department: 'training' | 'nutrition' | 'operations' | 'management';
  type: 'full-time' | 'part-time' | 'contract';
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits?: string[];
  location: string;
  isActive: boolean;
  postedDate: string; // ISO date string
}

export interface Program {
  id: string;
  name: string;
  slug: string;
  category: 'group' | 'personal' | 'sports' | 'nutrition';
  description: string;
  features: string[];
  image?: string;
  duration?: string;
  level?: 'beginner' | 'intermediate' | 'advanced' | 'all';
  isActive: boolean;
  order: number;
}

export interface PricingTier {
  id: string;
  name: string;
  programId: string; // Reference to Program
  price: number;
  currency: 'USD';
  billingPeriod: 'once' | 'per-session' | 'weekly' | 'monthly' | 'quarterly' | 'annually';
  description?: string;
  features: string[];
  isPopular: boolean;
  isActive: boolean;
  order: number;
}

export interface Review {
  id: string;
  author: string;
  authorPhoto?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  content: string;
  programId?: string; // Reference to Program
  date: string; // ISO date string
  isVerified: boolean;
  isFeatured: boolean;
  isActive: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'membership' | 'training' | 'nutrition' | 'schedule' | 'billing';
  locale: 'en' | 'es';
  order: number;
  isActive: boolean;
}
