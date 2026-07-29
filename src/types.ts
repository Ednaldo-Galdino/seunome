export type ServiceCategory = 'todos' | 'instalacao' | 'manutencao' | 'limpeza' | 'pmoc';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  priceStartingAt?: number;
  iconName: string;
  popular?: boolean;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  neighborhood: string;
  serviceType: string;
  equipmentType: string;
  btuCapacity: string;
  quantity: number;
  notes: string;
  preferredPeriod: 'manha' | 'tarde' | 'qualquer';
}

export interface BtuCalculationInput {
  areaSqMeters: number;
  peopleCount: number;
  electronicsCount: number;
  sunExposure: 'manha' | 'tarde_intensa';
  ceilingHeight: number; // in meters, default ~2.7
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  serviceRendered: string;
}

export interface Brand {
  name: string;
  logoText: string;
  description: string;
  badge?: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  location: string;
  category: string;
  beforeImg: string;
  afterImg: string;
  description: string;
}
