import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

export function FaqsPage() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].faqs;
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
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[820px] mx-auto px-gutter-md md:px-page-margin flex flex-col">
          {t.items.map((item, idx) => {
            const isOpen = openIndices.has(idx);
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={idx}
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
