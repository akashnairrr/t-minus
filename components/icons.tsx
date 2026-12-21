import type { PartId } from "@/lib/parts";

const INK = "#2b1407";

const PART_ART: Record<PartId, React.ReactNode> = {
  // a flame
  booster: (
    <>
      <path d="M24 4c3 8 13 13 13 25a13 13 0 0 1-26 0c0-6 3-10 6-13 0 5 2 8 5 8-1-8 1-14 2-20z" fill="#ff5a1f" />
      <path d="M24 24c2 4 6.5 6.5 6.5 11.5a6.5 6.5 0 0 1-13 0c0-4 3-7 6.5-11.5z" fill="#ffc145" />
    </>
  ),
  // a fuel can
  fuel: (
    <>
      <rect x="17" y="5" width="10" height="7" rx="2" fill="#8a7f96" />
      <rect x="10" y="11" width="28" height="32" rx="5" fill="#ff5a1f" />
      <path d="M30 11h3a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5h-3z" fill="#c8410f" stroke="none" />
      <rect x="10" y="11" width="28" height="32" rx="5" fill="none" />
      <rect x="16" y="21" width="16" height="12" rx="2" fill="#ffc145" />
    </>
  ),
  // a heart with a cross
  life: (
    <>
      <path d="M24 42S6 31 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z" fill="#e5383b" />
      <path d="M24 19v12M18 25h12" stroke="#fff4e0" strokeWidth="4.5" />
    </>
  ),
  // a battery with a bolt
  power: (
    <>
      <rect x="19" y="4" width="10" height="6" rx="2" fill="#8a7f96" />
      <rect x="12" y="9" width="24" height="35" rx="5" fill="#5b36a8" />
      <path d="M26 14l-8 13h6l-2 11 8-14h-6z" fill="#ffc145" strokeWidth="2" />
    </>
  ),
  // a nose cone
  nose: (
    <>
      <path d="M24 4C33 14 37 26 37 39H11C11 26 15 14 24 4z" fill="#fff1dc" />
      <path d="M24 4c3.4 3.8 6.1 7.7 7.9 11.6H16.1C17.9 11.7 20.6 7.8 24 4z" fill="#e5383b" />
      <rect x="9" y="38" width="30" height="6" rx="2" fill="#e5383b" />
    </>
  ),
  // a compass
  nav: (
    <>
      <circle cx="24" cy="24" r="19" fill="#ffc145" />
      <circle cx="24" cy="24" r="13" fill="#fff1dc" />
      <path d="M24 12l4 12h-8z" fill="#e5383b" strokeWidth="2" />
      <path d="M20 24h8l-4 12z" fill="#8a7f96" strokeWidth="2" />
    </>
  ),
  // a fin
  fins: (
    <>
      <path d="M13 5v38h27c0-10-9-23-27-38z" fill="#e5383b" />
      <path d="M18 14v10" stroke="#fff4e0" strokeWidth="3.5" />
    </>
  ),
};

/** A part's own icon. Decorative: the part's name always stands next to it. */
export function PartIcon({ part, size = "1em", dim = false }: { part: PartId; size?: number | string; dim?: boolean }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      stroke={INK}
      strokeWidth="2.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      style={{
        width: size,
        height: size,
        display: "block",
        flexShrink: 0,
        ...(dim ? { filter: "grayscale(1)", opacity: 0.5 } : {}),
      }}
    >
      {PART_ART[part]}
    </svg>
  );
}

const LINE_ART = {
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.4" />
      <path d="M12 17h.01" />
    </>
  ),
  stats: <path d="M5 20v-8M12 20V4M19 20v-5" />,
  sound: (
    <>
      <path d="M4 9h4l5-4v14l-5-4H4z" />
      <path d="M17 9a4 4 0 0 1 0 6" />
    </>
  ),
  soundOff: (
    <>
      <path d="M4 9h4l5-4v14l-5-4H4z" />
      <path d="M17 9.5l5 5M22 9.5l-5 5" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </>
  ),
  musicOff: (
    <>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
      <path d="M3 3l18 18" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  chevron: <path d="M6 9l6 6 6-6" />,
} as const;

/** A line icon for buttons, in the button's text colour. */
export function LineIcon({ name, size = 20 }: { name: keyof typeof LINE_ART; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    >
      {LINE_ART[name]}
    </svg>
  );
}
