import { PageHero } from '../components/PageHero';
import { InterestForm } from '../components/InterestForm';

export function VolunteerPage() {
  return (
    <div>
      <PageHero
        eyebrow="Volunteer"
        title="Bring your skills. Strengthen the effort."
        description="We welcome interest from people who can contribute time, professional skills or community connections."
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[820px] mx-auto px-gutter-md md:px-page-margin">
          <InterestForm
            idPrefix="vol"
            heading="Volunteer interest"
            messagePlaceholder="Tell us a little about your interest..."
          />
        </div>
      </section>
    </div>
  );
}
