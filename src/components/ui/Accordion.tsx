import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ProductFaq } from '../../data/product';

interface AccordionProps {
  items: ProductFaq[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-warm-charcoal/15 border-y border-warm-charcoal/15">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-trigger-${idx}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-deep-botanical"
              >
                <span className="font-serif text-[23px] font-medium leading-snug text-warm-charcoal transition-colors group-hover:text-terracotta sm:text-[26px]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-muted-green transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-terracotta' : ''
                  }`}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6"
            >
              <p className="max-w-3xl font-sans text-[15px] leading-[1.75] text-warm-charcoal/80">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
