export type PageRoute =
  | 'home'
  | 'mission'
  | 'campaigns'
  | 'campaign-detail'
  | 'donate'
  | 'impact'
  | 'stories'
  | 'transparency'
  | 'volunteer'
  | 'fundraise'
  | 'faqs'
  | 'contact';

export const ROUTE_TITLES: Record<PageRoute, string> = {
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
};

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  mission: '/mission',
  campaigns: '/campaigns',
  'campaign-detail': '/campaigns/adigrat-grain-support',
  donate: '/donate',
  impact: '/impact',
  stories: '/stories',
  transparency: '/transparency',
  volunteer: '/volunteer',
  fundraise: '/fundraise',
  faqs: '/faqs',
  contact: '/contact',
};

export const DESIGN_IMAGES = {
  heroLandscape: '/src/assets/images/hero_tigray_field_1797694742668.jpg',
  splitCommunityCare:
    'https://lh3.googleusercontent.com/aida/ALJJyrAFox9ewqmobRhYIE7rtBd2UAeLeFNcwgtjdcBmo9GYs2NO-J8OVqEN1zddgnjvuKsBUwF7FutrCL9GQVPUT-XrqH0SiiuVbEziAdjZyrmBIT09ZW3ea7uE0o8HWEPOZgjaDQIMTLXmgjMUkhoT9IQWRp0066UYcdBTlGVjKm8Bvc1EGHc1czoy22Q9JzuhUMh25IOD-x6EilAmPHWikfqwL5cJDGr10_unP-gI0ECJhwnCdwMXE-3_vMEtyb99',
  campaignEasternTigray:
    'https://lh3.googleusercontent.com/aida/ALJJyrB0xMmOF-w5NLRLCcRMStw8-JLORZH_wVnqdiSTVFn6iNULZ-C5_GXsZREBDAb49Xqxvrp7A9ANewqv9WF-FeUd2B0_-0-BK-xwv3nTlkr8NsJbfETa6KPL6H0gZIFlpEVFe945pSJGR7zl0cxOxsyCzw7FUfPkdbFvZIRofxeHASYJ0l5fXgY1JOvDUoe9CyVbaSUiyzTyeIb_vcD0C3S4Sct2vCvIw2fDi151p4Z9z8L9OcykxHtJoHSkFs7nhTw',
} as const;

export interface NavigateOptions {
  sectionId?: string;
}

export type NavigateFn = (route: PageRoute, options?: NavigateOptions) => void;
