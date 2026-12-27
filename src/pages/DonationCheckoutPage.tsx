import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  Globe,
  Info,
  Loader2,
  Lock,
  MapPin,
  X,
} from 'lucide-react';
import type { NavigateFn } from '../types';
import type { LivePaymentConfig, ProviderMode } from '../hooks/usePaymentConfig';
import { PageHero } from '../components/PageHero';
import { PaymentMethodsPanel } from '../components/PaymentMethodsPanel';
import { CheckoutWalkthroughModal } from '../components/CheckoutWalkthroughModal';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';
import {
  REGION_CURRENCIES,
  REGION_PRESETS,
  calculateFeeEstimate,
  formatMoney,
  getMethodsForRegion,
  type ContributionFrequency,
  type DonorRegion,
  type PaymentMethodDefinition,
  type PaymentMethodId,
} from '../data/paymentMethods';

interface DonationCheckoutPageProps {
  onNavigate: NavigateFn;
  paymentConfig?: LivePaymentConfig;
  configLoading?: boolean;
}

const FALLBACK_CONFIG: LivePaymentConfig = {
  stripe: {
    configured: false,
    webhookConfigured: false,
    mode: 'unconfigured',
    currencies: ['USD', 'GBP', 'EUR', 'CAD'],
  },
  chapa: {
    configured: false,
    webhookConfigured: false,
    mode: 'unconfigured',
    currencies: ['ETB'],
  },
};

type GatewayKey = 'stripe' | 'chapa';

interface ReturnBannerState {
  status: 'success' | 'cancelled';
  provider: string;
}

interface HandoffState {
  provider: GatewayKey;
  url: string;
  mode: ProviderMode;
  totalAmount: number;
  currency: string;
}

function getGatewayForMethod(
  methodId: PaymentMethodId,
  currency: string,
  paymentConfig: LivePaymentConfig
): GatewayKey | null {
  if (methodId === 'intl-card') {
    if (currency === 'USD') {
      // Single-account convenience: prefer Chapa for USD when configured,
      // or when neither is configured yet (so one Chapa key unlocks both ETB + USD).
      if (paymentConfig.chapa.configured) return 'chapa';
      if (paymentConfig.stripe.configured) return 'stripe';
      return 'chapa';
    }
    return 'stripe';
  }
  if (methodId === 'intl-wallet') return 'stripe';
  if (
    methodId === 'et-telebirr' ||
    methodId === 'et-mobile-wallets' ||
    methodId === 'et-gateway'
  ) {
    return 'chapa';
  }
  return null;
}

function isAllowedClientCheckoutUrl(rawUrl: string, provider: GatewayKey): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const allowedHosts =
      provider === 'stripe' ? ['stripe.com'] : ['chapa.co', 'chapa.global'];
    return allowedHosts.some(
      (host) => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`)
    );
  } catch {
    return false;
  }
}

function parseReturnBannerFromHash(): ReturnBannerState | null {
  if (typeof window === 'undefined') return null;
  const queryIndex = window.location.hash.indexOf('?');
  if (queryIndex === -1) return null;
  const params = new URLSearchParams(window.location.hash.slice(queryIndex + 1));
  const payment = params.get('payment');
  if (payment !== 'success' && payment !== 'cancelled') return null;
  const provider = params.get('provider') ?? 'payment';
  return { status: payment, provider };
}

function formatModeLabel(
  mode: ProviderMode,
  labels: { modeLive: string; modeTest: string }
): string {
  if (mode === 'live') return labels.modeLive;
  if (mode === 'test') return labels.modeTest;
  return 'Not configured';
}

export function DonationCheckoutPage({
  onNavigate,
  paymentConfig = FALLBACK_CONFIG,
  configLoading = false,
}: DonationCheckoutPageProps) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].donate;
  const [region, setRegion] = useState<DonorRegion>('international');
  const [frequency, setFrequency] = useState<ContributionFrequency>('One-time');
  const [currency, setCurrency] = useState('USD');
  const [amount, setAmount] = useState('25');
  const [selectedMethodId, setSelectedMethodId] =
    useState<PaymentMethodId>('intl-card');
  const [coverFee, setCoverFee] = useState(false);
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);

  // Receipt fields required by Chapa when Chapa hosted checkout is active
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  // Hosted checkout state
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [handoff, setHandoff] = useState<HandoffState | null>(null);
  const [returnBanner, setReturnBanner] = useState<ReturnBannerState | null>(() =>
    parseReturnBannerFromHash()
  );

  useEffect(() => {
    const syncBanner = () => {
      const next = parseReturnBannerFromHash();
      if (next) setReturnBanner(next);
    };
    window.addEventListener('hashchange', syncBanner);
    return () => window.removeEventListener('hashchange', syncBanner);
  }, []);

  const dismissReturnBanner = () => {
    setReturnBanner(null);
    const cleanHash = window.location.hash.split('?')[0] || '#/donate';
    if (window.location.hash !== cleanHash) {
      window.history.replaceState(null, '', cleanHash);
    }
  };

  const currencies = REGION_CURRENCIES[region];
  const presets = REGION_PRESETS[region];
  const methods = useMemo(() => getMethodsForRegion(region), [region]);

  const selectedMethod = useMemo(
    () => methods.find((m) => m.id === selectedMethodId) ?? methods[0],
    [methods, selectedMethodId]
  );

  const feeEstimate = useMemo(
    () => calculateFeeEstimate(amount, selectedMethod, coverFee),
    [amount, selectedMethod, coverFee]
  );

  const activeGateway = getGatewayForMethod(
    selectedMethod.id,
    currency,
    paymentConfig
  );
  const activeGatewayStatus = activeGateway
    ? paymentConfig[activeGateway]
    : null;
  const anyLive =
    paymentConfig.stripe.mode === 'live' || paymentConfig.chapa.mode === 'live';
  const anyTest =
    !anyLive &&
    (paymentConfig.stripe.mode === 'test' ||
      paymentConfig.chapa.mode === 'test');
  const isChapaMonthlyBlocked =
    activeGateway === 'chapa' && frequency !== 'One-time';
  const canStartLiveCheckout = Boolean(
    activeGateway && activeGatewayStatus?.configured && !isChapaMonthlyBlocked
  );

  const handleRegionChange = (nextRegion: DonorRegion) => {
    setRegion(nextRegion);
    const nextMethods = getMethodsForRegion(nextRegion);
    setSelectedMethodId(nextMethods[0].id);
    setCoverFee(false);
    setCheckoutError(null);
    setHandoff(null);
    if (nextRegion === 'local') {
      setCurrency('ETB');
      setAmount('500');
    } else {
      setCurrency('USD');
      setAmount('25');
    }
  };

  const handleSelectMethod = (method: PaymentMethodDefinition) => {
    setSelectedMethodId(method.id);
    setCheckoutError(null);
    setHandoff(null);
    if (method.estimatedPercentFee === 0 && method.estimatedFlatFee === 0) {
      setCoverFee(false);
    }
  };

  const handleStartCheckout = async () => {
    if (!activeGateway || !canStartLiveCheckout) return;

    setCheckoutError(null);
    setHandoff(null);

    const parsedAmount = Number.parseFloat(amount);
    const minAmount = currency === 'ETB' ? 10 : 1;
    if (!Number.isFinite(parsedAmount) || parsedAmount < minAmount) {
      setCheckoutError(
        `Please enter a valid amount of at least ${currency} ${minAmount}.`
      );
      return;
    }

    if (activeGateway === 'chapa') {
      if (!firstName.trim()) {
        setCheckoutError('Please enter your first name for the Chapa receipt.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setCheckoutError('Please enter a valid email address for the Chapa receipt.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const endpoint =
        activeGateway === 'stripe'
          ? '/api/payments/stripe/checkout-session'
          : '/api/payments/chapa/initialize';

      const payload =
        activeGateway === 'stripe'
          ? {
              amount: parsedAmount,
              currency,
              frequency: frequency === 'One-time' ? 'one_time' : 'monthly',
              coverFee,
            }
          : {
              amount: parsedAmount,
              currency,
              firstName: firstName.trim(),
              lastName: lastName.trim(),
              email: email.trim(),
              coverFee,
            };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        checkoutUrl?: string;
        message?: string;
        mode?: ProviderMode;
        totalAmount?: number;
        currency?: string;
      };

      if (!res.ok || !data.checkoutUrl) {
        setCheckoutError(
          data.message ??
            'Unable to create a secure checkout session right now. Please try again.'
        );
        return;
      }

      if (!isAllowedClientCheckoutUrl(data.checkoutUrl, activeGateway)) {
        setCheckoutError(
          'Received an unexpected redirect address from the payment provider.'
        );
        return;
      }

      setHandoff({
        provider: activeGateway,
        url: data.checkoutUrl,
        mode: data.mode ?? (activeGatewayStatus?.mode ?? 'test'),
        totalAmount: data.totalAmount ?? feeEstimate.totalCharge,
        currency: data.currency ?? currency,
      });
    } catch {
      setCheckoutError(
        'Could not reach the payment server. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const heroBadgeLabel = anyLive
    ? t.badgeLive
    : anyTest
      ? t.badgeTest
      : t.badgeReady;

  const heroDescription = t.subtitle;

  return (
    <div>
      <PageHero
        backLabel={t.backLabel}
        onBack={() => onNavigate('campaign-detail')}
        eyebrow={t.eyebrow}
        badgeLabel={heroBadgeLabel}
        title={t.title}
        description={heroDescription}
      />

      <section className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Donation Preview Controls */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            {returnBanner && (
              <div
                role="status"
                className={`flex items-start justify-between gap-gutter-md rounded-stitch p-gutter-lg border ${
                  returnBanner.status === 'success'
                    ? 'bg-cream border-wine/40 text-light-on-surface'
                    : 'bg-light-surface-container-low border-gold text-light-on-surface'
                }`}
              >
                <div className="flex items-start gap-gutter-md">
                  {returnBanner.status === 'success' ? (
                    <CheckCircle2
                      className="w-5 h-5 text-wine shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Info
                      className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-body text-title-md text-light-on-surface">
                      {returnBanner.status === 'success'
                        ? t.returnSuccessTitle(returnBanner.provider)
                        : t.returnCancelledTitle}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {returnBanner.status === 'success'
                        ? t.returnSuccessDesc
                        : t.returnCancelledDesc}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={dismissReturnBanner}
                  aria-label={t.dismissLabel}
                  className="p-1 text-light-on-surface-variant hover:text-wine cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {anyTest && (
              <div
                role="region"
                aria-label="Test mode notice"
                className="flex items-start gap-gutter-md bg-light-surface-container-low border border-gold rounded-stitch p-gutter-lg"
              >
                <Info
                  className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-body text-title-md text-light-on-surface">
                    {t.testTitle}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {t.testDesc}
                  </p>
                </div>
              </div>
            )}

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {t.formTitle}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {t.formDesc}
                </p>
              </div>

              {/* Region Selection */}
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.regionLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <button
                    type="button"
                    aria-pressed={region === 'international'}
                    onClick={() => handleRegionChange('international')}
                    className={`flex items-center justify-center gap-gutter-sm rounded-sm border px-gutter-md py-3 font-body text-label-lg transition-colors duration-state-change cursor-pointer ${
                      region === 'international'
                        ? 'border-wine bg-light-surface-variant text-wine'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.regionIntl}</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={region === 'local'}
                    onClick={() => handleRegionChange('local')}
                    className={`flex items-center justify-center gap-gutter-sm rounded-sm border px-gutter-md py-3 font-body text-label-lg transition-colors duration-state-change cursor-pointer ${
                      region === 'local'
                        ? 'border-wine bg-light-surface-variant text-wine'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.regionLocal}</span>
                  </button>
                </div>
              </div>

              {/* Contribution Frequency */}
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.freqLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <button
                    type="button"
                    aria-pressed={frequency === 'One-time'}
                    onClick={() => {
                      setFrequency('One-time');
                      setCheckoutError(null);
                      setHandoff(null);
                    }}
                    className={`flex items-center justify-center rounded-sm border px-gutter-md py-3 font-body text-label-lg transition-colors duration-state-change cursor-pointer ${
                      frequency === 'One-time'
                        ? 'border-wine bg-light-surface-variant text-wine'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span>{t.freqOneTime}</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={frequency === 'Monthly'}
                    onClick={() => {
                      setFrequency('Monthly');
                      setCheckoutError(null);
                      setHandoff(null);
                    }}
                    className={`flex items-center justify-center rounded-sm border px-gutter-md py-3 font-body text-label-lg transition-colors duration-state-change cursor-pointer ${
                      frequency === 'Monthly'
                        ? 'border-wine bg-light-surface-variant text-wine'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span>{t.freqMonthly}</span>
                  </button>
                </div>
              </div>

              {/* Currency & Custom Amount */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="currency-select"
                    className="font-body text-label-lg text-light-on-surface"
                  >
                    {t.currencyLabel}
                  </label>
                  <select
                    id="currency-select"
                    value={currency}
                    onChange={(e) => {
                      setCurrency(e.target.value);
                      setCheckoutError(null);
                      setHandoff(null);
                    }}
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface transition-colors duration-state-change"
                  >
                    {currencies.map((code) => (
                      <option key={code} value={code}>
                        {code}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="custom-amount"
                    className="font-body text-label-lg text-light-on-surface"
                  >
                    {t.amountLabel}
                  </label>
                  <input
                    id="custom-amount"
                    type="number"
                    min="1"
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                      setCheckoutError(null);
                      setHandoff(null);
                    }}
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface tabular-nums transition-colors duration-state-change"
                  />
                </div>
              </div>

              {/* Preset Amounts */}
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-body text-label-lg text-light-on-surface">
                  {t.presetLabel}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                  {presets.map((val) => {
                    const active = amount === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => {
                          setAmount(val);
                          setCheckoutError(null);
                          setHandoff(null);
                        }}
                        aria-pressed={active}
                        className={`rounded-sm border py-3 font-body text-label-lg tabular-nums transition-colors duration-state-change cursor-pointer ${
                          active
                            ? 'border-wine bg-light-surface-variant text-wine'
                            : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
                        }`}
                      >
                        {currency} {val}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment Methods Being Evaluated */}
              <div className="pt-gutter-xs border-t border-light-outline-variant">
                <PaymentMethodsPanel
                  methods={methods}
                  selectedMethod={selectedMethod}
                  onSelectMethod={handleSelectMethod}
                  frequency={frequency}
                  currency={currency}
                  feeEstimate={feeEstimate}
                  coverFee={coverFee}
                  onToggleCoverFee={(next) => {
                    setCoverFee(next);
                    setCheckoutError(null);
                    setHandoff(null);
                  }}
                />
              </div>

              {/* Minimal Receipt Details for Chapa Hosted Checkout (only when configured) */}
              {activeGateway === 'chapa' && paymentConfig.chapa.configured && (
                <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-body text-label-lg text-light-on-surface">
                      {t.receiptTitle}
                    </span>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {t.receiptDesc}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="chapa-first-name"
                        className="font-body text-label-md text-light-on-surface"
                      >
                        {t.firstNameLabel}
                      </label>
                      <input
                        id="chapa-first-name"
                        type="text"
                        autoComplete="given-name"
                        placeholder="Abebe"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface"
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="chapa-last-name"
                        className="font-body text-label-md text-light-on-surface"
                      >
                        {t.lastNameLabel}
                      </label>
                      <input
                        id="chapa-last-name"
                        type="text"
                        autoComplete="family-name"
                        placeholder="Kebede"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="chapa-email"
                      className="font-body text-label-md text-light-on-surface"
                    >
                      {t.emailLabel}
                    </label>
                    <input
                      id="chapa-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 font-body text-body-md text-light-on-surface"
                    />
                  </div>
                </div>
              )}

              {/* Summary & Hosted Checkout Actions */}
              <div className="pt-gutter-xs flex flex-col gap-gutter-sm border-t border-light-outline-variant">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {t.selectedLabel}
                  </span>
                  <span className="font-body text-label-lg text-wine tabular-nums text-right">
                    {formatMoney(feeEstimate.totalCharge, currency)} ·{' '}
                    {frequency === 'One-time' ? t.freqOneTime : t.freqMonthly} ·{' '}
                    {selectedMethod.shortName}
                  </span>
                </div>

                {feeEstimate.hasVariableFee && feeEstimate.baseAmount > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm text-body-sm font-body text-light-on-surface-variant">
                    <span>{coverFee ? t.netLabelCovered : t.netLabelAfter}</span>
                    <span className="tabular-nums text-light-on-surface">
                      {formatMoney(feeEstimate.netToPartner, currency)}
                    </span>
                  </div>
                )}

                {isChapaMonthlyBlocked && (
                  <div
                    role="alert"
                    className="flex items-start gap-gutter-sm rounded-sm border border-gold bg-light-surface-container-low p-gutter-md text-body-sm text-light-on-surface"
                  >
                    <Info
                      className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{t.chapaOneTimeNote}</span>
                  </div>
                )}

                {checkoutError && (
                  <div
                    role="alert"
                    className="flex items-start gap-gutter-sm rounded-sm border border-wine/40 bg-light-surface-variant p-gutter-md text-body-sm text-wine"
                  >
                    <AlertCircle
                      className="w-4 h-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{checkoutError}</span>
                  </div>
                )}

                {handoff && (
                  <div
                    role="status"
                    className="flex flex-col gap-gutter-sm rounded-stitch border border-wine/40 bg-cream p-gutter-md"
                  >
                    <div className="flex items-start gap-gutter-sm">
                      <Lock
                        className="w-4 h-4 text-wine shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-label-lg text-light-on-surface">
                          {t.handoffTitle(
                            handoff.provider,
                            formatModeLabel(handoff.mode, t)
                          )}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          {t.handoffDesc(
                            formatMoney(handoff.totalAmount, handoff.currency)
                          )}
                        </span>
                      </div>
                    </div>
                    <a
                      href={handoff.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-gutter-sm bg-wine hover:bg-wine-dark text-light-on-primary rounded-sm px-gutter-md py-3 font-body text-label-lg transition-colors duration-state-change self-start"
                    >
                      <span>{t.handoffOpen(handoff.provider)}</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                  {canStartLiveCheckout ? (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleStartCheckout}
                      className="w-full inline-flex items-center justify-center gap-gutter-sm bg-wine hover:bg-wine-dark disabled:opacity-70 text-light-on-primary rounded-sm px-gutter-md py-3.5 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2
                            className="w-4 h-4 animate-spin shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-body text-label-lg whitespace-nowrap">
                            {t.preparingBtn}
                          </span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span className="font-body text-label-lg whitespace-nowrap">
                            {activeGateway === 'chapa'
                              ? t.continueChapa
                              : t.continueStripe}
                          </span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-surface-container-highest text-light-on-surface-variant rounded-sm px-gutter-md py-3.5 cursor-not-allowed opacity-75"
                    >
                      <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="font-body text-label-lg whitespace-nowrap">
                        {activeGateway === 'chapa'
                          ? t.connectChapa
                          : activeGateway === 'stripe'
                            ? t.connectStripe
                            : t.selectMethod}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setWalkthroughOpen(true)}
                    className="w-full inline-flex items-center justify-center gap-gutter-sm bg-cream hover:bg-sand text-wine border border-wine/40 rounded-sm px-gutter-md py-3.5 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
                  >
                    <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="font-body text-label-lg whitespace-nowrap">
                      {t.viewSteps}
                    </span>
                  </button>
                </div>

                <p className="font-body text-body-sm text-light-on-surface-variant text-center">
                  {canStartLiveCheckout
                    ? t.safeNoteActive
                    : activeGateway === 'chapa'
                      ? currency === 'USD'
                        ? t.safeNoteChapaUsd
                        : t.safeNoteChapaEtb
                      : activeGateway === 'stripe'
                        ? t.safeNoteStripe
                        : t.safeNoteOther}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Safeguards & Campaign Context */}
          <aside
            id="safeguards"
            className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-gutter-md"
          >
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-wine">
                {t.campaignCardEyebrow}
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface text-balance">
                {t.campaignCardTitle}
              </h3>
              <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {t.campaignMethod}
                  </span>
                  <span className="font-body text-label-md text-light-on-surface text-right">
                    {selectedMethod.name}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {t.campaignChannel}
                  </span>
                  <span className="font-body text-label-md text-light-secondary">
                    {selectedMethod.readinessStatus}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {t.campaignStatus}
                  </span>
                  <span className="font-body text-label-md text-wine">
                    {t.campaignStatusVal}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-wine">
                {t.readinessEyebrow}
              </span>
              <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {t.readinessChapa}
                  </span>
                  <span
                    className={`font-body text-label-md ${
                      paymentConfig.chapa.mode === 'live'
                        ? 'text-wine'
                        : paymentConfig.chapa.mode === 'test'
                          ? 'text-light-secondary'
                          : 'text-light-on-surface-variant'
                    }`}
                  >
                    {configLoading
                      ? t.modeChecking
                      : paymentConfig.chapa.configured
                        ? formatModeLabel(paymentConfig.chapa.mode, t)
                        : t.modeAwaitingChapa}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {t.readinessStripe}
                  </span>
                  <span
                    className={`font-body text-label-md ${
                      paymentConfig.stripe.mode === 'live'
                        ? 'text-wine'
                        : paymentConfig.stripe.mode === 'test'
                          ? 'text-light-secondary'
                          : 'text-light-on-surface-variant'
                    }`}
                  >
                    {configLoading
                      ? t.modeChecking
                      : paymentConfig.stripe.configured
                        ? formatModeLabel(paymentConfig.stripe.mode, t)
                        : t.modeOptional}
                  </span>
                </div>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant pt-gutter-xs border-t border-light-outline-variant text-pretty">
                {t.readinessNote}
              </p>
            </div>

            <div className="bg-sand border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-wine">
                {t.promiseEyebrow}
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface text-balance">
                {t.promiseTitle}
              </h3>

              <ul className="flex flex-col gap-gutter-sm">
                {t.safeguards.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-wine shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onNavigate('transparency')}
                className="pt-gutter-xs inline-flex items-center gap-gutter-sm font-body text-label-lg text-wine hover:text-wine-dark transition-colors duration-state-change self-start cursor-pointer"
              >
                <span>{t.promiseLink}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </section>

      <CheckoutWalkthroughModal
        open={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
        method={selectedMethod}
        currency={currency}
        frequency={frequency}
        feeEstimate={feeEstimate}
        coverFee={coverFee}
      />
    </div>
  );
}
