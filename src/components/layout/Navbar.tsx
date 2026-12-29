import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO } from '../../data/images';
import { NAV_LINKS, SITE_CONFIG } from '../../data/siteConfig';
import { Button } from '../ui/Button';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 h-[82px] w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-warm-charcoal/10 bg-offwhite/95 backdrop-blur-md shadow-subtle'
          : 'border-b border-transparent bg-offwhite/75 backdrop-blur-sm'
      }`}
    >
      <div className="ats-container flex h-full items-center justify-between gap-6">
        {/* Official Brand Logo + Wordmark */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:rounded-md"
          aria-label="ATSIRAYA — Return to homepage"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-full">
            <img
              src={BRAND_LOGO.src}
              alt={BRAND_LOGO.alt}
              className="h-full w-full scale-[1.1] object-contain mix-blend-multiply"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[23px] font-medium tracking-[0.18em] text-deep-botanical transition-colors group-hover:text-terracotta sm:text-[25px]">
              {SITE_CONFIG.brandName}
            </span>
            <span className="mt-1 hidden font-sans text-[10px] tracking-[0.14em] text-muted-green sm:block">
              {SITE_CONFIG.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop Minimal Floating Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1.5 font-sans text-[13.5px] tracking-[0.04em] transition-colors duration-200 ${
                  isActive
                    ? 'font-bold text-deep-botanical after:absolute after:-bottom-0.5 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-terracotta'
                    : 'font-normal text-warm-charcoal/75 hover:text-deep-botanical'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Primary Terracotta Pill CTA */}
        <div className="hidden shrink-0 lg:block">
          <Button
            to="/contact?inquiry=Request%20for%20Quotation%20(RFQ)"
            variant="quote"
            size="sm"
          >
            Request a Quote
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-warm-charcoal/15 text-deep-botanical transition-colors hover:border-terracotta hover:text-terracotta lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          )}
        </button>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-b border-warm-charcoal/10 bg-offwhite shadow-soft lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="ats-container flex flex-col py-6"
          >
            <div className="flex flex-col divide-y divide-warm-charcoal/10">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `py-4 font-sans text-[15px] tracking-[0.03em] transition-colors ${
                      isActive
                        ? 'font-bold text-terracotta'
                        : 'text-warm-charcoal/85 hover:text-deep-botanical'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                to="/contact?inquiry=Request%20for%20Quotation%20(RFQ)"
                variant="quote"
                size="md"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Request a Quote
              </Button>
              <Button
                to="/products/java-citronella-oil"
                variant="outline"
                size="md"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Explore Java Citronella Oil
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
