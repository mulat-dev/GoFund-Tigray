import type { PageRoute } from '../types';
import type { Language } from './LanguageContext';

export const ROUTE_TITLES_BY_LANG: Record<Language, Record<PageRoute, string>> = {
  en: {
    home: 'GoFund Tigray — Together, We Can Feed Tigray',
    mission: 'GoFund Tigray — Our Mission',
    campaigns: 'GoFund Tigray — Campaigns',
    'campaign-detail': 'GoFund Tigray — Campaign Detail',
    donate: 'GoFund Tigray — Donation Checkout',
    impact: 'GoFund Tigray — Our Impact',
    stories: 'GoFund Tigray — Stories',
    transparency: 'GoFund Tigray — Transparency',
    volunteer: 'GoFund Tigray — Volunteer',
    fundraise: 'GoFund Tigray — Fundraise',
    faqs: 'GoFund Tigray — FAQs',
    contact: 'GoFund Tigray — Contact',
  },
  ti: {
    home: 'GoFund Tigray — ብሓባር ንትግራይ ክንምግባ ንኽእል ኢና',
    mission: 'GoFund Tigray — ዕላማና',
    campaigns: 'GoFund Tigray — ወፈራታት',
    'campaign-detail': 'GoFund Tigray — ዝርዝር ወፈራ',
    donate: 'GoFund Tigray — ወፈያ ግበር',
    impact: 'GoFund Tigray — ጽልዋና',
    stories: 'GoFund Tigray — ታሪኻትን ዜናታትን',
    transparency: 'GoFund Tigray — ግሉጽነት',
    volunteer: 'GoFund Tigray — ወለንተኛ ኹን',
    fundraise: 'GoFund Tigray — ገንዘብ ኣክብ',
    faqs: 'GoFund Tigray — ተደጋጊሞም ዝሕተቱ ሕቶታት',
    contact: 'GoFund Tigray — ርኸቡና',
  },
};

export interface NavTranslations {
  home: string;
  mission: string;
  campaigns: string;
  impact: string;
  stories: string;
  transparency: string;
  donate: string;
  volunteer: string;
  fundraise: string;
  contact: string;
  faqs: string;
  toggleNav: string;
  footerSummary: string;
  exploreHeading: string;
  getInvolvedHeading: string;
  commitmentHeading: string;
  commitmentReady: string;
  commitmentTest: string;
  badgeLive: string;
  badgeTest: string;
  badgeReady: string;
  copyright: string;
  valuesLine: string;
}

export const UI_TEXT = {
  en: {
    nav: {
      home: 'Home',
      mission: 'Our mission',
      campaigns: 'Campaigns',
      impact: 'Our impact',
      stories: 'Stories',
      transparency: 'Transparency',
      donate: 'Donate',
      volunteer: 'Volunteer',
      fundraise: 'Fundraise',
      contact: 'Contact',
      faqs: 'FAQs',
      toggleNav: 'Toggle navigation',
      footerSummary:
        'A community-led humanitarian relief platform connecting urgent global and local support directly with families facing food insecurity in Tigray.',
      exploreHeading: 'Explore',
      getInvolvedHeading: 'Get involved',
      commitmentHeading: 'Our commitment',
      commitmentReady:
        'All contributions are processed through encrypted hosted checkout pages with open, reconciled reporting.',
      commitmentTest:
        'Payment gateways are running in test mode. No real charges are processed until live keys are enabled.',
      badgeLive: 'Live · Hosted checkout active',
      badgeTest: 'Test mode · No real charges',
      badgeReady: 'Official appeal · Secure checkout',
      copyright: '© 2026 GoFund Tigray',
      valuesLine: 'Humanity · Solidarity · Transparency',
    } satisfies NavTranslations,
    home: {
      eyebrow: 'A community of care',
      titleLine1: 'Together, We Can',
      titleLine2: 'Feed Tigray.',
      subtitle:
        'Connecting people who want to help with accountable humanitarian partners working alongside communities facing food insecurity.',
      primaryCta: 'Donate now',
      secondaryCta: 'View active appeals',
      trustLine:
        'Building a trusted path from generosity to meaningful support',
      stripPeople: 'People first',
      stripPartners: 'Accountable partnerships',
      stripReporting: 'Transparent reporting',
      stripDignity: 'Community dignity',
      whyEyebrow: 'Why this matters',
      whyTitle: 'Solidarity should lead to meaningful support.',
      whySubtitle:
        'Food insecurity affects families in complex ways. Our aim is to help supporters contribute through trusted organizations, with clear information about how assistance is delivered.',
      cardFoodTitle: 'Food assistance',
      cardFoodDesc:
        'Support carefully verified food and essential-needs programmes delivered by qualified partners.',
      cardCommunityTitle: 'Community partnership',
      cardCommunityDesc:
        'Work with organizations that understand local needs and respect the dignity of the people they serve.',
      cardOpenTitle: 'Open accountability',
      cardOpenDesc:
        'Publish understandable updates about funds received, programme costs and verified results.',
      splitEyebrow: 'A careful approach',
      splitTitle: 'Trust is part of the help.',
      splitP1:
        'GoFund Tigray connects urgent community solidarity directly with accountable humanitarian partners delivering staple food and essentials across Tigray.',
      splitP2:
        'Every contribution is directed through verified hosted payment channels with transparent fee breakdowns, partner receipts, and public reporting.',
      splitLink: 'How accountability works',
      waysEyebrow: 'Ways to take part',
      waysTitle: 'There is more than one way to help.',
      waysSubtitle:
        'Whether you are in Ethiopia or abroad, you can help build a responsible response.',
      way1Title: 'Support a campaign',
      way1Desc:
        'Contribute securely from anywhere in the world via global cards, Apple Pay, Google Pay, Telebirr, or local banks in Ethiopia.',
      way1Cta: 'Donate now',
      way2Title: 'Volunteer your skills',
      way2Desc:
        'Contribute time, professional skills or community connections to the initiative.',
      way2Cta: 'Become a volunteer',
      way3Title: 'Start a fundraiser',
      way3Desc:
        'Help raise awareness and organize a community-led fundraising effort with appropriate approvals.',
      way3Cta: 'Fundraising information',
      ctaEyebrow: 'Be part of the effort',
      ctaTitle: 'Compassion grows when we act together.',
      ctaSubtitle:
        'Help us build a transparent and responsible way to support communities.',
      ctaButton: 'Connect with us',
    },
    campaigns: {
      eyebrow: 'Campaigns',
      badge: 'Urgent Relief · Transparent Reporting',
      title: 'Focused support, clear purpose.',
      subtitle:
        'Every appeal explains the communities supported, the funding target, the intended use of funds, and how results are reported.',
      bannerEyebrow: 'Urgent response',
      bannerTitle: 'Every contribution directs food relief to families in need.',
      bannerDesc:
        'Each campaign outlines the location and needs being addressed, the funding target, the intended use of funds, and how deliveries and receipts are published.',
      bannerCta: 'Donate now',
      listEyebrow: 'Active appeals',
      listTitle: 'Current food security relief priorities.',
      card1Location: 'Adigrat, Eastern Tigray',
      card1Badge: 'Urgent appeal',
      card1Title:
        'Household Grain & Essential Food Support for Adigrat Communities',
      card1Desc:
        'Emergency appeal for staple grain procurement and local distribution alongside accountable implementing partners.',
      card1TargetLabel: 'Campaign target',
      card1Cta: 'View campaign & donate',
      card2Stage: 'Needs assessment stage',
      card2Location: 'Mekelle & Central Tigray',
      card2Badge: 'Scoping',
      card2Title: 'Maternal & Child Nutrition Kits',
      card2Desc:
        'Evaluating local clinic partnerships to deliver fortified nutrition supplements and clean-water essentials.',
      card2StatusLabel: 'Status',
      card2Status: 'Awaiting partner verification',
      card2Cta: 'Review verification criteria',
    },
    campaignDetail: {
      backLabel: 'Back to Campaigns',
      eyebrow: 'Eastern Tigray · Food Security',
      badge: 'Urgent appeal · Direct relief',
      title:
        'Household Grain & Essential Food Support for Adigrat Communities',
      description:
        'An urgent community-led appeal funding staple grain procurement and local household distribution alongside accountable humanitarian partners.',
      caption: 'Eastern Tigray agricultural corridor.',
      needEyebrow: 'The need & approach',
      needTitle: 'Direct staple support coordinated with local capacity.',
      needP1:
        'Households across Eastern Tigray face acute food gaps and rising staple prices. This appeal directs contributions toward vetted implementing partners with established grain procurement and community distribution networks.',
      needP2:
        'Priority will be given to female-headed households, elderly residents, and families with young children, using transparent selection criteria documented by the implementing partner.',
      budgetTitle: 'Intended use of funds',
      budgetBadge: 'Budget allocation',
      budgetDesc:
        'Allocations are tracked alongside partner agreements, settlement statements, and payment-provider fee schedules.',
      b1Title: 'Staple grain & pulses procurement',
      b1Desc:
        'Teff, sorghum, wheat flour, and cooking oil sourced through verified regional suppliers.',
      b2Title: 'Local storage & last-mile distribution',
      b2Desc:
        'Transport, cooperative warehousing, and community distribution staffing.',
      b3Title: 'Payment fees & independent verification',
      b3Desc:
        'Hosted checkout processing, currency settlement, and third-party audit reconciliation.',
      reportEyebrow: 'How results will be reported',
      reportTitle: 'Evidence before numbers.',
      r1Title: 'Reconciled transfers',
      r1Desc:
        'Every batch transfer to the implementing partner will be matched to bank settlement records and procurement receipts.',
      r2Title: 'Safeguarded reach',
      r2Desc:
        'Household reach will be published in safe aggregated totals, protecting beneficiary identities and sensitive locations.',
      targetLabel: 'Campaign target',
      targetNote:
        'Verified totals will update as confirmed webhook receipts are reconciled.',
      metaRegion: 'Target region',
      metaRegionVal: 'Adigrat, Eastern Tigray',
      metaPriority: 'Priority need',
      metaPriorityVal: 'Emergency staple grain',
      metaReach: 'Target reach',
      metaReachVal: '~350 households',
      donateCta: 'Donate to this campaign',
      partnerCta: 'Discuss a partnership',
      footerNote:
        'Processed securely via Chapa (ETB & USD cards) and Stripe (optional).',
    },
    donate: {
      backLabel: 'Back to Campaign Detail',
      eyebrow: 'Donate to Tigray',
      badgeLive: 'Live hosted checkout active',
      badgeTest: 'Test mode · No real charges',
      badgeReady: 'Urgent Relief Appeal · Direct Support',
      title: 'Your generosity reaches families who need it now.',
      subtitle:
        'Support families directly through encrypted hosted checkout — Visa and Mastercard in USD via Chapa (or GBP/EUR/CAD and wallets via Stripe), or Telebirr, CBE Birr, M-Pesa, and local banks in Ethiopia.',
      testTitle: 'Test mode active',
      testDesc:
        'At least one payment gateway is using a test key. Test sessions verify the real checkout flow without charging real money.',
      formTitle: 'Make a contribution',
      formDesc:
        'Choose your region, amount, and payment method. Contributions are completed safely on encrypted Chapa or Stripe hosted checkout pages.',
      regionLabel: 'Where are you donating from?',
      regionIntl: 'International',
      regionLocal: 'Ethiopia',
      freqLabel: 'Contribution frequency',
      freqOneTime: 'One-time',
      freqMonthly: 'Monthly',
      currencyLabel: 'Currency',
      amountLabel: 'Or enter another amount',
      presetLabel: 'Example amount',
      receiptTitle: 'Receipt details for Chapa',
      receiptDesc:
        'Required by Chapa to issue your payment receipt. No phone PIN, card number, or bank account is requested here.',
      firstNameLabel: 'First name',
      lastNameLabel: 'Last name (optional)',
      emailLabel: 'Email address',
      selectedLabel: 'Selected contribution',
      netLabelCovered: 'Est. net reaching partner (fee covered)',
      netLabelAfter: 'Est. net reaching partner (after est. fee)',
      preparingBtn: 'Preparing checkout…',
      continueChapa: 'Continue to Chapa checkout',
      continueStripe: 'Continue to Stripe checkout',
      connectChapa: 'Connect Chapa to activate',
      connectStripe: 'Connect Stripe to activate',
      selectMethod: 'Select Chapa or Stripe method',
      viewSteps: 'View checkout steps',
      chapaOneTimeNote:
        'Chapa hosted checkout supports one-time ETB and USD contributions. Switch frequency to One-time to continue.',
      safeNoteActive:
        'Payment details are entered only on the encrypted hosted checkout page. No card numbers or wallet PINs are collected here.',
      safeNoteChapaUsd:
        'Add CHAPA_SECRET_KEY in Settings → Secrets to activate international USD card donations (Visa / Mastercard) alongside Ethiopian ETB payments.',
      safeNoteChapaEtb:
        'Add CHAPA_SECRET_KEY in Settings → Secrets to activate Telebirr, CBE Birr, M-Pesa, and local bank checkout in ETB.',
      safeNoteStripe:
        'Add STRIPE_SECRET_KEY in Settings → Secrets to activate GBP, EUR, CAD, Apple Pay, and Google Pay checkout.',
      safeNoteOther:
        'Select Visa/Mastercard, Apple Pay/Google Pay, Telebirr, or Local Payment Gateway for instant hosted checkout.',
      campaignCardEyebrow: 'Selected campaign',
      campaignCardTitle:
        'Household Grain & Essential Food Support for Adigrat Communities',
      campaignMethod: 'Selected method',
      campaignChannel: 'Provider channel',
      campaignStatus: 'Campaign status',
      campaignStatusVal: 'Urgent relief appeal',
      readinessEyebrow: 'Live gateway readiness',
      readinessChapa: 'Chapa (ETB + USD Cards)',
      readinessStripe: 'Stripe (Optional · GBP/EUR/CAD)',
      readinessNote:
        'API keys are read only on the server from Settings → Secrets and never sent to the browser.',
      modeLive: 'Live',
      modeTest: 'Test mode',
      modeChecking: 'Checking…',
      modeOptional: 'Optional',
      modeAwaitingChapa: 'Awaiting CHAPA_SECRET_KEY',
      promiseEyebrow: 'Our promise',
      promiseTitle:
        'Every contribution is backed by clear safeguards and open accountability.',
      promiseLink: 'Read our accountability plan',
      safeguards: [
        'Verified legal recipient',
        'Written partner agreement',
        'Approved payment provider',
        'Clear fees and settlement information',
        'Public financial reporting',
      ],
      returnSuccessTitle: (provider: string) =>
        `Returned from ${provider === 'chapa' ? 'Chapa' : 'Stripe'} checkout`,
      returnCancelledTitle: 'Checkout cancelled',
      returnSuccessDesc:
        'Thank you for standing with families in Tigray. Final payment confirmation and receipt verification are completed securely on our server via webhook.',
      returnCancelledDesc:
        'No charge was initiated. You can adjust the amount or choose another payment method whenever you are ready.',
      dismissLabel: 'Dismiss status message',
      handoffTitle: (provider: string, mode: string) =>
        `Secure ${provider === 'chapa' ? 'Chapa' : 'Stripe'} checkout ready (${mode})`,
      handoffDesc: (total: string) =>
        `Total: ${total}. Complete payment on the provider's verified hosted page.`,
      handoffOpen: (provider: string) =>
        `Open secure ${provider === 'chapa' ? 'Chapa' : 'Stripe'} checkout`,
    },
    paymentPanel: {
      heading: 'Choose a payment method',
      subheading:
        'Select your preferred method below to view estimated fees and checkout steps.',
      cards: 'Cards',
      compare: 'Compare',
      colMethod: 'Method',
      colRecurring: 'Recurring',
      colFee: 'Est. fee',
      colSettlement: 'Settlement',
      colStage: 'Channel',
      supported: 'Supported',
      oneTime: 'One-time',
      settlement: 'Settlement',
      feeTitle: 'Estimated fee breakdown',
      exampleGift: 'Example gift',
      estFee: 'Est. processing fee',
      estNet: 'Est. net to partner',
      coverFeePrefix: 'Cover estimated processing fee (+',
      coverFeeSuffix: ') so 100% of your gift supports families in Tigray',
      howItWorks: 'How it works',
      safeguards: 'Donor safeguards',
      footerNote:
        'Encrypted hosted checkout via Chapa (ETB & USD cards) and Stripe (optional).',
    },
    mission: {
      eyebrow: 'Our mission',
      title: 'Care, dignity and accountability.',
      description:
        'GoFund Tigray connects urgent global and local generosity directly with humanitarian relief serving communities facing severe food insecurity.',
      whoEyebrow: 'Who we are',
      whoTitle: 'A digital initiative with a clear purpose.',
      whoDesc:
        'Families across Tigray face an urgent food security crisis. GoFund Tigray brings diaspora and local supporters together with accountable delivery partners so help reaches households quickly and transparently.',
      doTitle: 'What we do',
      doDesc:
        'We provide a direct, secure space where people can support urgent food-relief campaigns through international and local payment channels, and follow transparent reporting from partner teams on the ground.',
      principlesTitle: 'Our principles',
      principles: [
        {
          title: 'Human dignity',
          desc: 'People are never reduced to a fundraising image or statistic.',
        },
        {
          title: 'Accountability',
          desc: 'Contributions and programme spending must be traceable.',
        },
        {
          title: 'Partnership',
          desc: 'Work with qualified organizations that have local capacity.',
        },
        {
          title: 'Honesty',
          desc: 'Clearly distinguish verified information from estimates or plans.',
        },
      ],
      commitTitle: 'Our commitment',
      commitDesc:
        'Every campaign is structured around accountable partner delivery, encrypted hosted checkout, and open financial reconciliation so supporters can see how their generosity supports families in Tigray.',
    },
    impact: {
      eyebrow: 'Our impact',
      title: 'Evidence before numbers.',
      description:
        'We will publish measurable results only when they are supported by partner records and appropriate verification.',
      noticeTitle: 'No impact figures published yet',
      noticeDesc:
        'We will not display invented donation totals, beneficiary counts or food distribution numbers.',
      listTitle: 'Once a partner report is verified, this page will publish:',
      items: [
        'Funds received and payment fees',
        'Funds transferred to implementing partners',
        'Food and essential supplies procured',
        'Distribution locations and reporting periods',
        'Verified household or individual reach, using safe aggregation',
      ],
    },
    transparency: {
      eyebrow: 'Transparency',
      badge: 'Open accountability & reporting',
      title: 'Every contribution should be accountable.',
      description:
        'Clear financial records, verified partner reporting, and encrypted hosted checkout protect every supporter and every household.',
      pillars: [
        {
          title: 'Financial records',
          desc: 'Reconcile payment-provider records, fees, receipts and partner transfers.',
        },
        {
          title: 'Partner verification',
          desc: 'Confirm registration, authority, bank ownership and programme capacity.',
        },
        {
          title: 'Distribution evidence',
          desc: 'Publish partner reports and supporting evidence while protecting beneficiaries.',
        },
      ],
      discloseEyebrow: 'Public reporting',
      discloseTitle: 'What we disclose',
      disclosures: [
        'Legal name and registration information of the receiving organization.',
        'Fundraising purpose, target, duration and any restrictions.',
        'Payment processing and currency conversion fees.',
        'Amounts received, transferred, spent and remaining.',
        'Programme progress and independently reviewable reports.',
      ],
      protectEyebrow: 'Privacy & safeguarding',
      protectTitle: 'What we protect',
      protectDesc:
        'Donor payment credentials, sensitive beneficiary details, exact locations that could put people at risk, and personal information shared without consent.',
      gateTitle: 'Encrypted hosted checkout',
      gateDesc:
        'Card numbers, bank credentials, and mobile wallet PINs are entered exclusively on Chapa and Stripe hosted checkout pages—never stored on GoFund Tigray.',
      stdEyebrow: 'Governance standards',
      stdTitle: 'Accountability & verification standards',
      stdCta: 'Go to donate page',
      checklist: [
        'Identify and verify the legal recipient organization.',
        'Obtain written agreement defining roles, custody of funds, fees, refunds and reporting.',
        'Confirm the organization is permitted to solicit and receive intended donations.',
        'Maintain hosted checkout, reconciliation, audit logs, and legal oversight.',
      ],
    },
    stories: {
      eyebrow: 'Stories and updates',
      title: 'Listen, learn and share responsibly.',
      description:
        'Updates should reflect the voices and realities of communities, with consent, context and respect.',
      cardTitle: 'Field stories will appear here',
      cardDesc:
        'We publish verified partner updates, programme milestones and community perspectives. Images and personal stories are used only with informed consent and appropriate safeguarding.',
      cta: 'Read our safeguarding commitments',
    },
    volunteer: {
      eyebrow: 'Volunteer',
      title: 'Bring your skills. Strengthen the effort.',
      description:
        'We welcome interest from people who can contribute time, professional skills or community connections.',
      heading: 'Volunteer interest',
      placeholder: 'Tell us a little about your interest...',
    },
    fundraise: {
      eyebrow: 'Community fundraising',
      title: 'Help more people take part.',
      description:
        'Community-led fundraising builds awareness and solidarity when coordinated with an eligible recipient and clear safeguards.',
      noticeTitle: 'Before starting a fundraiser',
      noticeDesc:
        'Please contact us first. We authorize fundraising activity after the receiving partner, use of funds, collection method and public messaging have been agreed in writing.',
      heading: 'Fundraising interest',
      placeholder: 'Tell us a little about your fundraising idea...',
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's build this responsibly.",
      description:
        'We are interested in hearing from humanitarian organizations, potential partners, volunteers and supporters.',
      heading: 'General inquiry',
      placeholder: 'Tell us a little about your inquiry...',
    },
    faqs: {
      eyebrow: 'Frequently asked questions',
      title: 'Clear answers build trust.',
      description:
        'Everything you need to know about donating safely and how support reaches families in Tigray.',
      items: [
        {
          question: 'How does GoFund Tigray operate?',
          answer:
            'GoFund Tigray connects urgent global and local solidarity directly with accountable humanitarian delivery partners working alongside households facing food insecurity in Tigray.',
        },
        {
          question: 'How can I donate?',
          answer:
            'Supporters worldwide can give via Visa and Mastercard in USD through Chapa (or USD, GBP, EUR, CAD, Apple Pay, and Google Pay via Stripe). Supporters in Ethiopia can give in ETB via Telebirr, CBE Birr, M-Pesa, and local banks through Chapa.',
        },
        {
          question: 'Is my payment information safe?',
          answer:
            'Yes. Card numbers, bank details, and mobile wallet PINs are never entered on this site. All contributions are completed directly on encrypted Chapa or Stripe hosted checkout pages.',
        },
        {
          question: 'How do you show where donations go?',
          answer:
            'We publish reconciled financial reports, payment processing fees, partner transfers, programme expenditure, and verified distribution updates using safe household aggregation.',
        },
        {
          question: 'Who distributes the food assistance?',
          answer:
            'Verified humanitarian organizations and local implementing partners with established grain procurement and community distribution networks deliver assistance directly.',
        },
      ],
    },
    form: {
      demoNote: 'Demo form only. It does not send or store your information yet.',
      nameLabel: 'Your name',
      namePlaceholder: 'Full name',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@domain.org',
      messageLabel: 'How would you like to help?',
      submit: 'Submit inquiry',
      clear: 'Clear form',
      status: (name: string) =>
        `Thank you, ${name}. This is a preview only; the form has not sent or saved your information.`,
    },
  },
  ti: {
    nav: {
      home: 'መበገሲ',
      mission: 'ዕላማና',
      campaigns: 'ወፈራታት',
      impact: 'ጽልዋና',
      stories: 'ታሪኻት',
      transparency: 'ግሉጽነት',
      donate: 'ወፊ',
      volunteer: 'ወለንተኛ ኹን',
      fundraise: 'ገንዘብ ኣክብ',
      contact: 'ርኸቡና',
      faqs: 'ሕቶታት',
      toggleNav: 'መምርሒ ገጽ ክፈት/ዕጸው',
      footerSummary:
        'ብሕብረተሰብ ዝምራሕ ሰብኣዊ ረድኤት መድረኽ — ህጹጽ ዓለምለኻውን ውሽጣውን ሓገዝ ብቐጥታ ናብቶም ኣብ ትግራይ ብሕጽረት መግቢ ዝተጎድኡ ስድራቤታት ዘራኽብ።',
      exploreHeading: 'ዳህስስ',
      getInvolvedHeading: 'ተሳተፍ',
      commitmentHeading: 'መብጽዓና',
      commitmentReady:
        'ኩሉ ወፈያታት ብውሑስን ዝተዓቐበን መኽፈሊ ገጻት ተፈጺሙ ብግሉጽ ጸብጻብ ይቐርብ።',
      commitmentTest:
        'መኽፈሊ ስርዓት ኣብ ናይ ፈተነ ኩነታት ይርከብ። ቀጥታዊ መፍትሕ ክሳብ ዝኣቱ ሓቀኛ ክፍሊት ኣይቁረጽን።',
      badgeLive: 'ቀጥታዊ · ውሑስ ክፍሊት ክፉት',
      badgeTest: 'ፈተነ · ሓቀኛ ክፍሊት የለን',
      badgeReady: 'ወግዓዊ ወፈራ · ውሑስ ክፍሊት',
      copyright: '© 2026 GoFund Tigray',
      valuesLine: 'ሰብኣውነት · ምሕባር · ግሉጽነት',
    } satisfies NavTranslations,
    home: {
      eyebrow: 'ሓድነትን ሓልዮትን',
      titleLine1: 'ብሓባር ንትግራይ',
      titleLine2: 'ክንምግባ ንኽእል ኢና።',
      subtitle:
        'ሓገዝ ከበርክቱ ዝደልዩ ሰባት ምስቶም ኣብ ጎኒ ሕጽረት መግቢ ዝገጥሞ ሕብረተሰብ ዝሰርሑ ተሓተትቲ ሰብኣዊ መሻርኽቲ ነራኽብ።',
      primaryCta: 'ሕጂ ወፊ',
      secondaryCta: 'ንጡፋት ወፈራታት ርኣ',
      trustLine: 'ካብ ሕያውነት ናብ ውጽኢታዊ ሓገዝ ዝተኣመነ መንገዲ ንሃንጽ',
      stripPeople: 'ሰብ ቅድሚ ኩሉ',
      stripPartners: 'ተሓታቲ ሽርክነት',
      stripReporting: 'ግሉጽ ጸብጻብ',
      stripDignity: 'ክብሪ ሕብረተሰብ',
      whyEyebrow: 'ስለምንታይ እዚ ኣገዳሲ ይኸውን',
      whyTitle: 'ሓድነት ናብ ጭቡጥ ሓገዝ ክመርሕ ኣለዎ።',
      whySubtitle:
        'ሕጽረት መግቢ ንስድራቤታት ብዝተሓላለኸ መንገዲ ይጸሉ። ዕላማና ደገፍቲ ብዝተኣመኑ ትካላት ኣቢሎም ብንጹር ሓበሬታ ሓገዞም ከበርክቱ ምሕጋዝ እዩ።',
      cardFoodTitle: 'ናይ መግቢ ሓገዝ',
      cardFoodDesc:
        'ብዝተመርጹ መሻርኽቲ ዝካየዱ ዝተረጋገጹ መደባት መግብን መሰረታዊ ድሌታትን ደግፍ።',
      cardCommunityTitle: 'ማሕበረሰባዊ ሽርክነት',
      cardCommunityDesc:
        'ከባብያዊ ድሌታት ምስ ዝርድኡን ክብሪ ህዝቢ ምስ ዝሕልዉን ትካላት ምስራሕ።',
      cardOpenTitle: 'ግሉጽ ተሓታትነት',
      cardOpenDesc:
        'ብዛዕባ ዝተኣከበ ገንዘብ፣ ወጻኢታት መደብን ዝተረጋገጹ ውጽኢታትን ንጹር ጸብጻብ ምውጻእ።',
      splitEyebrow: 'ጥንቁቕ ኣካይዳ',
      splitTitle: 'እምነት ኣካል እቲ ሓገዝ እዩ።',
      splitP1:
        'GoFund Tigray ህጹጽ ሓድነት ሕብረተሰብ ብቐጥታ ምስቶም ኣብ ትግራይ እኽልን መሰረታዊ ቀረባትን ዘከፋፍሉ ተሓተትቲ ሰብኣዊ መሻርኽቲ የራኽብ።',
      splitP2:
        'ነፍሲ ወከፍ ወፈያ ብዝተረጋገጹ መኽፈሊ መንገድታት፣ ብግሉጽ ዝርዝር ክፍሊት ኣገልግሎት፣ ብቕቡል ደረሰኝን ብህዝባዊ ጸብጻብን ይምራሕ።',
      splitLink: 'ተሓታትነት ብኸመይ ይሰርሕ',
      waysEyebrow: 'መንገድታት ተሳትፎ',
      waysTitle: 'ንምሕጋዝ ካብ ሓደ ንላዕሊ መንገዲ ኣሎ።',
      waysSubtitle:
        'ኣብ ኢትዮጵያ ትሃሉ ወይ ኣብ ወጻኢ፣ ሓላፍነታዊ ምላሽ ኣብ ምህናጽ ክትሳተፍ ትኽእል ኢኻ።',
      way1Title: 'ወፈራ ደግፍ',
      way1Desc:
        'ካብ ዝኾነ ቦታ ዓለም ብዓለምለኻዊ ካርድታት፣ Apple Pay፣ Google Pay፣ ቴሌብር ወይ ኣብ ኢትዮጵያ ብዘለዋ ባንክታት ብውሕስነት ወፊ።',
      way1Cta: 'ሕጂ ወፊ',
      way2Title: 'ብኽእለትካ ሓግዝ',
      way2Desc:
        'ግዜኻ፣ ሞያዊ ክእለትካ ወይ ማሕበረሰባዊ ርክባትካ ንቲ ተበግሶ ኣበርክት።',
      way2Cta: 'ወለንተኛ ኹን',
      way3Title: 'ወፈራ ጀምር',
      way3Desc:
        'ንቕሓት ንምዕባይን ብዝግባእ ፍቓድ ብሕብረተሰብ ዝምራሕ ምእካብ ገንዘብ ንምውዳብን ሓግዝ።',
      way3Cta: 'ሓበሬታ ምእካብ ገንዘብ',
      ctaEyebrow: 'ኣካል እቲ ጻዕሪ ኹን',
      ctaTitle: 'ብሓባር ምስ እንሰርሕ ርህራሄ ይዓቢ።',
      ctaSubtitle: 'ንሕብረተሰባት ንምድጋፍ ግሉጽን ሓላፍነታውን መንገዲ ንምህናጽ ሓግዙና።',
      ctaButton: 'ርኸቡና',
    },
    campaigns: {
      eyebrow: 'ወፈራታት',
      badge: 'ህጹጽ ረድኤት · ግሉጽ ጸብጻብ',
      title: 'ዝተተኮረ ደገፍ፣ ንጹር ዕላማ።',
      subtitle:
        'ነፍሲ ወከፍ ወፈራ ዝድገፉ ሕብረተሰባት፣ ዕላማ ገንዘብ፣ ኣጠቓቕማኡን ኣቀራርባ ጸብጻብን ብንጹር ይገልጽ።',
      bannerEyebrow: 'ህጹጽ ምላሽ',
      bannerTitle: 'ነፍሲ ወከፍ ወፈያ ናብ ዝተጸገሙ ስድራቤታት መግቢ የብጽሕ።',
      bannerDesc:
        'ነፍሲ ወከፍ ወፈራ ቦታን ድሌታትን፣ ዕላማ ገንዘብ፣ ኣጠቓቕማ ገንዘብን ብኸመይ ጸብጻብ ከም ዝወጽእን ይዝርዝር።',
      bannerCta: 'ሕጂ ወፊ',
      listEyebrow: 'ንጡፋት ወፈራታት',
      listTitle: 'ህልዋት ቀዳምነታት ረድኤት መግቢ።',
      card1Location: 'ዓዲግራት፣ ምብራቕ ትግራይ',
      card1Badge: 'ህጹጽ ወፈራ',
      card1Title: 'ንሕብረተሰብ ዓዲግራት ናይ ገዛ እኽልን መሰረታዊ መግብን ሓገዝ',
      card1Desc:
        'ምስ ተሓተትቲ መሻርኽቲ ብምትሕብባር መሰረታዊ እኽሊ ንምዕዳግን ንምክፋልን ዝተበገሰ ህጹጽ ወፈራ።',
      card1TargetLabel: 'ዕላማ ወፈራ',
      card1Cta: 'ወፈራ ርኣን ወፊን',
      card2Stage: 'ደረጃ መጽናዕቲ ድሌታት',
      card2Location: 'መቐለን ማእከላይ ትግራይን',
      card2Badge: 'መጽናዕቲ',
      card2Title: 'ናይ ኣዴታትን ህጻናትን ኣመጋግባ ጥቕላላት',
      card2Desc:
        'ዝተዓቀቡ መግብታትን ጽሩይ ማይ መሳርሕን ንምብጻሕ ምስ ከባብያዊ ክሊኒካት ምትሕብባር ይጽናዕ ኣሎ።',
      card2StatusLabel: 'ኩነታት',
      card2Status: 'ምርግጋጽ መሻርኽቲ ይጽበ ኣሎ',
      card2Cta: 'መዐቀኒ ምርግጋጽ ርኣ',
    },
    campaignDetail: {
      backLabel: 'ናብ ወፈራታት ተመለስ',
      eyebrow: 'ምብራቕ ትግራይ · ውሕስነት መግቢ',
      badge: 'ህጹጽ ወፈራ · ቀጥታዊ ረድኤት',
      title: 'ንሕብረተሰብ ዓዲግራት ናይ ገዛ እኽልን መሰረታዊ መግብን ሓገዝ',
      description:
        'ምስ ተሓተትቲ ሰብኣዊ መሻርኽቲ ብምትሕብባር መሰረታዊ እኽሊ ንምዕዳግን ናብ ስድራቤታት ንምክፋልን ዝተበገሰ ህጹጽ ማሕበረሰባዊ ወፈራ።',
      caption: 'ከባቢ ሕርሻ ምብራቕ ትግራይ።',
      needEyebrow: 'ድሌትን ኣካይዳን',
      needTitle: 'ምስ ከባብያዊ ዓቕሚ ዝተወሃሃደ ቀጥታዊ ሓገዝ እኽሊ።',
      needP1:
        'ኣብ ምብራቕ ትግራይ ዝርከቡ ስድራቤታት ከቢድ ሕጽረት መግብን ምንሃር ዋጋ መሰረታዊ እኽልን የጋጥሞም ኣሎ። እዚ ወፈራ ወፈያታት ናብቶም ዝተፈተሹን ናይ ምክፋል መርበብ ዘለዎምን መሻርኽቲ የቕንዕ።',
      needP2:
        'ቀዳምነት ብደቂ ኣንስትዮ ዝምርሓ ስድራቤታት፣ ዓበይቲ ሰባትን ንኣሽቱ ቆልዑ ዘለዎም ስድራቤታትን ብግሉጽ መዐቀኒ ይወሃብ።',
      budgetTitle: 'ዝተሓስበ ኣጠቓቕማ ገንዘብ',
      budgetBadge: 'መደብ ባጀት',
      budgetDesc:
        'ምክፍፋል ገንዘብ ምስ ውዕላት መሻርኽቲ፣ ናይ ባንክ ሰነዳትን ዝርዝር ክፍሊት ኣገልግሎትን ይከታተል።',
      b1Title: 'ዕድጊ መሰረታዊ እኽልን ጥራጥሬን',
      b1Desc: 'ካብ ዝተረጋገጹ ከባብያዊ ኣቕረብቲ ዝተዓደገ ጣፍ፣ መሸላ፣ ስርናይን ዘይቲ መግብን።',
      b2Title: 'ከባብያዊ መኽዘንን ምክፋልን',
      b2Desc: 'መጓዓዝያ፣ መኽዘን ሕብረት ስራሕን ወጻኢታት ሰራሕተኛታት ምክፋልን።',
      b3Title: 'ክፍሊት ኣገልግሎትን ናጻ ምርግጋጽን',
      b3Desc: 'ክፍሊት ውሑስ መኽፈሊ ገጽ፣ ምቕያር ባጤራን ኦዲትን።',
      reportEyebrow: 'ውጽኢት ብኸመይ ይጸብጸብ',
      reportTitle: 'መረጋገጺ ቅድሚ ቁጽርታት።',
      r1Title: 'ዝተዓረቐ ምስግጋር ገንዘብ',
      r1Desc: 'ነፍሲ ወከፍ ናብ መሻርኽቲ ዝተሰጋገረ ገንዘብ ምስ ሰነዳት ባንክን ደረሰኝ ዕድግን ይዛመድ።',
      r2Title: 'ውሑስ ተበጻሕነት',
      r2Desc: 'ክብርን ድሕነትን ተጠቀምቲ ብምሕላው ብድምር ዝተረጋገጸ ጸብጻብ ይወጽእ።',
      targetLabel: 'ዕላማ ወፈራ',
      targetNote: 'ዝተረጋገጹ ደረሰኛታት ምስ ተረጋገጹ ድምር ገንዘብ ይመሓየሽ።',
      metaRegion: 'ዝትኮር ከባቢ',
      metaRegionVal: 'ዓዲግራት፣ ምብራቕ ትግራይ',
      metaPriority: 'ቀዳማይ ድሌት',
      metaPriorityVal: 'ህጹጽ መሰረታዊ እኽሊ',
      metaReach: 'ዕላማ ተበጻሕነት',
      metaReachVal: '~350 ስድራቤታት',
      donateCta: 'ንዚ ወፈራ ወፊ',
      partnerCta: 'ብዛዕባ ሽርክነት ተዘራረብ',
      footerNote: 'ብChapa (ETB ከምኡውን USD ካርድ) ከምኡውን Stripe ብውሕስነት ይፍጸም።',
    },
    donate: {
      backLabel: 'ናብ ዝርዝር ወፈራ ተመለስ',
      eyebrow: 'ንትግራይ ወፊ',
      badgeLive: 'ቀጥታዊ ውሑስ ክፍሊት ክፉት',
      badgeTest: 'ፈተነ · ሓቀኛ ክፍሊት የለን',
      badgeReady: 'ህጹጽ ሰብኣዊ ወፈራ · ቀጥታዊ ደገፍ',
      title: 'ሕያውነትካ ናብቶም ሕጂ ዝድልዩ ስድራቤታት ይበጽሕ።',
      subtitle:
        'ብውሑስ መኽፈሊ ገጽ ብቐጥታ ደግፍ — ካብ ወጻኢ ብChapa (USD ቪዛ/ማስተርካርድ) ወይ ብStripe (GBP/EUR/CAD)፣ ኣብ ኢትዮጵያ ድማ ብቴሌብር፣ CBE Birr፣ M-Pesaን ባንክታትን።',
      testTitle: 'ናይ ፈተነ ኩነታት ንጡፍ እዩ',
      testDesc:
        'ብውሑዱ ሓደ መኽፈሊ ስርዓት ብናይ ፈተነ መፍትሕ ይሰርሕ ኣሎ። ሓቀኛ ገንዘብ ኣይቁረጽን እዩ።',
      formTitle: 'ወፈያኻ ኣበርክት',
      formDesc:
        'ዞባኻ፣ መጠን ገንዘብን ኣገባብ ክፍሊትን ምረጽ። ክፍሊት ኣብ ውሑስ Chapa ወይ Stripe ገጽ ይፍጸም።',
      regionLabel: 'ካበይ ኢኻ ትውፊ ዘለኻ?',
      regionIntl: 'ካብ ወጻኢ',
      regionLocal: 'ካብ ኢትዮጵያ',
      freqLabel: 'ድግግም ወፈያ',
      freqOneTime: 'ሓደ ግዜ',
      freqMonthly: 'ወርሓዊ',
      currencyLabel: 'ባጤራ',
      amountLabel: 'ወይ ካልእ መጠን ኣእቱ',
      presetLabel: 'ኣብነት መጠን',
      receiptTitle: 'ንደረሰኝ Chapa ዘድሊ ሓበሬታ',
      receiptDesc:
        'Chapa ደረሰኝ ንምሃብ ዘድልዮ ጥራይ። ናይ ስልኪ PIN፣ ቁጽሪ ካርድ ወይ ሕሳብ ባንክ ኣይሕተትን።',
      firstNameLabel: 'ስም',
      lastNameLabel: 'ስም ኣቦ (ኣማራጺ)',
      emailLabel: 'ኢመይል ኣድራሻ',
      selectedLabel: 'ዝተመርጸ ወፈያ',
      netLabelCovered: 'ናብ መሻርኽቲ ዝበጽሕ (ክፍሊት ተሸፊኑ)',
      netLabelAfter: 'ናብ መሻርኽቲ ዝበጽሕ (ድሕሪ ዝተገመተ ክፍሊት)',
      preparingBtn: 'መኽፈሊ ይዳሎ ኣሎ…',
      continueChapa: 'ናብ Chapa ክፍሊት ቀጽል',
      continueStripe: 'ናብ Stripe ክፍሊት ቀጽል',
      connectChapa: 'Chapa ንምጅማር ኣራኽብ',
      connectStripe: 'Stripe ንምጅማር ኣራኽብ',
      selectMethod: 'Chapa ወይ Stripe ምረጽ',
      viewSteps: 'ስጉምትታት ክፍሊት ርኣ',
      chapaOneTimeNote:
        'Chapa ሓደ ግዜ ETB ከምኡውን USD ወፈያ ይቕበል። ንምቕጻል ናብ "ሓደ ግዜ" ቀይር።',
      safeNoteActive:
        'ዝርዝር ክፍሊት ኣብቲ ውሑስ መኽፈሊ ገጽ ጥራይ ይኣቱ። ኣብዚ ቁጽሪ ካርድ ወይ PIN ኣይእከብን።',
      safeNoteChapaUsd:
        'ዓለምለኻዊ USD ካርድታትን (Visa/Mastercard) ETB ክፍሊታትን ንምኽፋት CHAPA_SECRET_KEY ኣብ Settings → Secrets ኣእቱ።',
      safeNoteChapaEtb:
        'ቴሌብር፣ CBE Birr፣ M-Pesaን ባንክታትን ብETB ንምኽፋት CHAPA_SECRET_KEY ኣብ Settings → Secrets ኣእቱ።',
      safeNoteStripe:
        'GBP፣ EUR፣ CAD፣ Apple Pay ከምኡውን Google Pay ንምኽፋት STRIPE_SECRET_KEY ኣብ Settings → Secrets ኣእቱ።',
      safeNoteOther:
        'ንቅልጡፍ ውሑስ ክፍሊት Visa/Mastercard፣ Apple Pay/Google Pay፣ ቴሌብር ወይ ናይ ውሽጢ ዓዲ መኽፈሊ ምረጽ።',
      campaignCardEyebrow: 'ዝተመርጸ ወፈራ',
      campaignCardTitle: 'ንሕብረተሰብ ዓዲግራት ናይ ገዛ እኽልን መሰረታዊ መግብን ሓገዝ',
      campaignMethod: 'ዝተመርጸ ኣገባብ',
      campaignChannel: 'መኽፈሊ መንገዲ',
      campaignStatus: 'ኩነታት ወፈራ',
      campaignStatusVal: 'ህጹጽ ሰብኣዊ ወፈራ',
      readinessEyebrow: 'ኩነታት መኽፈሊ ስርዓት',
      readinessChapa: 'Chapa (ETB + USD ካርድታት)',
      readinessStripe: 'Stripe (ኣማራጺ · GBP/EUR/CAD)',
      readinessNote:
        'መፍትሓት API ኣብ ሰርቨር ጥራይ ይንበቡ፣ ናብ ብራውዘር ኣይለኣኹን።',
      modeLive: 'ቀጥታዊ',
      modeTest: 'ፈተነ',
      modeChecking: 'ይምርመር ኣሎ…',
      modeOptional: 'ኣማራጺ',
      modeAwaitingChapa: 'CHAPA_SECRET_KEY ይጽበ ኣሎ',
      promiseEyebrow: 'መብጽዓና',
      promiseTitle: 'ነፍሲ ወከፍ ወፈያ ብንጹር ውሕስነትን ግሉጽ ተሓታትነትን ይድገፍ።',
      promiseLink: 'መደብ ተሓታትነትና ኣንብብ',
      safeguards: [
        'ዝተረጋገጸ ሕጋዊ ተቐባሊ',
        'ብጽሑፍ ዝተኣስረ ውዕል መሻርኽቲ',
        'ዝተፈቕደ መኽፈሊ ኣገልግሎት',
        'ንጹር ሓበሬታ ክፍሊትን ምስግጋርን',
        'ህዝባዊ ፋይናንሳዊ ጸብጻብ',
      ],
      returnSuccessTitle: (provider: string) =>
        `ካብ ${provider === 'chapa' ? 'Chapa' : 'Stripe'} ክፍሊት ተመሊስካ`,
      returnCancelledTitle: 'ክፍሊት ተሰሪዙ',
      returnSuccessDesc:
        'ምስ ስድራቤታት ትግራይ ብምቛምኩም የቐንየልና። መወዳእታ ምርግጋጽ ክፍሊትን ደረሰኝን ኣብ ሰርቨርና ብውሕስነት ይዛዘም።',
      returnCancelledDesc:
        'ዝኾነ ክፍሊት ኣይተጀመረን። ኣብ ዝኾነ ግዜ መጠን ወይ ኣገባብ ክፍሊት ቀይርካ ክትምለስ ትኽእል።',
      dismissLabel: 'መልእኽቲ ዕጸው',
      handoffTitle: (provider: string, mode: string) =>
        `ውሑስ ${provider === 'chapa' ? 'Chapa' : 'Stripe'} ክፍሊት ድሉው እዩ (${mode})`,
      handoffDesc: (total: string) =>
        `ድምር: ${total}። ክፍሊት ኣብቲ ዝተረጋገጸ ገጽ ዛዝም።`,
      handoffOpen: (provider: string) =>
        `ውሑስ ${provider === 'chapa' ? 'Chapa' : 'Stripe'} ክፍሊት ክፈት`,
    },
    paymentPanel: {
      heading: 'ኣገባብ ክፍሊት ምረጽ',
      subheading: 'ዝተገመተ ክፍሊትን ስጉምትታትን ንምርኣይ ኣገባብ ክፍሊት ምረጽ።',
      cards: 'ካርድታት',
      compare: 'ኣነጻጽር',
      colMethod: 'ኣገባብ',
      colRecurring: 'ድግግም',
      colFee: 'ግምት ክፍሊት',
      colSettlement: 'ምስግጋር',
      colStage: 'መንገዲ',
      supported: 'ዝተደገፈ',
      oneTime: 'ሓደ ግዜ',
      settlement: 'ምስግጋር',
      feeTitle: 'ዝተገመተ ዝርዝር ክፍሊት',
      exampleGift: 'ኣብነት ወፈያ',
      estFee: 'ግምት ክፍሊት ኣገልግሎት',
      estNet: 'ናብ መሻርኽቲ ዝበጽሕ',
      coverFeePrefix: 'ዝተገመተ ክፍሊት ኣገልግሎት ሸፍን (+',
      coverFeeSuffix: ') 100% ወፈያኻ ንስድራቤታት ትግራይ ክበጽሕ',
      howItWorks: 'ብኸመይ ይሰርሕ',
      safeguards: 'ውሕስነት ወፈይቲ',
      footerNote:
        'ውሑስ ክፍሊት ብChapa (ETB ከምኡውን USD ካርድ) ከምኡውን Stripe (ኣማራጺ)።',
    },
    mission: {
      eyebrow: 'ዕላማና',
      title: 'ሓልዮት፣ ክብርን ተሓታትነትን።',
      description:
        'GoFund Tigray ህጹጽ ዓለምለኻውን ከባብያውን ሕያውነት ምስቶም ሕጽረት መግቢ ዝገጥሞ ሕብረተሰብ ዘገልግሉ ሰብኣዊ ረድኤት የራኽብ።',
      whoEyebrow: 'መን ኢና',
      whoTitle: 'ንጹር ዕላማ ዘለዎ ዲጂታላዊ ተበግሶ።',
      whoDesc:
        'ኣብ ትግራይ ዝርከቡ ስድራቤታት ህጹጽ ቅልውላው መግቢ የጋጥሞም ኣሎ። GoFund Tigray ንዲያስፖራን ከባብያውያን ደገፍትን ምስ ተሓተትቲ መሻርኽቲ ብምርኻብ ሓገዝ ብቅልጡፍን ብግሉጽን ክበጽሕ ይሰርሕ።',
      doTitle: 'እንታይ ንገብር',
      doDesc:
        'ሰባት ብዓለምለኻውን ከባብያውን መኽፈሊ መንገድታት ንህጹጽ ረድኤት መግቢ ክድግፉን ግሉጽ ጸብጻብ ክከታተሉን ዝኽእሉ ቀጥታዊ ውሑስ መድረኽ ነቕርብ።',
      principlesTitle: 'መትከላትና',
      principles: [
        {
          title: 'ሰብኣዊ ክብሪ',
          desc: 'ሰባት ናብ ምስሊ ምእካብ ገንዘብ ወይ ቁጽሪ ጥራይ ኣይውረዱን።',
        },
        {
          title: 'ተሓታትነት',
          desc: 'ወፈያታትን ወጻኢታት መደብን ክከታተሉ ዝኽእሉ ክኾኑ ኣለዎም።',
        },
        {
          title: 'ሽርክነት',
          desc: 'ከባብያዊ ዓቕሚ ምስ ዘለዎም ብቑዓት ትካላት ምስራሕ።',
        },
        {
          title: 'ቅንዕና',
          desc: 'ዝተረጋገጸ ሓበሬታ ካብ ግምታትን መደባትን ብንጹር ምፍላይ።',
        },
      ],
      commitTitle: 'መብጽዓና',
      commitDesc:
        'ነፍሲ ወከፍ ወፈራ ኣብ ተሓታቲ ኣወሃህባ መሻርኽቲ፣ ውሑስ መኽፈሊ ገጽን ግሉጽ ፋይናንሳዊ ዕርቅን ዝተመስረተ እዩ።',
    },
    impact: {
      eyebrow: 'ጽልዋና',
      title: 'መረጋገጺ ቅድሚ ቁጽርታት።',
      description:
        'ዝዕቀኑ ውጽኢታት ብሰነዳት መሻርኽትን ግቡእ ምርግጋጽን ምስ ተደገፉ ጥራይ ንዝርግሕ።',
      noticeTitle: 'ክሳብ ሕጂ ዝተዘርግሐ ቁጽሪ ጽልዋ የለን',
      noticeDesc:
        'ዝተፈጠሩ ድምር ወፈያታት፣ ቁጽሪ ተጠቀምቲ ወይ ቁጽሪ ምክፋል መግቢ ኣይነርእን።',
      listTitle: 'ጸብጻብ መሻርኽቲ ምስ ተረጋገጸ፣ እዚ ገጽ እዚ ይዝርግሕ:',
      items: [
        'ዝተቐበልናዮ ገንዘብን ክፍሊት ኣገልግሎትን',
        'ናብ ተግበርቲ መሻርኽቲ ዝተሰጋገረ ገንዘብ',
        'ዝተዓደገ መግብን መሰረታዊ ቀረባትን',
        'ቦታታት ምክፋልን እዋን ጸብጻብን',
        'ብውሑስ ድምር ዝተረጋገጸ ተበጻሕነት ስድራቤታት',
      ],
    },
    transparency: {
      eyebrow: 'ግሉጽነት',
      badge: 'ግሉጽ ተሓታትነትን ጸብጻብን',
      title: 'ነፍሲ ወከፍ ወፈያ ተሓታቲ ክኸውን ኣለዎ።',
      description:
        'ንጹር ፋይናንሳዊ ሰነዳት፣ ዝተረጋገጸ ጸብጻብ መሻርኽትን ውሑስ መኽፈሊ ገጽን ንነፍሲ ወከፍ ወፋይን ስድራቤትን ይሕሉ።',
      pillars: [
        {
          title: 'ፋይናንሳዊ ሰነዳት',
          desc: 'ሰነዳት መኽፈሊ፣ ክፍሊታት፣ ደረሰኛታትን ምስግጋራት መሻርኽትን ምዕራቕ።',
        },
        {
          title: 'ምርግጋጽ መሻርኽቲ',
          desc: 'ምዝገባ፣ ስልጣን፣ ባንክን ዓቕሚ መደብን ምርግጋጽ።',
        },
        {
          title: 'መረጋገጺ ምክፋል',
          desc: 'ድሕነት ተጠቀምቲ ብምሕላው ጸብጻባት መሻርኽትን መረጋገጺን ምዝርጋሕ።',
        },
      ],
      discloseEyebrow: 'ህዝባዊ ጸብጻብ',
      discloseTitle: 'እንታይ ነርኢ',
      disclosures: [
        'ሕጋዊ ስምን ሓበሬታ ምዝገባን ናይቲ ተቐባሊ ትካል።',
        'ዕላማ ወፈራ፣ ግብ፣ ዕድመን ገደባትን።',
        'ክፍሊት ምስግጋርን ምቕያር ባጤራን።',
        'ዝተኣከበ፣ ዝተሰጋገረ፣ ዝወጸን ዝተረፈን ገንዘብ።',
        'ምዕባለ መደብን ብናጻ ክምርመሩ ዝኽእሉ ጸብጻባትን።',
      ],
      protectEyebrow: 'ብሕታዊ ሓበሬታን ውሕስነትን',
      protectTitle: 'እንታይ ንሕሉ',
      protectDesc:
        'ሓበሬታ ክፍሊት ወፈይቲ፣ ንሰባት ኣብ ሓደጋ ከእቱ ዝኽእል ልክዕ ኣድራሻ፣ ከምኡውን ብዘይ ፍቓድ ዝተኻፈለ ውልቃዊ ሓበሬታ።',
      gateTitle: 'ውሑስ መኽፈሊ ገጽ',
      gateDesc:
        'ቁጽሪ ካርድ፣ ሓበሬታ ባንክን PINን ኣብ Chapaን Stripeን ዝርከቡ ውሑሳት ገጻት ጥራይ ይኣትዉ — ኣብ GoFund Tigray ኣይዕቀቡን።',
      stdEyebrow: 'መዐቀኒ ምሕደራ',
      stdTitle: 'መዐቀኒታት ተሓታትነትን ምርግጋጽን',
      stdCta: 'ናብ ገጽ ወፈያ ኪድ',
      checklist: [
        'ሕጋዊ ተቐባሊ ትካል ምልላይን ምርግጋጽን።',
        'ግደታት፣ ሓለዋ ገንዘብ፣ ክፍሊታትን ጸብጻብን ዝገልጽ ጽሑፋዊ ውዕል ምሓዝ።',
        'እቲ ትካል ወፈያ ንምቕባል ፍቓድ ከም ዘለዎ ምርግጋጽ።',
        'ውሑስ መኽፈሊ ገጽ፣ ዕርቂ፣ ሰነዳት ኦዲትን ሕጋዊ ምክትታልን ምዕቃብ።',
      ],
    },
    stories: {
      eyebrow: 'ታሪኻትን ዜናታትን',
      title: 'ብሓላፍነት ስማዕ፣ ተማሃርን ኣካፍልን።',
      description: 'ሓበሬታታት ብፍቓድ፣ ዓውደ-ጽሑፍን ክብርን ድምጺ ሕብረተሰባት ከንጸባርቑ ኣለዎም።',
      cardTitle: 'ታሪኻት ካብ ሜዳ ኣብዚ ክቐርቡ እዮም',
      cardDesc:
        'ዝተረጋገጹ ዜናታት መሻርኽቲ፣ ዓወታት መደብን ርእይቶታት ሕብረተሰብን ነቕርብ። ስእልታትን ውልቃዊ ታሪኻትን ብፍቓድ ጥራይ ይቐርቡ።',
      cta: 'መብጽዓታት ውሕስነትና ኣንብብ',
    },
    volunteer: {
      eyebrow: 'ወለንተኛ ኹን',
      title: 'ክእለትካ ኣምጽእ። ነቲ ጻዕሪ ኣበርትዕ።',
      description: 'ግዜኦም፣ ሞያዊ ክእለቶም ወይ ማሕበረሰባዊ ርክባቶም ከበርክቱ ዝደልዩ ሰባት ንቕበል።',
      heading: 'ድሌት ወለንተኛነት',
      placeholder: 'ብዛዕባ ድሌትካን ክእለትካን ሓጺር ሓበሬታ ጸሓፍ...',
    },
    fundraise: {
      eyebrow: 'ማሕበረሰባዊ ምእካብ ገንዘብ',
      title: 'ተወሳኺ ሰባት ክሳተፉ ሓግዝ።',
      description:
        'ብሕብረተሰብ ዝምራሕ ምእካብ ገንዘብ ምስ ብቑዕ ተቐባልን ንጹር ውሕስነትን ምስ ዝወሃሃድ ንቕሓትን ሓድነትን ይሃንጽ።',
      noticeTitle: 'ወፈራ ቅድሚ ምጅማርካ',
      noticeDesc:
        'በጃኻ ቅድሚ ኩሉ ርኸቡና። ተቐባሊ መሻርኽቲ፣ ኣጠቓቕማ ገንዘብ፣ ኣገባብ ምእካብን መልእኽትን ብጽሑፍ ምስ ተሰማምዐ ፍቓድ ንህብ።',
      heading: 'ድሌት ምእካብ ገንዘብ',
      placeholder: 'ብዛዕባ ሓሳብ ወፈራኻ ሓጺር ሓበሬታ ጸሓፍ...',
    },
    contact: {
      eyebrow: 'ርኸቡና',
      title: 'ብሓላፍነት ብሓባር ንህነጽ።',
      description: 'ካብ ሰብኣዊ ትካላት፣ መሻርኽቲ፣ ወለንተኛታትን ደገፍትን ክንሰምዕ ንደሊ።',
      heading: 'ሓፈሻዊ ሕቶ',
      placeholder: 'ብዛዕባ ሕቶኻ ወይ ሓሳብካ ጸሓፍ...',
    },
    faqs: {
      eyebrow: 'ተደጋጊሞም ዝሕተቱ ሕቶታት',
      title: 'ንጹራት መልስታት እምነት ይሃንጹ።',
      description:
        'ብውሕስነት ብኸመይ ከም ትውፊን ሓገዝ ብኸመይ ናብ ስድራቤታት ትግራይ ከም ዝበጽሕን።',
      items: [
        {
          question: 'GoFund Tigray ብኸመይ ይሰርሕ?',
          answer:
            'GoFund Tigray ህጹጽ ዓለምለኻውን ከባብያውን ሓድነት ብቐጥታ ምስቶም ኣብ ትግራይ ብሕጽረት መግቢ ንዝተጎድኡ ስድራቤታት ዘገልግሉ ተሓተትቲ መሻርኽቲ የራኽብ።',
        },
        {
          question: 'ብኸመይ ክውፊ ይኽእል?',
          answer:
            'ካብ ወጻኢ ዝኾነ ሰብ ብChapa (Visa/Mastercard ብUSD) ወይ ብStripe (USD, GBP, EUR, CAD, Apple Pay, Google Pay) ክውፊ ይኽእል። ኣብ ኢትዮጵያ ድማ ብቴሌብር፣ CBE Birr፣ M-Pesaን ባንክታትን ብETB ክውፈ ይከኣል።',
        },
        {
          question: 'ሓበሬታ ክፍሊተይ ውሑስ ድዩ?',
          answer:
            'እወ። ቁጽሪ ካርድ፣ ሓበሬታ ባንክን PINን ኣብዚ ገጽ ኣይኣትዉን። ኩሉ ክፍሊት ብቐጥታ ኣብ ውሑስ ገጽ Chapa ወይ Stripe ይፍጸም።',
        },
        {
          question: 'ወፈያታት ናበይ ከም ዝኸዱ ብኸመይ ተርእዩ?',
          answer:
            'ዝተዓረቐ ፋይናንሳዊ ጸብጻብ፣ ክፍሊት ኣገልግሎት፣ ምስግጋር ገንዘብ ናብ መሻርኽትን ዝተረጋገጸ ጸብጻብ ምክፋልን ብውሑስ ድምር ነቕርብ።',
        },
        {
          question: 'ናይ መግቢ ሓገዝ መን የከፋፍሎ?',
          answer:
            'ዝተረጋገጹ ሰብኣዊ ትካላትን ናይ ምዕዳግን ምክፋልን መርበብ ዘለዎም ከባብያዊ መሻርኽትን ብቐጥታ የከፋፍሉ።',
        },
      ],
    },
    form: {
      demoNote: 'ናይ ፈተነ ቅጥዒ ጥራይ። ሓበሬታኻ ኣይልእኽን ኣይዕቅብን።',
      nameLabel: 'ስምካ',
      namePlaceholder: 'ምሉእ ስም',
      emailLabel: 'ኢመይል ኣድራሻ',
      emailPlaceholder: 'you@domain.org',
      messageLabel: 'ብኸመይ ክትሕግዝ ትደሊ?',
      submit: 'ሕቶ ስደድ',
      clear: 'ቅጥዒ ኣጽሪ',
      status: (name: string) =>
        `የቐንየልና ${name}። እዚ ናይ ፈተነ ቅጥዒ ጥራይ እዩ፤ ሓበሬታኻ ኣይተላእኸን ኣይተዓቀበን።`,
    },
  },
} as const;
