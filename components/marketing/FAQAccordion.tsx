'use client';

import { useState } from 'react';
import { FAQ } from '@/data/types';

export interface FAQAccordionProps {
  faqs: FAQ[];
  title?: string;
  description?: string;
  className?: string;
}

const FAQAccordion = ({
  faqs,
  title = 'Frequently Asked Questions',
  description,
  className = '',
}: FAQAccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Filter only active FAQs
  const activeFAQs = faqs.filter((faq) => faq.isActive);

  if (activeFAQs.length === 0) {
    return null;
  }

  return (
    <section className={`bg-[var(--color-bg-primary)] ${className}`}>
      <div className="max-w-4xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)]">
        {/* Header */}
        {(title || description) && (
          <div className="mb-12 text-center">
            {title && (
              <h2 className="text-[var(--text-5xl)] font-display text-[var(--color-text-primary)] mb-4">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-[var(--text-lg)] text-[var(--color-text-secondary)]">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Accordion */}
        <div className="space-y-4">
          {activeFAQs.map((faq, index) => (
            <div
              key={faq.id}
              className="bg-white rounded-sm border border-[var(--color-text-secondary)]/20 overflow-hidden transition-all duration-[var(--dur-base)]"
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[var(--color-bg-secondary)] transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="text-[var(--text-lg)] font-display text-[var(--color-text-primary)]">
                  {faq.question}
                </span>
                <svg
                  className={`w-6 h-6 text-[var(--color-brand-primary)] flex-shrink-0 transition-transform duration-[var(--dur-base)] ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-[var(--dur-base)] ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-4 text-[var(--text-base)] text-[var(--color-text-secondary)]">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

FAQAccordion.displayName = 'FAQAccordion';

export default FAQAccordion;
