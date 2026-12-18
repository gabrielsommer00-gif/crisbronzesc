import { GalleryItem, PackageItem, ServiceItem, StudioConfig } from '../types/crisBronze';

export const BUSINESS_INFO = {
  brandName: 'Cris Bronze',
  street: 'Rua Rio Grande do Sul, 321',
  neighborhood: 'Santo Antônio',
  cityState: 'São Caetano do Sul — SP',
  cep: '09510-020',
  fullAddress: 'Rua Rio Grande do Sul, 321 · Santo Antônio · São Caetano do Sul — SP · CEP 09510-020',
  whatsappDisplay: '(11) 95999-4080',
  whatsappDigits: '5511959994080',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Rio+Grande+do+Sul+321+Santo+Antonio+Sao+Caetano+do+Sul+SP+09510-020',
};

export const OFFICIAL_HERO_LOGO_URL =
  '/assets/aistudio/7dc5b9204bd616d2a8c2029b147e7a04f64187c56c738fba3d3d39a4b3e12616_5bad764e.png';
export const HERO_DESKTOP_REF_ART =
  '/assets/aistudio/b412a0682d0789864d7821bdddac6685f7dc6ee56f5ff371dd83761c22389b99_391de758.png';
export const HERO_MOBILE_REF_ART =
  '/assets/aistudio/564347520b765bbe5d590dae2d973f6bb1695e60d249f7df9f498578e56f075c_4ac65c6c.png';
export const HERO_IMAGE = '/src/assets/images/hero_cris_bronze_1797598254980.jpg';
export const EXPERIENCE_IMAGE = '/src/assets/images/experience_atelier_1797598254709.jpg';

export const SERVICES: ServiceItem[] = [
  {
    id: 'bronzeamento',
    code: '01',
    name: 'Bronzeamento',
    subtitle: 'Atendimento exclusivo · Sob agendamento',
    description:
      'Sessão conduzida com atenção individual à preparação da pele, conforto e valorização do tom dourado natural, respeitando as características de cada cliente.',
    commercialNote: 'Horário reservado sob consulta de disponibilidade · Orientações prévias enviadas no agendamento.',
    imageUrl: '/src/assets/images/service_bronze_natural_1797598256773.jpg',
    imageAlt: 'Pele bronzeada com luminosidade dourada e tecido champagne no estúdio Cris Bronze',
  },
  {
    id: 'bronzeamento-jato',
    code: '02',
    name: 'Bronzeamento a Jato',
    subtitle: 'Aplicação cosmética · Sem exposição UV',
    description:
      'Vaporização cosmética uniforme de rápida absorção, indicada para eventos, rotinas corridas ou peles sensíveis que buscam praticidade sem radiação solar.',
    commercialNote: 'Aplicação sem radiação UV · Recomendações de preparo e manutenção fornecidas na confirmação.',
    imageUrl: '/src/assets/images/service_bronze_jato_1797598255862.jpg',
    imageAlt: 'Névoa cosmética dourada e frascos de cuidado corporal sobre pedra travertino',
  },
  {
    id: 'procedimentos-experiencias',
    code: '03',
    name: 'Procedimentos e Experiências',
    subtitle: 'Autocuidado · Pré e pós-sessão',
    description:
      'Rituais complementares de esfoliação suave, hidratação iluminadora e cuidados corporais pensados para prolongar o conforto, a maciez e o viço da pele.',
    commercialNote: 'Combinável com sessões avulsas ou pacotes · Valores confirmados no atendimento.',
    imageUrl: '/src/assets/images/service_spa_ritual_1797598256207.jpg',
    imageAlt: 'Ritual de autocuidado com óleos botânicos dourados e toalha em seda champagne',
  },
];

export const DEFAULT_PACKAGES: PackageItem[] = [
  {
    id: 'pkg-1',
    sessions: 1,
    title: '1 Sessão',
    priceCents: 10000,
    description: 'Atendimento avulso para quem deseja conhecer a experiência Cris Bronze ou preparar-se para uma ocasião especial.',
    highlighted: false,
  },
  {
    id: 'pkg-2',
    sessions: 2,
    title: '2 Sessões',
    priceCents: 15000,
    description: 'Sequência planejada para construção gradual do tom e continuidade dos cuidados com a pele.',
    highlighted: false,
  },
  {
    id: 'pkg-5',
    sessions: 5,
    title: '5 Sessões',
    priceCents: 35000,
    description: 'Pacote intermediário com excelente equilíbrio para manter a uniformidade e o ritual de autocuidado ao longo das semanas.',
    highlighted: true,
  },
  {
    id: 'pkg-10',
    sessions: 10,
    title: '10 Sessões',
    priceCents: 60000,
    description: 'Plano completo para acompanhamento contínuo, manutenção regular e prioridade na programação de horários.',
    highlighted: false,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'orig-marquinha-de-sol-01.webp',
    filename: 'marquinha-de-sol-01.webp',
    title: 'Resultado Real — Marquinha Definida',
    caption: 'Fotografia original · Resultado preservado na íntegra',
    category: 'Bronze',
    aspect: 'portrait',
    imageUrl: '/images/cris-bronze/marquinha-de-sol-01.webp',
    isProvisional: false,
    presentation: {
      brightness: 100,
      contrast: 100,
      warmth: 100,
    },
  },
];

export const INITIAL_STUDIO_CONFIG: StudioConfig = {
  customLogoUrl: '',
  pricesConfirmed: false,
  packages: DEFAULT_PACKAGES,
  boutiqueProducts: [],
  galleryItems: DEFAULT_GALLERY,
  bookingRequests: [],
};

export const TIME_SLOTS = [
  '09:00',
  '10:30',
  '12:00',
  '14:00',
  '15:30',
  '17:00',
  '18:30',
];

export function formatBRL(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
