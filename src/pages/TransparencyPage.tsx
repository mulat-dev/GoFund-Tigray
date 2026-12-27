import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Hourglass,
  Receipt,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import type { NavigateFn } from '../types';
import { PageHero } from '../components/PageHero';

interface TransparencyPageProps {
  onNavigate: NavigateFn;
}

const DISCLOSURES = [
  'Legal name and registration information of the receiving organization.',
  'Fundraising purpose, target, duration and any restrictions.',
  'Payment processing and currency conversion fees.',
  'Amounts received, transferred, spent and remaining.',
  'Programme progress and independently reviewable reports.',
];

const CHECKLIST_ITEMS = [
  'Identify and verify the legal recipient organization.',
  'Obtain written agreement defining roles, custody of funds, fees, refunds and reporting.',
  'Confirm the organization is permitted to solicit and receive intended donations.',
  'Implement hosted checkout, reconciliation, audit logs, and legal sign-off before enabling payment buttons.',
];

export function TransparencyPage({ onNavigate }: TransparencyPageProps) {
  return (
    <div>
      <PageHero
        eyebrow="Transparency"
        badgeLabel="Open accountability & reporting"
        title="Every contribution should be accountable."
        description="Clear financial records, verified partner reporting, and encrypted hosted checkout protect every supporter and every household."
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          {/* Three Accountability Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                <Receipt className="w-5 h-5" aria-hidden="true" />
              </div>
              <header>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Financial records
                </h2>
              </header>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Reconcile payment-provider records, fees, receipts and partner
                transfers.
              </p>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <header>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Partner verification
                </h2>
              </header>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Confirm registration, authority, bank ownership and programme
                capacity.
              </p>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <header>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Distribution evidence
                </h2>
              </header>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Publish partner reports and supporting evidence while protecting
                beneficiaries.
              </p>
            </article>
          </div>

          {/* Disclosure & Protection Split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-wine">
                Public reporting
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                What we intend to disclose
              </h2>
              <ul className="flex flex-col gap-gutter-sm">
                {DISCLOSURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-gutter-sm font-body text-body-md text-light-on-surface-variant"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-wine shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="h-full bg-sand border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-label text-label-sm uppercase text-wine">
                  Privacy &amp; safeguarding
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  What we will protect
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Donor payment credentials, sensitive beneficiary details,
                  exact locations that could put people at risk, and personal
                  information shared without consent.
                </p>
              </div>

              <div
                role="region"
                aria-label="Checkout protection notice"
                className="flex items-start gap-gutter-md bg-light-surface-container-low border border-gold rounded-stitch p-gutter-md"
              >
                <Shield
                  className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-body text-title-md text-light-on-surface">
                    Encrypted hosted checkout
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    Card numbers, bank credentials, and mobile wallet PINs are
                    entered exclusively on Stripe and Chapa hosted checkout
                    pages—never stored on GoFund Tigray.
                  </p>
                </div>
              </div>
            </article>
          </div>

          {/* Payment Readiness Checklist */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-wine">
                  Governance standards
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Accountability &amp; verification standards
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('donate')}
                className="inline-flex items-center gap-gutter-sm font-body text-label-lg text-wine hover:text-wine-dark transition-colors duration-state-change cursor-pointer"
              >
                <span>Go to donate page</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-xs">
              {CHECKLIST_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-gutter-sm p-gutter-md rounded-stitch bg-light-surface-container-low border border-light-outline-variant"
                >
                  <Hourglass
                    className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="font-body text-body-sm text-light-on-surface">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
