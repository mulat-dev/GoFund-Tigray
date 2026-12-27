import { ArrowRight, Clock } from 'lucide-react';
import { DESIGN_IMAGES, type NavigateFn } from '../types';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

interface CampaignsPageProps {
  onNavigate: NavigateFn;
}

export function CampaignsPage({ onNavigate }: CampaignsPageProps) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].campaigns;

  return (
    <div>
      <PageHero
        eyebrow={t.eyebrow}
        badgeLabel={t.badge}
        title={t.title}
        description={t.subtitle}
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          {/* Urgent Appeal Banner */}
          <div className="bg-light-surface-container-low border border-gold rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-lg">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-wine">
                {t.bannerEyebrow}
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                {t.bannerTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.bannerDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('donate')}
              className="inline-flex items-center justify-center gap-gutter-sm bg-wine hover:bg-wine-dark text-light-on-primary rounded-sm px-gutter-lg py-3.5 shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
            >
              <span className="font-body text-label-lg whitespace-nowrap">
                {t.bannerCta}
              </span>
            </button>
          </div>

          {/* Active Appeals */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-wine">
                {t.listEyebrow}
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                {t.listTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {/* Active Campaign Card linking to CampaignDetail */}
              <article className="h-full bg-transparent border border-light-outline-variant rounded-stitch overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="aspect-video bg-light-surface-container overflow-hidden">
                    <ResilientImage
                      src={DESIGN_IMAGES.campaignEasternTigray}
                      alt="Terraced agricultural hills and local grain cooperative yard in Eastern Tigray"
                      className="w-full h-full object-cover"
                      fallbackLabel="Eastern Tigray agricultural corridor"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <span className="font-label text-label-md text-wine">
                        {t.card1Location}
                      </span>
                      <span className="font-label text-label-md text-wine bg-light-surface-variant px-2.5 py-0.5 rounded-full">
                        {t.card1Badge}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface text-balance">
                      {t.card1Title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {t.card1Desc}
                    </p>
                    <div className="pt-gutter-xs flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {t.card1TargetLabel}
                      </span>
                      <span className="font-body text-label-lg text-light-on-surface tabular-nums">
                        $45,000 USD
                      </span>
                    </div>
                  </div>
                </div>
                <footer className="px-gutter-lg pb-gutter-lg pt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => onNavigate('campaign-detail')}
                    className="inline-flex items-center gap-gutter-sm text-wine hover:text-wine-dark font-body text-label-lg transition-colors duration-state-change cursor-pointer"
                  >
                    <span>{t.card1Cta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </footer>
              </article>

              {/* Second Planned Campaign Card (Partner Review) */}
              <article className="h-full bg-transparent border border-light-outline-variant rounded-stitch overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="aspect-video bg-sand flex items-center justify-center p-gutter-lg">
                    <div className="flex flex-col items-center text-center gap-gutter-sm max-w-xs">
                      <div className="w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-wine">
                        <Clock className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-label text-label-md text-wine">
                        {t.card2Stage}
                      </span>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <span className="font-label text-label-md text-wine">
                        {t.card2Location}
                      </span>
                      <span className="font-label text-label-md text-light-on-surface-variant bg-light-surface-container px-2.5 py-0.5 rounded-full">
                        {t.card2Badge}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface text-balance">
                      {t.card2Title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {t.card2Desc}
                    </p>
                    <div className="pt-gutter-xs flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {t.card2StatusLabel}
                      </span>
                      <span className="font-body text-label-lg text-light-on-surface-variant">
                        {t.card2Status}
                      </span>
                    </div>
                  </div>
                </div>
                <footer className="px-gutter-lg pb-gutter-lg pt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => onNavigate('transparency')}
                    className="inline-flex items-center gap-gutter-sm text-wine hover:text-wine-dark font-body text-label-lg transition-colors duration-state-change cursor-pointer"
                  >
                    <span>{t.card2Cta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
