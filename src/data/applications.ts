import { SITE_IMAGES, SiteImageAsset } from './images';

export interface ApplicationCategory {
  id: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  considerations: string[];
  image: SiteImageAsset;
}

export const APPLICATION_CATEGORIES: ApplicationCategory[] = [
  {
    id: 'fragrance-perfume',
    title: 'Fragrance and Perfume',
    shortTitle: 'Fragrance Industry',
    eyebrow: 'Aromatic Formulations',
    summary:
      'Citronella oil is widely explored as an aromatic botanical raw material in fragrance compositions, perfumery bases, and household scented products.',
    considerations: [
      'Aroma profile consistency verified per batch specification',
      'IFRA and destination-market fragrance compliance reviewed by buyer',
      'Evaluation sample recommended prior to formulation scale-up',
    ],
    image: SITE_IMAGES.appFragrance,
  },
  {
    id: 'cosmetics-personal-care',
    title: 'Cosmetics and Personal Care',
    shortTitle: 'Cosmetics & Personal Care',
    eyebrow: 'Personal Care Ingredients',
    summary:
      'Prospective cosmetic and personal care brands may assess Java Citronella Oil as a fragrance component, subject to formulation suitability and local regulations.',
    considerations: [
      'Subject to usage-level guidelines and safety assessment',
      'Batch documentation (COA/SDS) reviewed before procurement',
      'Regulatory requirements vary by market, including India',
    ],
    image: SITE_IMAGES.appCosmetics,
  },
  {
    id: 'aromatherapy-wellness',
    title: 'Aromatherapy and Wellness',
    shortTitle: 'Aromatherapy & Wellness',
    eyebrow: 'Botanical Spaces',
    summary:
      'Frequently considered for ambient diffusion and wellness-inspired aromatic products where a fresh, herbal-citrus botanical character is sought.',
    considerations: [
      'Intended use, dilution, and labeling managed by the finished-product brand',
      'No therapeutic or medicinal claims implied by ATSIRAYA',
      'Batch odour check recommended upon sample evaluation',
    ],
    image: SITE_IMAGES.appAromatherapy,
  },
  {
    id: 'essential-oil-distribution',
    title: 'Essential Oil Distribution & Industrial Use',
    shortTitle: 'Essential Oil Distribution',
    eyebrow: 'Wholesale & Formulated Goods',
    summary:
      'Positioned for importers, wholesale distributors, and industrial buyers evaluating Indonesian-origin citronella oil for onward supply or technical formulations.',
    considerations: [
      'Packaging and bulk volume options confirmed during quotation',
      'Documentation availability aligned to import clearance requirements',
      'Industrial suitability evaluated by the buyer’s technical team',
    ],
    image: SITE_IMAGES.appDistribution,
  },
];

export const APPLICATIONS_DISCLAIMER =
  'The application areas above describe general industry categories for B2B discussion and evaluation. They do not guarantee that any offered batch is approved, compliant, or suitable for every formulation. Buyers remain responsible for technical assessment, stability testing, and regulatory compliance in their intended market.';
