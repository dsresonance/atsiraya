import { ArrowRight, Box, FlaskConical, ShieldCheck } from 'lucide-react';
import {
  QUALITY_CLAIMS_POLICY,
  QUALITY_DOCUMENTS,
} from '../data/documents';
import { SITE_IMAGES } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';
import { InquiryBanner } from '../components/sections/InquiryBanner';
import { BotanicalLeafMark } from '../components/ui/BotanicalLeafMark';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { DocumentCard } from '../components/ui/DocumentCard';
import { SectionHeading } from '../components/ui/SectionHeading';

export function QualityPage() {
  usePageMeta({
    title: 'Quality & Documents — COA, SDS & TDS',
    description:
      'Learn about ATSIRAYA’s documentation-first quality transparency approach for Indonesian Java Citronella Oil, including COA, SDS, and TDS request options.',
  });

  return (
    <>
      {/* Atmospheric Quality Hero */}
      <section className="ats-horizon-page relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <BotanicalLeafMark className="pointer-events-none absolute -bottom-10 right-8 hidden h-72 w-40 text-terracotta/20 lg:block" />
        <Container className="relative z-10">
          <SectionHeading
            as="h1"
            eyebrow="Quality & Documentation"
            title="Quality You Can Understand."
            description="Clear product documentation supports responsible B2B sourcing. ATSIRAYA coordinates verified supplier-issued records when available and authorized for sharing."
          />
        </Container>
      </section>

      {/* Quality Assurance Overview — Open Sculptural Split */}
      <section className="ats-section bg-offwhite">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="ats-eyebrow text-terracotta">
                <span className="inline-block h-[1px] w-7 bg-terracotta/70" aria-hidden="true" />
                <span>Our Approach</span>
              </p>
              <h2 className="mt-4 font-serif text-[38px] leading-[1.12] text-warm-charcoal sm:text-[46px]">
                Documentation Over Unverified Claims
              </h2>
              <p className="mt-5 font-sans text-[15.5px] leading-[1.78] text-warm-charcoal/80">
                Before committing to bulk international orders, procurement
                managers and distributors need confidence that product details
                reflect actual supplier records. Rather than placing decorative
                badges or estimated chemical percentages on our website, we
                provide a straightforward document request workflow.
              </p>
              <p className="mt-4 font-sans text-[15px] leading-[1.75] text-warm-charcoal/75">
                Every technical sheet, batch analysis, and safety document is
                clearly labeled{' '}
                <strong className="text-deep-botanical">
                  Available Upon Request
                </strong>{' '}
                until authorized files are released for public download.
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <Button
                  to="/contact?inquiry=Product%20Information&doc=COA"
                  variant="primary"
                  size="lg"
                >
                  <span>Request Quality Documents</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to="/products/java-citronella-oil#specifications"
                  variant="outline"
                  size="lg"
                >
                  View Specification Status
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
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
          </div>
        </Container>
      </section>

      {/* Open Hairline Document Grid */}
      <section className="ats-section border-t border-warm-charcoal/10 bg-warm-sand/25">
        <Container>
          <SectionHeading
            eyebrow="Buyer Documentation"
            title="Available Document Requests"
            description="Select the document you need to open our business inquiry form with your request pre-filled."
          />

          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
            {QUALITY_DOCUMENTS.map((doc) => (
              <DocumentCard key={doc.id} document={doc} />
            ))}
          </div>
        </Container>
      </section>

      {/* Sample & Handling — Pale Cream Atmospheric Horizon (Unboxed) */}
      <section className="ats-horizon-cream ats-section">
        <Container>
          <SectionHeading
            eyebrow="Evaluation & Logistics"
            title="Samples, Packaging & Handling"
            description="Key evaluation details discussed directly with business buyers prior to order confirmation."
          />

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
            <article className="border-t border-warm-charcoal/20 pt-7">
              <FlaskConical
                className="h-5 w-5 text-terracotta"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-[28px] font-medium text-warm-charcoal">
                Product Samples
              </h3>
              <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-warm-charcoal/75">
                Evaluation samples may be requested via our inquiry form. Sample
                availability, quantity, courier fees, and dispatch timing must
                be confirmed before any shipment is promised.
              </p>
              <div className="mt-6">
                <Button
                  to="/contact?inquiry=Request%20for%20Sample"
                  variant="outline"
                  size="sm"
                >
                  Request Sample
                </Button>
              </div>
            </article>

            <article className="border-t border-warm-charcoal/20 pt-7">
              <Box
                className="h-5 w-5 text-muted-green"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-[28px] font-medium text-warm-charcoal">
                Packaging &amp; Storage
              </h3>
              <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-warm-charcoal/75">
                Packaging formats, container specifications, shelf life, and
                storage guidance follow the supplier’s confirmed technical
                sheet and agreed export handling instructions.
              </p>
            </article>

            <article className="border-t border-warm-charcoal/20 pt-7">
              <ShieldCheck
                className="h-5 w-5 text-deep-botanical"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-[28px] font-medium text-warm-charcoal">
                Claims Policy
              </h3>
              <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-warm-charcoal/75">
                {QUALITY_CLAIMS_POLICY}
              </p>
            </article>
          </div>
        </Container>
      </section>

      <InquiryBanner
        title="Need Documentation for Supplier Review?"
        description="Submit your company details and required records (COA, SDS, or TDS) to initiate verification discussions."
        primaryLabel="Request a Quote"
        primaryTo="/contact?inquiry=Request%20for%20Quotation%20(RFQ)"
        secondaryLabel="Request Documents"
        secondaryTo="/contact?inquiry=Product%20Information&doc=COA"
      />
    </>
  );
}
