import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/aurenData';

interface NavbarProps {
  onEnquire: (division?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Digital', href: '#digital' },
  { label: 'Studio', href: '#studio' },
  { label: 'Wear', href: '#wear' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onEnquire }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-white/10 bg-[#050505]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-2xl font-medium tracking-[0.22em] text-[#F5F5F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {SITE_CONFIG.brandName}
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.08em] text-zinc-400"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onEnquire('General Enquiry')}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center bg-[#F5F5F5] px-5 py-2 text-xs font-medium tracking-[0.12em] uppercase text-[#050505] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Enquire
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 text-zinc-200 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#050505] px-6 py-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <span className="font-display text-2xl font-medium tracking-[0.22em] text-[#F5F5F5]">
              {SITE_CONFIG.brandName}
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/15 text-zinc-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-10 flex flex-col gap-6">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="flex items-baseline justify-between border-b border-white/10 pb-4 text-left font-display text-3xl text-[#F5F5F5] transition-colors hover:text-zinc-300 cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-zinc-500">
                  0{idx + 1}
                </span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-8">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onEnquire('General Enquiry');
              }}
              className="flex min-h-[48px] w-full items-center justify-center bg-[#F5F5F5] px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#050505] cursor-pointer"
            >
              Start an Enquiry
            </button>
          </div>
        </div>
      )}
    </>
  );
}
