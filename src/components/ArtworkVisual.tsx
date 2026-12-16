import type { StudioWork, WearProduct } from '../data/aurenData';

export function StudioSpecimenArtwork({
  motif,
  title,
}: {
  motif: StudioWork['motif'];
  title: string;
}) {
  if (motif === 'monolith') {
    return (
      <div
        aria-label={title}
        className="relative flex h-full w-full items-center justify-center bg-[#0B0B0D] p-8 overflow-hidden"
      >
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full max-w-[340px]"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="24"
            y="24"
            width="352"
            height="252"
            stroke="#27272A"
            strokeWidth="1"
          />
          <line x1="200" y1="24" x2="200" y2="276" stroke="#1F1F23" strokeWidth="1" />
          <line x1="24" y1="150" x2="376" y2="150" stroke="#1F1F23" strokeWidth="1" />
          <circle cx="200" cy="150" r="64" stroke="#52525B" strokeWidth="1" />
          <path
            d="M200 94L250 198H236L200 122L164 198H150L200 94Z"
            fill="#E4E4E7"
          />
          <line x1="172" y1="176" x2="228" y2="176" stroke="#A1A1AA" strokeWidth="1.5" />
          <text
            x="200"
            y="246"
            textAnchor="middle"
            fill="#A1A1AA"
            fontSize="10"
            letterSpacing="6"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            PROPORTION 1 : 1.618
          </text>
        </svg>
      </div>
    );
  }

  if (motif === 'grid') {
    return (
      <div
        aria-label={title}
        className="relative flex h-full w-full items-center justify-center bg-[#0B0B0D] p-8 overflow-hidden"
      >
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full max-w-[340px]"
          fill="none"
          aria-hidden="true"
        >
          <rect x="32" y="28" width="96" height="164" stroke="#3F3F46" strokeWidth="1" />
          <rect x="152" y="28" width="96" height="164" fill="#141417" stroke="#71717A" strokeWidth="1" />
          <rect x="272" y="28" width="96" height="164" stroke="#3F3F46" strokeWidth="1" />
          <rect x="44" y="44" width="72" height="88" fill="#18181B" />
          <rect x="164" y="44" width="72" height="88" fill="#E4E4E7" />
          <rect x="284" y="44" width="72" height="88" fill="#18181B" />
          <line x1="44" y1="150" x2="108" y2="150" stroke="#52525B" strokeWidth="1.5" />
          <line x1="164" y1="150" x2="228" y2="150" stroke="#A1A1AA" strokeWidth="1.5" />
          <line x1="284" y1="150" x2="348" y2="150" stroke="#52525B" strokeWidth="1.5" />
          <line x1="44" y1="164" x2="88" y2="164" stroke="#3F3F46" strokeWidth="1" />
          <line x1="164" y1="164" x2="212" y2="164" stroke="#71717A" strokeWidth="1" />
          <line x1="284" y1="164" x2="328" y2="164" stroke="#3F3F46" strokeWidth="1" />
          <text
            x="200"
            y="240"
            textAnchor="middle"
            fill="#A1A1AA"
            fontSize="10"
            letterSpacing="5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            MODULAR CAMPAIGN GRID
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-label={title}
      className="relative flex h-full w-full items-center justify-center bg-[#0B0B0D] p-8 overflow-hidden"
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full max-w-[340px]"
        fill="none"
        aria-hidden="true"
      >
        <rect x="48" y="34" width="148" height="206" fill="#111113" stroke="#3F3F46" strokeWidth="1" />
        <rect x="204" y="34" width="148" height="206" fill="#161619" stroke="#52525B" strokeWidth="1" />
        <text
          x="68"
          y="86"
          fill="#F5F5F5"
          fontSize="28"
          fontFamily="Cormorant Garamond, Georgia, serif"
        >
          Aa
        </text>
        <line x1="68" y1="110" x2="176" y2="110" stroke="#27272A" strokeWidth="1" />
        <line x1="68" y1="128" x2="160" y2="128" stroke="#52525B" strokeWidth="1" />
        <line x1="68" y1="142" x2="172" y2="142" stroke="#3F3F46" strokeWidth="1" />
        <line x1="68" y1="156" x2="142" y2="156" stroke="#3F3F46" strokeWidth="1" />
        <rect x="224" y="56" width="108" height="122" fill="#09090B" stroke="#27272A" strokeWidth="1" />
        <line x1="224" y1="56" x2="332" y2="178" stroke="#27272A" strokeWidth="1" />
        <line x1="332" y1="56" x2="224" y2="178" stroke="#27272A" strokeWidth="1" />
        <text
          x="224"
          y="206"
          fill="#A1A1AA"
          fontSize="9"
          letterSpacing="3"
          fontFamily="IBM Plex Mono, monospace"
        >
          FOLIO 04 — AW26
        </text>
      </svg>
    </div>
  );
}

export function WearTechnicalPlate({
  silhouette,
  sku,
  title,
}: {
  silhouette: WearProduct['silhouette'];
  sku: string;
  title: string;
}) {
  return (
    <div
      aria-label={title}
      className="relative flex h-full w-full flex-col items-center justify-center bg-[#0C0C0E] p-8 overflow-hidden"
    >
      <div className="absolute top-4 left-4 font-mono text-[11px] tracking-[0.18em] text-zinc-500">
        {sku} · SPEC PLATE
      </div>
      {silhouette === 'tee' ? (
        <svg
          viewBox="0 0 320 240"
          className="h-44 w-full max-w-[260px]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M116 32C132 46 188 46 204 32L254 54L282 104L244 122L228 96V208H92V96L76 122L38 104L66 54L116 32Z"
            fill="#141417"
            stroke="#A1A1AA"
            strokeWidth="1.2"
          />
          <path
            d="M122 34C138 52 182 52 198 34"
            stroke="#E4E4E7"
            strokeWidth="1.2"
          />
          <line x1="92" y1="192" x2="228" y2="192" stroke="#3F3F46" strokeDasharray="3 3" />
          <line x1="160" y1="54" x2="160" y2="208" stroke="#27272A" strokeWidth="1" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 320 240"
          className="h-44 w-full max-w-[260px]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M104 28H216L228 212H172L160 108L148 212H92L104 28Z"
            fill="#141417"
            stroke="#A1A1AA"
            strokeWidth="1.2"
          />
          <line x1="103" y1="44" x2="217" y2="44" stroke="#E4E4E7" strokeWidth="1" />
          <line x1="136" y1="44" x2="132" y2="96" stroke="#52525B" strokeWidth="1" />
          <line x1="184" y1="44" x2="188" y2="96" stroke="#52525B" strokeWidth="1" />
          <rect x="96" y="108" width="22" height="36" stroke="#52525B" strokeWidth="1" />
          <rect x="202" y="108" width="22" height="36" stroke="#52525B" strokeWidth="1" />
        </svg>
      )}
      <span className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-500">
        ARCHITECTURAL PATTERN
      </span>
    </div>
  );
}
