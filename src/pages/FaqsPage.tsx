import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { PageHero } from '../components/PageHero';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does GoFund Tigray operate?',
    answer:
      'GoFund Tigray connects urgent global and local solidarity directly with accountable humanitarian delivery partners working alongside households facing food insecurity in Tigray.',
  },
  {
    question: 'How can I donate?',
    answer:
      'Supporters worldwide can give via Visa and Mastercard in USD through Chapa (or USD, GBP, EUR, CAD, Apple Pay, and Google Pay via Stripe). Supporters in Ethiopia can give in ETB via Telebirr, CBE Birr, M-Pesa, and local banks through Chapa.',
  },
  {
    question: 'Is my payment information safe?',
    answer:
      'Yes. Card numbers, bank details, and mobile wallet PINs are never entered on this site. All contributions are completed directly on encrypted Stripe or Chapa hosted checkout pages.',
  },
  {
    question: 'How do you show where donations go?',
    answer:
      'We publish reconciled financial reports, payment processing fees, partner transfers, programme expenditure, and verified distribution updates using safe household aggregation.',
  },
  {
    question: 'Who distributes the food assistance?',
    answer:
      'Verified humanitarian organizations and local implementing partners with established grain procurement and community distribution networks deliver assistance directly.',
  },
];

export function FaqsPage() {
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set([0])
  );

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div>
      <PageHero
        eyebrow="Frequently asked questions"
        title="Clear answers build trust."
        description="Everything you need to know about donating safely and how support reaches families in Tigray."
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[820px] mx-auto px-gutter-md md:px-page-margin flex flex-col">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.has(idx);
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className="border-b border-light-outline-variant py-gutter-lg"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between gap-gutter-md text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
                >
                  <span className="font-body text-title-md text-light-on-surface">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <Minus
                      className="w-5 h-5 text-wine shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Plus
                      className="w-5 h-5 text-wine shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
                {isOpen && (
                  <p
                    id={panelId}
                    className="pt-gutter-sm font-body text-body-md text-light-on-surface-variant text-pretty"
                  >
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
