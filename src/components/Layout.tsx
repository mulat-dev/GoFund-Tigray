import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import type { NavigateFn, PageRoute } from '../types';
import { StatusBadge } from './StatusBadge';
import { useLanguage, type Language } from '../i18n/LanguageContext';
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

const LANGUAGE_OPTIONS: { code: Language; short: string; label: string; sub: string }[] = [
  { code: 'en', short: 'EN', label: 'English', sub: 'EN' },
  { code: 'ti', short: 'ትግ', label: 'ትግርኛ', sub: 'Tigrinya' },
  { code: 'am', short: 'አማ', label: 'አማርኛ', sub: 'Amharic' },
];

function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current =
    LANGUAGE_OPTIONS.find((opt) => opt.code === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative shrink-0 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Change language (current: ${current.label})`}
        className="inline-flex items-center gap-1.5 border border-light-outline-variant rounded-sm bg-light-surface-container-low/80 hover:border-wine/50 hover:text-wine px-2.5 py-2 text-light-on-surface transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine"
      >
        <Globe className="w-4 h-4 text-wine shrink-0" aria-hidden="true" />
        <span className="font-body text-label-sm leading-none">
          {current.short}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-light-on-surface-variant shrink-0 transition-transform duration-state-change ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Select language"
          className="absolute right-0 mt-2 w-44 rounded-sm border border-light-outline-variant bg-cream shadow-lg py-1 z-30"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = opt.code === lang;
            return (
              <button
                key={opt.code}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setLang(opt.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-left transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-wine ${
                  active
                    ? 'bg-light-surface-variant text-wine'
                    : 'text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span className="flex flex-col leading-tight">
                  <span className="font-body text-label-md">{opt.label}</span>
                  <span className="font-label text-[11px] text-light-on-surface-variant">
                    {opt.sub}
                  </span>
                </span>
                {active && (
                  <Check className="w-4 h-4 text-wine shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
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
