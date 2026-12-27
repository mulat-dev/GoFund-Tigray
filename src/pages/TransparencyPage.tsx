import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Hourglass,
  Receipt,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import type { NavigateFn } from '../types';
import { PageHero } from '../components/PageHero';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

interface TransparencyPageProps {
  onNavigate: NavigateFn;
}

export function TransparencyPage({ onNavigate }: TransparencyPageProps) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].transparency;
  const pillarIcons = [Receipt, ShieldCheck, ClipboardCheck];

  return (
    <div>
      <PageHero
        eyebrow={t.eyebrow}
        badgeLabel={t.badge}
        title={t.title}
        description={t.description}
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          {/* Three Accountability Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            {t.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] ?? Receipt;
              return (
                <article
                  key={pillar.title}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md"
                >
                  <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <header>
                    <h2 className="font-headline text-headline-sm text-light-on-surface">
                      {pillar.title}
                    </h2>
                  </header>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {pillar.desc}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Disclosure & Protection Split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-wine">
                {t.discloseEyebrow}
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {t.discloseTitle}
              </h2>
              <ul className="flex flex-col gap-gutter-sm">
                {t.disclosures.map((item) => (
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
            </article>

            <article className="h-full bg-sand border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-label text-label-sm uppercase text-wine">
                  {t.protectEyebrow}
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {t.protectTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {t.protectDesc}
                </p>
              </div>

              <div
                role="region"
                aria-label="Checkout protection notice"
                className="flex items-start gap-gutter-md bg-light-surface-container-low border border-gold rounded-stitch p-gutter-md"
              >
                <Shield
                  className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-body text-title-md text-light-on-surface">
                    {t.gateTitle}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {t.gateDesc}
                  </p>
                </div>
              </div>
            </article>
          </div>

          {/* Payment Readiness Checklist */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-wine">
                  {t.stdEyebrow}
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {t.stdTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('donate')}
                className="inline-flex items-center gap-gutter-sm font-body text-label-lg text-wine hover:text-wine-dark transition-colors duration-state-change cursor-pointer"
              >
                <span>{t.stdCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-xs">
              {t.checklist.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-gutter-sm p-gutter-md rounded-stitch bg-light-surface-container-low border border-light-outline-variant"
                >
                  <Hourglass
                    className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="font-body text-body-sm text-light-on-surface">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
