import { useState, useEffect, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/aurenData';

interface ContactSectionProps {
  selectedDivision: string;
  onSelectDivision: (division: string) => void;
}

const DIVISIONS = [
  'AUREN Digital',
  'AUREN Studio',
  'AUREN Wear',
  'General Enquiry',
];

interface SubmissionReceipt {
  referenceId: string;
  division: string;
  submittedAt: string;
}

export function ContactSection({
  selectedDivision,
  onSelectDivision,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = window.setTimeout(() => setCopiedEmail(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedEmail]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopiedEmail(true);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMessage(
        'Please share a brief overview of your project or enquiry (at least 10 characters).'
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          company: company.trim(),
          division: selectedDivision,
          message: trimmedMessage,
          website: websiteTrap,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
        division?: string;
        submittedAt?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            'Unable to submit your enquiry right now. Please email us directly.'
        );
        return;
      }

      setReceipt({
        referenceId: data.referenceId || 'AUR-RECEIVED',
        division: data.division || selectedDivision,
        submittedAt: data.submittedAt || new Date().toISOString(),
      });
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    } catch {
      setErrorMessage(
        'Network error while sending your enquiry. Please try again or reach out by email.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#050505] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left Column: Direct Channels & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
                05. Contact
              </p>
              <h2
                className="mt-4 font-display font-normal text-[#F5F5F5] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Initiate a Conversation
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-zinc-300 max-w-md">
                For bespoke website architecture, brand identity commissions, or
                custom garment collaborations, write to our studio team.
              </p>

              {/* Direct Email Options */}
              <div className="mt-10 border-t border-white/10 pt-8">
                <span className="block font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-500">
                  Direct Email
                </span>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="inline-flex min-h-[42px] items-center gap-2.5 text-lg text-[#F5F5F5] underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
                  >
                    <Mail className="h-4 w-4 text-zinc-400" />
                    <span>{SITE_CONFIG.contactEmail}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy studio email address"
                    className="inline-flex min-h-[36px] items-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-white hover:text-white cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-zinc-100" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="border-t border-white/10 pt-8">
              <span className="block font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-500">
                Social Channels
              </span>
              <ul className="mt-4 divide-y divide-white/10 border-t border-b border-white/10">
                {SITE_CONFIG.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[44px] items-center justify-between py-3 text-sm text-zinc-300 transition-colors hover:text-white"
                    >
                      <span>{social.label}</span>
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500 group-hover:text-zinc-200">
                        <span>{social.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Validated Studio Enquiry Form */}
          <div className="lg:col-span-7 border border-white/10 bg-[#08080A] p-6 sm:p-10">
            {receipt ? (
              <div className="flex h-full flex-col justify-between gap-8 py-6">
                <div>
                  <span className="font-mono text-xs tracking-[0.18em] uppercase text-zinc-400">
                    Enquiry Logged
                  </span>
                  <h3 className="mt-4 font-display text-3xl sm:text-4xl text-[#F5F5F5]">
                    Thank you. Your brief has been received.
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.7] text-zinc-300">
                    A director from {receipt.division} will review your
                    submission and respond via email.
                  </p>

                  <dl className="mt-8 grid gap-4 border-t border-b border-white/10 py-6 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[11px] tracking-[0.16em] uppercase text-zinc-500">
                        Reference
                      </dt>
                      <dd className="mt-1 font-mono text-base text-[#F5F5F5] tabular-nums">
                        {receipt.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] tracking-[0.16em] uppercase text-zinc-500">
                        Discipline
                      </dt>
                      <dd className="mt-1 text-sm text-zinc-200">
                        {receipt.division}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex min-h-[44px] items-center justify-center border border-white/25 px-6 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F5F5F5] transition-colors hover:border-white hover:bg-white hover:text-[#050505] cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Service Discipline Selector */}
                <div>
                  <label className="block font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400">
                    Area of Interest
                  </label>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {DIVISIONS.map((division) => {
                      const active = selectedDivision === division;
                      return (
                        <button
                          key={division}
                          type="button"
                          onClick={() => onSelectDivision(division)}
                          className={`min-h-[40px] border px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                            active
                              ? 'border-white bg-[#F5F5F5] text-[#050505]'
                              : 'border-white/15 bg-[#050505] text-zinc-300 hover:border-white/40 hover:text-white'
                          }`}
                        >
                          {division}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Honeypot field hidden from human visitors */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteTrap}
                    onChange={(e) => setWebsiteTrap(e.target.value)}
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="mt-2.5 w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-zinc-600 focus:border-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-2.5 w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-zinc-600 focus:border-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400"
                  >
                    Brand or Organization (Optional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    maxLength={140}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Atelier or Studio Name"
                    className="mt-2.5 w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-zinc-600 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400"
                  >
                    Project Brief or Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    maxLength={2400}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Outline your objectives, timeline, or enquiry details."
                    className="mt-2.5 w-full resize-y border border-white/15 bg-[#050505] px-4 py-3 text-sm leading-relaxed text-[#F5F5F5] placeholder:text-zinc-600 focus:border-white focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="border border-white/30 bg-[#141417] px-4 py-3 text-xs text-zinc-100"
                  >
                    <span className="font-medium">Notice: </span>
                    {errorMessage}
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
                  <p className="text-xs text-zinc-500">
                    All enquiries are handled confidentially.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[46px] items-center justify-center bg-[#F5F5F5] px-8 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#050505] transition-colors duration-200 hover:bg-white disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
