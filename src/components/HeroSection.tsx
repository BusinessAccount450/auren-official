import { ArrowDownRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/aurenData';
import { ImageWithFallback } from './ImageWithFallback';

export function HeroSection() {
  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="relative border-b border-white/10 bg-[#050505]">
      <div className="mx-auto max-w-[1280px] px-6 pt-12 pb-16 lg:px-10 lg:pt-16 lg:pb-24">
        {/* Monumental AUREN Brand Identity Mark */}
        <div className="animate-reveal mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/10 pb-8">
          <div className="flex items-center gap-5">
            <svg
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[#E4E4E7]"
            >
              <rect
                x="0.75"
                y="0.75"
                width="42.5"
                height="42.5"
                stroke="currentColor"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              <path
                d="M22 8L34 35H29.2L22 18.2L14.8 35H10L22 8Z"
                fill="currentColor"
              />
              <line
                x1="15.5"
                y1="28.5"
                x2="28.5"
                y2="28.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <span className="font-display text-5xl sm:text-6xl font-medium tracking-[0.26em] text-[#F5F5F5]">
              {SITE_CONFIG.brandName}
            </span>
          </div>
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-zinc-400">
            {SITE_CONFIG.studioLocations}
          </p>
        </div>

        {/* Hero Typography & Actions */}
        <div className="animate-reveal-delay-1 grid gap-10 lg:grid-cols-12 lg:items-end pb-12">
          <div className="lg:col-span-7">
            <h1
              className="font-display font-normal tracking-[-0.015em] text-[#F5F5F5] leading-[1.02]"
              style={{
                fontSize: 'clamp(2.65rem, 5.2vw, 4.75rem)',
                textWrap: 'balance',
              }}
            >
              {SITE_CONFIG.headline}
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="text-[15px] leading-[1.7] text-zinc-300 max-w-md">
              {SITE_CONFIG.heroIntro}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#digital')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#F5F5F5] px-6 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#050505] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Explore Services</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('#wear')}
                className="inline-flex min-h-[44px] items-center justify-center border border-white/25 bg-transparent px-6 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F5F5F5] transition-colors duration-200 hover:border-white hover:bg-white/5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Explore Collection
              </button>
            </div>
          </div>
        </div>

        {/* 16:9 Architectural Studio Visual */}
        <div className="animate-reveal-delay-2 relative overflow-hidden border border-white/10 bg-[#0C0C0E]">
          <div className="aspect-video w-full">
            <ImageWithFallback
              src={SITE_CONFIG.heroImage}
              alt={SITE_CONFIG.heroImageAlt}
              loading="eager"
              fallbackLabel="AUREN Atelier"
              className="h-full w-full object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
          />
        </div>

        {/* Three-Discipline Navigation Index Strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-white/10 border-t border-b border-white/10 md:grid-cols-3 md:divide-y-0 md:divide-x">
          <a
            href="#digital"
            className="group flex items-center justify-between py-5 md:px-6 md:first:pl-0 transition-colors hover:bg-white/[0.02]"
          >
            <div>
              <span className="block font-mono text-[11px] tracking-[0.16em] text-zinc-500">
                01. Digital
              </span>
              <span className="mt-1 block text-sm font-medium text-zinc-200 group-hover:text-white">
                Website Design & Development
              </span>
            </div>
            <ArrowDownRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-white" />
          </a>

          <a
            href="#studio"
            className="group flex items-center justify-between py-5 md:px-6 transition-colors hover:bg-white/[0.02]"
          >
            <div>
              <span className="block font-mono text-[11px] tracking-[0.16em] text-zinc-500">
                02. Studio
              </span>
              <span className="mt-1 block text-sm font-medium text-zinc-200 group-hover:text-white">
                Graphic Design & Brand Identity
              </span>
            </div>
            <ArrowDownRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-white" />
          </a>

          <a
            href="#wear"
            className="group flex items-center justify-between py-5 md:px-6 md:last:pr-0 transition-colors hover:bg-white/[0.02]"
          >
            <div>
              <span className="block font-mono text-[11px] tracking-[0.16em] text-zinc-500">
                03. Wear
              </span>
              <span className="mt-1 block text-sm font-medium text-zinc-200 group-hover:text-white">
                Custom Clothing & Streetwear
              </span>
            </div>
            <ArrowDownRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-white" />
          </a>
        </div>
      </div>
    </section>
  );
}
