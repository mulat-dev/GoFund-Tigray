import { PageHero } from '../components/PageHero';
import { InterestForm } from '../components/InterestForm';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

export function ContactPage() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].contact;

  return (
    <div>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[820px] mx-auto px-gutter-md md:px-page-margin">
          <InterestForm
            idPrefix="contact"
            heading={t.heading}
            messagePlaceholder={t.placeholder}
          />
        </div>
      </section>
    </div>
  );
}
