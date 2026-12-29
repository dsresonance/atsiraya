import { ArrowUpRight, Check, Globe, Mail, MapPin, Store } from 'lucide-react';
import { BUYER_INQUIRY_CHECKLIST } from '../data/product';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { InquiryForm } from '../components/sections/InquiryForm';
import { BotanicalLeafMark } from '../components/ui/BotanicalLeafMark';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

export function ContactPage() {
  usePageMeta({
    title: 'Contact Us — Request a Quote',
    description:
      'Contact ATSIRAYA at atsiraya.bussiness@outlook.com to request a B2B quotation, product information, sample availability, or quality documentation for Indonesian Java Citronella Oil.',
  });

  return (
    <>
      {/* Atmospheric Contact Hero */}
      <section className="ats-horizon-page relative overflow-hidden py-16 sm:py-20 lg:py-24">
        <BotanicalLeafMark className="pointer-events-none absolute -bottom-10 right-8 hidden h-72 w-40 text-muted-green/20 lg:block" />
        <Container className="relative z-10">
          <SectionHeading
            as="h1"
            eyebrow="Contact & B2B Inquiries"
            title="Let's Build a Business Partnership."
            description="Reach out with your company details, intended application, estimated volume, and documentation requirements. This inquiry channel is tailored for importers, distributors, manufacturers, and procurement managers."
          />
        </Container>
      </section>

      {/* Open Two-Column Gallery Layout */}
      <section className="ats-section bg-offwhite">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
            {/* Left Column: Direct Business Contact & Checklist (Zero Stacked Boxes) */}
            <aside className="space-y-12 lg:col-span-5">
              <div className="border-t border-warm-charcoal/20 pt-8">
                <p className="ats-eyebrow text-terracotta">
                  <span className="inline-block h-[1px] w-7 bg-terracotta/70" aria-hidden="true" />
                  <span>Direct Contact</span>
                </p>
                <h2 className="mt-3 font-serif text-[32px] leading-tight text-warm-charcoal">
                  Business Inquiry Channels
                </h2>

                <ul className="mt-7 divide-y divide-warm-charcoal/15 border-b border-warm-charcoal/15 font-sans text-[14.5px] text-warm-charcoal/85">
                  <li className="flex items-start gap-3.5 py-4">
                    <Mail
                      className="mt-1 h-4 w-4 shrink-0 text-terracotta"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-green">
                        Official Business Email
                      </p>
                      <a
                        href={SITE_CONFIG.contact.mailtoHref}
                        className="mt-1 inline-flex items-center gap-1.5 break-all font-medium text-deep-botanical underline decoration-terracotta/50 underline-offset-4 transition-colors hover:text-terracotta hover:decoration-terracotta"
                      >
                        <span>{SITE_CONFIG.contact.emailDisplay}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5 py-4">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-muted-green"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-green">
                        Product Origin
                      </p>
                      <p className="mt-1 font-medium text-warm-charcoal">
                        {SITE_CONFIG.contact.location}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5 py-4">
                    <Globe
                      className="mt-1 h-4 w-4 shrink-0 text-muted-green"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-green">
                        Target Market
                      </p>
                      <p className="mt-1 font-medium text-warm-charcoal">
                        {SITE_CONFIG.contact.targetRegion}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5 py-4">
                    <Store
                      className="mt-1 h-4 w-4 shrink-0 text-muted-green"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-green">
                        Primary B2B Marketplace
                      </p>
                      <p className="mt-1 font-medium text-warm-charcoal">
                        {SITE_CONFIG.primaryMarketplaceLabel}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6">
                  <a
                    href={SITE_CONFIG.contact.mailtoHref}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-pill border border-muted-green/70 px-6 font-sans text-[13.5px] font-medium text-muted-green transition-colors duration-200 hover:bg-muted-green hover:text-offwhite"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send Email Directly</span>
                  </a>
                </div>

                <p className="mt-6 font-sans text-[12.5px] leading-[1.65] text-warm-charcoal/55">
                  {SITE_CONFIG.contact.responseNote}
                </p>
              </div>

              <div className="border-t border-warm-charcoal/15 pt-7">
                <p className="ats-eyebrow text-muted-green">
                  <span className="inline-block h-[1px] w-7 bg-muted-green/60" aria-hidden="true" />
                  <span>Buyer Checklist</span>
                </p>
                <h3 className="mt-3 font-serif text-[27px] leading-tight text-warm-charcoal">
                  Suggested Details to Include
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {BUYER_INQUIRY_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-sans text-[14px] leading-[1.6] text-warm-charcoal/80"
                    >
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-terracotta"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right Column: Open Editorial Inquiry Form */}
            <div className="lg:col-span-7">
              <InquiryForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
