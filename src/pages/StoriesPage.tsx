import { ArrowRight, BookOpen } from 'lucide-react';
import type { NavigateFn } from '../types';
import { PageHero } from '../components/PageHero';

interface StoriesPageProps {
  onNavigate: NavigateFn;
}

export function StoriesPage({ onNavigate }: StoriesPageProps) {
  return (
    <div>
      <PageHero
        eyebrow="Stories and updates"
        title="Listen, learn and share responsibly."
        description="Updates should reflect the voices and realities of communities, with consent, context and respect."
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[820px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <div
            role="region"
            aria-label="Stories safeguarding notice"
            className="flex items-start gap-gutter-md bg-light-surface-container-low border border-gold rounded-stitch p-gutter-lg md:p-gutter-xl"
          >
            <BookOpen
              className="w-5 h-5 text-light-secondary shrink-0 mt-1"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Field stories will appear here
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                We will publish verified partner updates, programme milestones
                and community perspectives. Images and personal stories will
                only be used with informed consent and appropriate safeguarding.
              </p>
              <div className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('transparency')}
                  className="inline-flex items-center gap-gutter-sm font-body text-label-lg text-wine hover:text-wine-dark transition-colors duration-state-change cursor-pointer"
                >
                  <span>Read our safeguarding commitments</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
