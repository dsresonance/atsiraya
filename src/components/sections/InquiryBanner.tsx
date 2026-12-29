import { ArrowRight } from 'lucide-react';
import { BotanicalLeafMark } from '../ui/BotanicalLeafMark';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

interface InquiryBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function InquiryBanner({
  eyebrow = 'B2B Partnership',
  title = "Let's Grow Together.",
  description = 'Share your product requirements, intended application, destination market, and documentation needs to begin a direct B2B quotation discussion with ATSIRAYA.',
  primaryLabel = 'Request a Quote',
  primaryTo = '/contact?inquiry=Request%20for%20Quotation%20(RFQ)',
  secondaryLabel = 'Contact Our Team',
  secondaryTo = '/contact',
}: InquiryBannerProps) {
  return (
    <section className="ats-horizon-blush relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <BotanicalLeafMark className="absolute -bottom-8 left-4 hidden h-80 w-44 text-muted-green/25 lg:block" />
      <BotanicalLeafMark className="absolute -bottom-6 right-4 hidden h-80 w-44 -scale-x-100 text-terracotta/25 lg:block" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="ats-eyebrow justify-center text-terracotta">
            <span className="inline-block h-[1px] w-7 bg-terracotta/70" aria-hidden="true" />
            <span>{eyebrow}</span>
            <span className="inline-block h-[1px] w-7 bg-terracotta/70" aria-hidden="true" />
          </p>
          <h2 className="mt-4 font-serif text-[40px] leading-[1.08] text-warm-charcoal sm:text-[50px] lg:text-[58px]">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-sans text-[15.5px] leading-[1.75] text-warm-charcoal/80">
            {description}
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
            <Button to={primaryTo} variant="quote" size="lg">
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {secondaryLabel && secondaryTo && (
              <Button to={secondaryTo} variant="deep" size="lg">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
