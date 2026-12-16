import { SITE_CONFIG } from '../data/aurenData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050505] py-14">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-3xl font-medium tracking-[0.24em] text-[#F5F5F5]"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              International creative studio uniting website architecture, brand
              identity, and bespoke streetwear.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-500">
              Divisions
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              <li>
                <a href="#digital" className="hover:text-white transition-colors">
                  AUREN Digital
                </a>
              </li>
              <li>
                <a href="#studio" className="hover:text-white transition-colors">
                  AUREN Studio
                </a>
              </li>
              <li>
                <a href="#wear" className="hover:text-white transition-colors">
                  AUREN Wear
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About AUREN
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-500">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.printifyStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Official Printify Storefront
                </a>
              </li>
              <li className="text-zinc-500">{SITE_CONFIG.studioLocations}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="font-mono tracking-[0.14em] uppercase">
            Crafted Beyond Ordinary
          </p>
        </div>
      </div>
    </footer>
  );
}
