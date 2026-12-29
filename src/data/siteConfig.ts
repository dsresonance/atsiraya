export interface NavItem {
  label: string;
  to: string;
}

export const SITE_CONFIG = {
  brandName: 'ATSIRAYA',
  tagline: 'Pure Nature, Global Essence.',
  descriptor: 'Indonesian Botanical Essential Oil',
  origin: 'Indonesia',
  targetMarket: 'India & International B2B Markets',
  businessModel: 'Business-to-Business (B2B)',
  primaryMarketplaceLabel: 'Alibaba.com (Channel link to be confirmed)',
  contact: {
    email: 'atsiraya.bussiness@outlook.com',
    mailtoHref: 'mailto:atsiraya.bussiness@outlook.com',
    emailDisplay: 'atsiraya.bussiness@outlook.com',
    location: 'Indonesia',
    targetRegion: 'India (Primary Project Focus) & International',
    responseNote:
      'Prototype notice: Legal entity registration details, physical office address, and external marketplace links remain pending official confirmation prior to public launch.',
  },
  copyrightYear: 2026,
};

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Applications', to: '/applications' },
  { label: 'Quality', to: '/quality' },
  { label: 'Contact', to: '/contact' },
];

export const BRAND_HIGHLIGHTS = [
  {
    id: 'origin',
    label: 'Indonesian Botanical Heritage',
    description: 'Centered on Java Citronella Oil originating from Indonesia.',
  },
  {
    id: 'natural',
    label: 'Natural Essential Oil',
    description: 'Associated with citronella grass for aromatic ingredient use.',
  },
  {
    id: 'b2b',
    label: 'B2B Supply Inquiries',
    description: 'Structured quotation discussions for bulk and trade buyers.',
  },
  {
    id: 'docs',
    label: 'Quality Documentation',
    description: 'COA, SDS, and TDS coordinated when available and authorized.',
  },
];

export const B2B_APPROACH_STEPS = [
  {
    step: '01',
    title: 'Explore',
    description:
      'Buyers review the ATSIRAYA brand positioning, Java Citronella Oil profile, and general application categories.',
  },
  {
    step: '02',
    title: 'Inquire',
    description:
      'Submit company details, intended application, destination market, and estimated purchasing volume.',
  },
  {
    step: '03',
    title: 'Review',
    description:
      'Product specifications, documentation needs, and buyer requirements are reviewed with the relevant supplier.',
  },
  {
    step: '04',
    title: 'Quote',
    description:
      'A formal quotation is prepared after current availability, packaging, and commercial terms are confirmed.',
  },
  {
    step: '05',
    title: 'Coordinate',
    description:
      'Further discussions align documents, sample dispatch if available, agreed packaging, and export shipping.',
  },
];

export const BRAND_VALUES = [
  {
    title: 'Natural Orientation',
    description:
      'Our visual and product identity draws on botanical ingredients and the Indonesian origin of Java Citronella Oil, with sourcing claims shared only when evidenced.',
  },
  {
    title: 'Professional Communication',
    description:
      'We structure product overviews and inquiry channels clearly so international procurement teams can evaluate details efficiently.',
  },
  {
    title: 'Transparency',
    description:
      'Technical parameters, certificates, supplier arrangements, and commercial terms are presented strictly from confirmed documentation.',
  },
  {
    title: 'International Outlook',
    description:
      'Built for cross-border B2B engagement, with India as the initial project focus for importers, distributors, and manufacturers.',
  },
];

export const WHO_WE_SERVE = [
  {
    role: 'Importers',
    description:
      'Businesses evaluating essential oil sourcing from Indonesia for cross-border trade and supply continuity.',
  },
  {
    role: 'Distributors',
    description:
      'Wholesale essential oil distributors expanding their natural ingredient portfolios across India and regional markets.',
  },
  {
    role: 'Manufacturers',
    description:
      'Fragrance, household, cosmetic, and personal care formulators reviewing raw material suitability for production.',
  },
  {
    role: 'Procurement Managers',
    description:
      'Sourcing teams coordinating supplier verification, technical documentation requests, sampling, and quotation reviews.',
  },
];

export const INQUIRY_TYPES = [
  'General Inquiry',
  'Product Information',
  'Request for Sample',
  'Request for Quotation (RFQ)',
  'Partnership',
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const BUSINESS_TYPES = [
  'Importer',
  'Essential Oil Distributor',
  'Fragrance / Perfume Manufacturer',
  'Cosmetics & Personal Care Manufacturer',
  'Aromatherapy & Wellness Brand',
  'Procurement / Trading Company',
  'Other B2B Organization',
] as const;

export const COUNTRY_OPTIONS = [
  'India',
  'Indonesia',
  'United Arab Emirates',
  'Singapore',
  'Malaysia',
  'Vietnam',
  'Thailand',
  'China',
  'Japan',
  'South Korea',
  'United Kingdom',
  'Germany',
  'France',
  'Netherlands',
  'United States',
  'Australia',
  'Other',
] as const;
