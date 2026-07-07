export type ServiceId = 'smm' | 'webdev' | 'seo';

export interface Service {
  id: ServiceId;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  basePrice: number;
  timeframe: string;
  iconName: string;
}

export interface QuoteConfig {
  serviceId: ServiceId;
  businessSize: 'startup' | 'growth' | 'enterprise';
  timeline: 'rush' | 'standard' | 'flexible';
  selectedFeatures: string[];
  customNotes?: string;
}

export interface QuoteEstimate {
  config: QuoteConfig;
  calculatedPrice: number;
  breakdown: {
    base: number;
    sizeMultiplier: number;
    timelineAdjustment: number;
    featuresCost: number;
  };
}

export interface QuoteSubmission {
  id: string;
  clientName: string;
  clientEmail: string;
  clientCompany?: string;
  estimate: QuoteEstimate;
  status: 'pending' | 'reviewed' | 'contacted';
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  serviceId: ServiceId | 'general';
  message: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: string;
}
