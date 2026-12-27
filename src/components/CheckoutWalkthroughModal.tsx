import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import type {
  ContributionFrequency,
  FeeEstimate,
  PaymentMethodDefinition,
} from '../data/paymentMethods';
import { formatMoney } from '../data/paymentMethods';

interface CheckoutWalkthroughModalProps {
  open: boolean;
  onClose: () => void;
  method: PaymentMethodDefinition;
  currency: string;
  frequency: ContributionFrequency;
  feeEstimate: FeeEstimate;
  coverFee: boolean;
}

const STEPS = [
  '1. Confirm selection',
  '2. Secure hosted checkout',
  '3. Receipt overview',
];

export function CheckoutWalkthroughModal({
  open,
  onClose,
  method,
  currency,
  frequency,
  feeEstimate,
  coverFee,
}: CheckoutWalkthroughModalProps) {
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    if (open) {
      setStep(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-ink-dark/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="walkthrough-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-xl bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-wine-dark text-light-on-primary px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm uppercase text-gold-light">
              Checkout overview
            </span>
            <h2
              id="walkthrough-title"
              className="font-headline text-headline-sm text-light-on-primary"
            >
              {method.name} checkout steps
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm text-light-on-primary hover:bg-wine transition-colors duration-state-change cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="bg-sand/70 border-b border-light-outline-variant px-gutter-lg py-2.5 flex flex-wrap items-center gap-x-gutter-md gap-y-1">
          {STEPS.map((label, idx) => {
            const active = idx === step;
            const completed = idx < step;
            return (
              <span
                key={label}
                className={`font-body text-label-md whitespace-nowrap ${
                  active
                    ? 'text-wine'
                    : completed
                      ? 'text-light-on-surface'
                      : 'text-light-on-surface-variant'
                }`}
              >
                {label}
              </span>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-md">
          <div
            role="note"
            className="flex items-start gap-gutter-sm bg-light-surface-container-low border border-gold rounded-sm p-gutter-md"
          >
            <ShieldCheck
              className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Preview only. No card, bank, or mobile-wallet details are asked
              for, and no money is charged or recorded.
            </p>
          </div>

          {step === 0 && (
            <div className="flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Before redirecting a supporter to a payment provider, the
                platform displays the verified receiving organization, selected
                rail, and estimated fee breakdown.
              </p>

              <dl className="bg-light-surface-container rounded-stitch p-gutter-md flex flex-col gap-gutter-sm border border-light-outline-variant/60">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Selected campaign
                  </dt>
                  <dd className="font-body text-label-md text-light-on-surface text-right">
                    Adigrat Household Grain Support
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Provider channel
                  </dt>
                  <dd className="font-body text-label-md text-wine">
                    {method.readinessStatus}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Payment method
                  </dt>
                  <dd className="font-body text-label-md text-light-on-surface">
                    {method.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Frequency
                  </dt>
                  <dd className="font-body text-label-md text-light-on-surface">
                    {frequency}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
                  <dt className="font-body text-label-lg text-light-on-surface">
                    Illustrative total
                  </dt>
                  <dd className="font-body text-label-lg text-wine tabular-nums">
                    {formatMoney(feeEstimate.totalCharge, currency)}
                  </dd>
                </div>
                {feeEstimate.hasVariableFee && (
                  <div className="flex items-center justify-between gap-gutter-sm text-body-sm">
                    <dt className="text-light-on-surface-variant">
                      Est. fee ({coverFee ? 'covered' : 'deducted'}) / net
                    </dt>
                    <dd className="text-light-on-surface tabular-nums">
                      {formatMoney(feeEstimate.estimatedFee, currency)} /{' '}
                      {formatMoney(feeEstimate.netToPartner, currency)}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-gutter-md">
              <div className="rounded-stitch border border-dashed border-light-outline bg-cream p-gutter-lg flex flex-col items-center text-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-sand text-wine">
                  <Lock className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  Hosted {method.providerType}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
                  This step hands off directly to the provider&apos;s encrypted
                  hosted checkout page or official banking instructions. GoFund
                  Tigray never collects raw card numbers, CVVs, or wallet PINs.
                </p>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-body text-label-lg text-light-on-surface">
                  Safeguards enforced at this step
                </h4>
                <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                  {method.requiredSafeguards.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-wine shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-gutter-md">
              <div className="rounded-stitch border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-xs border-b border-light-outline-variant">
                  <span className="font-body text-title-md text-light-on-surface">
                    Sample receipt layout
                  </span>
                  <span className="font-label text-label-md text-light-secondary">
                    Preview only · $0 charged
                  </span>
                </div>

                <dl className="flex flex-col gap-1.5 font-body text-body-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <dt className="text-light-on-surface-variant">Status</dt>
                    <dd className="text-light-on-surface">
                      Simulated — no transaction created
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <dt className="text-light-on-surface-variant">Rail</dt>
                    <dd className="text-light-on-surface">{method.name}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <dt className="text-light-on-surface-variant">
                      Example contribution
                    </dt>
                    <dd className="text-light-on-surface tabular-nums">
                      {formatMoney(feeEstimate.baseAmount, currency)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <dt className="text-light-on-surface-variant">
                      Expected settlement
                    </dt>
                    <dd className="text-light-on-surface">
                      {method.settlementWindow}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <dt className="text-light-on-surface-variant">
                      Public ledger entry
                    </dt>
                    <dd className="text-light-on-surface">
                      Aggregated anonymously by reporting period
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="border-t border-light-outline-variant bg-cream px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-sm">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center gap-1.5 text-wine hover:text-wine-dark font-body text-label-lg cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="text-light-on-surface-variant hover:text-light-on-surface font-body text-label-lg cursor-pointer"
            >
              Close preview
            </button>
          )}

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="inline-flex items-center gap-1.5 bg-wine hover:bg-wine-dark text-light-on-primary rounded-sm px-gutter-md py-2.5 font-body text-label-lg transition-colors duration-state-change cursor-pointer"
            >
              <span>Next step</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 bg-wine hover:bg-wine-dark text-light-on-primary rounded-sm px-gutter-md py-2.5 font-body text-label-lg transition-colors duration-state-change cursor-pointer"
            >
              <span>Done</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
