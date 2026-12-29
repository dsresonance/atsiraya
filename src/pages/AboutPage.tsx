import { ArrowRight, Compass, Eye, Globe2, Leaf } from 'lucide-react';
import { SITE_IMAGES } from '../data/images';
import {
  B2B_APPROACH_STEPS,
  BRAND_VALUES,
  SITE_CONFIG,
  WHO_WE_SERVE,
} from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { InquiryBanner } from '../components/sections/InquiryBanner';
import { BotanicalLeafMark } from '../components/ui/BotanicalLeafMark';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

const VALUE_ICONS = [Leaf, Compass, Eye, Globe2] as const;

export function AboutPage() {
  usePageMeta({
    title: 'About Us — Indonesian Botanical B2B Brand',
    description:
      'Learn about ATSIRAYA, our B2B focus on Indonesian Java Citronella Oil, transparent communication approach, and international buyer journey.',
  });

  return (
    <>
      {/* Atmospheric Page Hero */}
      <section className="ats-horizon-page relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <BotanicalLeafMark className="pointer-events-none absolute -bottom-10 right-8 hidden h-72 w-40 text-muted-green/20 lg:block" />
        <Container className="relative z-10">
          <SectionHeading
            as="h1"
            eyebrow={`About ${SITE_CONFIG.brandName}`}
            title="Rooted in Indonesia's Aromatic Heritage."
            description="ATSIRAYA is a business-to-business essential oil brand concept created to present Indonesian Java Citronella Oil to international buyers with clarity, calm design, and honest documentation."
          />
        </Container>
      </section>

      {/* Company Introduction — Open Sculptural Split */}
      <section className="ats-section bg-offwhite">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm lg:mx-0">
                <div className="ats-arch-frame overflow-hidden bg-warm-sand shadow-sculpture">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={SITE_IMAGES.storyBotanicalOrigin.src}
                      alt={SITE_IMAGES.storyBotanicalOrigin.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <p className="mt-3 font-sans text-[11.5px] leading-[1.45] text-warm-charcoal/55">
                  {SITE_IMAGES.storyBotanicalOrigin.caption}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="ats-eyebrow text-terracotta">
                <span className="inline-block h-[1px] w-7 bg-terracotta/70" aria-hidden="true" />
                <span>Our Purpose</span>
              </p>
              <h2 className="mt-4 font-serif text-[38px] leading-[1.12] text-warm-charcoal sm:text-[46px]">
                Pure Nature, Global Essence.
              </h2>
              <p className="mt-5 font-sans text-[15.5px] leading-[1.78] text-warm-charcoal/80">
                International procurement teams evaluating Indonesian essential
                oils need clear product overviews, realistic expectations around
                technical records, and a direct path to request quotations.
                ATSIRAYA serves as a focused B2B digital touchpoint connecting
                prospective partners with Java Citronella Oil inquiries.
              </p>
              <p className="mt-4 font-sans text-[15px] leading-[1.76] text-warm-charcoal/75">
                Rather than presenting a crowded retail catalogue, we focus on
                one signature botanical ingredient—Java Citronella Oil from
                Indonesia—and share technical details, supplier arrangements,
                and commercial terms strictly when verified by official records.
              </p>

              <p className="mt-7 border-l-2 border-muted-green pl-5 font-sans text-[14px] leading-[1.7] text-warm-charcoal/80">
                <strong className="text-deep-botanical">
                  Transparency &amp; Supplier Confirmation:
                </strong>{' '}
                This website represents the ATSIRAYA B2B brand concept and
                catalogue framework. Registered legal entity information,
                formal supplier partnerships, facility ownership, and export
                agreements will only be published after official confirmation
                and written authorization.
              </p>

              <div className="mt-9 flex flex-wrap gap-3.5">
                <Button to="/products/java-citronella-oil" variant="primary" size="lg">
                  <span>Explore Java Citronella Oil</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to="/contact?inquiry=Partnership"
                  variant="outline"
                  size="lg"
                >
                  Discuss a Partnership
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Who We Serve — Pale Cream Atmospheric Horizon (Zero Boxed Clutter) */}
      <section className="ats-horizon-cream ats-section">
        <Container>
          <SectionHeading
            eyebrow="Target Buyers"
            title="Who We Serve"
            description="Prepared for international business buyers seeking a clear starting point for Indonesian essential oil inquiries, with India as the initial project focus."
          />

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHO_WE_SERVE.map((segment) => (
              <article
                key={segment.role}
                className="border-t border-warm-charcoal/20 pt-6"
              >
                <h3 className="font-serif text-[29px] font-medium text-warm-charcoal">
                  {segment.role}
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-warm-charcoal/75">
                  {segment.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* B2B Approach Timeline — Grounded Deep Botanical Horizon Band */}
      <section className="ats-botanical-canvas ats-section text-offwhite">
        <Container>
          <SectionHeading
            eyebrow="Our B2B Process"
            title="From Inquiry to Quotation"
            description="Because essential oil trade relies on specification review and agreed commercial terms, every order follows direct business communication rather than automated retail checkout."
            tone="light"
          />

          <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-5">
            {B2B_APPROACH_STEPS.map((item) => (
              <li
                key={item.step}
                className="border-t border-offwhite/25 pt-5"
              >
                <span className="font-serif text-[38px] leading-none text-pale-cream">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-[25px] font-medium text-offwhite">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-[14px] leading-[1.68] text-offwhite/75">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Brand Values — Clean Open Two-Column Editorial */}
      <section className="ats-section bg-offwhite">
        <Container>
          <SectionHeading
            eyebrow="Guiding Principles"
            title="Brand Values"
            description="Four core commitments shaping how ATSIRAYA communicates with prospective business partners."
          />

          <div className="mt-12 grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-2">
            {BRAND_VALUES.map((value, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <article
                  key={value.title}
                  className="flex items-start gap-5 border-t border-warm-charcoal/15 pt-7"
                >
                  <Icon
                    className="mt-1 h-5 w-5 shrink-0 text-terracotta"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-[29px] font-medium leading-tight text-warm-charcoal">
                      {value.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-[15px] leading-[1.72] text-warm-charcoal/75">
                      {value.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <InquiryBanner
        title="Interested in Indonesian Java Citronella Oil?"
        description="Connect with ATSIRAYA to share your sourcing criteria, destination market, and documentation needs."
      />
    </>
  );
}
