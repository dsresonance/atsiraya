export interface ProductSpecificationRow {
  parameter: string;
  status: string;
  category: 'Identity' | 'Sensory & Physical' | 'Composition & Testing' | 'Storage';
}

export interface CommercialInfoRow {
  item: string;
  description: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export const JAVA_CITRONELLA_PRODUCT = {
  slug: 'java-citronella-oil',
  name: 'Java Citronella Oil',
  category: 'Essential Oil',
  origin: 'Indonesia',
  botanicalSource: 'Citronella Grass',
  businessModel: 'B2B (Business-to-Business)',
  orderType: 'Bulk Order / Quotation-Based',
  targetMarket: 'India & International Buyers',
  shortDescription:
    'Indonesian Java Citronella Oil for B2B buyers. Contact ATSIRAYA for product information, supporting documents, and quotation inquiries.',
  overviewDescription:
    'Java Citronella Oil is an essential oil associated with citronella grass, presented as an Indonesian-origin botanical ingredient for international business buyers. Prospective partners may contact ATSIRAYA to discuss application requirements, request available technical documentation, and initiate a tailored quotation review.',
  characteristicsNote:
    'The exact botanical identity, aroma profile, appearance, and chemical composition of any offered lot must be confirmed using the current supplier-issued product specification or Technical Data Sheet (TDS). Actual batch-related results are shared upon confirmation rather than estimated values.',
};

export const PRODUCT_PROFILE_FIELDS = [
  { label: 'Product Name', value: 'Java Citronella Oil' },
  { label: 'Product Type', value: 'Essential Oil' },
  { label: 'Country of Origin', value: 'Indonesia' },
  { label: 'Botanical Source', value: 'Citronella Grass' },
  { label: 'Brand', value: 'ATSIRAYA' },
  { label: 'Sales Channel', value: 'B2B Inquiry & Quotation' },
  { label: 'Target Buyers', value: 'Importers, Distributors, Manufacturers & Procurement Teams' },
  { label: 'Initial Target Market', value: 'India' },
];

export const TECHNICAL_SPECIFICATIONS: ProductSpecificationRow[] = [
  {
    parameter: 'Botanical Name',
    status: 'To be confirmed from supplier documentation',
    category: 'Identity',
  },
  {
    parameter: 'CAS Number',
    status: 'To be confirmed from supplier documentation',
    category: 'Identity',
  },
  {
    parameter: 'Plant Part Used',
    status: 'To be confirmed from supplier documentation',
    category: 'Identity',
  },
  {
    parameter: 'Extraction Method',
    status: 'To be confirmed from supplier documentation',
    category: 'Identity',
  },
  {
    parameter: 'Appearance and Colour',
    status: 'To be confirmed from current product specification',
    category: 'Sensory & Physical',
  },
  {
    parameter: 'Odour Profile',
    status: 'To be confirmed from current product specification',
    category: 'Sensory & Physical',
  },
  {
    parameter: 'Citronellal Content',
    status: 'Batch-specific result required from COA',
    category: 'Composition & Testing',
  },
  {
    parameter: 'Geraniol Content',
    status: 'Batch-specific result required from COA',
    category: 'Composition & Testing',
  },
  {
    parameter: 'Other Chemical Constituents',
    status: 'Refer to batch-specific COA or analysis',
    category: 'Composition & Testing',
  },
  {
    parameter: 'Relative Density / Specific Gravity',
    status: 'Value and test method required from TDS',
    category: 'Composition & Testing',
  },
  {
    parameter: 'Refractive Index',
    status: 'Value and test method required from TDS',
    category: 'Composition & Testing',
  },
  {
    parameter: 'Solubility',
    status: 'To be confirmed from technical documentation',
    category: 'Sensory & Physical',
  },
  {
    parameter: 'Shelf Life',
    status: 'To be confirmed by supplier',
    category: 'Storage',
  },
  {
    parameter: 'Storage Conditions',
    status: 'Follow supplier-issued handling and storage guidance',
    category: 'Storage',
  },
];

export const COMMERCIAL_INFORMATION: CommercialInfoRow[] = [
  {
    item: 'Minimum Order Quantity (MOQ)',
    description: 'Discussed upon inquiry and subject to supplier confirmation.',
  },
  {
    item: 'Packaging Options',
    description: 'Packaging type and available sizes are subject to supplier confirmation.',
  },
  {
    item: 'Supply Availability',
    description: 'Subject to current supplier availability and order requirements.',
  },
  {
    item: 'Lead Time',
    description: 'Provided during quotation after order details are reviewed.',
  },
  {
    item: 'Pricing',
    description:
      'Quotation provided upon request based on product requirements and agreed commercial terms.',
  },
  {
    item: 'Samples',
    description: 'Sample availability and dispatch arrangements must be confirmed before dispatch.',
  },
  {
    item: 'Shipping & Delivery',
    description: 'Shipping arrangements and applicable Incoterms are discussed during quotation.',
  },
];

export const BUYER_INQUIRY_CHECKLIST = [
  'Company name and destination country',
  'Contact person and business email',
  'Intended application or industry sector',
  'Required quantity or estimated purchasing volume',
  'Packaging preference, if known',
  'Destination port or delivery location',
  'Required technical or quality documents (COA, SDS, TDS)',
];

export const PRODUCT_FAQS: ProductFaq[] = [
  {
    question: 'Where does the product originate?',
    answer:
      'The product presented by ATSIRAYA is Java Citronella Oil from Indonesia.',
  },
  {
    question: 'Who can inquire about the product?',
    answer:
      'Importers, distributors, manufacturers, procurement teams, and other business buyers may contact ATSIRAYA for product information and quotation discussions.',
  },
  {
    question: 'Can I receive technical specifications?',
    answer:
      'Yes, you may submit a Product Information inquiry to request the current product specification and supporting documents available from the supplier.',
  },
  {
    question: 'Can I request a quotation?',
    answer:
      'Yes. Submit a Request a Quote inquiry with your company details, destination, intended application, and estimated quantity requirements.',
  },
  {
    question: 'What is the minimum order quantity (MOQ)?',
    answer:
      'MOQ is not fixed on this website and remains subject to supplier confirmation. Please contact ATSIRAYA with your purchasing requirements.',
  },
  {
    question: 'Are product samples available?',
    answer:
      'Sample availability, evaluation quantity, and dispatch arrangements must be confirmed when you submit your inquiry.',
  },
  {
    question: 'Which quality documents can be requested?',
    answer:
      'Certificate of Analysis (COA), Safety Data Sheet (SDS), Technical Data Sheet (TDS), and other applicable documents may be requested, subject to supplier availability and authorization.',
  },
];
