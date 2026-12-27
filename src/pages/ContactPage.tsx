import { PageHero } from '../components/PageHero';
import { InterestForm } from '../components/InterestForm';

export function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Let's build this responsibly."
        description="We are interested in hearing from humanitarian organizations, potential partners, volunteers and supporters."
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[820px] mx-auto px-gutter-md md:px-page-margin">
          <InterestForm
            idPrefix="contact"
            heading="General inquiry"
            messagePlaceholder="Tell us a little about your inquiry..."
          />
        </div>
      </section>
    </div>
  );
}
