import { useCallback, useEffect, useState } from 'react';
import {
  ROUTE_PATHS,
  type NavigateOptions,
  type PageRoute,
} from './types';
import { Layout } from './components/Layout';
import { usePaymentConfig } from './hooks/usePaymentConfig';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { ROUTE_TITLES_BY_LANG } from './i18n/translations';
import { HomePage } from './pages/HomePage';
import { MissionPage } from './pages/MissionPage';
import { CampaignsPage } from './pages/CampaignsPage';
import { CampaignDetailPage } from './pages/CampaignDetailPage';
import { DonationCheckoutPage } from './pages/DonationCheckoutPage';
import { ImpactPage } from './pages/ImpactPage';
import { StoriesPage } from './pages/StoriesPage';
import { TransparencyPage } from './pages/TransparencyPage';
import { VolunteerPage } from './pages/VolunteerPage';
import { FundraisePage } from './pages/FundraisePage';
import { FaqsPage } from './pages/FaqsPage';
import { ContactPage } from './pages/ContactPage';

const PATH_TO_ROUTE: Record<string, PageRoute> = Object.entries(
  ROUTE_PATHS
).reduce(
  (acc, [route, path]) => {
    acc[path] = route as PageRoute;
    return acc;
  },
  {} as Record<string, PageRoute>
);

function parseRouteFromHash(): PageRoute {
  const rawHash = window.location.hash.replace(/^#/, '');
  const normalized = rawHash.startsWith('/') ? rawHash : `/${rawHash}`;
  const cleanPath = normalized.split('?')[0].replace(/\/+$/, '') || '/';
  return PATH_TO_ROUTE[cleanPath] ?? 'home';
}

function AppContent() {
  const { lang } = useLanguage();
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromHash() : 'home'
  );
  const { config: paymentConfig, loading: paymentConfigLoading, hasLive, hasTest } =
    usePaymentConfig();
  const paymentStatus: 'ready' | 'test' | 'live' = hasLive
    ? 'live'
    : hasTest
      ? 'test'
      : 'ready';

  useEffect(() => {
    document.title = ROUTE_TITLES_BY_LANG[lang][currentRoute];
  }, [currentRoute, lang]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback(
    (route: PageRoute, options?: NavigateOptions) => {
      const targetPath = ROUTE_PATHS[route];
      const nextHash = `#${targetPath}`;
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setCurrentRoute(route);

      if (options?.sectionId) {
        window.requestAnimationFrame(() => {
          const section = document.getElementById(options.sectionId!);
          if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    []
  );

  const renderPage = () => {
    switch (currentRoute) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'mission':
        return <MissionPage />;
      case 'campaigns':
        return <CampaignsPage onNavigate={handleNavigate} />;
      case 'campaign-detail':
        return <CampaignDetailPage onNavigate={handleNavigate} />;
      case 'donate':
        return (
          <DonationCheckoutPage
            onNavigate={handleNavigate}
            paymentConfig={paymentConfig}
            configLoading={paymentConfigLoading}
          />
        );
      case 'impact':
        return <ImpactPage />;
      case 'stories':
        return <StoriesPage onNavigate={handleNavigate} />;
      case 'transparency':
        return <TransparencyPage onNavigate={handleNavigate} />;
      case 'volunteer':
        return <VolunteerPage />;
      case 'fundraise':
        return <FundraisePage />;
      case 'faqs':
        return <FaqsPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout
      currentRoute={currentRoute}
      onNavigate={handleNavigate}
      paymentStatus={paymentStatus}
    >
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
