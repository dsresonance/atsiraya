/**
 * Centralized Image Manifest for ATSIRAYA
 *
 * All images currently stored in `src/assets/images/` are temporary, cohesive
 * botanical mood visuals selected to align with the ATSIRAYA brand palette.
 * They do NOT depict actual ATSIRAYA batches, facilities, or supplier operations.
 *
 * To replace with official photography later, swap the imported files in
 * `src/assets/images/` (maintaining matching aspect ratios) and update alt text
 * and `isIllustrative` flags here.
 */

import primaryLogo from '../assets/brand/primary-logo.png';
import homeHeroBg from '../assets/images/home-hero-bg.png';
import heroCitronella from '../assets/images/hero-citronella.jpg';
import productCitronellaOil from '../assets/images/product-citronella-oil.jpg';
import storyBotanicalOrigin from '../assets/images/story-botanical-origin.jpg';
import appFragrance from '../assets/images/app-fragrance.jpg';
import appCosmetics from '../assets/images/app-cosmetics.jpg';
import appAromatherapy from '../assets/images/app-aromatherapy.jpg';
import appDistribution from '../assets/images/app-distribution.jpg';

export interface SiteImageAsset {
  src: string;
  alt: string;
  isIllustrative: boolean;
  caption?: string;
}

export const BRAND_LOGO = {
  src: primaryLogo,
  alt: 'ATSIRAYA — Pure Nature, Global Essence. logo',
};

export const SITE_IMAGES: Record<
  | 'homeHeroBg'
  | 'heroCitronella'
  | 'productCitronellaOil'
  | 'storyBotanicalOrigin'
  | 'appFragrance'
  | 'appCosmetics'
  | 'appAromatherapy'
  | 'appDistribution'
  | 'qualitySampling',
  SiteImageAsset
> = {
  homeHeroBg: {
    src: homeHeroBg,
    alt: 'Widescreen studio composition showing a sculptural terracotta vessel balanced on three rounded green moss spheres with delicate botanical blossoms against a soft pastel horizon backdrop (illustrative hero visual)',
    isIllustrative: true,
    caption: 'Illustrative botanical visual — not an official ATSIRAYA product or facility photograph.',
  },
  heroCitronella: {
    src: heroCitronella,
    alt: 'Fresh green citronella grass blades glistening with morning dew in soft natural sunlight (illustrative botanical visual)',
    isIllustrative: true,
    caption: 'Illustrative botanical visual — not an official farm or supplier facility photograph.',
  },
  productCitronellaOil: {
    src: productCitronellaOil,
    alt: 'Unbranded amber glass dropper bottle resting on warm travertine stone beside fresh citronella leaves (illustrative product visual)',
    isIllustrative: true,
    caption: 'Illustrative visual only. Final packaging and appearance are confirmed upon inquiry.',
  },
  storyBotanicalOrigin: {
    src: storyBotanicalOrigin,
    alt: 'Freshly harvested citronella grass bundle tied with natural twine beside a ceramic dish on warm linen (illustrative visual)',
    isIllustrative: true,
    caption: 'Illustrative botanical composition inspired by Indonesian citronella heritage.',
  },
  appFragrance: {
    src: appFragrance,
    alt: 'Minimalist glass apothecary bottle with paper fragrance blotter strips and citronella grass stems on warm stone (illustrative visual)',
    isIllustrative: true,
  },
  appCosmetics: {
    src: appCosmetics,
    alt: 'Handmade ceramic bowl holding pale botanical cream beside an unbranded amber dropper bottle and citronella leaf (illustrative visual)',
    isIllustrative: true,
  },
  appAromatherapy: {
    src: appAromatherapy,
    alt: 'Matte terracotta and cream ceramic aroma vessel on oat linen beside fresh citronella leaves and smooth stones (illustrative visual)',
    isIllustrative: true,
  },
  appDistribution: {
    src: appDistribution,
    alt: 'Three unbranded amber glass sample bottles arranged beside a stainless-steel mini funnel and citronella leaf (illustrative visual)',
    isIllustrative: true,
  },
  qualitySampling: {
    src: appDistribution,
    alt: 'Unbranded amber glass sample vials and stainless funnel representing batch evaluation and sample coordination (illustrative visual)',
    isIllustrative: true,
    caption: 'Illustrative visual — does not represent an official ATSIRAYA laboratory or testing facility.',
  },
};
