export interface QualityDocument {
  id: 'coa' | 'sds' | 'tds' | 'compliance';
  code: string;
  title: string;
  description: string;
  availabilityLabel: 'Available Upon Request';
  keyDetails: string[];
  inquiryType: 'Product Information' | 'Request for Sample' | 'Request for Quotation (RFQ)';
}

export const QUALITY_DOCUMENTS: QualityDocument[] = [
  {
    id: 'coa',
    code: 'COA',
    title: 'Certificate of Analysis',
    description:
      'Batch-specific analytical document detailing tested quality parameters and measured results for an offered lot, when issued and authorized by the supplier.',
    availabilityLabel: 'Available Upon Request',
    keyDetails: [
      'Preferably matched to the offered batch or lot',
      'Provides verified chemical & physical test entries',
      'Shared strictly from genuine supplier-issued records',
    ],
    inquiryType: 'Product Information',
  },
  {
    id: 'sds',
    code: 'SDS',
    title: 'Safety Data Sheet',
    description:
      'Standard hazard, handling, transport, storage, and safety guidance supporting buyer workplace compliance, warehousing, and international shipping review.',
    availabilityLabel: 'Available Upon Request',
    keyDetails: [
      'Outlines safe storage and handling recommendations',
      'Supports customs and freight-forwarder documentation checks',
      'Provided when confirmed and authorized for sharing',
    ],
    inquiryType: 'Product Information',
  },
  {
    id: 'tds',
    code: 'TDS',
    title: 'Technical Data Sheet',
    description:
      'Product specification reference summarizing botanical identity, typical physical properties, test methods, and recommended shelf-life parameters.',
    availabilityLabel: 'Available Upon Request',
    keyDetails: [
      'Confirms botanical name, plant part, and extraction method',
      'Details test methods for physical indicators',
      'Prepared from current supplier specification records',
    ],
    inquiryType: 'Product Information',
  },
  {
    id: 'compliance',
    code: 'ADD',
    title: 'Additional Compliance Records',
    description:
      'Other applicable export, quality, or regulatory records may be discussed depending on the buyer’s destination country, intended use, and supplier availability.',
    availabilityLabel: 'Available Upon Request',
    keyDetails: [
      'Reviewed case by case for India and international imports',
      'No unverified certification marks displayed on this site',
      'Subject to written supplier confirmation',
    ],
    inquiryType: 'Request for Quotation (RFQ)',
  },
];

export const QUALITY_CLAIMS_POLICY =
  'ATSIRAYA shares only genuine, current documents authorized by the supplier for buyer review. We do not display unverified certification logos, fabricated certificate numbers, or unsubstantiated claims such as “100% pure,” “organic,” “therapeutic grade,” “certified,” or “guaranteed quality” unless supported by official records.';
