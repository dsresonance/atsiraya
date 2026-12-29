import { Building2, FileCheck2, Leaf, MapPin } from 'lucide-react';
import { BRAND_HIGHLIGHTS } from '../../data/siteConfig';
import { Container } from '../ui/Container';

const HIGHLIGHT_ICONS = {
  origin: MapPin,
  natural: Leaf,
  b2b: Building2,
  docs: FileCheck2,
} as const;

export function BrandHighlightsBar() {
  return (
    <section
      aria-label="ATSIRAYA brand highlights"
      className="ats-botanical-canvas text-offwhite"
    >
      <Container className="py-7 sm:py-8">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-offwhite/20">
          {BRAND_HIGHLIGHTS.map((item) => {
            const Icon =
              HIGHLIGHT_ICONS[item.id as keyof typeof HIGHLIGHT_ICONS] ?? Leaf;
            return (
              <li
                key={item.id}
                className="flex items-center justify-start gap-3 lg:justify-center lg:px-6"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-pale-cream"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span className="font-sans text-[13.5px] font-normal tracking-[0.04em] text-offwhite/95">
                  {item.label}
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
