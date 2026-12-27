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
  am: {
    home: 'GoFund Tigray — በጋራ ትግራይን መመገብ እንችላለን',
    mission: 'GoFund Tigray — ተልእኮአችን',
    campaigns: 'GoFund Tigray — ዘመቻዎች',
    'campaign-detail': 'GoFund Tigray — የዘመቻ ዝርዝር',
    donate: 'GoFund Tigray — ይለግሱ',
    impact: 'GoFund Tigray — ተፅዕኖአችን',
    stories: 'GoFund Tigray — ታሪኮች እና ዜናዎች',
    transparency: 'GoFund Tigray — ግልፅነት',
    volunteer: 'GoFund Tigray — በጎ ፈቃደኛ ይሁኑ',
    fundraise: 'GoFund Tigray — ገንዘብ ያሰባስቡ',
    faqs: 'GoFund Tigray — ተደጋጋሚ ጥያቄዎች',
    contact: 'GoFund Tigray — ያግኙን',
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
        'All contributions are processed through encrypted checkout pages with open, reconciled reporting.',
      commitmentTest:
        'Checkout is currently running in sandbox verification mode.',
      badgeLive: 'Live · Secure checkout active',
      badgeTest: 'Verification mode',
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
        'Every contribution is directed through verified payment channels with clear fee breakdowns, partner receipts, and public reporting.',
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
      card2Stage: 'Partner coordination',
      card2Location: 'Mekelle & Central Tigray',
      card2Badge: 'Upcoming',
      card2Title: 'Maternal & Child Nutrition Kits',
      card2Desc:
        'Coordinating with local clinics to deliver fortified nutrition supplements and clean-water essentials.',
      card2StatusLabel: 'Status',
      card2Status: 'Preparing launch',
      card2Cta: 'Review our accountability standards',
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
        'Secure checkout processing, currency settlement, and third-party audit reconciliation.',
      reportEyebrow: 'How results are reported',
      reportTitle: 'Accountable reporting.',
      r1Title: 'Reconciled transfers',
      r1Desc:
        'Every batch transfer to the implementing partner is matched to bank settlement records and procurement receipts.',
      r2Title: 'Safeguarded reach',
      r2Desc:
        'Household reach is published in safe aggregated totals, protecting beneficiary identities and sensitive locations.',
      targetLabel: 'Campaign target',
      targetNote:
        'Progress updates as confirmed partner receipts are reconciled.',
      metaRegion: 'Target region',
      metaRegionVal: 'Adigrat, Eastern Tigray',
      metaPriority: 'Priority need',
      metaPriorityVal: 'Emergency staple grain',
      metaReach: 'Target reach',
      metaReachVal: '~350 households',
      donateCta: 'Donate to this campaign',
      partnerCta: 'Discuss a partnership',
      footerNote:
        'Processed securely via Chapa (ETB & USD cards) and Stripe.',
    },
    donate: {
      backLabel: 'Back to Campaign Detail',
      eyebrow: 'Donate to Tigray',
      badgeLive: 'Live secure checkout active',
      badgeTest: 'Verification mode',
      badgeReady: 'Urgent Relief Appeal · Direct Support',
      title: 'Your generosity reaches families who need it now.',
      subtitle:
        'Support families directly through encrypted checkout — Visa and Mastercard worldwide, or Telebirr, CBE Birr, M-Pesa, and local banks in Ethiopia.',
      testTitle: 'Verification mode',
      testDesc:
        'Checkout is currently running in verification mode while final provider onboarding completes.',
      formTitle: 'Make a contribution',
      formDesc:
        'Choose your region, amount, and payment method to complete your contribution safely.',
      regionLabel: 'Where are you donating from?',
      regionIntl: 'International',
      regionLocal: 'Ethiopia',
      freqLabel: 'Contribution frequency',
      freqOneTime: 'One-time',
      freqMonthly: 'Monthly',
      currencyLabel: 'Currency',
      amountLabel: 'Or enter another amount',
      presetLabel: 'Suggested amount',
      receiptTitle: 'Receipt details',
      receiptDesc:
        'Used to issue your official contribution receipt.',
      firstNameLabel: 'First name',
      lastNameLabel: 'Last name (optional)',
      emailLabel: 'Email address',
      selectedLabel: 'Selected contribution',
      netLabelCovered: 'Est. net reaching partner (fee covered)',
      netLabelAfter: 'Est. net reaching partner (after est. fee)',
      preparingBtn: 'Preparing checkout…',
      continueChapa: 'Continue to Chapa checkout',
      continueStripe: 'Continue to Stripe checkout',
      connectChapa: 'Checkout currently unavailable',
      connectStripe: 'Checkout currently unavailable',
      selectMethod: 'Select a payment method',
      viewSteps: 'View checkout steps',
      chapaOneTimeNote:
        'This method supports one-time contributions. Switch frequency to One-time to continue.',
      safeNoteActive:
        'All contributions are completed on encrypted checkout pages with official receipts.',
      safeNoteChapaUsd:
        'International USD card contributions are processed securely through Chapa.',
      safeNoteChapaEtb:
        'Local ETB contributions are processed securely through Chapa.',
      safeNoteStripe:
        'International card and wallet contributions are processed securely through Stripe.',
      safeNoteOther:
        'Select your preferred payment method to review steps and estimated fees.',
      campaignCardEyebrow: 'Selected campaign',
      campaignCardTitle:
        'Household Grain & Essential Food Support for Adigrat Communities',
      campaignMethod: 'Selected method',
      campaignChannel: 'Provider channel',
      campaignStatus: 'Campaign status',
      campaignStatusVal: 'Urgent relief appeal',
      readinessEyebrow: 'Checkout status',
      readinessChapa: 'Chapa (ETB + USD Cards)',
      readinessStripe: 'Stripe (GBP/EUR/CAD)',
      readinessNote:
        'All transactions are verified securely with official partner receipts.',
      modeLive: 'Active',
      modeTest: 'Verification',
      modeChecking: 'Checking…',
      modeOptional: 'Supported',
      modeAwaitingChapa: 'Unavailable',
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
        'Thank you for standing with families in Tigray. Your contribution confirmation and receipt are being finalized securely.',
      returnCancelledDesc:
        'You can adjust the amount or choose another payment method whenever you are ready.',
      dismissLabel: 'Dismiss status message',
      handoffTitle: (provider: string, mode: string) =>
        `Secure ${provider === 'chapa' ? 'Chapa' : 'Stripe'} checkout ready (${mode})`,
      handoffDesc: (total: string) =>
        `Total: ${total}. Complete your contribution on the provider's verified page.`,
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
      exampleGift: 'Contribution',
      estFee: 'Est. processing fee',
      estNet: 'Est. net to partner',
      coverFeePrefix: 'Cover estimated processing fee (+',
      coverFeeSuffix: ') so 100% of your gift supports families in Tigray',
      howItWorks: 'How it works',
      safeguards: 'Donor safeguards',
      footerNote:
        'Encrypted checkout via Chapa (ETB & USD cards) and Stripe.',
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
          desc: 'Share clear, verified updates about every relief effort.',
        },
      ],
      commitTitle: 'Our commitment',
      commitDesc:
        'Every campaign is structured around accountable partner delivery, encrypted checkout, and open financial reconciliation so supporters can see how their generosity supports families in Tigray.',
    },
    impact: {
      eyebrow: 'Our impact',
      title: 'Accountable results that matter.',
      description:
        'We track and share verified outcomes across every campaign alongside our implementing partners.',
      noticeTitle: 'Transparent reporting commitment',
      noticeDesc:
        'Every campaign report is compiled directly from verified partner delivery records and reconciled bank transfers.',
      listTitle: 'What every verified campaign report covers:',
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
        'Clear financial records, verified partner reporting, and encrypted checkout protect every supporter and every household.',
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
        'Donor privacy, sensitive beneficiary details, exact locations that could put people at risk, and personal information shared without consent.',
      gateTitle: 'Encrypted checkout',
      gateDesc:
        'Every contribution is processed directly through encrypted Chapa and Stripe checkout pages for your protection.',
      stdEyebrow: 'Governance standards',
      stdTitle: 'Accountability & verification standards',
      stdCta: 'Go to donate page',
      checklist: [
        'Identify and verify the legal recipient organization.',
        'Obtain written agreement defining roles, custody of funds, fees, refunds and reporting.',
        'Confirm the organization is permitted to solicit and receive intended donations.',
        'Maintain secure checkout, reconciliation, audit logs, and legal oversight.',
      ],
    },
    stories: {
      eyebrow: 'Stories and updates',
      title: 'Listen, learn and share responsibly.',
      description:
        'Updates reflect the voices and realities of communities, with consent, context and respect.',
      cardTitle: 'Stories from our relief efforts',
      cardDesc:
        'We publish verified partner updates, programme milestones and community perspectives. Images and personal stories are shared with informed consent and care.',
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
            'Yes. All contributions are completed directly on encrypted Chapa or Stripe checkout pages.',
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
      demoNote: 'Share your message with the GoFund Tigray team.',
      nameLabel: 'Your name',
      namePlaceholder: 'Full name',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@domain.org',
      messageLabel: 'How would you like to help?',
      submit: 'Submit inquiry',
      clear: 'Clear form',
      status: (name: string) =>
        `Thank you, ${name}. We appreciate you reaching out to GoFund Tigray.`,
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
        'መኽፈሊ ስርዓት ኣብ መስርሕ ምርግጋጽ ይርከብ።',
      badgeLive: 'ቀጥታዊ · ውሑስ ክፍሊት ክፉት',
      badgeTest: 'ምርግጋጽ',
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
      card2Stage: 'ምውህሃድ መሻርኽቲ',
      card2Location: 'መቐለን ማእከላይ ትግራይን',
      card2Badge: 'ዝመጽእ',
      card2Title: 'ናይ ኣዴታትን ህጻናትን ኣመጋግባ ጥቕላላት',
      card2Desc:
        'ዝተዓቀቡ መግብታትን ጽሩይ ማይ መሳርሕን ንምብጻሕ ምስ ከባብያዊ ክሊኒካት ምትሕብባር ይካየድ ኣሎ።',
      card2StatusLabel: 'ኩነታት',
      card2Status: 'ኣብ ምድላው',
      card2Cta: 'መዐቀኒ ተሓታትነትና ርኣ',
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
      reportTitle: 'ተሓታቲ ጸብጻብ።',
      r1Title: 'ዝተዓረቐ ምስግጋር ገንዘብ',
      r1Desc: 'ነፍሲ ወከፍ ናብ መሻርኽቲ ዝተሰጋገረ ገንዘብ ምስ ሰነዳት ባንክን ደረሰኝ ዕድግን ይዛመድ።',
      r2Title: 'ውሑስ ተበጻሕነት',
      r2Desc: 'ክብርን ድሕነትን ተጠቀምቲ ብምሕላው ብድምር ዝተረጋገጸ ጸብጻብ ይወጽእ።',
      targetLabel: 'ዕላማ ወፈራ',
      targetNote: 'ዝተረጋገጹ ደረሰኛታት መሻርኽቲ ምስ ተዓረቑ ምዕባለ ይመሓየሽ።',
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
      badgeTest: 'ምርግጋጽ',
      badgeReady: 'ህጹጽ ሰብኣዊ ወፈራ · ቀጥታዊ ደገፍ',
      title: 'ሕያውነትካ ናብቶም ሕጂ ዝድልዩ ስድራቤታት ይበጽሕ።',
      subtitle:
        'ብውሑስ መኽፈሊ ገጽ ብቐጥታ ደግፍ — ካብ ወጻኢ ብChapa (USD ቪዛ/ማስተርካርድ) ወይ ብStripe፣ ኣብ ኢትዮጵያ ድማ ብቴሌብር፣ CBE Birr፣ M-Pesaን ባንክታትን።',
      testTitle: 'መስርሕ ምርግጋጽ',
      testDesc:
        'መኽፈሊ ስርዓት ኣብ መወዳእታ ምርግጋጽ ይርከብ።',
      formTitle: 'ወፈያኻ ኣበርክት',
      formDesc:
        'ዞባኻ፣ መጠን ገንዘብን ኣገባብ ክፍሊትን ምረጽ።',
      regionLabel: 'ካበይ ኢኻ ትውፊ ዘለኻ?',
      regionIntl: 'ካብ ወጻኢ',
      regionLocal: 'ካብ ኢትዮጵያ',
      freqLabel: 'ድግግም ወፈያ',
      freqOneTime: 'ሓደ ግዜ',
      freqMonthly: 'ወርሓዊ',
      currencyLabel: 'ባጤራ',
      amountLabel: 'ወይ ካልእ መጠን ኣእቱ',
      presetLabel: 'ዝተሓሰበ መጠን',
      receiptTitle: 'ሓበሬታ ደረሰኝ',
      receiptDesc: 'ወግዓዊ ደረሰኝ ወፈያኻ ንምድላው ይጥቀም።',
      firstNameLabel: 'ስም',
      lastNameLabel: 'ስም ኣቦ (ኣማራጺ)',
      emailLabel: 'ኢመይል ኣድራሻ',
      selectedLabel: 'ዝተመርጸ ወፈያ',
      netLabelCovered: 'ናብ መሻርኽቲ ዝበጽሕ (ክፍሊት ተሸፊኑ)',
      netLabelAfter: 'ናብ መሻርኽቲ ዝበጽሕ (ድሕሪ ዝተገመተ ክፍሊት)',
      preparingBtn: 'መኽፈሊ ይዳሎ ኣሎ…',
      continueChapa: 'ናብ Chapa ክፍሊት ቀጽል',
      continueStripe: 'ናብ Stripe ክፍሊት ቀጽል',
      connectChapa: 'ክፍሊት ሕጂ ኣይክፈትን',
      connectStripe: 'ክፍሊት ሕጂ ኣይክፈትን',
      selectMethod: 'ኣገባብ ክፍሊት ምረጽ',
      viewSteps: 'ስጉምትታት ክፍሊት ርኣ',
      chapaOneTimeNote:
        'እዚ ኣገባብ ሓደ ግዜ ወፈያ ይቕበል። ንምቕጻል ናብ "ሓደ ግዜ" ቀይር።',
      safeNoteActive:
        'ኩሉ ወፈያታት ብወግዓዊ ደረሰኝ ኣብ ውሑስ መኽፈሊ ገጽ ይፍጸም።',
      safeNoteChapaUsd:
        'ዓለምለኻዊ USD ካርድ ወፈያታት ብChapa ብውሕስነት ይፍጸሙ።',
      safeNoteChapaEtb:
        'ናይ ውሽጢ ዓዲ ETB ወፈያታት ብChapa ብውሕስነት ይፍጸሙ።',
      safeNoteStripe:
        'ዓለምለኻዊ ወፈያታት ብStripe ብውሕስነት ይፍጸሙ።',
      safeNoteOther:
        'ስጉምትታትን ዝተገመተ ክፍሊትን ንምርኣይ ኣገባብ ክፍሊት ምረጽ።',
      campaignCardEyebrow: 'ዝተመርጸ ወፈራ',
      campaignCardTitle: 'ንሕብረተሰብ ዓዲግራት ናይ ገዛ እኽልን መሰረታዊ መግብን ሓገዝ',
      campaignMethod: 'ዝተመርጸ ኣገባብ',
      campaignChannel: 'መኽፈሊ መንገዲ',
      campaignStatus: 'ኩነታት ወፈራ',
      campaignStatusVal: 'ህጹጽ ሰብኣዊ ወፈራ',
      readinessEyebrow: 'ኩነታት ክፍሊት',
      readinessChapa: 'Chapa (ETB + USD ካርድታት)',
      readinessStripe: 'Stripe (GBP/EUR/CAD)',
      readinessNote:
        'ኩሎም ክፍሊታት ብወግዓዊ ደረሰኝ መሻርኽቲ ብውሕስነት ይረጋገጹ።',
      modeLive: 'ንጡፍ',
      modeTest: 'ምርግጋጽ',
      modeChecking: 'ይምርመር ኣሎ…',
      modeOptional: 'ዝተደገፈ',
      modeAwaitingChapa: 'ሕጂ ኣይክፈትን',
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
        'ምስ ስድራቤታት ትግራይ ብምቛምኩም የቐንየልና። ምርግጋጽ ክፍሊትን ደረሰኝን ብውሕስነት ይዛዘም ኣሎ።',
      returnCancelledDesc:
        'ኣብ ዝኾነ ግዜ መጠን ወይ ኣገባብ ክፍሊት ቀይርካ ክትምለስ ትኽእል።',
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
      exampleGift: 'ወፈያ',
      estFee: 'ግምት ክፍሊት ኣገልግሎት',
      estNet: 'ናብ መሻርኽቲ ዝበጽሕ',
      coverFeePrefix: 'ዝተገመተ ክፍሊት ኣገልግሎት ሸፍን (+',
      coverFeeSuffix: ') 100% ወፈያኻ ንስድራቤታት ትግራይ ክበጽሕ',
      howItWorks: 'ብኸመይ ይሰርሕ',
      safeguards: 'ውሕስነት ወፈይቲ',
      footerNote:
        'ውሑስ ክፍሊት ብChapa (ETB ከምኡውን USD ካርድ) ከምኡውን Stripe።',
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
          desc: 'ብዛዕባ ነፍሲ ወከፍ ጻዕሪ ረድኤት ንጹርን ዝተረጋገጸን ሓበሬታ ምክፋል።',
        },
      ],
      commitTitle: 'መብጽዓና',
      commitDesc:
        'ነፍሲ ወከፍ ወፈራ ኣብ ተሓታቲ ኣወሃህባ መሻርኽቲ፣ ውሑስ መኽፈሊ ገጽን ግሉጽ ፋይናንሳዊ ዕርቅን ዝተመስረተ እዩ።',
    },
    impact: {
      eyebrow: 'ጽልዋና',
      title: 'ተሓታትን ጭቡጥን ውጽኢት።',
      description:
        'ምስ መሻርኽትና ብምትሕብባር ዝተረጋገጹ ውጽኢታት ነፍሲ ወከፍ ወፈራ ንከታተልን ነካፍልን።',
      noticeTitle: 'መብጽዓ ግሉጽ ጸብጻብ',
      noticeDesc:
        'ነፍሲ ወከፍ ጸብጻብ ወፈራ ብቐጥታ ካብ ዝተረጋገጹ ሰነዳት መሻርኽትን ዝተዓረቑ ምስግጋራት ባንክን ይዳሎ።',
      listTitle: 'ነፍሲ ወከፍ ዝተረጋገጸ ጸብጻብ ወፈራ ዘጠቓልሎ:',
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
        'ብሕታዊ ሓበሬታ ወፈይቲ፣ ንሰባት ኣብ ሓደጋ ከእቱ ዝኽእል ልክዕ ኣድራሻ፣ ከምኡውን ብዘይ ፍቓድ ዝተኻፈለ ውልቃዊ ሓበሬታ።',
      gateTitle: 'ውሑስ መኽፈሊ ገጽ',
      gateDesc:
        'ነፍሲ ወከፍ ወፈያ ንውሕስነትካ ብቐጥታ ብውሑስ Chapaን Stripeን ይፍጸም።',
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
      description: 'ሓበሬታታት ብፍቓድ፣ ዓውደ-ጽሑፍን ክብርን ድምጺ ሕብረተሰባት የንጸባርቑ።',
      cardTitle: 'ታሪኻት ካብ ጻዕርታት ረድኤትና',
      cardDesc:
        'ዝተረጋገጹ ዜናታት መሻርኽቲ፣ ዓወታት መደብን ርእይቶታት ሕብረተሰብን ነቕርብ። ስእልታትን ውልቃዊ ታሪኻትን ብፍቓድን ጥንቃቐን ይካፈሉ።',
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
            'እወ። ኩሉ ክፍሊት ብቐጥታ ኣብ ውሑስ ገጽ Chapa ወይ Stripe ይፍጸም።',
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
      demoNote: 'መልእኽትኻ ናብ ጉጅለ GoFund Tigray ኣካፍል።',
      nameLabel: 'ስምካ',
      namePlaceholder: 'ምሉእ ስም',
      emailLabel: 'ኢመይል ኣድራሻ',
      emailPlaceholder: 'you@domain.org',
      messageLabel: 'ብኸመይ ክትሕግዝ ትደሊ?',
      submit: 'ሕቶ ስደድ',
      clear: 'ቅጥዒ ኣጽሪ',
      status: (name: string) =>
        `የቐንየልና ${name}። ንGoFund Tigray ብምርካብኩም ነመስግን።`,
    },
  },
  am: {
    nav: {
      home: 'መነሻ',
      mission: 'ተልእኮአችን',
      campaigns: 'ዘመቻዎች',
      impact: 'ተፅዕኖአችን',
      stories: 'ታሪኮች',
      transparency: 'ግልፅነት',
      donate: 'ይለግሱ',
      volunteer: 'በጎ ፈቃደኛ',
      fundraise: 'ገንዘብ ያሰባስቡ',
      contact: 'ያግኙን',
      faqs: 'ጥያቄዎች',
      toggleNav: 'ማውጫውን ክፈት/ዝጋ',
      footerSummary:
        'በማህበረሰብ የሚመራ ሰብአዊ እርዳታ መድረክ — አስቸኳይ አለም አቀፍ እና የሀገር ውስጥ ድጋፍን በቀጥታ በትግራይ የምግብ እጥረት ከገጠማቸው ቤተሰቦች ጋር የሚያገናኝ።',
      exploreHeading: 'ያስሱ',
      getInvolvedHeading: 'ይሳተፉ',
      commitmentHeading: 'ቃል ኪዳናችን',
      commitmentReady:
        'ሁሉም ልገሳዎች በተመሰጠረ እና ደህንነቱ በተጠበቀ የክፍያ ገጽ ተፈጽመው በግልፅ ሪፖርት ይቀርባሉ።',
      commitmentTest:
        'የክፍያ ስርዓቱ በማረጋገጫ ሂደት ላይ ይገኛል።',
      badgeLive: 'ቀጥታ · ደህንነቱ የተጠበቀ ክፍያ ክፍት ነው',
      badgeTest: 'ማረጋገጫ',
      badgeReady: 'ይፋዊ ጥሪ · ደህንነቱ የተጠበቀ ክፍያ',
      copyright: '© 2026 GoFund Tigray',
      valuesLine: 'ሰብአዊነት · ትብብር · ግልፅነት',
    } satisfies NavTranslations,
    home: {
      eyebrow: 'የእንክብካቤ ማህበረሰብ',
      titleLine1: 'በጋራ ትግራይን',
      titleLine2: 'መመገብ እንችላለን።',
      subtitle:
        'መርዳት የሚፈልጉ ሰዎችን ከምግብ እጥረት ጋር ከሚታገሉ ማህበረሰቦች ጎን ከሚሰሩ ተጠያቂ ሰብአዊ አጋሮች ጋር እናገናኛለን።',
      primaryCta: 'አሁኑኑ ይለግሱ',
      secondaryCta: 'ንቁ ዘመቻዎችን ይመልከቱ',
      trustLine: 'ከልግስና ወደ ትርጉም ያለው ድጋፍ የታመነ መንገድ እንገነባለን',
      stripPeople: 'ሰው ከሁሉ በፊት',
      stripPartners: 'ተጠያቂ አጋርነት',
      stripReporting: 'ግልፅ ሪፖርት',
      stripDignity: 'የማህበረሰብ ክብር',
      whyEyebrow: 'ይህ ለምን አስፈላጊ ነው',
      whyTitle: 'ትብብር ወደ ተጨባጭ ድጋፍ መምራት አለበት።',
      whySubtitle:
        'የምግብ እጥረት ቤተሰቦችን በተወሳሰበ መንገድ ይጎዳል። አላማችን ደጋፊዎች በታመኑ ድርጅቶች በኩል በግልፅ መረጃ እርዳታቸውን እንዲያበረክቱ ማገዝ ነው።',
      cardFoodTitle: 'የምግብ እርዳታ',
      cardFoodDesc:
        'በተመረጡ አጋሮች የሚተገበሩ የተረጋገጡ የምግብ እና መሰረታዊ ፍላጎት መርሃ ግብሮችን ይደግፉ።',
      cardCommunityTitle: 'የማህበረሰብ አጋርነት',
      cardCommunityDesc:
        'የአካባቢ ፍላጎቶችን ከሚረዱ እና የሰዎችን ክብር ከሚጠብቁ ድርጅቶች ጋር መስራት።',
      cardOpenTitle: 'ግልፅ ተጠያቂነት',
      cardOpenDesc:
        'ስለተሰበሰበው ገንዘብ፣ የመርሃ ግብር ወጪዎች እና የተረጋገጡ ውጤቶች ግልፅ ዝማኔዎችን ማቅረብ።',
      splitEyebrow: 'ጥንቃቄ የተሞላበት አካሄድ',
      splitTitle: 'እምነት የእርዳታው አካል ነው።',
      splitP1:
        'GoFund Tigray አስቸኳይ የማህበረሰብ ትብብርን በትግራይ እህል እና መሰረታዊ ቁሳቁሶችን ከሚያከፋፍሉ ተጠያቂ ሰብአዊ አጋሮች ጋር በቀጥታ ያገናኛል።',
      splitP2:
        'እያንዳንዱ ልገሳ በተረጋገጡ የክፍያ መንገዶች፣ በግልፅ የአገልግሎት ክፍያ ዝርዝር፣ በይፋዊ ደረሰኝ እና በህዝባዊ ሪፖርት ይመራል።',
      splitLink: 'ተጠያቂነት እንዴት እንደሚሰራ',
      waysEyebrow: 'የመሳተፊያ መንገዶች',
      waysTitle: 'ለመርዳት ከአንድ በላይ መንገዶች አሉ።',
      waysSubtitle:
        'በኢትዮጵያም ሆነ በውጭ ሀገር ቢሆኑ፣ ኃላፊነት የተሞላበት ምላሽ በመገንባት መሳተፍ ይችላሉ።',
      way1Title: 'ዘመቻን ይደግፉ',
      way1Desc:
        'ከየትኛውም የአለም ክፍል በአለም አቀፍ ካርዶች፣ Apple Pay፣ Google Pay፣ ቴሌብር ወይም በኢትዮጵያ ባንኮች በደህንነት ይለግሱ።',
      way1Cta: 'አሁኑኑ ይለግሱ',
      way2Title: 'በክህሎትዎ ያግዙ',
      way2Desc:
        'ጊዜዎን፣ ሙያዊ ክህሎትዎን ወይም የማህበረሰብ ግንኙነትዎን ለተነሳሽነቱ ያበርክቱ።',
      way2Cta: 'በጎ ፈቃደኛ ይሁኑ',
      way3Title: 'የገንዘብ ማሰባሰብ ይጀምሩ',
      way3Desc:
        'ግንዛቤን ለማሳደግ እና በተገቢው ፍቃድ በማህበረሰብ የሚመራ የገንዘብ ማሰባሰብ ለማዘጋጀት ያግዙ።',
      way3Cta: 'የገንዘብ ማሰባሰብ መረጃ',
      ctaEyebrow: 'የጥረቱ አካል ይሁኑ',
      ctaTitle: 'በጋራ ስንሰራ ርህራሄ ያድጋል።',
      ctaSubtitle: 'ማህበረሰቦችን ለመደገፍ ግልፅ እና ኃላፊነት የተሞላበት መንገድ እንድንገነባ ያግዙን።',
      ctaButton: 'ያግኙን',
    },
    campaigns: {
      eyebrow: 'ዘመቻዎች',
      badge: 'አስቸኳይ እርዳታ · ግልፅ ሪፖርት',
      title: 'ያተኮረ ድጋፍ፣ ግልፅ አላማ።',
      subtitle:
        'እያንዳንዱ ጥሪ የሚደገፉ ማህበረሰቦችን፣ የገንዘብ ግብን፣ የገንዘቡን አጠቃቀም እና ሪፖርት እንዴት እንደሚቀርብ በግልፅ ያብራራል።',
      bannerEyebrow: 'አስቸኳይ ምላሽ',
      bannerTitle: 'እያንዳንዱ ልገሳ የምግብ እርዳታን ለተቸገሩ ቤተሰቦች ያደርሳል።',
      bannerDesc:
        'እያንዳንዱ ዘመቻ ቦታውን እና ፍላጎቱን፣ የገንዘብ ግብን፣ የገንዘቡን አጠቃቀም እና ደረሰኞች እንዴት እንደሚቀርቡ ይዘረዝራል።',
      bannerCta: 'አሁኑኑ ይለግሱ',
      listEyebrow: 'ንቁ ዘመቻዎች',
      listTitle: 'ወቅታዊ የምግብ ዋስትና ቅድሚያዎች።',
      card1Location: 'አዲግራት፣ ምስራቅ ትግራይ',
      card1Badge: 'አስቸኳይ ጥሪ',
      card1Title: 'ለአዲግራት ማህበረሰቦች የቤት እህል እና መሰረታዊ ምግብ ድጋፍ',
      card1Desc:
        'ከተጠያቂ አጋሮች ጋር በመተባበር መሰረታዊ እህል ለመግዛት እና ለማከፋፈል የተጀመረ አስቸኳይ ጥሪ።',
      card1TargetLabel: 'የዘመቻ ግብ',
      card1Cta: 'ዘመቻውን ይመልከቱ እና ይለግሱ',
      card2Stage: 'የአጋሮች ቅንጅት',
      card2Location: 'መቀሌ እና መካከለኛው ትግራይ',
      card2Badge: 'የሚመጣ',
      card2Title: 'የእናቶች እና ህፃናት የስነ-ምግብ ጥቅሎች',
      card2Desc:
        'የተመጣጠነ ምግብ እና ንፁህ ውሃ መሳሪያዎችን ለማድረስ ከአካባቢ ክሊኒኮች ጋር ትብብር እየተካሄደ ነው።',
      card2StatusLabel: 'ሁኔታ',
      card2Status: 'በዝግጅት ላይ',
      card2Cta: 'የተጠያቂነት መስፈርቶቻችንን ይመልከቱ',
    },
    campaignDetail: {
      backLabel: 'ወደ ዘመቻዎች ተመለስ',
      eyebrow: 'ምስራቅ ትግራይ · የምግብ ዋስትና',
      badge: 'አስቸኳይ ጥሪ · ቀጥታ እርዳታ',
      title: 'ለአዲግራት ማህበረሰቦች የቤት እህል እና መሰረታዊ ምግብ ድጋፍ',
      description:
        'ከተጠያቂ ሰብአዊ አጋሮች ጋር በመተባበር መሰረታዊ እህል ለመግዛት እና ለቤተሰቦች ለማከፋፈል የተጀመረ አስቸኳይ የማህበረሰብ ጥሪ።',
      caption: 'የምስራቅ ትግራይ የእርሻ አካባቢ።',
      needEyebrow: 'ፍላጎቱ እና አካሄዱ',
      needTitle: 'ከአካባቢ አቅም ጋር የተቀናጀ ቀጥታ የእህል ድጋፍ።',
      needP1:
        'በምስራቅ ትግራይ ያሉ ቤተሰቦች ከፍተኛ የምግብ እጥረት እና የመሰረታዊ እህል ዋጋ ንረት እያጋጠማቸው ነው። ይህ ጥሪ ልገሳዎችን ወደተረጋገጡ እና የማከፋፈያ መረብ ወዳላቸው አጋሮች ያቀናል።',
      needP2:
        'ቅድሚያ በሴቶች ለሚመሩ ቤተሰቦች፣ ለአረጋውያን እና ትናንሽ ልጆች ላሏቸው ቤተሰቦች በግልፅ መስፈርት ይሰጣል።',
      budgetTitle: 'የታሰበ የገንዘብ አጠቃቀም',
      budgetBadge: 'የበጀት ምደባ',
      budgetDesc:
        'ምደባዎች ከአጋር ስምምነቶች፣ ከባንክ መግለጫዎች እና ከክፍያ አገልግሎት ክፍያዎች ጋር አብረው ይከታተላሉ።',
      b1Title: 'መሰረታዊ እህል እና ጥራጥሬ ግዢ',
      b1Desc: 'ከተረጋገጡ የአካባቢ አቅራቢዎች የተገዛ ጤፍ፣ ማሽላ፣ ስንዴ ዱቄት እና የምግብ ዘይት።',
      b2Title: 'የአካባቢ ማከማቻ እና ስርጭት',
      b2Desc: 'ትራንስፖርት፣ የህብረት ስራ ማከማቻ እና የማከፋፈል ሰራተኞች ወጪ።',
      b3Title: 'የክፍያ ክፍያዎች እና ገለልተኛ ማረጋገጫ',
      b3Desc: 'ደህንነቱ የተጠበቀ የክፍያ ሂደት፣ የምንዛሪ ማስተካከያ እና የኦዲት ማረጋገጫ።',
      reportEyebrow: 'ውጤቶች እንዴት እንደሚቀርቡ',
      reportTitle: 'ተጠያቂ ሪፖርት።',
      r1Title: 'የተስተካከሉ ዝውውሮች',
      r1Desc: 'ወደ አጋሩ የሚተላለፍ እያንዳንዱ ገንዘብ ከባንክ ሰነዶች እና ከግዢ ደረሰኞች ጋር ይዛመዳል።',
      r2Title: 'ደህንነቱ የተጠበቀ ተደራሽነት',
      r2Desc: 'የተጠቃሚዎችን ክብር እና ደህንነት በመጠበቅ በተጠቃለለ ቁጥር ሪፖርት ይወጣል።',
      targetLabel: 'የዘመቻ ግብ',
      targetNote: 'የተረጋገጡ የአጋር ደረሰኞች ሲስተካከሉ እድገቱ ይዘመናል።',
      metaRegion: 'የታለመ አካባቢ',
      metaRegionVal: 'አዲግራት፣ ምስራቅ ትግራይ',
      metaPriority: 'ቀዳሚ ፍላጎት',
      metaPriorityVal: 'አስቸኳይ መሰረታዊ እህል',
      metaReach: 'የታለመ ተደራሽነት',
      metaReachVal: '~350 ቤተሰቦች',
      donateCta: 'ለዚህ ዘመቻ ይለግሱ',
      partnerCta: 'ስለ አጋርነት ይወያዩ',
      footerNote: 'በChapa (ETB እና USD ካርድ) እና Stripe በደህንነት ይፈጸማል።',
    },
    donate: {
      backLabel: 'ወደ ዘመቻ ዝርዝር ተመለስ',
      eyebrow: 'ለትግራይ ይለግሱ',
      badgeLive: 'ቀጥታ ደህንነቱ የተጠበቀ ክፍያ ክፍት ነው',
      badgeTest: 'ማረጋገጫ',
      badgeReady: 'አስቸኳይ የእርዳታ ጥሪ · ቀጥታ ድጋፍ',
      title: 'ልግስናዎ አሁኑኑ ለሚፈልጉ ቤተሰቦች ይደርሳል።',
      subtitle:
        'በተመሰጠረ የክፍያ ገጽ በቀጥታ ይደግፉ — ከውጭ ሀገር በChapa (USD ቪዛ/ማስተርካርድ) ወይም በStripe፣ በኢትዮጵያ ደግሞ በቴሌብር፣ CBE Birr፣ M-Pesa እና ባንኮች።',
      testTitle: 'የማረጋገጫ ሁኔታ',
      testDesc:
        'የክፍያ ስርዓቱ በመጨረሻ የማረጋገጫ ሂደት ላይ ይገኛል።',
      formTitle: 'አስተዋጽኦ ያድርጉ',
      formDesc:
        'ክልልዎን፣ መጠኑን እና የክፍያ መንገድዎን ይምረጡ።',
      regionLabel: 'ከየት ነው የሚለግሱት?',
      regionIntl: 'አለም አቀፍ',
      regionLocal: 'ኢትዮጵያ',
      freqLabel: 'የልገሳ ድግግሞሽ',
      freqOneTime: 'አንድ ጊዜ',
      freqMonthly: 'ወርሃዊ',
      currencyLabel: 'ምንዛሪ',
      amountLabel: 'ወይም ሌላ መጠን ያስገቡ',
      presetLabel: 'የተመከረ መጠን',
      receiptTitle: 'የደረሰኝ ዝርዝር',
      receiptDesc: 'ይፋዊ የልገሳ ደረሰኝዎን ለማዘጋጀት ያገለግላል።',
      firstNameLabel: 'ስም',
      lastNameLabel: 'የአባት ስም (አማራጭ)',
      emailLabel: 'ኢሜይል አድራሻ',
      selectedLabel: 'የተመረጠ ልገሳ',
      netLabelCovered: 'ለአጋሩ የሚደርስ ግምት (ክፍያው ተሸፍኗል)',
      netLabelAfter: 'ለአጋሩ የሚደርስ ግምት (ከክፍያ በኋላ)',
      preparingBtn: 'ክፍያ በመዘጋጀት ላይ…',
      continueChapa: 'ወደ Chapa ክፍያ ይቀጥሉ',
      continueStripe: 'ወደ Stripe ክፍያ ይቀጥሉ',
      connectChapa: 'ክፍያው በአሁኑ ጊዜ አይገኝም',
      connectStripe: 'ክፍያው በአሁኑ ጊዜ አይገኝም',
      selectMethod: 'የክፍያ መንገድ ይምረጡ',
      viewSteps: 'የክፍያ ደረጃዎችን ይመልከቱ',
      chapaOneTimeNote:
        'ይህ መንገድ የአንድ ጊዜ ልገሳን ይደግፋል። ለመቀጠል ወደ "አንድ ጊዜ" ይቀይሩ።',
      safeNoteActive:
        'ሁሉም ልገሳዎች በይፋዊ ደረሰኝ በተመሰጠረ የክፍያ ገጽ ይፈጸማሉ።',
      safeNoteChapaUsd:
        'አለም አቀፍ የUSD ካርድ ልገሳዎች በChapa በደህንነት ይፈጸማሉ።',
      safeNoteChapaEtb:
        'የሀገር ውስጥ የETB ልገሳዎች በChapa በደህንነት ይፈጸማሉ።',
      safeNoteStripe:
        'አለም አቀፍ የካርድ እና ዋሌት ልገሳዎች በStripe በደህንነት ይፈጸማሉ።',
      safeNoteOther:
        'ደረጃዎችን እና የሚገመተውን ክፍያ ለማየት የክፍያ መንገድ ይምረጡ።',
      campaignCardEyebrow: 'የተመረጠ ዘመቻ',
      campaignCardTitle: 'ለአዲግራት ማህበረሰቦች የቤት እህል እና መሰረታዊ ምግብ ድጋፍ',
      campaignMethod: 'የተመረጠ መንገድ',
      campaignChannel: 'የክፍያ መንገድ',
      campaignStatus: 'የዘመቻ ሁኔታ',
      campaignStatusVal: 'አስቸኳይ የእርዳታ ጥሪ',
      readinessEyebrow: 'የክፍያ ሁኔታ',
      readinessChapa: 'Chapa (ETB + USD ካርዶች)',
      readinessStripe: 'Stripe (GBP/EUR/CAD)',
      readinessNote:
        'ሁሉም ግብይቶች በይፋዊ አጋር ደረሰኞች በደህንነት ይረጋገጣሉ።',
      modeLive: 'ንቁ',
      modeTest: 'ማረጋገጫ',
      modeChecking: 'በመፈተሽ ላይ…',
      modeOptional: 'የሚደገፍ',
      modeAwaitingChapa: 'አይገኝም',
      promiseEyebrow: 'ቃል ኪዳናችን',
      promiseTitle: 'እያንዳንዱ ልገሳ በግልፅ ጥበቃ እና በክፍት ተጠያቂነት የተደገፈ ነው።',
      promiseLink: 'የተጠያቂነት እቅዳችንን ያንብቡ',
      safeguards: [
        'የተረጋገጠ ህጋዊ ተቀባይ',
        'በጽሁፍ የተፈረመ የአጋርነት ስምምነት',
        'የተፈቀደ የክፍያ አገልግሎት',
        'ግልፅ የክፍያ እና የማስተላለፊያ መረጃ',
        'ህዝባዊ የፋይናንስ ሪፖርት',
      ],
      returnSuccessTitle: (provider: string) =>
        `ከ${provider === 'chapa' ? 'Chapa' : 'Stripe'} ክፍያ ተመልሰዋል`,
      returnCancelledTitle: 'ክፍያ ተሰርዟል',
      returnSuccessDesc:
        'ከትግራይ ቤተሰቦች ጎን ስለቆሙ እናመሰግናለን። የልገሳ ማረጋገጫዎ እና ደረሰኝዎ በደህንነት እየተጠናቀቀ ነው።',
      returnCancelledDesc:
        'ዝግጁ በሆኑበት ጊዜ መጠኑን ወይም የክፍያ መንገዱን መቀየር ይችላሉ።',
      dismissLabel: 'መልእክቱን ዝጋ',
      handoffTitle: (provider: string, mode: string) =>
        `ደህንነቱ የተጠበቀ የ${provider === 'chapa' ? 'Chapa' : 'Stripe'} ክፍያ ዝግጁ ነው (${mode})`,
      handoffDesc: (total: string) =>
        `ጠቅላላ: ${total}። ክፍያዎን በተረጋገጠው የአገልግሎት ገጽ ያጠናቅቁ።`,
      handoffOpen: (provider: string) =>
        `ደህንነቱ የተጠበቀ የ${provider === 'chapa' ? 'Chapa' : 'Stripe'} ክፍያ ክፈት`,
    },
    paymentPanel: {
      heading: 'የክፍያ መንገድ ይምረጡ',
      subheading: 'የሚገመተውን ክፍያ እና የክፍያ ደረጃዎችን ለማየት ከታች ይምረጡ።',
      cards: 'ካርዶች',
      compare: 'ያወዳድሩ',
      colMethod: 'መንገድ',
      colRecurring: 'ድግግሞሽ',
      colFee: 'ግምታዊ ክፍያ',
      colSettlement: 'ማስተላለፍ',
      colStage: 'መንገድ',
      supported: 'የሚደገፍ',
      oneTime: 'አንድ ጊዜ',
      settlement: 'ማስተላለፍ',
      feeTitle: 'ግምታዊ የክፍያ ዝርዝር',
      exampleGift: 'ልገሳ',
      estFee: 'ግምታዊ የአገልግሎት ክፍያ',
      estNet: 'ለአጋሩ የሚደርስ ግምት',
      coverFeePrefix: 'ግምታዊ የአገልግሎት ክፍያውን ይሸፍኑ (+',
      coverFeeSuffix: ') 100% ልገሳዎ በትግራይ ላሉ ቤተሰቦች እንዲደርስ',
      howItWorks: 'እንዴት እንደሚሰራ',
      safeguards: 'የለጋሾች ጥበቃ',
      footerNote:
        'ደህንነቱ የተጠበቀ ክፍያ በChapa (ETB እና USD ካርዶች) እና Stripe።',
    },
    mission: {
      eyebrow: 'ተልእኮአችን',
      title: 'እንክብካቤ፣ ክብር እና ተጠያቂነት።',
      description:
        'GoFund Tigray አስቸኳይ አለም አቀፍ እና የሀገር ውስጥ ልግስናን ከከባድ የምግብ እጥረት ጋር ከሚታገሉ ማህበረሰቦች ጋር በቀጥታ ያገናኛል።',
      whoEyebrow: 'እኛ ማን ነን',
      whoTitle: 'ግልፅ አላማ ያለው ዲጂታል ተነሳሽነት።',
      whoDesc:
        'በመላው ትግራይ ያሉ ቤተሰቦች አስቸኳይ የምግብ ቀውስ እያጋጠማቸው ነው። GoFund Tigray የዳያስፖራ እና የሀገር ውስጥ ደጋፊዎችን ከተጠያቂ አጋሮች ጋር በማገናኘት እርዳታ በፍጥነት እና በግልፅ እንዲደርስ ይሰራል።',
      doTitle: 'ምን እንሰራለን',
      doDesc:
        'ሰዎች በአለም አቀፍ እና በሀገር ውስጥ የክፍያ መንገዶች አስቸኳይ የምግብ እርዳታ ዘመቻዎችን እንዲደግፉ እና ግልፅ ሪፖርቶችን እንዲከታተሉ ደህንነቱ የተጠበቀ መድረክ እናቀርባለን።',
      principlesTitle: 'መርሆዎቻችን',
      principles: [
        {
          title: 'ሰብአዊ ክብር',
          desc: 'ሰዎች ወደ ገንዘብ ማሰባሰቢያ ምስል ወይም ቁጥር ብቻ አይወርዱም።',
        },
        {
          title: 'ተጠያቂነት',
          desc: 'ልገሳዎች እና የመርሃ ግብር ወጪዎች መከታተል የሚቻሉ መሆን አለባቸው።',
        },
        {
          title: 'አጋርነት',
          desc: 'የአካባቢ አቅም ካላቸው ብቁ ድርጅቶች ጋር መስራት።',
        },
        {
          title: 'ታማኝነት',
          desc: 'ስለ እያንዳንዱ የእርዳታ ጥረት ግልፅ እና የተረጋገጠ መረጃ ማጋራት።',
        },
      ],
      commitTitle: 'ቃል ኪዳናችን',
      commitDesc:
        'እያንዳንዱ ዘመቻ በተጠያቂ የአጋር አቅርቦት፣ በተመሰጠረ ክፍያ እና በግልፅ የፋይናንስ ዕርቅ ላይ የተመሰረተ ነው።',
    },
    impact: {
      eyebrow: 'ተፅዕኖአችን',
      title: 'ተጠያቂ እና ተጨባጭ ውጤቶች።',
      description:
        'ከተግባሪ አጋሮቻችን ጋር በመተባበር የተረጋገጡ ውጤቶችን እንከታተላለን እና እናጋራለን።',
      noticeTitle: 'የግልፅ ሪፖርት ቃል ኪዳን',
      noticeDesc:
        'እያንዳንዱ የዘመቻ ሪፖርት በቀጥታ ከተረጋገጡ የአጋር አቅርቦት ሰነዶች እና ከተስተካከሉ የባንክ ዝውውሮች ይዘጋጃል።',
      listTitle: 'እያንዳንዱ የተረጋገጠ የዘመቻ ሪፖርት የሚያካትተው:',
      items: [
        'የተቀበልነው ገንዘብ እና የክፍያ ክፍያዎች',
        'ወደ ተግባሪ አጋሮች የተላለፈ ገንዘብ',
        'የተገዛ ምግብ እና መሰረታዊ ቁሳቁሶች',
        'የማከፋፈያ ቦታዎች እና የሪፖርት ጊዜያት',
        'በደህንነቱ የተጠበቀ ድምር የተረጋገጠ የተጠቃሚ ቤተሰቦች ብዛት',
      ],
    },
    transparency: {
      eyebrow: 'ግልፅነት',
      badge: 'ክፍት ተጠያቂነት እና ሪፖርት',
      title: 'እያንዳንዱ ልገሳ ተጠያቂ መሆን አለበት።',
      description:
        'ግልፅ የፋይናንስ ሰነዶች፣ የተረጋገጠ የአጋር ሪፖርት እና የተመሰጠረ ክፍያ እያንዳንዱን ደጋፊ እና ቤተሰብ ይጠብቃሉ።',
      pillars: [
        {
          title: 'የፋይናንስ ሰነዶች',
          desc: 'የክፍያ አገልግሎት ሰነዶችን፣ ክፍያዎችን፣ ደረሰኞችን እና የአጋር ዝውውሮችን ማስታረቅ።',
        },
        {
          title: 'የአጋር ማረጋገጫ',
          desc: 'ምዝገባን፣ ስልጣንን፣ የባንክ ባለቤትነትን እና የመርሃ ግብር አቅምን ማረጋገጥ።',
        },
        {
          title: 'የማከፋፈል ማስረጃ',
          desc: 'የተጠቃሚዎችን ደህንነት በመጠበቅ የአጋር ሪፖርቶችን እና ደጋፊ ማስረጃዎችን ማተም።',
        },
      ],
      discloseEyebrow: 'ህዝባዊ ሪፖርት',
      discloseTitle: 'ምን ይፋ እናደርጋለን',
      disclosures: [
        'የተቀባዩ ድርጅት ህጋዊ ስም እና የምዝገባ መረጃ።',
        'የገንዘብ ማሰባሰብ አላማ፣ ግብ፣ ጊዜ እና ገደቦች።',
        'የክፍያ ማስፈጸሚያ እና የምንዛሪ ክፍያዎች።',
        'የተቀበለው፣ የተላለፈው፣ የወጣው እና የቀረው ገንዘብ።',
        'የመርሃ ግብር እድገት እና በገለልተኛ አካል የሚመረመሩ ሪፖርቶች።',
      ],
      protectEyebrow: 'ግላዊነት እና ጥበቃ',
      protectTitle: 'ምን እንጠብቃለን',
      protectDesc:
        'የለጋሾች ግላዊነት፣ ስሱ የተጠቃሚ መረጃዎች፣ ሰዎችን አደጋ ላይ ሊጥሉ የሚችሉ ትክክለኛ አድራሻዎች እና ያለ ፍቃድ የተጋሩ የግል መረጃዎች።',
      gateTitle: 'የተመሰጠረ ክፍያ',
      gateDesc:
        'እያንዳንዱ ልገሳ ለደህንነትዎ በቀጥታ በተመሰጠሩ የChapa እና Stripe ገጾች ይፈጸማል።',
      stdEyebrow: 'የአስተዳደር መስፈርቶች',
      stdTitle: 'የተጠያቂነት እና የማረጋገጫ መስፈርቶች',
      stdCta: 'ወደ ልገሳ ገጽ ይሂዱ',
      checklist: [
        'ህጋዊ ተቀባይ ድርጅትን መለየት እና ማረጋገጥ።',
        'ሚናዎችን፣ የገንዘብ ጥበቃን፣ ክፍያዎችን እና ሪፖርትን የሚገልጽ የጽሁፍ ስምምነት መያዝ።',
        'ድርጅቱ የታሰበውን ልገሳ ለመቀበል ፍቃድ እንዳለው ማረጋገጥ።',
        'ደህንነቱ የተጠበቀ ክፍያ፣ ዕርቅ፣ የኦዲት ሰነዶች እና ህጋዊ ክትትልን መጠበቅ።',
      ],
    },
    stories: {
      eyebrow: 'ታሪኮች እና ዜናዎች',
      title: 'በኃላፊነት ያዳምጡ፣ ይማሩ እና ያጋሩ።',
      description: 'ዝማኔዎች በፍቃድ፣ በአውድ እና በአክብሮት የማህበረሰቦችን ድምጽ ያንጸባርቃሉ።',
      cardTitle: 'ከእርዳታ ጥረታችን የተወሰዱ ታሪኮች',
      cardDesc:
        'የተረጋገጡ የአጋር ዝማኔዎችን፣ የመርሃ ግብር ስኬቶችን እና የማህበረሰብ አስተያየቶችን እናቀርባለን። ምስሎች እና የግል ታሪኮች በፍቃድ እና በጥንቃቄ ይጋራሉ።',
      cta: 'የጥበቃ ቃል ኪዳኖቻችንን ያንብቡ',
    },
    volunteer: {
      eyebrow: 'በጎ ፈቃደኛ ይሁኑ',
      title: 'ክህሎትዎን ያምጡ። ጥረቱን ያጠናክሩ።',
      description: 'ጊዜያቸውን፣ ሙያዊ ክህሎታቸውን ወይም የማህበረሰብ ግንኙነታቸውን ማበርከት የሚፈልጉ ሰዎችን በደስታ እንቀበላለን።',
      heading: 'የበጎ ፈቃደኝነት ፍላጎት',
      placeholder: 'ስለ ፍላጎትዎ እና ክህሎትዎ በአጭሩ ይንገሩን...',
    },
    fundraise: {
      eyebrow: 'የማህበረሰብ ገንዘብ ማሰባሰብ',
      title: 'ተጨማሪ ሰዎች እንዲሳተፉ ያግዙ።',
      description:
        'በማህበረሰብ የሚመራ የገንዘብ ማሰባሰብ ከብቁ ተቀባይ እና ግልፅ ጥበቃ ጋር ሲቀናጅ ግንዛቤን እና ትብብርን ይገነባል።',
      noticeTitle: 'የገንዘብ ማሰባሰብ ከመጀመርዎ በፊት',
      noticeDesc:
        'እባክዎን መጀመሪያ ያግኙን። ተቀባይ አጋሩ፣ የገንዘብ አጠቃቀሙ፣ የመሰብሰቢያ መንገዱ እና መልእክቱ በጽሁፍ ከተስማማ በኋላ ፍቃድ እንሰጣለን።',
      heading: 'የገንዘብ ማሰባሰብ ፍላጎት',
      placeholder: 'ስለ ገንዘብ ማሰባሰብ ሀሳብዎ በአጭሩ ይንገሩን...',
    },
    contact: {
      eyebrow: 'ያግኙን',
      title: 'ይህንን በኃላፊነት እንገንባ።',
      description: 'ከሰብአዊ ድርጅቶች፣ አጋሮች፣ በጎ ፈቃደኞች እና ደጋፊዎች መስማት እንፈልጋለን።',
      heading: 'አጠቃላይ ጥያቄ',
      placeholder: 'ስለ ጥያቄዎ በአጭሩ ይንገሩን...',
    },
    faqs: {
      eyebrow: 'ተደጋጋሚ ጥያቄዎች',
      title: 'ግልፅ መልሶች እምነትን ይገነባሉ።',
      description:
        'በደህንነት እንዴት እንደሚለግሱ እና ድጋፉ እንዴት ለትግራይ ቤተሰቦች እንደሚደርስ ማወቅ ያለብዎት ሁሉ።',
      items: [
        {
          question: 'GoFund Tigray እንዴት ይሰራል?',
          answer:
            'GoFund Tigray አስቸኳይ አለም አቀፍ እና የሀገር ውስጥ ትብብርን በቀጥታ በትግራይ የምግብ እጥረት ከገጠማቸው ቤተሰቦች ጎን ከሚሰሩ ተጠያቂ አጋሮች ጋር ያገናኛል።',
        },
        {
          question: 'እንዴት መለገስ እችላለሁ?',
          answer:
            'በአለም ዙሪያ ያሉ ደጋፊዎች በChapa (Visa እና Mastercard በUSD) ወይም በStripe (USD, GBP, EUR, CAD, Apple Pay, Google Pay) መለገስ ይችላሉ። በኢትዮጵያ ደግሞ በቴሌብር፣ CBE Birr፣ M-Pesa እና ባንኮች በETB መለገስ ይቻላል።',
        },
        {
          question: 'የክፍያ መረጃዬ ደህንነቱ የተጠበቀ ነው?',
          answer:
            'አዎ። ሁሉም ልገሳዎች በቀጥታ በተመሰጠሩ የChapa ወይም Stripe የክፍያ ገጾች ይፈጸማሉ።',
        },
        {
          question: 'ልገሳዎች የት እንደሚሄዱ እንዴት ታሳያላችሁ?',
          answer:
            'የተስተካከሉ የፋይናንስ ሪፖርቶችን፣ የክፍያ ክፍያዎችን፣ የአጋር ዝውውሮችን እና የተረጋገጡ የማከፋፈያ ዝማኔዎችን በደህንነቱ የተጠበቀ ድምር እናቀርባለን።',
        },
        {
          question: 'የምግብ እርዳታውን ማን ያከፋፍላል?',
          answer:
            'የተረጋገጡ ሰብአዊ ድርጅቶች እና የእህል ግዢ እና የማህበረሰብ ስርጭት መረብ ያላቸው የአካባቢ አጋሮች እርዳታውን በቀጥታ ያከፋፍላሉ።',
        },
      ],
    },
    form: {
      demoNote: 'መልእክትዎን ለGoFund Tigray ቡድን ያጋሩ።',
      nameLabel: 'ስምዎ',
      namePlaceholder: 'ሙሉ ስም',
      emailLabel: 'ኢሜይል አድራሻ',
      emailPlaceholder: 'you@domain.org',
      messageLabel: 'እንዴት መርዳት ይፈልጋሉ?',
      submit: 'ጥያቄ ይላኩ',
      clear: 'ቅጹን አጽዳ',
      status: (name: string) =>
        `እናመሰግናለን ${name}። GoFund Tigrayን ስላገኙን እናደንቃለን።`,
    },
  },
} as const;
