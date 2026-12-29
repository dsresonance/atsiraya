import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, Mail, MapPin } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../../data/siteConfig';

export function Footer() {
  return (
    <div className="bg-offwhite">
      <footer className="rounded-t-[36px] bg-deep-botanical text-offwhite sm:rounded-t-[52px]">
        <div className="ats-container py-16 lg:py-24">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-5">
              <Link to="/" className="inline-flex flex-col leading-none">
                <span className="font-serif text-[34px] font-medium tracking-[0.2em] text-offwhite">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="mt-2.5 font-sans text-[12px] tracking-[0.16em] text-pale-cream/90">
                  {SITE_CONFIG.tagline}
                </span>
              </Link>
              <p className="mt-6 max-w-sm font-sans text-[14.5px] leading-[1.75] text-offwhite/75">
                A B2B botanical essential oil brand introducing Indonesian Java
                Citronella Oil to importers, distributors, manufacturers, and
                procurement teams in India and international markets.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact?inquiry=Request%20for%20Quotation%20(RFQ)"
                  className="inline-flex items-center gap-2 rounded-pill bg-terracotta px-6 py-3 font-sans text-[13.5px] font-medium text-offwhite transition-colors duration-200 hover:bg-terracotta-hover"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-pale-cream">
                Navigation
              </h3>
              <ul className="mt-5 space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="font-sans text-[14px] text-offwhite/80 transition-colors hover:text-pale-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Column */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-pale-cream">
                Product
              </h3>
              <ul className="mt-5 space-y-3">
                <li>
                  <Link
                    to="/products/java-citronella-oil"
                    className="font-sans text-[14px] text-offwhite/80 transition-colors hover:text-pale-cream"
                  >
                    Java Citronella Oil
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products/java-citronella-oil#specifications"
                    className="font-sans text-[14px] text-offwhite/80 transition-colors hover:text-pale-cream"
                  >
                    Specifications
                  </Link>
                </li>
                <li>
                  <Link
                    to="/quality"
                    className="font-sans text-[14px] text-offwhite/80 transition-colors hover:text-pale-cream"
                  >
                    COA, SDS &amp; TDS
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact?inquiry=Request%20for%20Sample"
                    className="font-sans text-[14px] text-offwhite/80 transition-colors hover:text-pale-cream"
                  >
                    Request a Sample
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="lg:col-span-3">
              <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-pale-cream">
                B2B Inquiries
              </h3>
              <ul className="mt-5 space-y-4 font-sans text-[14px] text-offwhite/80">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-pale-cream/85"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>Origin: {SITE_CONFIG.origin}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-pale-cream/85"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span>Focus Market: India &amp; International</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-pale-cream/85"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <a
                    href={SITE_CONFIG.contact.mailtoHref}
                    className="break-all underline decoration-pale-cream/40 underline-offset-4 transition-colors hover:text-pale-cream hover:decoration-pale-cream"
                  >
                    {SITE_CONFIG.contact.emailDisplay}
                  </a>
                </li>
              </ul>
              <p className="mt-5 font-sans text-[12px] leading-[1.6] text-offwhite/55">
                Primary B2B marketplace: {SITE_CONFIG.primaryMarketplaceLabel}.
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-offwhite/15 pt-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-sans text-[12.5px] text-offwhite/65">
                &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
              </p>
              <p className="max-w-xl font-sans text-[12px] leading-[1.55] text-offwhite/55 sm:text-right">
                B2B website prototype. Technical specifications, commercial terms,
                supplier arrangements, and illustrative imagery are subject to
                official confirmation prior to public launch.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
