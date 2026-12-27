import { ArrowRight, Clock } from 'lucide-react';
import { DESIGN_IMAGES, type NavigateFn } from '../types';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

interface CampaignsPageProps {
  onNavigate: NavigateFn;
}

export function CampaignsPage({ onNavigate }: CampaignsPageProps) {
  return (
    <div>
      <PageHero
        eyebrow="Campaigns"
        badgeLabel="Urgent Relief · Transparent Reporting"
        title="Focused support, clear purpose."
        description="Every appeal explains the communities supported, the funding target, the intended use of funds, and how results are reported."
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          {/* Urgent Appeal Banner */}
          <div className="bg-light-surface-container-low border border-gold rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-lg">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-wine">
                Urgent response
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                Every contribution directs food relief to families in need.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Each campaign outlines the location and needs being addressed,
                the funding target, the intended use of funds, and how
                deliveries and receipts are published.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('donate')}
              className="inline-flex items-center justify-center gap-gutter-sm bg-wine hover:bg-wine-dark text-light-on-primary rounded-sm px-gutter-lg py-3.5 shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
            >
              <span className="font-body text-label-lg whitespace-nowrap">
                Donate now
              </span>
            </button>
          </div>

          {/* Active Appeals */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-wine">
                Active appeals
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                Current food security relief priorities.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {/* Active Blueprint Card linking to CampaignDetail */}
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
                        Adigrat, Eastern Tigray
                      </span>
                      <span className="font-label text-label-md text-wine bg-light-surface-variant px-2.5 py-0.5 rounded-full">
                        Urgent appeal
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface text-balance">
                      Household Grain &amp; Essential Food Support for Adigrat
                      Communities
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      Emergency appeal for staple grain procurement and local
                      distribution alongside accountable implementing partners.
                    </p>
                    <div className="pt-gutter-xs flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Campaign target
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
                    <span>View campaign &amp; donate</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </footer>
              </article>

              {/* Second Planned Blueprint Card (Partner Review) */}
              <article className="h-full bg-transparent border border-light-outline-variant rounded-stitch overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="aspect-video bg-sand flex items-center justify-center p-gutter-lg">
                    <div className="flex flex-col items-center text-center gap-gutter-sm max-w-xs">
                      <div className="w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-wine">
                        <Clock className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-label text-label-md text-wine">
                        Needs assessment stage
                      </span>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <span className="font-label text-label-md text-wine">
                        Mekelle &amp; Central Tigray
                      </span>
                      <span className="font-label text-label-md text-light-on-surface-variant bg-light-surface-container px-2.5 py-0.5 rounded-full">
                        Scoping
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface text-balance">
                      Maternal &amp; Child Nutrition Kits
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      Evaluating local clinic partnerships to deliver fortified
                      nutrition supplements and clean-water essentials.
                    </p>
                    <div className="pt-gutter-xs flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant">
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Status
                      </span>
                      <span className="font-body text-label-lg text-light-on-surface-variant">
                        Awaiting partner verification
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
                    <span>Review verification criteria</span>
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
