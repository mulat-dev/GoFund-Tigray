import { Megaphone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { InterestForm } from '../components/InterestForm';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

export function FundraisePage() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].fundraise;

  return (
    <div>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[820px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <div
            role="region"
            aria-label="Fundraising authorization notice"
            className="flex items-start gap-gutter-md bg-light-surface-container-low border border-gold rounded-stitch p-gutter-lg"
          >
            <Megaphone
              className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                {t.noticeTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.noticeDesc}
              </p>
            </div>
          </div>

          <InterestForm
            idPrefix="fund"
            heading={t.heading}
            messagePlaceholder={t.placeholder}
          />
        </div>
      </section>
    </div>
  );
}
