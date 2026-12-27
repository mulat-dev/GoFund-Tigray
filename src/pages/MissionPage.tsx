import { PageHero } from '../components/PageHero';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

export function MissionPage() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].mission;

  return (
    <div>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[820px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-wine">
              {t.whoEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              {t.whoTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {t.whoDesc}
            </p>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              {t.doTitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {t.doDesc}
            </p>

            <h3 className="font-headline text-headline-sm text-light-on-surface pt-gutter-sm">
              {t.principlesTitle}
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {t.principles.map((p) => (
                <li
                  key={p.title}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-stitch p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <strong className="font-body text-title-md text-wine">
                    {p.title}
                  </strong>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {p.desc}
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="font-headline text-headline-sm text-light-on-surface pt-gutter-sm">
              {t.commitTitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {t.commitDesc}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
