import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavigateFn, PageRoute } from '../types';
import { StatusBadge } from './StatusBadge';

const BRAND_LOGO_LIGHT_SRC = '/assets/brand/gofund-tigray-logo.png';
const BRAND_LOGO_DARK_SRC = '/assets/brand/gofund-tigray-logo-footer.png';

function BrandLogo({
  variant = 'light',
  className = '',
}: {
  variant?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <img
      src={variant === 'dark' ? BRAND_LOGO_DARK_SRC : BRAND_LOGO_LIGHT_SRC}
      alt="GoFund Tigray"
      className={`block h-auto object-contain select-none pointer-events-none ${className}`}
    />
  );
}

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: NavigateFn;
  paymentStatus?: 'ready' | 'test' | 'live';
  children: ReactNode;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Our mission', route: 'mission' },
  { label: 'Campaigns', route: 'campaigns' },
  { label: 'Our impact', route: 'impact' },
  { label: 'Stories', route: 'stories' },
  { label: 'Transparency', route: 'transparency' },
];

export function Layout({
  currentRoute,
  onNavigate,
  paymentStatus = 'ready',
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isNavActive = (route: PageRoute) => {
    if (route === 'campaigns' && currentRoute === 'campaign-detail') {
      return true;
    }
    return currentRoute === route;
  };

  const handleLinkClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      {/* Sticky Site Header */}
      <header className="sticky top-0 z-20 bg-cream/95 border-b border-light-outline-variant backdrop-blur-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="inline-flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine cursor-pointer"
            aria-label="GoFund Tigray home"
          >
            <BrandLogo variant="light" className="w-[156px] sm:w-[178px]" />
          </button>

          <div className="flex items-center gap-gutter-lg shrink-0">
            <nav
              id="primary-nav"
              className="hidden md:flex items-center gap-gutter-lg"
              aria-label="Primary navigation"
            >
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.route);
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleLinkClick(item.route)}
                    aria-current={active ? 'page' : undefined}
                    className={`font-body whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine ${
                      active
                        ? 'text-label-lg text-wine'
                        : 'text-body-sm text-light-on-surface-variant hover:text-wine'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => handleLinkClick('donate')}
              className="hidden md:inline-flex items-center justify-center gap-gutter-sm bg-wine hover:bg-wine-dark text-light-on-primary rounded-sm px-gutter-md py-2.5 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
            >
              <span className="font-body text-label-lg">Donate</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm text-wine hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden bg-cream border-b border-light-outline-variant px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`text-left font-body cursor-pointer ${
                    active
                      ? 'text-label-lg text-wine'
                      : 'text-body-md text-light-on-surface-variant hover:text-wine'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handleLinkClick('donate')}
              className="inline-flex items-center justify-center bg-wine hover:bg-wine-dark text-light-on-primary rounded-sm px-gutter-md py-3 font-body text-label-lg transition-colors duration-state-change cursor-pointer"
            >
              Donate
            </button>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer
        id="footer"
        className="bg-ink-dark text-light-inverse-on-surface pt-section pb-gutter-lg"
      >
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <button
                type="button"
                onClick={() => handleLinkClick('home')}
                className="inline-flex items-center self-start cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                aria-label="GoFund Tigray home"
              >
                <BrandLogo variant="dark" className="w-[164px]" />
              </button>
              <p className="font-body text-body-sm text-light-inverse-on-surface/80 max-w-xs text-pretty">
                A community-led humanitarian relief platform connecting urgent
                global and local support directly with families facing food
                insecurity in Tigray.
              </p>
            </div>

            <div className="flex flex-col items-start gap-gutter-sm">
              <h4 className="font-label text-label-sm uppercase text-gold-light pb-gutter-xs">
                Explore
              </h4>
              <button
                type="button"
                onClick={() => handleLinkClick('mission')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                Our mission
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('campaigns')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                Campaigns
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('impact')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                Our impact
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('transparency')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                Transparency
              </button>
            </div>

            <div className="flex flex-col items-start gap-gutter-sm">
              <h4 className="font-label text-label-sm uppercase text-gold-light pb-gutter-xs">
                Get involved
              </h4>
              <button
                type="button"
                onClick={() => handleLinkClick('volunteer')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                Volunteer
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('fundraise')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                Fundraise
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('faqs')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                FAQs
              </button>
            </div>

            <div className="flex flex-col items-start gap-gutter-md">
              <h4 className="font-label text-label-sm uppercase text-gold-light">
                Our commitment
              </h4>
              <p className="font-body text-body-sm text-light-inverse-on-surface/80 text-pretty">
                {paymentStatus === 'test'
                  ? 'Payment gateways are running in test mode. No real charges are processed until live keys are enabled.'
                  : 'All contributions are processed through encrypted hosted checkout pages with open, reconciled reporting.'}
              </p>
              <StatusBadge
                label={
                  paymentStatus === 'live'
                    ? 'Live · Hosted checkout active'
                    : paymentStatus === 'test'
                      ? 'Test mode · No real charges'
                      : 'Official appeal · Secure checkout'
                }
                variant="footer"
              />
            </div>
          </div>

          <div className="mt-section pt-gutter-lg border-t border-dark-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm text-light-inverse-on-surface/70">
            <span className="font-body text-label-md">© 2026 GoFund Tigray</span>
            <span className="font-body text-label-md">
              Humanity · Solidarity · Transparency
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
