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

interface HomePageProps {
  onNavigate: NavigateFn;
}

export function HomePage({ onNavigate }: HomePageProps) {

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
              A community of care
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Together, We Can
              <br />
              <em className="not-italic text-gold-light">Feed Tigray.</em>
            </h1>

            <p className="font-body text-body-lg text-light-inverse-on-surface max-w-prose text-pretty">
              Connecting people who want to help with accountable humanitarian
              partners working alongside communities facing food insecurity.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('donate')}
                className="inline-flex items-center justify-center gap-gutter-sm bg-gold hover:bg-gold-light text-ink-dark rounded-sm px-gutter-lg py-3.5 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer"
              >
                <span className="font-body text-label-lg whitespace-nowrap">
                  Donate now
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('campaigns')}
                className="font-body text-label-lg text-light-on-primary hover:text-gold-light transition-colors duration-state-change underline-offset-4 hover:underline cursor-pointer"
              >
                View active appeals
              </button>
            </div>

            <div className="pt-gutter-lg flex items-center gap-gutter-sm text-light-inverse-on-surface">
              <span
                className="w-2 h-2 rounded-full bg-gold-light shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-body-sm text-light-inverse-on-surface">
                Building a trusted path from generosity to meaningful support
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
                People first
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm text-light-on-surface">
              <BadgeCheck
                className="w-4 h-4 text-wine shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-light-on-surface">
                Accountable partnerships
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm text-light-on-surface">
              <BarChart3
                className="w-4 h-4 text-wine shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-light-on-surface">
                Transparent reporting
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm text-light-on-surface">
              <HomeIcon
                className="w-4 h-4 text-wine shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-light-on-surface">
                Community dignity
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
              Why this matters
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Solidarity should lead to meaningful support.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Food insecurity affects families in complex ways. Our aim is to
              help supporters contribute through trusted organizations, with
              clear information about how assistance is delivered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                <Package className="w-5 h-5" aria-hidden="true" />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  Food assistance
                </h3>
              </header>
              <div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Support carefully verified food and essential-needs programmes
                  delivered by qualified partners.
                </p>
              </div>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                <Heart className="w-5 h-5" aria-hidden="true" />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  Community partnership
                </h3>
              </header>
              <div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Work with organizations that understand local needs and
                  respect the dignity of the people they serve.
                </p>
              </div>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-stitch p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-11 h-11 rounded-full bg-sand flex items-center justify-center text-wine">
                <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  Open accountability
                </h3>
              </header>
              <div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Publish understandable updates about funds received, programme
                  costs and verified results.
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
            alt="Community members and volunteers organizing grain sacks and fresh produce in a sunlit courtyard"
            className="w-full h-full object-cover"
            fallbackLabel="Community grain and produce coordination"
          />
        </div>
        <div className="flex items-center px-gutter-lg md:px-section py-section">
          <div className="max-w-lg flex flex-col items-start gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-wine">
              A careful approach
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Trust is part of the help.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              GoFund Tigray connects urgent community solidarity directly with
              accountable humanitarian partners delivering staple food and
              essentials across Tigray.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Every contribution is directed through verified hosted payment
              channels with transparent fee breakdowns, partner receipts, and
              public reporting.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('transparency')}
              className="pt-gutter-xs inline-flex items-center gap-gutter-sm font-body text-label-lg text-wine hover:text-wine-dark transition-colors duration-state-change cursor-pointer"
            >
              <span>How accountability works</span>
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
              Ways to take part
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              There is more than one way to help.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Whether you are in Ethiopia or abroad, you can help build a
              responsible response.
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
                    Support a campaign
                  </h3>
                </header>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Contribute securely from anywhere in the world via global
                  cards, Apple Pay, Google Pay, Telebirr, or local banks in
                  Ethiopia.
                </p>
              </div>
              <footer className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('donate')}
                  className="inline-flex items-center gap-gutter-sm text-wine hover:text-wine-dark font-body text-label-lg transition-colors duration-state-change cursor-pointer"
                >
                  <span>Donate now</span>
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
                    Volunteer your skills
                  </h3>
                </header>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Contribute time, professional skills or community connections
                  to the initiative.
                </p>
              </div>
              <footer className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('volunteer')}
                  className="inline-flex items-center gap-gutter-sm text-wine hover:text-wine-dark font-body text-label-lg transition-colors duration-state-change cursor-pointer"
                >
                  <span>Become a volunteer</span>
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
                    Start a fundraiser
                  </h3>
                </header>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Help raise awareness and organize a community-led fundraising
                  effort with appropriate approvals.
                </p>
              </div>
              <footer className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('fundraise')}
                  className="inline-flex items-center gap-gutter-sm text-wine hover:text-wine-dark font-body text-label-lg transition-colors duration-state-change cursor-pointer"
                >
                  <span>Fundraising information</span>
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
              Be part of the effort
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
              Compassion grows when we act together.
            </h2>
            <p className="font-body text-body-md text-light-on-primary-container text-pretty">
              Help us build a transparent and responsible way to support
              communities.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-gutter-sm bg-cream hover:bg-sand text-wine rounded-sm px-gutter-lg py-3.5 shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream cursor-pointer"
          >
            <span className="font-body text-label-lg whitespace-nowrap">
              Connect with us
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
