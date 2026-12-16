import { ABOUT_SECTION } from '../data/aurenData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/10 bg-[#08080A] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial Vision Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
              {ABOUT_SECTION.eyebrow}
            </p>
            <h2
              className="mt-4 font-display font-normal text-[#F5F5F5] leading-[1.08]"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              {ABOUT_SECTION.title}
            </h2>
          </div>

          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-display text-2xl sm:text-3xl leading-[1.35] text-zinc-100">
              {ABOUT_SECTION.statement}
            </p>
            <div className="space-y-4 pt-2 text-[15px] leading-[1.75] text-zinc-400">
              {ABOUT_SECTION.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Three Converging Disciplines */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-white/10 border-t border-b border-white/10 md:grid-cols-3 md:divide-y-0 md:divide-x">
          {ABOUT_SECTION.pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="py-8 md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-display text-lg italic text-zinc-500">
                {pillar.index}
              </span>
              <h3 className="mt-2 font-display text-2xl text-[#F5F5F5]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-zinc-400">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
