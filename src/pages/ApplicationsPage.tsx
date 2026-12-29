import { ArrowRight, Info } from 'lucide-react';
import {
  APPLICATION_CATEGORIES,
  APPLICATIONS_DISCLAIMER,
} from '../data/applications';
import { usePageMeta } from '../hooks/usePageMeta';
import { InquiryBanner } from '../components/sections/InquiryBanner';
import { BotanicalLeafMark } from '../components/ui/BotanicalLeafMark';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ApplicationsPage() {
  usePageMeta({
    title: 'Applications — Industries for Java Citronella Oil',
    description:
      'Discover potential B2B application categories for Indonesian Java Citronella Oil across fragrance, cosmetics, aromatherapy, and wholesale distribution.',
  });

  return (
    <>
      {/* Atmospheric Applications Hero */}
      <section className="ats-horizon-page relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <BotanicalLeafMark className="pointer-events-none absolute -bottom-10 right-8 hidden h-72 w-40 text-muted-green/20 lg:block" />
        <Container className="relative z-10">
          <SectionHeading
            as="h1"
            eyebrow="Industry Applications"
            title="A Natural Ingredient for Multiple Industries."
            description="Overview of general industry sectors where business buyers may explore Java Citronella Oil as a botanical raw material, subject to technical evaluation and local regulatory review."
          />
        </Container>
      </section>

      {/* Alternating Sculptural Editorial Spreads — Pale Cream Horizon */}
      <section className="ats-horizon-cream ats-section">
        <Container>
          <div className="space-y-20 lg:space-y-28">
            {APPLICATION_CATEGORIES.map((app, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  id={app.id}
                  key={app.id}
                  className="scroll-mt-28 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  <div
                    className={`lg:col-span-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div
                      className={`mx-auto max-w-sm ${
                        reversed ? 'lg:ml-auto lg:mr-0' : 'lg:mx-0'
                      }`}
                    >
                      <div className="ats-arch-frame overflow-hidden bg-warm-sand shadow-sculpture">
                        <div className="aspect-[3/4] w-full overflow-hidden">
                          <img
                            src={app.image.src}
                            alt={app.image.alt}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <p className="ats-eyebrow text-terracotta">
                      <span
                        className="inline-block h-[1px] w-7 bg-terracotta/70"
                        aria-hidden="true"
                      />
                      <span>
                        0{index + 1} · {app.eyebrow}
                      </span>
                    </p>
                    <h2 className="mt-4 font-serif text-[36px] leading-[1.12] text-warm-charcoal sm:text-[44px]">
                      {app.title}
                    </h2>
                    <p className="mt-5 max-w-xl font-sans text-[15.5px] leading-[1.78] text-warm-charcoal/80">
                      {app.summary}
                    </p>

                    <ul className="mt-7 max-w-xl divide-y divide-warm-charcoal/15 border-y border-warm-charcoal/15">
                      {app.considerations.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-3 py-3.5 font-sans text-[14px] leading-[1.6] text-warm-charcoal/80"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-green"
                            aria-hidden="true"
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Button
                        to="/contact?inquiry=Product%20Information"
                        variant="outline"
                        size="md"
                      >
                        <span>Discuss Your Requirements</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Open Editorial Disclaimer */}
          <div className="mt-20 flex items-start gap-4 border-t border-warm-charcoal/20 pt-8">
            <Info
              className="mt-1 h-5 w-5 shrink-0 text-muted-green"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div className="max-w-4xl">
              <h3 className="font-serif text-[25px] font-medium text-warm-charcoal">
                Application &amp; Compliance Note
              </h3>
              <p className="mt-2 font-sans text-[14.5px] leading-[1.7] text-warm-charcoal/75">
                {APPLICATIONS_DISCLAIMER}
              </p>
              <p className="mt-2 font-sans text-[12.5px] text-warm-charcoal/55">
                All photography on this page is temporary illustrative botanical
                imagery and does not depict actual ATSIRAYA customer products or
                production facilities.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <InquiryBanner
        title="Evaluating Java Citronella Oil for Your Formulations?"
        description="Share your target application and regulatory needs to discuss technical documentation and sample confirmation."
        primaryLabel="Discuss Your Requirements"
        primaryTo="/contact?inquiry=Product%20Information"
        secondaryLabel="Request a Quote"
        secondaryTo="/contact?inquiry=Request%20for%20Quotation%20(RFQ)"
      />
    </>
  );
}
