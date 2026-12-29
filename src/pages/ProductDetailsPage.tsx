import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APPLICATION_CATEGORIES, APPLICATIONS_DISCLAIMER } from '../data/applications';
import { QUALITY_DOCUMENTS } from '../data/documents';
import { SITE_IMAGES } from '../data/images';
import {
  COMMERCIAL_INFORMATION,
  JAVA_CITRONELLA_PRODUCT,
  PRODUCT_FAQS,
  PRODUCT_PROFILE_FIELDS,
} from '../data/product';
import { usePageMeta } from '../hooks/usePageMeta';
import { InquiryBanner } from '../components/sections/InquiryBanner';
import { SpecificationTable } from '../components/sections/SpecificationTable';
import { Accordion } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { DocumentCard } from '../components/ui/DocumentCard';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ProductDetailsPage() {
  usePageMeta({
    title: 'Java Citronella Oil — Specifications & B2B Details',
    description:
      'Review product overview, technical specification status, commercial terms, quality documentation, and FAQs for Indonesian Java Citronella Oil.',
  });

  return (
    <>
      {/* Atmospheric Split Product Hero */}
      <section className="ats-horizon-page pb-20 pt-10 lg:pb-24 lg:pt-12">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-sans text-[13px] tracking-[0.04em] text-muted-green transition-colors hover:text-terracotta"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Our Product</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sculptural Arch Product Image */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm lg:mx-0">
                <div className="ats-arch-frame overflow-hidden border-2 border-offwhite bg-warm-sand shadow-sculpture">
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

            {/* Pure Open Editorial Product Details */}
            <div className="lg:col-span-7 lg:pt-4">
              <p className="ats-eyebrow text-terracotta">
                <span className="inline-block h-[1px] w-7 bg-terracotta/70" aria-hidden="true" />
                <span>{JAVA_CITRONELLA_PRODUCT.category} · Origin: {JAVA_CITRONELLA_PRODUCT.origin}</span>
              </p>

              <h1 className="mt-4 font-serif text-hero-mobile text-warm-charcoal sm:text-[54px] lg:text-[60px]">
                {JAVA_CITRONELLA_PRODUCT.name}
              </h1>
              <p className="mt-3 font-serif text-[23px] italic leading-snug text-muted-green">
                An Indonesian botanical essential oil for fragrance, cosmetics,
                aromatherapy, and personal care industries.
              </p>

              <p className="mt-6 font-sans text-[15.5px] leading-[1.78] text-warm-charcoal/80">
                {JAVA_CITRONELLA_PRODUCT.overviewDescription}
              </p>
              <p className="mt-4 font-sans text-[14.5px] leading-[1.72] text-warm-charcoal/70">
                {JAVA_CITRONELLA_PRODUCT.characteristicsNote}
              </p>

              {/* Hairline-Ruled Profile Facts (Zero Boxes) */}
              <dl className="mt-9 grid grid-cols-1 gap-x-10 gap-y-5 border-y border-warm-charcoal/15 py-6 sm:grid-cols-2">
                {PRODUCT_PROFILE_FIELDS.map((field) => (
                  <div key={field.label}>
                    <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-muted-green">
                      {field.label}
                    </dt>
                    <dd className="mt-1 font-sans text-[15px] font-medium text-warm-charcoal">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button
                  to="/contact?inquiry=Request%20for%20Quotation%20(RFQ)"
                  variant="quote"
                  size="lg"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to="/contact?inquiry=Request%20for%20Sample"
                  variant="primary"
                  size="lg"
                >
                  Request Sample
                </Button>
              </div>
              <p className="mt-4 font-sans text-[12.5px] text-warm-charcoal/55">
                Sample availability and dispatch arrangements are confirmed upon
                inquiry. No online checkout or retail pricing applies.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Technical Specifications — Open Gallery Table */}
      <section id="specifications" className="ats-section bg-offwhite">
        <Container>
          <SectionHeading
            eyebrow="Technical Reference"
            title="Product Specifications"
            description="The fields below reflect the technical parameters buyers commonly review. ATSIRAYA populates values strictly from current supplier-issued TDS, COA, or verified laboratory records."
          />
          <div className="mt-12">
            <SpecificationTable />
          </div>
        </Container>
      </section>

      {/* Commercial Terms — Atmospheric Cream Horizon */}
      <section className="ats-horizon-cream ats-section">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="ats-eyebrow text-terracotta">
                <span className="inline-block h-[1px] w-7 bg-terracotta/70" aria-hidden="true" />
                <span>Commercial Info</span>
              </p>
              <h2 className="mt-4 font-serif text-[36px] leading-tight text-warm-charcoal">
                Packaging, MOQ &amp; Shipping Terms
              </h2>
              <p className="mt-4 font-sans text-[15px] leading-[1.72] text-warm-charcoal/75">
                All commercial terms are confirmed directly during the quotation
                stage. ATSIRAYA does not publish unconfirmed MOQ figures, fixed
                retail prices, or assumed lead times.
              </p>
            </div>
            <div className="lg:col-span-8">
              <dl className="divide-y divide-warm-charcoal/15 border-y border-warm-charcoal/20">
                {COMMERCIAL_INFORMATION.map((row) => (
                  <div
                    key={row.item}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
                  >
                    <dt className="font-serif text-[21px] font-medium text-deep-botanical sm:col-span-5">
                      {row.item}
                    </dt>
                    <dd className="font-sans text-[14.5px] leading-[1.65] text-warm-charcoal/80 sm:col-span-7">
                      {row.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* Potential Applications — Open Hairline Row */}
      <section className="ats-section bg-offwhite">
        <Container>
          <SectionHeading
            eyebrow="Industry Context"
            title="Potential Areas of Use"
            description="Explore where Java Citronella Oil is commonly evaluated as an aromatic raw material."
            action={
              <Button to="/applications" variant="outline" size="sm">
                <span>View All Applications</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            }
          />
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {APPLICATION_CATEGORIES.map((app) => (
              <Link
                key={app.id}
                to={`/applications#${app.id}`}
                className="group border-t border-warm-charcoal/20 pt-5 transition-colors hover:border-terracotta"
              >
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-terracotta">
                  {app.eyebrow}
                </p>
                <h3 className="mt-2 font-serif text-[25px] font-medium text-warm-charcoal group-hover:text-deep-botanical">
                  {app.shortTitle}
                </h3>
                <p className="mt-2 font-sans text-[14px] leading-[1.65] text-warm-charcoal/70">
                  {app.summary}
                </p>
              </Link>
            ))}
          </div>
          <p className="mt-8 max-w-4xl font-sans text-[13px] leading-[1.65] text-warm-charcoal/60">
            {APPLICATIONS_DISCLAIMER}
          </p>
        </Container>
      </section>

      {/* Quality Documentation — Clean Open Grid */}
      <section className="ats-section border-t border-warm-charcoal/10 bg-warm-sand/25">
        <Container>
          <SectionHeading
            eyebrow="Supporting Records"
            title="Quality Documentation"
            description="Request genuine supplier-issued quality records aligned with your procurement review."
            action={
              <Button to="/quality" variant="outline" size="sm">
                <span>Quality Overview</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            }
          />
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {QUALITY_DOCUMENTS.map((doc) => (
              <DocumentCard key={doc.id} document={doc} compact />
            ))}
          </div>
        </Container>
      </section>

      {/* B2B FAQ Accordion */}
      <section className="ats-section bg-offwhite">
        <Container>
          <SectionHeading
            eyebrow="Buyer Questions"
            title="Frequently Asked Questions"
            description="Quick answers for importers, distributors, and procurement managers evaluating Java Citronella Oil."
          />
          <div className="mt-12 max-w-4xl">
            <Accordion items={PRODUCT_FAQS} />
          </div>
        </Container>
      </section>

      <InquiryBanner
        title="Ready to Discuss Your Requirements?"
        description="Send us your destination country, intended application, estimated quantity, and document requests to initiate a quotation review."
      />
    </>
  );
}
