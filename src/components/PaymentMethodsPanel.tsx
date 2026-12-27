import { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  CreditCard,
  HeartHandshake,
  Hourglass,
  Layers,
  LayoutGrid,
  Smartphone,
  Table2,
  Wallet,
} from 'lucide-react';
import type {
  ContributionFrequency,
  FeeEstimate,
  PaymentMethodDefinition,
  PaymentMethodIconKey,
} from '../data/paymentMethods';
import { formatMoney } from '../data/paymentMethods';

interface PaymentMethodsPanelProps {
  methods: PaymentMethodDefinition[];
  selectedMethod: PaymentMethodDefinition;
  onSelectMethod: (method: PaymentMethodDefinition) => void;
  frequency: ContributionFrequency;
  currency: string;
  feeEstimate: FeeEstimate;
  coverFee: boolean;
  onToggleCoverFee: (next: boolean) => void;
}

function MethodIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: PaymentMethodIconKey;
  className?: string;
}) {
  switch (icon) {
    case 'card':
      return <CreditCard className={className} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={className} aria-hidden="true" />;
    case 'bank':
      return <Building2 className={className} aria-hidden="true" />;
    case 'giving':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'phone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'gateway':
      return <Layers className={className} aria-hidden="true" />;
  }
}

export function PaymentMethodsPanel({
  methods,
  selectedMethod,
  onSelectMethod,
  frequency,
  currency,
  feeEstimate,
  coverFee,
  onToggleCoverFee,
}: PaymentMethodsPanelProps) {
  const [viewMode, setViewMode] = useState<'cards' | 'compare'>('cards');
  const isMonthlySelected = frequency === 'Monthly';

  return (
    <div className="flex flex-col gap-gutter-md">
      {/* Header row with view toggle */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-body text-label-lg text-light-on-surface">
            Choose a payment method
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Select your preferred method below to view estimated fees and
            checkout steps.
          </span>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-sm bg-light-surface-container border border-light-outline-variant shrink-0"
          role="group"
          aria-label="Payment method view"
        >
          <button
            type="button"
            onClick={() => setViewMode('cards')}
            aria-pressed={viewMode === 'cards'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm font-body text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
              viewMode === 'cards'
                ? 'bg-light-surface-container-lowest text-wine shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Cards</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('compare')}
            aria-pressed={viewMode === 'compare'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm font-body text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
              viewMode === 'compare'
                ? 'bg-light-surface-container-lowest text-wine shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Compare</span>
          </button>
        </div>
      </div>

      {/* Cards view */}
      {viewMode === 'cards' ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm"
          role="radiogroup"
          aria-label="Select a payment method"
        >
          {methods.map((method) => {
            const isSelected = method.id === selectedMethod.id;
            return (
              <button
                key={method.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectMethod(method)}
                className={`text-left rounded-stitch border p-gutter-md flex flex-col justify-between gap-gutter-sm transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine ${
                  isSelected
                    ? 'border-wine bg-light-surface-variant/65'
                    : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                }`}
              >
                <div className="flex items-start justify-between gap-gutter-sm w-full">
                  <div className="flex items-start gap-gutter-sm min-w-0">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 ${
                        isSelected
                          ? 'bg-wine text-light-on-primary'
                          : 'bg-sand text-wine'
                      }`}
                    >
                      <MethodIcon icon={method.icon} className="w-4 h-4" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-body text-title-md text-light-on-surface leading-snug">
                        {method.name}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant leading-snug">
                        {method.providerType}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-gutter-xs border-t border-light-outline-variant/70 flex flex-wrap items-center justify-between gap-x-gutter-sm gap-y-1 text-label-md font-body w-full">
                  <span className="text-light-on-surface tabular-nums">
                    {method.feeLabel}
                  </span>
                  <span className="text-light-secondary">
                    {method.readinessStatus}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        /* Side-by-side comparison table */
        <div className="overflow-x-auto border border-light-outline-variant rounded-stitch bg-light-surface-container-lowest">
          <table className="w-full text-left border-collapse min-w-[560px]">
            <thead>
              <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                <th className="py-2.5 px-3 font-body text-label-md text-light-on-surface">
                  Method
                </th>
                <th className="py-2.5 px-3 font-body text-label-md text-light-on-surface">
                  Recurring
                </th>
                <th className="py-2.5 px-3 font-body text-label-md text-light-on-surface">
                  Est. fee
                </th>
                <th className="py-2.5 px-3 font-body text-label-md text-light-on-surface">
                  Settlement
                </th>
                <th className="py-2.5 px-3 font-body text-label-md text-light-on-surface">
                  Stage
                </th>
              </tr>
            </thead>
            <tbody>
              {methods.map((method) => {
                const isSelected = method.id === selectedMethod.id;
                return (
                  <tr
                    key={method.id}
                    onClick={() => onSelectMethod(method)}
                    className={`border-b last:border-b-0 border-light-outline-variant/70 cursor-pointer transition-colors duration-state-change ${
                      isSelected
                        ? 'bg-light-surface-variant/55'
                        : 'hover:bg-light-surface-container-low'
                    }`}
                  >
                    <td className="py-3 px-3">
                      <button
                        type="button"
                        onClick={() => onSelectMethod(method)}
                        className="text-left font-body text-label-lg text-wine hover:underline cursor-pointer"
                      >
                        {method.name}
                      </button>
                    </td>
                    <td className="py-3 px-3 font-body text-body-sm text-light-on-surface-variant whitespace-nowrap">
                      {method.supportsRecurring ? 'Supported' : 'One-time'}
                    </td>
                    <td className="py-3 px-3 font-body text-body-sm text-light-on-surface tabular-nums whitespace-nowrap">
                      {method.feeLabel}
                    </td>
                    <td className="py-3 px-3 font-body text-body-sm text-light-on-surface-variant whitespace-nowrap">
                      {method.settlementWindow}
                    </td>
                    <td className="py-3 px-3 font-body text-label-md text-light-secondary whitespace-nowrap">
                      {method.readinessStatus}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Selected Payment Method Details Card */}
      <div className="bg-light-surface-container rounded-stitch p-gutter-lg flex flex-col gap-gutter-md border border-light-outline-variant/60">
        <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-wine text-light-on-primary shrink-0">
              <MethodIcon icon={selectedMethod.icon} className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                {selectedMethod.name}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {selectedMethod.providerType} · Settlement:{' '}
                {selectedMethod.settlementWindow}
              </p>
            </div>
          </div>

          <span className="font-label text-label-md text-light-secondary">
            {selectedMethod.readinessStatus}
          </span>
        </div>

        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
          {selectedMethod.summary}
        </p>

        {isMonthlySelected && !selectedMethod.supportsRecurring && (
          <div
            role="note"
            className="bg-light-surface-container-low border border-gold rounded-sm px-gutter-md py-2.5 font-body text-body-sm text-light-on-surface"
          >
            {selectedMethod.recurringNote}
          </div>
        )}

        {/* Estimated Fee Breakdown & Optional Cover Fee Toggle */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-body text-label-lg text-light-on-surface">
              Estimated fee breakdown
            </span>
            <span className="font-body text-label-md text-light-on-surface-variant">
              {selectedMethod.feeLabel}
            </span>
          </div>

          {feeEstimate.hasVariableFee ? (
            <>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant/70">
                <div className="flex flex-col">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Example gift
                  </dt>
                  <dd className="font-body text-title-md text-light-on-surface tabular-nums">
                    {formatMoney(feeEstimate.baseAmount, currency)}
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Est. processing fee
                  </dt>
                  <dd className="font-body text-title-md text-light-secondary tabular-nums">
                    {formatMoney(feeEstimate.estimatedFee, currency)}
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    Est. net to partner
                  </dt>
                  <dd className="font-body text-title-md text-wine tabular-nums">
                    {formatMoney(feeEstimate.netToPartner, currency)}
                  </dd>
                </div>
              </dl>

              <label className="flex items-start gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant/70 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={coverFee}
                  onChange={(e) => onToggleCoverFee(e.target.checked)}
                  className="mt-1 rounded-sm border-light-outline-variant text-wine focus:ring-wine cursor-pointer"
                />
                <span className="font-body text-body-sm text-light-on-surface">
                  Cover estimated processing fee (+
                  <span className="tabular-nums font-medium">
                    {formatMoney(feeEstimate.estimatedFee, currency)}
                  </span>
                  ) so 100% of your gift supports families in Tigray
                </span>
              </label>
            </>
          ) : (
            <p className="font-body text-body-sm text-light-on-surface-variant pt-gutter-xs border-t border-light-outline-variant/70">
              {selectedMethod.feeNote}
            </p>
          )}
        </div>

        {/* Checkout steps & Safeguards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-xs">
          <div className="flex flex-col gap-gutter-xs">
            <h4 className="font-body text-label-lg text-light-on-surface">
              How it works
            </h4>
            <ol className="flex flex-col gap-1.5 list-decimal pl-5 font-body text-body-sm text-light-on-surface-variant">
              {selectedMethod.checkoutSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h4 className="font-body text-label-lg text-light-on-surface">
              Donor safeguards
            </h4>
            <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
              {selectedMethod.requiredSafeguards.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Hourglass
                    className="w-3.5 h-3.5 text-light-secondary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="font-body text-body-sm text-light-on-surface-variant pt-gutter-xs border-t border-light-outline-variant/70 flex items-center gap-2">
          <CheckCircle2
            className="w-4 h-4 text-wine shrink-0"
            aria-hidden="true"
          />
          <span>
            Encrypted hosted checkout via Stripe (International) and Chapa
            (Ethiopia · ETB).
          </span>
        </p>
      </div>
    </div>
  );
}
