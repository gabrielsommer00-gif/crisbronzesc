export type AvailabilityStatus = 'Disponível' | 'Sob encomenda' | 'Esgotado';

export type BoutiqueCategory =
  | 'Moda Praia'
  | 'Saídas de Praia'
  | 'Acessórios'
  | 'Autocuidado';

export type GalleryCategory = 'Todas' | 'Espaço' | 'Bronze' | 'Rituais';

export interface ServiceItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  description: string;
  commercialNote: string;
  imageUrl: string;
  imageAlt: string;
}

export interface PackageItem {
  id: string;
  sessions: number;
  title: string;
  priceCents: number;
  description: string;
  highlighted?: boolean;
}

export interface PhotoPresentation {
  brightness: number;
  contrast: number;
  warmth: number;
}

export interface GalleryItem {
  id: string;
  filename?: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'Todas'>;
  aspect: 'portrait' | 'landscape' | 'square';
  imageUrl: string;
  isProvisional?: boolean;
  presentation?: PhotoPresentation;
}

export interface BoutiqueProduct {
  id: string;
  name: string;
  category: BoutiqueCategory;
  priceCents: number;
  availability: AvailabilityStatus;
  imageUrl: string;
  description?: string;
}

export interface BookingRequest {
  id: string;
  serviceOrPackage: string;
  date: string;
  time: string;
  clientName: string;
  phone: string;
  notes: string;
  createdAt: string;
  status: 'Aguardando confirmação' | 'Confirmado via WhatsApp' | 'Remarcado';
}

export interface StudioConfig {
  customLogoUrl: string;
  pricesConfirmed: boolean;
  packages: PackageItem[];
  boutiqueProducts: BoutiqueProduct[];
  galleryItems: GalleryItem[];
  bookingRequests: BookingRequest[];
}
