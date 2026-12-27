import { Heart, Receipt, ShieldCheck } from 'lucide-react';
import { DESIGN_IMAGES, type NavigateFn } from '../types';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

interface CampaignDetailPageProps {
  onNavigate: NavigateFn;
}

export function CampaignDetailPage({ onNavigate }: CampaignDetailPageProps) {
  return (
    <div>
      <PageHero
        backLabel="Back to Campaigns"
        onBack={() => onNavigate('campaigns')}
        eyebrow="Eastern Tigray · Food Security"
        badgeLabel="Urgent appeal · Direct relief"
        title="Household Grain & Essential Food Support for Adigrat Communities"
        description="An urgent community-led appeal funding staple grain procurement and local household distribution alongside accountable humanitarian partners."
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
                Eastern Tigray agricultural corridor.
              </figcaption>
            </figure>

            {/* Needs & Scope */}
            <article className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-wine">
                The need &amp; approach
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                Direct staple support coordinated with local capacity.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Households across Eastern Tigray face acute food gaps and rising
                staple prices. This appeal directs contributions toward vetted
                implementing partners with established grain procurement and
                community distribution networks.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Priority will be given to female-headed households, elderly
                residents, and families with young children, using transparent
                selection criteria documented by the implementing partner.
              </p>
            </article>

            {/* Planned Budget Allocation */}
            <section
              id="accountability"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  Intended use of funds
                </h3>
                <span className="font-label text-label-md text-wine bg-light-surface-variant px-2.5 py-1 rounded-full">
                  Budget allocation
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Allocations are tracked alongside partner agreements, settlement
                statements, and payment-provider fee schedules.
              </p>

              <div className="flex flex-col gap-gutter-md pt-gutter-xs">
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-title-md text-light-on-surface">
                      Staple grain &amp; pulses procurement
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
                    Teff, sorghum, wheat flour, and cooking oil sourced through
                    verified regional suppliers.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-title-md text-light-on-surface">
                      Local storage &amp; last-mile distribution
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
                    Transport, cooperative warehousing, and community
                    distribution staffing.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-title-md text-light-on-surface">
                      Payment fees &amp; independent verification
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
                    Hosted checkout processing, currency settlement, and
                    third-party audit reconciliation.
                  </p>
                </div>
              </div>
            </section>

            {/* Reporting & Verification Commitments */}
            <section id="reporting" className="flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-wine">
                How results will be reported
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                Evidence before numbers.
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-wine">
                    <Receipt className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h4 className="font-headline text-headline-sm text-light-on-surface">
                    Reconciled transfers
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Every batch transfer to the implementing partner will be
                    matched to bank settlement records and procurement receipts.
                  </p>
                </article>

                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-wine">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h4 className="font-headline text-headline-sm text-light-on-surface">
                    Safeguarded reach
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Household reach will be published in safe aggregated totals,
                    protecting beneficiary identities and sensitive locations.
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
                  Campaign target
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
                  Verified totals will update as confirmed webhook receipts are
                  reconciled.
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-gutter-sm py-gutter-md border-y border-light-outline-variant">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Target region
                  </dt>
                  <dd className="font-body text-label-lg text-light-on-surface">
                    Adigrat, Eastern Tigray
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Priority need
                  </dt>
                  <dd className="font-body text-label-lg text-wine">
                    Emergency staple grain
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Target reach
                  </dt>
                  <dd className="font-body text-label-lg text-light-on-surface tabular-nums">
                    ~350 households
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
                    Donate to this campaign
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm bg-cream hover:bg-sand text-wine border border-light-outline-variant rounded-sm px-gutter-lg py-3 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
                >
                  <span className="font-body text-label-lg">
                    Discuss a partnership
                  </span>
                </button>
              </div>

              <p className="font-body text-body-sm text-light-on-surface-variant text-center">
                Processed securely via Stripe (International) and Chapa
                (Ethiopia · ETB).
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
