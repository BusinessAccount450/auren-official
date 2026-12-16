import { useState } from 'react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackLabel = 'AUREN',
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#141417] via-[#0B0B0D] to-[#050505] border border-white/10 ${className}`}
      >
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="text-zinc-500"
          >
            <path
              d="M18 3L32 31H26.5L18 13.5L9.5 31H4L18 3Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <line
              x1="11"
              y1="24"
              x2="25"
              y2="24"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          <span className="font-display text-sm tracking-[0.25em] uppercase text-zinc-400">
            {fallbackLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
