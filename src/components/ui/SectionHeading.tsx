import { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  action?: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  action,
  as = 'h2',
  className = '',
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isCenter = align === 'center';
  const titleColor = tone === 'light' ? 'text-offwhite' : 'text-warm-charcoal';
  const descColor = tone === 'light' ? 'text-offwhite/85' : 'text-warm-charcoal/75';
  const eyebrowColor = tone === 'light' ? 'text-pale-cream' : 'text-terracotta';
  const lineColor = tone === 'light' ? 'bg-pale-cream/70' : 'bg-terracotta/70';

  const headingSize =
    as === 'h1'
      ? 'text-hero-mobile sm:text-hero-tablet lg:text-hero-desktop'
      : as === 'h2'
        ? 'text-section-mobile lg:text-section-desktop'
        : 'text-[28px] lg:text-secondary';

  return (
    <div
      className={`flex flex-col gap-5 ${
        action ? 'md:flex-row md:items-end md:justify-between' : ''
      } ${isCenter ? 'items-center text-center' : 'items-start text-left'} ${className}`}
    >
      <div className={isCenter ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <p className={`ats-eyebrow mb-4 ${eyebrowColor}`}>
            <span className={`inline-block h-[1px] w-7 ${lineColor}`} aria-hidden="true" />
            <span>{eyebrow}</span>
            {isCenter && (
              <span className={`inline-block h-[1px] w-7 ${lineColor}`} aria-hidden="true" />
            )}
          </p>
        )}
        <HeadingTag className={`font-serif ${headingSize} ${titleColor}`}>
          {title}
        </HeadingTag>
        {description && (
          <p
            className={`mt-5 font-sans text-[15.5px] leading-[1.75] sm:text-[16px] ${descColor}`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0 pt-1">{action}</div>}
    </div>
  );
}
