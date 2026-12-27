import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  badgeLabel?: string;
  backLabel?: string;
  onBack?: () => void;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  badgeLabel,
  backLabel,
  onBack,
  children,
}: PageHeroProps) {
  return (
    <section className="bg-wine-dark text-light-on-primary py-section">
      <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin flex flex-col items-start gap-gutter-md">
        {backLabel && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-gutter-xs font-body text-label-md text-gold-light hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </button>
        )}

        <div
          className={`flex flex-wrap items-center gap-gutter-md ${backLabel ? 'pt-gutter-xs' : ''}`}
        >
          <span className="font-label text-label-sm uppercase text-gold-light">
            {eyebrow}
          </span>
          {badgeLabel && <StatusBadge label={badgeLabel} variant="hero" />}
        </div>

        <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-primary max-w-3xl text-balance">
          {title}
        </h1>

        <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
          {description}
        </p>

        {children}
      </div>
    </section>
  );
}
