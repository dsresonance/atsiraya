import { ArrowRight, Check } from 'lucide-react';
import { APPLICATION_CATEGORIES } from '../data/applications';
import { SITE_IMAGES } from '../data/images';
import {
  BUYER_INQUIRY_CHECKLIST,
  COMMERCIAL_INFORMATION,
  JAVA_CITRONELLA_PRODUCT,
} from '../data/product';
import { usePageMeta } from '../hooks/usePageMeta';
import { InquiryBanner } from '../components/sections/InquiryBanner';
import { BotanicalLeafMark } from '../components/ui/BotanicalLeafMark';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ProductsPage() {
  usePageMeta({
    title: 'Our Product — Java Citronella Oil',
    description:
      'Explore ATSIRAYA’s primary B2B offering: Indonesian Java Citronella Oil for importers, distributors, and manufacturers.',
  });

  return (
    <>
      {/* Atmospheric Product Catalogue Hero */}
      <section className="ats-horizon-page relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <BotanicalLeafMark className="pointer-events-none absolute -bottom-10 right-8 hidden h-72 w-40 text-terracotta/20 lg:block" />
        <Container className="relative z-10">
          <SectionHeading
            as="h1"
            eyebrow="Product Catalogue"
            title="Discover Java Citronella Oil."
            description="ATSIRAYA focuses exclusively on Java Citronella Oil from Indonesia, providing a clear, documentation-led starting point for B2B buyers and procurement teams."
          />
        </Container>
      </section>

      {/* Open Sculptural Main Product Spread */}
      <section className="ats-section bg-offwhite">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm lg:mx-0">
                <div className="ats-arch-frame overflow-hidden bg-warm-sand shadow-sculpture">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={SITE_IMAGES.productCitronellaOil.src}
                      alt={SITE_IMAGES.productCitronellaOil.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <p className="mt-3 font-sans text-[11.5px] leading-[1.45] text-warm-charcoal/55">
                  {SITE_IMAGES.productCitronellaOil.caption}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-sans text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted-green">
                Main Product &nbsp;·&nbsp; {JAVA_CITRONELLA_PRODUCT.category} &nbsp;·&nbsp; Origin:{' '}
                {JAVA_CITRONELLA_PRODUCT.origin}
              </p>

              <h2 className="mt-4 font-serif text-[42px] leading-[1.08] text-warm-charcoal sm:text-[50px]">
                {JAVA_CITRONELLA_PRODUCT.name}
              </h2>

              <p className="mt-5 max-w-xl font-sans text-[15.5px] leading-[1.78] text-warm-charcoal/80">
                {JAVA_CITRONELLA_PRODUCT.overviewDescription}
              </p>

              <div className="mt-7 border-t border-warm-charcoal/15 pt-5">
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
                  Potential Application Categories
                </p>
                <p className="mt-2.5 font-serif text-[21px] leading-relaxed text-deep-botanical">
                  {APPLICATION_CATEGORIES.map((app) => app.shortTitle).join('  ·  ')}
                </p>
              </div>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button
                  to="/products/java-citronella-oil"
                  variant="primary"
                  size="lg"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to="/contact?inquiry=Request%20for%20Quotation%20(RFQ)"
                  variant="quote"
                  size="lg"
                >
                  Request a Quote
                </Button>
              </div>

              <p className="mt-6 max-w-xl font-sans text-[13px] leading-[1.65] text-warm-charcoal/60">
                No retail pricing or online checkout is offered. ATSIRAYA
                intentionally lists only Java Citronella Oil at this stage —
                additional varieties are not shown without confirmed availability.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Commercial Terms — Open Hairline Table on Pale Cream Horizon */}
      <section className="ats-horizon-cream ats-section">
        <Container>
          <SectionHeading
            eyebrow="Commercial Framework"
            title="Quotation-Based B2B Supply Terms"
            description="Final commercial arrangements depend on supplier confirmation, buyer specifications, destination requirements, and agreed transaction terms."
          />

          <dl className="mt-12 divide-y divide-warm-charcoal/15 border-y border-warm-charcoal/20">
            {COMMERCIAL_INFORMATION.map((row) => (
              <div
                key={row.item}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-8"
              >
                <dt className="font-serif text-[22px] font-medium text-deep-botanical sm:col-span-4">
                  {row.item}
                </dt>
                <dd className="font-sans text-[15px] leading-[1.65] text-warm-charcoal/80 sm:col-span-8">
                  {row.description}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Buyer Inquiry Checklist — Clean Two-Column Hairline List */}
      <section className="ats-section bg-offwhite">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Prepare Your Inquiry"
                title="Information That Helps Us Respond Clearly"
                description="Sharing these details allows the relevant sourcing team to evaluate your requirements and prepare an accurate quotation discussion."
              />
              <div className="mt-8">
                <Button
                  to="/contact?inquiry=Request%20for%20Quotation%20(RFQ)"
                  variant="quote"
                  size="lg"
                >
                  <span>Start a Quote Inquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-warm-charcoal/15 border-y border-warm-charcoal/15">
                {BUYER_INQUIRY_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 py-4"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-terracotta"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="font-sans text-[15px] leading-[1.6] text-warm-charcoal/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <InquiryBanner />
    </>
  );
}
