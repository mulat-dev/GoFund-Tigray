import { Heart, Receipt, ShieldCheck } from 'lucide-react';
import { DESIGN_IMAGES, type NavigateFn } from '../types';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

interface CampaignDetailPageProps {
  onNavigate: NavigateFn;
}

export function CampaignDetailPage({ onNavigate }: CampaignDetailPageProps) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].campaignDetail;

  return (
    <div>
      <PageHero
        backLabel={t.backLabel}
        onBack={() => onNavigate('campaigns')}
        eyebrow={t.eyebrow}
        badgeLabel={t.badge}
        title={t.title}
        description={t.description}
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Narrative, Budget Plan, & Reporting */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            <figure className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <ResilientImage
                src={DESIGN_IMAGES.campaignEasternTigray}
                alt="Terraced agricultural hills and local grain cooperative yard in Eastern Tigray"
                className="w-full aspect-video object-cover"
                fallbackLabel="Eastern Tigray agricultural corridor"
              />
              <figcaption className="px-gutter-md py-3 bg-light-surface-container-low border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-variant">
                {t.caption}
              </figcaption>
            </figure>

            {/* Needs & Scope */}
            <article className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-wine">
                {t.needEyebrow}
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                {t.needTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.needP1}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {t.needP2}
              </p>
            </article>

            {/* Planned Budget Allocation */}
            <section
              id="accountability"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {t.budgetTitle}
                </h3>
                <span className="font-label text-label-md text-wine bg-light-surface-variant px-2.5 py-1 rounded-full">
                  {t.budgetBadge}
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {t.budgetDesc}
              </p>

              <div className="flex flex-col gap-gutter-md pt-gutter-xs">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-title-md text-light-on-surface">
                      {t.b1Title}
                    </span>
                    <span className="font-body text-label-lg text-wine tabular-nums">
                      82%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full bg-wine rounded-full"
                      style={{ width: '82%' }}
                    />
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {t.b1Desc}
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-title-md text-light-on-surface">
                      {t.b2Title}
                    </span>
                    <span className="font-body text-label-lg text-wine tabular-nums">
                      11%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full bg-gold rounded-full"
                      style={{ width: '11%' }}
                    />
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {t.b2Desc}
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-title-md text-light-on-surface">
                      {t.b3Title}
                    </span>
                    <span className="font-body text-label-lg text-wine tabular-nums">
                      7%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full bg-light-secondary rounded-full"
                      style={{ width: '7%' }}
                    />
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {t.b3Desc}
                  </p>
                </div>
              </div>
            </section>

            {/* Reporting & Verification Commitments */}
            <section id="reporting" className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-wine">
                {t.reportEyebrow}
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                {t.reportTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-wine">
                    <Receipt className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h4 className="font-headline text-headline-sm text-light-on-surface">
                    {t.r1Title}
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {t.r1Desc}
                  </p>
                </article>

                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-wine">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h4 className="font-headline text-headline-sm text-light-on-surface">
                    {t.r2Title}
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {t.r2Desc}
                  </p>
                </article>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Campaign Action Card */}
          <aside
            id="donation-status"
            className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-gutter-md"
          >
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-wine">
                  {t.targetLabel}
                </span>
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                    $45,000 USD
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                  <div className="h-full bg-wine rounded-full w-0" />
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant pt-gutter-xs">
                  {t.targetNote}
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-gutter-sm py-gutter-md border-y border-light-outline-variant">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    {t.metaRegion}
                  </dt>
                  <dd className="font-body text-label-lg text-light-on-surface">
                    {t.metaRegionVal}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    {t.metaPriority}
                  </dt>
                  <dd className="font-body text-label-lg text-wine">
                    {t.metaPriorityVal}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    {t.metaReach}
                  </dt>
                  <dd className="font-body text-label-lg text-light-on-surface tabular-nums">
                    {t.metaReachVal}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('donate')}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm bg-wine hover:bg-wine-dark text-light-on-primary rounded-sm px-gutter-lg py-3.5 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                  <span className="font-body text-label-lg">
                    {t.donateCta}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm bg-cream hover:bg-sand text-wine border border-light-outline-variant rounded-sm px-gutter-lg py-3 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
                >
                  <span className="font-body text-label-lg">
                    {t.partnerCta}
                  </span>
                </button>
              </div>

              <p className="font-body text-body-sm text-light-on-surface-variant text-center">
                {t.footerNote}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
