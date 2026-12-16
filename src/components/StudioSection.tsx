import { useState, useEffect } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  STUDIO_SECTION,
  type StudioDiscipline,
  type StudioWork,
} from '../data/aurenData';
import { StudioSpecimenArtwork } from './ArtworkVisual';
import { ImageWithFallback } from './ImageWithFallback';

interface StudioSectionProps {
  onEnquire: (division: string) => void;
}

const DISCIPLINE_FILTERS: StudioDiscipline[] = [
  'All',
  'Brand Identity',
  'Editorial & Print',
  'Social Systems',
];

export function StudioSection({ onEnquire }: StudioSectionProps) {
  const [activeDiscipline, setActiveDiscipline] =
    useState<StudioDiscipline>('All');
  const [lightboxWork, setLightboxWork] = useState<StudioWork | null>(null);

  const filteredWorks =
    activeDiscipline === 'All'
      ? STUDIO_SECTION.works
      : STUDIO_SECTION.works.filter(
          (work) => work.discipline === activeDiscipline
        );

  useEffect(() => {
    if (!lightboxWork) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxWork(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxWork]);

  return (
    <section
      id="studio"
      className="border-b border-white/10 bg-[#08080A] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Header */}
        <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
              {STUDIO_SECTION.eyebrow}
            </p>
            <h2
              className="mt-4 font-display font-normal text-[#F5F5F5] leading-[1.08]"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              {STUDIO_SECTION.title}
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <p className="text-[15px] leading-[1.7] text-zinc-300">
              {STUDIO_SECTION.intro}
            </p>
            <button
              type="button"
              onClick={() => onEnquire('AUREN Studio')}
              className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-6 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F5F5F5] transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#050505] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Commission Identity</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Four Core Studio Capabilities */}
        <div className="grid grid-cols-1 divide-y divide-white/10 border-b border-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {STUDIO_SECTION.capabilities.map((cap, idx) => (
            <div
              key={cap.title}
              className="py-8 sm:px-6 sm:first:pl-0 lg:py-10 border-white/10 sm:border-b lg:border-b-0"
            >
              <span className="font-mono text-[11px] tracking-[0.16em] text-zinc-500 tabular-nums">
                0{idx + 1}.
              </span>
              <h3 className="mt-3 font-display text-xl text-[#F5F5F5]">
                {cap.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-zinc-400">
                {cap.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Portfolio Filter Bar */}
        <div className="mt-14 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-display text-2xl text-[#F5F5F5]">
            Identity & Visual Portfolio
          </h3>
          <div
            role="tablist"
            aria-label="Filter studio portfolio by discipline"
            className="flex flex-wrap items-center gap-1 border border-white/10 bg-[#050505] p-1"
          >
            {DISCIPLINE_FILTERS.map((discipline) => {
              const isActive = activeDiscipline === discipline;
              return (
                <button
                  key={discipline}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveDiscipline(discipline)}
                  className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium tracking-[0.06em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#F5F5F5] text-[#050505]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {discipline}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Gallery */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              className="group border border-white/10 bg-[#050505] transition-colors duration-200 hover:border-white/25"
            >
              <button
                type="button"
                onClick={() => setLightboxWork(work)}
                className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#0B0B0D]">
                  {work.imageUrl ? (
                    <ImageWithFallback
                      src={work.imageUrl}
                      alt={work.imageAlt}
                      fallbackLabel={work.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <StudioSpecimenArtwork
                      motif={work.motif}
                      title={work.title}
                    />
                  )}
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-[#050505]/85 px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-zinc-200 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" />
                    View Plate
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span>{work.discipline}</span>
                    <span aria-hidden="true">·</span>
                    <span>{work.clientType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{work.year}</span>
                  </div>
                  <h4 className="mt-3 font-display text-2xl text-[#F5F5F5]">
                    {work.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-[1.65] text-zinc-400">
                    {work.description}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxWork.title}
          onClick={() => setLightboxWork(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-[#08080A]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span>{lightboxWork.discipline}</span>
                <span aria-hidden="true">·</span>
                <span>{lightboxWork.clientType}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{lightboxWork.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxWork(null)}
                aria-label="Close lightbox"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-white/15 text-zinc-300 hover:border-white hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full border-b border-white/10 bg-[#0B0B0D]">
              {lightboxWork.imageUrl ? (
                <ImageWithFallback
                  src={lightboxWork.imageUrl}
                  alt={lightboxWork.imageAlt}
                  fallbackLabel={lightboxWork.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <StudioSpecimenArtwork
                  motif={lightboxWork.motif}
                  title={lightboxWork.title}
                />
              )}
            </div>

            <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <h3 className="font-display text-3xl text-[#F5F5F5]">
                  {lightboxWork.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.7] text-zinc-300">
                  {lightboxWork.description}
                </p>
              </div>
              <div className="md:col-span-5 flex flex-col justify-between gap-6 border-t border-white/10 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] uppercase text-zinc-400">
                    Scope Delivered
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-200">
                    {lightboxWork.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-px w-3 bg-zinc-500"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setLightboxWork(null);
                    onEnquire('AUREN Studio');
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#F5F5F5] px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#050505] hover:bg-white cursor-pointer"
                >
                  <span>Enquire Branding</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
