import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APPLICATION_CATEGORIES } from '../data/applications';
import { QUALITY_DOCUMENTS } from '../data/documents';
import { SITE_IMAGES } from '../data/images';
import { JAVA_CITRONELLA_PRODUCT } from '../data/product';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { BrandHighlightsBar } from '../components/sections/BrandHighlightsBar';
import { InquiryBanner } from '../components/sections/InquiryBanner';
import { BotanicalLeafMark } from '../components/ui/BotanicalLeafMark';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

export function HomePage() {
  usePageMeta({
    title: 'Indonesian Java Citronella Oil for B2B Buyers',
    description:
      'ATSIRAYA presents Indonesian Java Citronella Oil for international importers, distributors, fragrance houses, and personal care manufacturers.',
  });

  return (
    <>
      {/* 2. Autosize Full-Bleed Hero — references/image-MAHfBYxF4xY.png behind hero text on all screens */}
      <section className="relative w-full overflow-hidden bg-offwhite">
        <div className="relative flex min-h-[460px] w-full items-center sm:min-h-[520px] md:aspect-[1680/944] md:min-h-[500px] md:max-h-[calc(100svh-82px)]">
          {/* Sharp background image across the full hero */}
          <img
            src={SITE_IMAGES.homeHeroBg.src}
            alt={SITE_IMAGES.homeHeroBg.alt}
            className="absolute inset-0 z-0 h-full w-full object-cover object-[75%_center] sm:object-[68%_center] md:object-center"
          />

          {/* Gradient-masked blur applied strictly behind the left text area */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#FAF9F5]/85 via-[#FAF9F5]/55 to-[#F0EDCF]/15 backdrop-blur-[10px]"
            style={{
              maskImage: 'linear-gradient(to right, black 0%, black 32%, transparent 74%)',
              WebkitMaskImage:
                'linear-gradient(to right, black 0%, black 32%, transparent 74%)',
            }}
          />

          {/* Foreground hero copy floating directly over the background image */}
          <div className="relative z-10 w-full">
            <Container className="py-14 sm:py-16 md:py-0">
              <div className="max-w-md sm:max-w-lg lg:max-w-xl">
                <p className="ats-eyebrow text-terracotta">
                  <span className="inline-block h-[1px] w-8 bg-terracotta/75" aria-hidden="true" />
                  <span>{SITE_CONFIG.tagline}</span>
                </p>
                <h1 className="mt-4 font-serif text-hero-mobile text-warm-charcoal md:text-[42px] lg:text-hero-desktop">
                  Nature&apos;s Essence, Crafted in Indonesia.
                </h1>
                <p className="mt-4 max-w-md font-sans text-[15px] leading-[1.7] text-warm-charcoal/85 lg:mt-5 lg:text-[16px]">
                  Discover Indonesian Java Citronella Oil for global fragrance,
                  wellness, and personal care industries.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5 lg:mt-8 lg:gap-4">
                  <Button
                    to="/contact?inquiry=Request%20for%20Quotation%20(RFQ)"
                    variant="quote"
                    size="lg"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    to="/products/java-citronella-oil"
                    variant="deep"
                    size="lg"
                  >
                    Explore Our Product
                  </Button>
                </div>
                <p className="mt-5 font-sans text-[12px] tracking-[0.06em] text-deep-botanical/85 lg:mt-6">
                  B2B Essential Oil Inquiries &nbsp;·&nbsp; Origin: Indonesia &nbsp;·&nbsp; Focus Market: India
                </p>
              </div>
            </Container>
          </div>

          <p className="absolute bottom-3 left-5 z-10 font-sans text-[11px] text-warm-charcoal/65 sm:left-8 md:left-auto md:right-8 lg:right-12">
            Illustrative botanical visual — not an official product or facility photograph.
          </p>
        </div>
      </section>

      {/* 3. Seamless Botanical Plinth Highlights Strip */}
      <BrandHighlightsBar />

      {/* 4. Featured Product — Open Gallery Spread (Zero Nested Boxes) */}
      <section className="ats-section bg-offwhite">
        <Container>
          <SectionHeading
            eyebrow="Featured Essential Oil"
            title="Discover Java Citronella Oil"
            description="Our B2B catalogue centers on one Indonesian-origin essential oil prepared for structured buyer evaluation and quotation discussions."
            action={
              <Button to="/products" variant="outline" size="sm">
                <span>View Product Page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sculptural Arch Portrait */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm lg:mx-0">
                <div className="ats-arch-frame overflow-hidden bg-warm-sand shadow-sculpture">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={SITE_IMAGES.storyBotanicalOrigin.src}
                      alt={SITE_IMAGES.storyBotanicalOrigin.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <p className="mt-3 font-sans text-[11.5px] leading-[1.45] text-warm-charcoal/55">
                  {SITE_IMAGES.storyBotanicalOrigin.caption}
                </p>
              </div>
            </div>

            {/* Pure Floating Editorial Copy */}
            <div className="lg:col-span-7">
              <p className="font-sans text-[11.5px] font-bold uppercase tracking-[0.2em] text-muted-green">
                Main Product &nbsp;·&nbsp; Origin: {JAVA_CITRONELLA_PRODUCT.origin}
              </p>

              <h3 className="mt-4 font-serif text-[40px] leading-[1.08] text-warm-charcoal sm:text-[48px]">
                {JAVA_CITRONELLA_PRODUCT.name}
              </h3>

              <p className="mt-5 max-w-xl font-sans text-[15.5px] leading-[1.78] text-warm-charcoal/80">
                {JAVA_CITRONELLA_PRODUCT.overviewDescription}
              </p>

              <dl className="mt-9 grid grid-cols-1 gap-6 border-y border-warm-charcoal/15 py-6 sm:grid-cols-3">
                <div>
                  <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-terracotta">
                    Category
                  </dt>
                  <dd className="mt-1.5 font-serif text-[22px] text-warm-charcoal">
                    {JAVA_CITRONELLA_PRODUCT.category}
                  </dd>
                </div>
                <div>
                  <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-terracotta">
                    Botanical Source
                  </dt>
                  <dd className="mt-1.5 font-serif text-[22px] text-warm-charcoal">
                    {JAVA_CITRONELLA_PRODUCT.botanicalSource}
                  </dd>
                </div>
                <div>
                  <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-terracotta">
                    Commercial Model
                  </dt>
                  <dd className="mt-1.5 font-serif text-[22px] text-warm-charcoal">
                    Quotation-Based
                  </dd>
                </div>
              </dl>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button
                  to="/products/java-citronella-oil"
                  variant="primary"
                  size="lg"
                >
                  <span>View Product Details</span>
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
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Brand Story — Luminous Soft Blush Horizon */}
      <section className="ats-horizon-blush relative overflow-hidden">
        <BotanicalLeafMark className="pointer-events-none absolute -bottom-10 left-6 hidden h-80 w-44 text-terracotta/20 lg:block" />
        <Container className="relative z-10 py-16 sm:py-20 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="ats-eyebrow text-terracotta">
                <span className="inline-block h-[1px] w-7 bg-terracotta/70" aria-hidden="true" />
                <span>Our Brand Story</span>
              </p>
              <h2 className="mt-4 font-serif text-[40px] leading-[1.08] text-warm-charcoal sm:text-[48px]">
                Rooted in Nature. Inspired by Heritage.
              </h2>
              <p className="mt-6 max-w-lg font-sans text-[15.5px] leading-[1.78] text-warm-charcoal/80">
                ATSIRAYA is a B2B essential oil brand concept created to present
                Indonesian Java Citronella Oil to international business buyers.
                Guided by calm clarity and honest communication, we provide a
                focused starting point for importers, distributors, and
                procurement teams evaluating Indonesian botanical ingredients.
              </p>
              <p className="mt-4 max-w-lg font-sans text-[14.5px] leading-[1.72] text-warm-charcoal/70">
                Supplier relationships, batch specifications, and commercial
                terms are shared strictly from verified documentation during each
                inquiry.
              </p>
              <div className="mt-9">
                <Button to="/about" variant="deep" size="lg">
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
                <div className="overflow-hidden rounded-[999px] border-2 border-offwhite/90 bg-warm-sand shadow-sculpture">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={SITE_IMAGES.appFragrance.src}
                      alt={SITE_IMAGES.appFragrance.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Applications Preview — Atmospheric Pale Cream Horizon with Arched Gallery */}
      <section className="ats-horizon-cream ats-section">
        <Container>
          <SectionHeading
            eyebrow="Potential Areas of Use"
            title="A Natural Ingredient for Multiple Industries"
            description="General application categories where prospective business buyers may evaluate Java Citronella Oil, subject to testing and local regulatory approval."
            action={
              <Button to="/applications" variant="deep" size="sm">
                <span>Explore Applications</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {APPLICATION_CATEGORIES.map((app) => (
              <Link
                key={app.id}
                to={`/applications#${app.id}`}
                className="group flex flex-col"
              >
                <div className="ats-arch-frame overflow-hidden bg-warm-sand shadow-soft transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-sculpture">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={app.image.src}
                      alt={app.image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
                <div className="pt-5">
                  <p className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-terracotta">
                    {app.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[25px] font-medium leading-snug text-warm-charcoal transition-colors group-hover:text-deep-botanical">
                    {app.shortTitle}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-muted-green transition-colors group-hover:text-terracotta">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Quality & Documentation — Open Hairline Editorial Spread */}
      <section className="ats-section bg-offwhite">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="mx-auto max-w-sm lg:mx-0">
                <div className="ats-arch-frame overflow-hidden bg-warm-sand shadow-sculpture">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={SITE_IMAGES.qualitySampling.src}
                      alt={SITE_IMAGES.qualitySampling.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <p className="mt-3 font-sans text-[11.5px] leading-[1.45] text-warm-charcoal/55">
                  {SITE_IMAGES.qualitySampling.caption}
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="ats-eyebrow text-terracotta">
                <span className="inline-block h-[1px] w-7 bg-terracotta/70" aria-hidden="true" />
                <span>Quality &amp; Transparency</span>
              </p>
              <h2 className="mt-4 font-serif text-section-mobile text-warm-charcoal lg:text-section-desktop">
                Quality You Can Understand.
              </h2>
              <p className="mt-5 max-w-xl font-sans text-[15.5px] leading-[1.78] text-warm-charcoal/80">
                International procurement requires clear, traceable records.
                Rather than publishing unverified claims or decorative
                certificates, ATSIRAYA coordinates genuine supplier-issued
                documentation upon buyer inquiry and authorization.
              </p>

              <ul className="mt-8 divide-y divide-warm-charcoal/15 border-y border-warm-charcoal/15">
                {QUALITY_DOCUMENTS.map((doc) => (
                  <li
                    key={doc.id}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-serif text-[23px] font-medium text-warm-charcoal">
                      <span className="mr-3 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-muted-green">
                        {doc.code}
                      </span>
                      {doc.title}
                    </span>
                    <span className="font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-terracotta">
                      {doc.availabilityLabel}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button to="/quality" variant="primary" size="lg">
                  <span>View Quality &amp; Documents</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to="/contact?inquiry=Request%20for%20Sample"
                  variant="outline"
                  size="lg"
                >
                  Request a Sample
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. Business Inquiry Banner */}
      <InquiryBanner />
    </>
  );
}
