import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavigateFn, PageRoute } from '../types';
import { StatusBadge } from './StatusBadge';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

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

function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center border border-light-outline-variant rounded-sm bg-light-surface-container-low/80 p-0.5 shrink-0 ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2 py-1 rounded-[2px] font-label text-label-sm leading-none transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-wine ${
          lang === 'en'
            ? 'bg-wine text-light-on-primary'
            : 'text-light-on-surface-variant hover:text-wine'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ti')}
        aria-pressed={lang === 'ti'}
        className={`px-2 py-1 rounded-[2px] font-body text-label-sm leading-none transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-wine ${
          lang === 'ti'
            ? 'bg-wine text-light-on-primary'
            : 'text-light-on-surface-variant hover:text-wine'
        }`}
      >
        ትግ
      </button>
    </div>
  );
}

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: NavigateFn;
  paymentStatus?: 'ready' | 'test' | 'live';
  children: ReactNode;
}

export function Layout({
  currentRoute,
  onNavigate,
  paymentStatus = 'ready',
  children,
}: LayoutProps) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].nav;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; route: PageRoute }[] = [
    { label: t.home, route: 'home' },
    { label: t.mission, route: 'mission' },
    { label: t.campaigns, route: 'campaigns' },
    { label: t.impact, route: 'impact' },
    { label: t.stories, route: 'stories' },
    { label: t.transparency, route: 'transparency' },
  ];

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
            <BrandLogo variant="light" className="w-[148px] sm:w-[178px]" />
          </button>

          <div className="flex items-center gap-gutter-sm md:gap-gutter-md lg:gap-gutter-lg shrink-0">
            <nav
              id="primary-nav"
              className="hidden md:flex items-center gap-gutter-md lg:gap-gutter-lg"
              aria-label="Primary navigation"
            >
              {navItems.map((item) => {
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

            <LanguageToggle />

            <button
              type="button"
              onClick={() => handleLinkClick('donate')}
              className="hidden md:inline-flex items-center justify-center gap-gutter-sm bg-wine hover:bg-wine-dark text-light-on-primary rounded-sm px-gutter-md py-2.5 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine cursor-pointer"
            >
              <span className="font-body text-label-lg">{t.donate}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={t.toggleNav}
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
            {navItems.map((item) => {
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
              {t.donate}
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
                {t.footerSummary}
              </p>
            </div>

            <div className="flex flex-col items-start gap-gutter-sm">
              <h4 className="font-label text-label-sm uppercase text-gold-light pb-gutter-xs">
                {t.exploreHeading}
              </h4>
              <button
                type="button"
                onClick={() => handleLinkClick('mission')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                {t.mission}
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('campaigns')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                {t.campaigns}
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('impact')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                {t.impact}
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('transparency')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                {t.transparency}
              </button>
            </div>

            <div className="flex flex-col items-start gap-gutter-sm">
              <h4 className="font-label text-label-sm uppercase text-gold-light pb-gutter-xs">
                {t.getInvolvedHeading}
              </h4>
              <button
                type="button"
                onClick={() => handleLinkClick('volunteer')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                {t.volunteer}
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('fundraise')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                {t.fundraise}
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                {t.contact}
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('faqs')}
                className="font-body text-body-sm text-light-inverse-on-surface/80 hover:text-gold-light transition-colors duration-state-change cursor-pointer"
              >
                {t.faqs}
              </button>
            </div>

            <div className="flex flex-col items-start gap-gutter-md">
              <h4 className="font-label text-label-sm uppercase text-gold-light">
                {t.commitmentHeading}
              </h4>
              <p className="font-body text-body-sm text-light-inverse-on-surface/80 text-pretty">
                {paymentStatus === 'test' ? t.commitmentTest : t.commitmentReady}
              </p>
              <StatusBadge
                label={
                  paymentStatus === 'live'
                    ? t.badgeLive
                    : paymentStatus === 'test'
                      ? t.badgeTest
                      : t.badgeReady
                }
                variant="footer"
              />
            </div>
          </div>

          <div className="mt-section pt-gutter-lg border-t border-dark-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm text-light-inverse-on-surface/70">
            <span className="font-body text-label-md">{t.copyright}</span>
            <span className="font-body text-label-md">{t.valuesLine}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
