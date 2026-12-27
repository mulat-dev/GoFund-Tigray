export type DonorRegion = 'international' | 'local';
export type ContributionFrequency = 'One-time' | 'Monthly';

export type PaymentMethodId =
  | 'intl-card'
  | 'intl-wallet'
  | 'intl-bank'
  | 'intl-giving'
  | 'et-telebirr'
  | 'et-mobile-wallets'
  | 'et-bank'
  | 'et-gateway';

export type PaymentMethodIconKey =
  | 'card'
  | 'wallet'
  | 'bank'
  | 'giving'
  | 'phone'
  | 'gateway';

export interface PaymentMethodDefinition {
  id: PaymentMethodId;
  region: DonorRegion;
  name: string;
  shortName: string;
  providerType: string;
  summary: string;
  icon: PaymentMethodIconKey;
  supportedCurrencies: string[];
  supportsRecurring: boolean;
  recurringNote: string;
  feeLabel: string;
  /** Illustrative percentage rate used ONLY for non-binding preview estimates */
  estimatedPercentFee: number;
  /** Illustrative flat fee in the selected base currency (USD/GBP/EUR/CAD or ETB) */
  estimatedFlatFee: number;
  feeNote: string;
  settlementWindow: string;
  readinessStatus: string;
  checkoutSteps: string[];
  requiredSafeguards: string[];
}

export const REGION_CURRENCIES: Record<DonorRegion, string[]> = {
  international: ['USD', 'GBP', 'EUR', 'CAD'],
  local: ['ETB'],
};

export const REGION_PRESETS: Record<DonorRegion, string[]> = {
  international: ['10', '25', '50', '100'],
  local: ['200', '500', '1000', '2000'],
};

export const PAYMENT_METHODS: PaymentMethodDefinition[] = [
  {
    id: 'intl-card',
    region: 'international',
    name: 'Visa / Mastercard',
    shortName: 'Card',
    providerType: 'Hosted international card checkout',
    summary:
      'Debit and credit card giving processed on an encrypted hosted checkout page — accepts USD via Chapa or Stripe (plus GBP, EUR, CAD via Stripe).',
    icon: 'card',
    supportedCurrencies: ['USD', 'GBP', 'EUR', 'CAD'],
    supportsRecurring: true,
    recurringNote: 'Monthly recurring gifts use Stripe when enabled; Chapa supports one-time USD card donations.',
    feeLabel: '~2.9%–3.5% + 0.30',
    estimatedPercentFee: 0.029,
    estimatedFlatFee: 0.3,
    feeNote:
      'Standard international card processing range; exact fee depends on provider (Chapa or Stripe) and card region.',
    settlementWindow: '2–5 business days',
    readinessStatus: 'Chapa (USD) · Stripe',
    checkoutSteps: [
      'Confirm your amount, frequency, and campaign.',
      'Complete payment securely on Chapa or Stripe’s encrypted hosted checkout (no card data touches GoFund Tigray).',
      'Receive an official receipt showing gross gift, processing fee, and net amount.',
    ],
    requiredSafeguards: [
      'PCI-DSS compliant hosted checkout redirect (no raw card fields on this site)',
      'Signed server-side webhook verification for every completed payment',
      'Clear fee breakdown before checkout',
    ],
  },
  {
    id: 'intl-wallet',
    region: 'international',
    name: 'Apple Pay / Google Pay',
    shortName: 'Digital wallet',
    providerType: 'Express wallet via hosted checkout',
    summary:
      'One-tap mobile and desktop wallet payments layered directly on top of the approved partner card processor.',
    icon: 'wallet',
    supportedCurrencies: ['USD', 'GBP', 'EUR', 'CAD'],
    supportsRecurring: true,
    recurringNote: 'Supports tokenized monthly giving via Stripe Checkout.',
    feeLabel: 'Included w/ card rate',
    estimatedPercentFee: 0.029,
    estimatedFlatFee: 0.3,
    feeNote:
      'Carries the same processing rate as the underlying hosted card transaction.',
    settlementWindow: '2–5 business days',
    readinessStatus: 'Stripe · Express',
    checkoutSteps: [
      'Select Apple Pay or Google Pay inside Stripe’s hosted checkout.',
      'Authorize securely on your device without sharing card numbers.',
      'Receive an instant confirmation reference.',
    ],
    requiredSafeguards: [
      'Encrypted Stripe Checkout session handoff',
      'Device-level biometric/passcode tokenization handled solely by the wallet',
      'Consistent fee disclosure matching card transactions',
    ],
  },
  {
    id: 'intl-bank',
    region: 'international',
    name: 'Bank Transfer (SWIFT / SEPA / ACH)',
    shortName: 'Bank transfer',
    providerType: 'Direct transfer to verified partner account',
    summary:
      'Lower-fee option suited for larger gifts or diaspora community pools sent directly to the legal recipient’s institutional account.',
    icon: 'bank',
    supportedCurrencies: ['USD', 'GBP', 'EUR', 'CAD'],
    supportsRecurring: false,
    recurringNote: 'One-time transfer; recurring gifts use a donor bank standing order.',
    feeLabel: 'Bank wire fee (varies)',
    estimatedPercentFee: 0,
    estimatedFlatFee: 0,
    feeNote:
      'No checkout gateway fee; intermediary or sender bank transfer fees vary by country and bank.',
    settlementWindow: '1–4 business days',
    readinessStatus: 'Direct wire',
    checkoutSteps: [
      'Review verified bank account holder name, IBAN/SWIFT, and campaign reference code.',
      'Initiate the transfer directly from your own banking app or branch.',
      'Partner reconciles the deposit against the reference code and issues a receipt.',
    ],
    requiredSafeguards: [
      'Independent verification of institutional bank account ownership',
      'Dual-control disbursement authorization at the receiving organization',
      'Strict warning against sending funds to personal or unverified accounts',
    ],
  },
  {
    id: 'intl-giving',
    region: 'international',
    name: 'PayPal Giving / Donor-Advised Fund',
    shortName: 'Charity network',
    providerType: 'Eligible registered nonprofit channel',
    summary:
      'Giving through established charity platforms or donor-advised funds once a qualifying legal recipient is onboarded.',
    icon: 'giving',
    supportedCurrencies: ['USD', 'GBP', 'EUR', 'CAD'],
    supportsRecurring: true,
    recurringNote: 'Supported if the selected charity platform enables recurring grants.',
    feeLabel: '0%–2.9% (program TBD)',
    estimatedPercentFee: 0.015,
    estimatedFlatFee: 0,
    feeNote:
      'Fee depends on whether the receiving organization qualifies for subsidized nonprofit giving rates.',
    settlementWindow: 'Monthly grant cycle',
    readinessStatus: 'Nonprofit channel',
    checkoutSteps: [
      'Confirm the receiving organization’s registered charity profile.',
      'Complete giving on the external charity platform under its donor protections.',
      'Grant distributions are tracked in quarterly reconciliation reports.',
    ],
    requiredSafeguards: [
      'Confirmed tax-exempt or registered nonprofit eligibility',
      'Clear disclosure of disbursement delays on pooled monthly payouts',
      'Public matching of platform grant statements to campaign totals',
    ],
  },
  {
    id: 'et-telebirr',
    region: 'local',
    name: 'Telebirr',
    shortName: 'Telebirr',
    providerType: 'Ethio telecom mobile money',
    summary:
      'Widely used domestic mobile money option enabling quick ETB contributions from smartphones or USSD across Ethiopia.',
    icon: 'phone',
    supportedCurrencies: ['ETB'],
    supportsRecurring: false,
    recurringNote: 'One-time contribution; optional monthly reminder flow planned.',
    feeLabel: '0%–1.5% (TBD)',
    estimatedPercentFee: 0.01,
    estimatedFlatFee: 0,
    feeNote:
      'Illustrative domestic mobile-money fee range; humanitarian merchant tariff must be confirmed with the provider.',
    settlementWindow: 'Same day – T+1',
    readinessStatus: 'Chapa · ETB',
    checkoutSteps: [
      'Review the verified partner merchant name and ETB amount.',
      'Approve the payment prompt on your own Telebirr app or USSD menu.',
      'Receive an official transaction reference reconciled to the campaign.',
    ],
    requiredSafeguards: [
      'Verified institutional merchant shortcode registered to the partner NGO',
      'Zero personal phone numbers or informal wallet accounts accepted',
      'Automated daily reconciliation against partner bank settlement',
    ],
  },
  {
    id: 'et-mobile-wallets',
    region: 'local',
    name: 'CBE Birr & M-Pesa Ethiopia',
    shortName: 'Mobile wallets',
    providerType: 'Licensed local mobile money wallets',
    summary:
      'Additional domestic mobile wallet rails to widen access for local supporters on both smart and feature phones.',
    icon: 'wallet',
    supportedCurrencies: ['ETB'],
    supportsRecurring: false,
    recurringNote: 'One-time contribution; recurring reminders planned.',
    feeLabel: 'Partner tariff TBD',
    estimatedPercentFee: 0.01,
    estimatedFlatFee: 0,
    feeNote:
      'Final transaction charges will be published once merchant agreements are executed.',
    settlementWindow: 'T+1 business day',
    readinessStatus: 'Chapa · Mobile',
    checkoutSteps: [
      'Choose your preferred local wallet on the approved partner checkout.',
      'Confirm the verified recipient organization inside the wallet prompt.',
      'Keep your SMS/app transaction reference for receipt verification.',
    ],
    requiredSafeguards: [
      'National Bank of Ethiopia–licensed wallet integration',
      'Registered charity/humanitarian recipient account verification',
      'Consolidated reporting alongside Telebirr and bank deposits',
    ],
  },
  {
    id: 'et-bank',
    region: 'local',
    name: 'Local Bank Transfer',
    shortName: 'Domestic bank',
    providerType: 'CBE, Dashen, Awash, Wegagen & Lion',
    summary:
      'Direct ETB account-to-account transfer via mobile banking, internet banking, or branch deposit to a verified institutional account.',
    icon: 'bank',
    supportedCurrencies: ['ETB'],
    supportsRecurring: false,
    recurringNote: 'One-time transfer; recurring gifts via bank standing order.',
    feeLabel: 'Standard bank fee',
    estimatedPercentFee: 0,
    estimatedFlatFee: 0,
    feeNote:
      'No gateway commission; interbank transfer charges follow each sender bank’s tariff.',
    settlementWindow: 'Same day – 1 business day',
    readinessStatus: 'Local bank',
    checkoutSteps: [
      'Copy the verified NGO account name, bank, account number, and purpose code.',
      'Transfer from your mobile banking app or branch receipt.',
      'Partner finance team reconciles deposits during weekly audit close.',
    ],
    requiredSafeguards: [
      'Bank letter confirming institutional account ownership and signatories',
      'Dual-signature withdrawal controls inside the partner organization',
      'Public anti-fraud notice warning against personal accounts',
    ],
  },
  {
    id: 'et-gateway',
    region: 'local',
    name: 'Local Payment Gateway',
    shortName: 'ETB gateway',
    providerType: 'NBE-licensed aggregator (e.g., Chapa / ArifPay / SantimPay)',
    summary:
      'Single hosted ETB checkout aggregating Telebirr, local wallets, and domestic bank cards with automated receipt webhooks.',
    icon: 'gateway',
    supportedCurrencies: ['ETB'],
    supportsRecurring: true,
    recurringNote: 'Planned recurring billing if enabled by the selected aggregator.',
    feeLabel: '~1.5%–2.5% (est.)',
    estimatedPercentFee: 0.02,
    estimatedFlatFee: 0,
    feeNote:
      'Indicative domestic aggregator fee range; exact humanitarian rates require written provider confirmation.',
    settlementWindow: 'T+1 to T+3 business days',
    readinessStatus: 'Chapa · Aggregator',
    checkoutSteps: [
      'Choose your amount and proceed to the aggregator’s hosted ETB checkout.',
      'Pick any enabled local wallet or domestic card on the hosted screen.',
      'Signed server webhook confirms receipt and reconciles settlement fees.',
    ],
    requiredSafeguards: [
      'Verified National Bank of Ethiopia payment instrument issuer license',
      'Server-side webhook signature verification and immutable audit log',
      'Clear settlement SLA and fee breakdown posted before launch',
    ],
  },
];

export function getMethodsForRegion(region: DonorRegion): PaymentMethodDefinition[] {
  return PAYMENT_METHODS.filter((method) => method.region === region);
}

export interface FeeEstimate {
  baseAmount: number;
  estimatedFee: number;
  totalCharge: number;
  netToPartner: number;
  hasVariableFee: boolean;
}

export function calculateFeeEstimate(
  rawAmount: string,
  method: PaymentMethodDefinition,
  coverFee: boolean
): FeeEstimate {
  const parsed = Number.parseFloat(rawAmount);
  const baseAmount = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  const hasVariableFee =
    method.estimatedPercentFee > 0 || method.estimatedFlatFee > 0;

  if (!hasVariableFee || baseAmount === 0) {
    return {
      baseAmount,
      estimatedFee: 0,
      totalCharge: baseAmount,
      netToPartner: baseAmount,
      hasVariableFee,
    };
  }

  if (coverFee) {
    const gross =
      (baseAmount + method.estimatedFlatFee) / (1 - method.estimatedPercentFee);
    const totalCharge = Math.round(gross * 100) / 100;
    const estimatedFee = Math.max(
      0,
      Math.round((totalCharge - baseAmount) * 100) / 100
    );
    return {
      baseAmount,
      estimatedFee,
      totalCharge,
      netToPartner: baseAmount,
      hasVariableFee,
    };
  }

  const rawFee =
    baseAmount * method.estimatedPercentFee + method.estimatedFlatFee;
  const estimatedFee = Math.min(baseAmount, Math.round(rawFee * 100) / 100);
  const netToPartner = Math.max(
    0,
    Math.round((baseAmount - estimatedFee) * 100) / 100
  );

  return {
    baseAmount,
    estimatedFee,
    totalCharge: baseAmount,
    netToPartner,
    hasVariableFee,
  };
}

export function formatMoney(amount: number, currency: string): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const formatted = safe.toLocaleString('en-US', {
    minimumFractionDigits: safe % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${currency} ${formatted}`;
}
