import { BarChart3, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

export function ImpactPage() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].impact;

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
            aria-label="Impact reporting status"
            className="flex items-start gap-gutter-md bg-light-surface-container-low border border-gold rounded-stitch p-gutter-lg"
          >
            <BarChart3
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

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              {t.listTitle}
            </h3>
            <ul className="flex flex-col gap-gutter-sm">
              {t.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-gutter-sm font-body text-body-md text-light-on-surface-variant"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-wine shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
