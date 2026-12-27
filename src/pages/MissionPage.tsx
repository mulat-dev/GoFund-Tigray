import { PageHero } from '../components/PageHero';

export function MissionPage() {
  return (
    <div>
      <PageHero
        eyebrow="Our mission"
        title="Care, dignity and accountability."
        description="GoFund Tigray connects urgent global and local generosity directly with humanitarian relief serving communities facing severe food insecurity."
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[820px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-wine">
              Who we are
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              A digital initiative with a clear purpose.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Families across Tigray face an urgent food security crisis. GoFund
              Tigray brings diaspora and local supporters together with
              accountable delivery partners so help reaches households quickly
              and transparently.
            </p>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              What we do
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We provide a direct, secure space where people can support urgent
              food-relief campaigns through international and local payment
              channels, and follow transparent reporting from partner teams on
              the ground.
            </p>

            <h3 className="font-headline text-headline-sm text-light-on-surface pt-gutter-sm">
              Our principles
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <li className="bg-light-surface-container-low border border-light-outline-variant rounded-stitch p-gutter-md flex flex-col gap-gutter-xs">
                <strong className="font-body text-title-md text-wine">
                  Human dignity
                </strong>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  People are never reduced to a fundraising image or statistic.
                </span>
              </li>
              <li className="bg-light-surface-container-low border border-light-outline-variant rounded-stitch p-gutter-md flex flex-col gap-gutter-xs">
                <strong className="font-body text-title-md text-wine">
                  Accountability
                </strong>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Contributions and programme spending must be traceable.
                </span>
              </li>
              <li className="bg-light-surface-container-low border border-light-outline-variant rounded-stitch p-gutter-md flex flex-col gap-gutter-xs">
                <strong className="font-body text-title-md text-wine">
                  Partnership
                </strong>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Work with qualified organizations that have local capacity.
                </span>
              </li>
              <li className="bg-light-surface-container-low border border-light-outline-variant rounded-stitch p-gutter-md flex flex-col gap-gutter-xs">
                <strong className="font-body text-title-md text-wine">
                  Honesty
                </strong>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Clearly distinguish verified information from estimates or
                  plans.
                </span>
              </li>
            </ul>

            <h3 className="font-headline text-headline-sm text-light-on-surface pt-gutter-sm">
              Our commitment
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Every campaign is structured around accountable partner delivery,
              encrypted hosted checkout, and open financial reconciliation so
              supporters can see how their generosity supports families in
              Tigray.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
