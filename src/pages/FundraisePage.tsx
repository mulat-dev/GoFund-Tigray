import { Megaphone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { InterestForm } from '../components/InterestForm';

export function FundraisePage() {
  return (
    <div>
      <PageHero
        eyebrow="Community fundraising"
        title="Help more people take part."
        description="Community-led fundraising can build awareness and solidarity when it is coordinated with an eligible recipient and clear safeguards."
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
                Before starting a fundraiser
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Please contact us first. We will only authorize fundraising
                activity after the receiving partner, use of funds, collection
                method and public messaging have been agreed in writing.
              </p>
            </div>
          </div>

          <InterestForm
            idPrefix="fund"
            heading="Fundraising interest"
            messagePlaceholder="Tell us a little about your fundraising idea..."
          />
        </div>
      </section>
    </div>
  );
}
