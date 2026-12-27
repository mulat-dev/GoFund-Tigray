import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  ClipboardCheck,
  Heart,
  HeartHandshake,
  Home as HomeIcon,
  Megaphone,
  Package,
  TrendingUp,
} from 'lucide-react';
import { DESIGN_IMAGES, type NavigateFn } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/translations';

interface HomePageProps {
  onNavigate: NavigateFn;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].home;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[620px] flex items-center bg-ink-dark overflow-hidden">
        <ResilientImage
          src={DESIGN_IMAGES.heroLandscape}
          alt="Community members gathered across a dry terraced hillside in Tigray, digging and foraging during severe food insecurity"
          className="absolute inset-0 w-full h-full object-cover object-[center_58%]"
          fallbackLabel="Highland hillside in Tigray"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink-dark/90 via-wine-dark/65 to-ink-dark/15"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1160px] mx-auto px-gutter-md md:px-page-margin py-section">
          <div className="max-w-2xl flex flex-col items-start gap-gutter-lg">
            <span className="font-label text-label-sm uppercase text-gold-light">
              {t.eyebrow}
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              {t.titleLine1}
              <br />
              <em className="not-italic text-gold-light">{t.titleLine2}</em>
            </h1>

            <p className="font-body text-body-lg text-light-inverse-on-surface max-w-prose text-pretty">
              {t.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('donate')}
                className="inline-flex items-center justify-center gap-gutter-sm bg-gold hover:bg-gold-light text-ink-dark rounded-sm px-gutter-lg py-3.5 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer"
              >
                <span className="font-body text-label-lg whitespace-nowrap">
                  {t.primaryCta}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('campaigns')}
                className="font-body text-label-lg text-light-on-primary hover:text-gold-light transition-colors duration-state-change underline-offset-4 hover:underline cursor-pointer"
              >
                {t.secondaryCta}
              </button>
            </div>

            <div className="pt-gutter-lg flex items-center gap-gutter-sm text-light-inverse-on-surface">
              <span
                className="w-2 h-2 rounded-full bg-gold-light shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-body-sm text-light-inverse-on-surface">
                {t.trustLine}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section
        className="bg-sand border-b border-light-outline-variant"
        aria-label="Core commitments"
      >
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin py-gutter-md">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
            <div className="flex items-center gap-gutter-sm text-light-on-surface">
              <Heart className="w-4 h-4 text-wine shrink-0" aria-hidden="true" />
              <span className="font-label text-label-md text-light-on-surface">
                {t.stripPeople}
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm text-light-on-surface">
              <BadgeCheck
                className="w-4 h-4 text-wine shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-light-on-surface">
                {t.stripPartners}
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm text-light-on-surface">
              <BarChart3
                className="w-4 h-4 text-wine shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-light-on-surface">
                {t.stripReporting}
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm text-light-on-surface">
              <HomeIcon
                className="w-4 h-4 text-wine shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-light-on-surface">
                {t.stripDignity}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Matters Section */}
      <section id="mission" className="py-section md:py-section-lg bg-light-surface">
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-wine">
              {t.whyEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              {t.whyTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              {t.whySubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                <Package className="w-5 h-5" aria-hidden="true" />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {t.cardFoodTitle}
                </h3>
              </header>
              <div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {t.cardFoodDesc}
                </p>
              </div>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                <Heart className="w-5 h-5" aria-hidden="true" />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {t.cardCommunityTitle}
                </h3>
              </header>
              <div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {t.cardCommunityDesc}
                </p>
              </div>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {t.cardOpenTitle}
                </h3>
              </header>
              <div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {t.cardOpenDesc}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Split Feature Section */}
      <section
        id="transparency"
        className="grid grid-cols-1 lg:grid-cols-2 bg-sand items-stretch"
      >
        <div className="min-h-[320px] lg:min-h-[460px] bg-light-surface-container-high overflow-hidden">
          <ResilientImage
            src={DESIGN_IMAGES.splitCommunityCare}
            alt="Community members and families gathered together inside a shelter as an elder woman tends a small grain roasting stove"
            className="w-full h-full object-cover object-center"
            fallbackLabel="Community gathering and shared food support"
          />
        </div>
        <div className="flex items-center px-gutter-lg md:px-section py-section">
          <div className="max-w-lg flex flex-col items-start gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-wine">
              {t.splitEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              {t.splitTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {t.splitP1}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {t.splitP2}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('transparency')}
              className="pt-gutter-xs inline-flex items-center gap-gutter-sm font-body text-label-lg text-wine hover:text-wine-dark transition-colors duration-state-change cursor-pointer"
            >
              <span>{t.splitLink}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Ways To Take Part Section */}
      <section
        id="ways-to-help"
        className="py-section md:py-section-lg bg-light-surface"
      >
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-wine">
              {t.waysEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              {t.waysTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              {t.waysSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            <article className="h-full bg-transparent border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                  <TrendingUp className="w-5 h-5" aria-hidden="true" />
                </div>
                <header>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {t.way1Title}
                  </h3>
                </header>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {t.way1Desc}
                </p>
              </div>
              <footer className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('donate')}
                  className="inline-flex items-center gap-gutter-sm text-wine hover:text-wine-dark font-body text-label-lg transition-colors duration-state-change cursor-pointer"
                >
                  <span>{t.way1Cta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </footer>
            </article>

            <article className="h-full bg-transparent border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                  <HeartHandshake className="w-5 h-5" aria-hidden="true" />
                </div>
                <header>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {t.way2Title}
                  </h3>
                </header>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {t.way2Desc}
                </p>
              </div>
              <footer className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('volunteer')}
                  className="inline-flex items-center gap-gutter-sm text-wine hover:text-wine-dark font-body text-label-lg transition-colors duration-state-change cursor-pointer"
                >
                  <span>{t.way2Cta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </footer>
            </article>

            <article className="h-full bg-transparent border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                  <Megaphone className="w-5 h-5" aria-hidden="true" />
                </div>
                <header>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {t.way3Title}
                  </h3>
                </header>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {t.way3Desc}
                </p>
              </div>
              <footer className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('fundraise')}
                  className="inline-flex items-center gap-gutter-sm text-wine hover:text-wine-dark font-body text-label-lg transition-colors duration-state-change cursor-pointer"
                >
                  <span>{t.way3Cta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* Closing CTA Band */}
      <section id="contact" className="bg-wine text-light-on-primary py-section">
        <div className="max-w-[1160px] mx-auto px-gutter-md md:px-page-margin flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-lg">
          <div className="max-w-xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-gold-light">
              {t.ctaEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
              {t.ctaTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-primary-container text-pretty">
              {t.ctaSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-gutter-sm bg-cream hover:bg-sand text-wine rounded-sm px-gutter-lg py-3.5 shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream cursor-pointer"
          >
            <span className="font-body text-label-lg whitespace-nowrap">
              {t.ctaButton}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
