import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { DIGITAL_SECTION, type DigitalProject } from '../data/aurenData';
import { ImageWithFallback } from './ImageWithFallback';

interface DigitalSectionProps {
  onEnquire: (division: string) => void;
}

export function DigitalSection({ onEnquire }: DigitalSectionProps) {
  const [selectedProject, setSelectedProject] = useState<DigitalProject | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  return (
    <section
      id="digital"
      className="border-b border-white/10 bg-[#050505] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="grid gap-8 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
              {DIGITAL_SECTION.eyebrow}
            </p>
            <h2
              className="mt-4 font-display font-normal text-[#F5F5F5] leading-[1.08]"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              {DIGITAL_SECTION.title}
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <p className="text-[15px] leading-[1.7] text-zinc-300">
              {DIGITAL_SECTION.intro}
            </p>
            <button
              type="button"
              onClick={() => onEnquire('AUREN Digital')}
              className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-6 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F5F5F5] transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#050505] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Enquire Digital</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Services Editorial Architecture */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {DIGITAL_SECTION.services.map((service) => (
            <div
              key={service.index}
              className="grid gap-6 py-10 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-5 flex items-baseline gap-5">
                <span className="font-mono text-xs tracking-[0.15em] text-zinc-500 tabular-nums">
                  {service.index}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#F5F5F5]">
                  {service.title}
                </h3>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm leading-[1.7] text-zinc-400">
                  {service.summary}
                </p>
              </div>

              <div className="lg:col-span-3">
                <ul className="space-y-2 text-xs text-zinc-300">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-px w-3 shrink-0 bg-zinc-500"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Website Project Showcases */}
        <div className="mt-16">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl text-[#F5F5F5]">
              Selected Digital Builds
            </h3>
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-zinc-500">
              Select a project to inspect
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {DIGITAL_SECTION.projects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col border border-white/10 bg-[#0B0B0D] transition-colors duration-200 hover:border-white/25"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#111114]">
                    <ImageWithFallback
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fallbackLabel={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <span>{project.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.scope}</span>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-4">
                      <h4 className="font-display text-2xl sm:text-3xl text-[#F5F5F5] group-hover:text-white">
                        {project.title}
                      </h4>
                      <span className="inline-flex items-center gap-1 text-xs font-medium tracking-[0.12em] uppercase text-zinc-300 group-hover:text-white whitespace-nowrap shrink-0">
                        Case Brief
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-[1.65] text-zinc-400">
                      {project.summary}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Project Case Brief Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#09090B]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span>{selectedProject.sector}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project brief"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-white/15 text-zinc-300 transition-colors hover:border-white hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full border-b border-white/10 bg-[#111114]">
              <ImageWithFallback
                src={selectedProject.imageUrl}
                alt={selectedProject.imageAlt}
                fallbackLabel={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-display text-3xl text-[#F5F5F5]">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-xs tracking-[0.14em] uppercase text-zinc-400">
                {selectedProject.scope}
              </p>
              <p className="mt-5 text-[15px] leading-[1.7] text-zinc-300">
                {selectedProject.summary}
              </p>

              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="font-mono text-xs tracking-[0.16em] uppercase text-zinc-400">
                  Architecture & Deliverables
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                  {selectedProject.architecture.map((item) => (
                    <li
                      key={item}
                      className="border border-white/10 bg-[#0F0F12] px-4 py-3 text-xs text-zinc-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-4 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-[42px] border border-white/20 px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase text-zinc-300 hover:border-white hover:text-white cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null);
                    onEnquire('AUREN Digital');
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#F5F5F5] px-6 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#050505] hover:bg-white cursor-pointer"
                >
                  <span>Enquire Similar Build</span>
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
