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
    '/src/assets/images/community_shelter_editorial_1798376795819.jpg',
  campaignEasternTigray:
    '/src/assets/images/eastern_tigray_corridor_1798374803390.jpg',
} as const;

export interface NavigateOptions {
  sectionId?: string;
}

export type NavigateFn = (route: PageRoute, options?: NavigateOptions) => void;
