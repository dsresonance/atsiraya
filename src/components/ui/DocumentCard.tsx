import { ArrowRight, FileText } from 'lucide-react';
import { QualityDocument } from '../../data/documents';
import { Button } from './Button';

interface DocumentCardProps {
  document: QualityDocument;
  compact?: boolean;
}

export function DocumentCard({ document, compact = false }: DocumentCardProps) {
  const queryParams = new URLSearchParams({
    inquiry: document.inquiryType,
    doc: document.code,
  }).toString();

  return (
    <article className="group flex h-full flex-col justify-between border-t border-warm-charcoal/20 pb-4 pt-7 transition-colors duration-200 hover:border-terracotta">
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-deep-botanical">
            <FileText className="h-4 w-4 text-muted-green" strokeWidth={1.6} aria-hidden="true" />
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-muted-green">
              {document.code}
            </span>
          </div>
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
            {document.availabilityLabel}
          </span>
        </div>

        <h3 className="mt-4 font-serif text-[28px] font-medium leading-tight text-warm-charcoal transition-colors group-hover:text-deep-botanical">
          {document.title}
        </h3>
        <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-warm-charcoal/75">
          {document.description}
        </p>

        {!compact && (
          <ul className="mt-5 space-y-2 pt-2">
            {document.keyDetails.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2.5 font-sans text-[13.5px] leading-[1.6] text-warm-charcoal/80"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta/80"
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-7">
        <Button to={`/contact?${queryParams}`} variant="outline" size="sm">
          <span>Request {document.code}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}
