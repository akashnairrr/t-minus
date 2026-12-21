import { PARTS, type PartId } from "@/lib/parts";
import sheet from "./part-icons.webp";

// One column per part in build order; rows as in LOOKS. Rendered by art/rocket/backdrop.py.
const LOOKS = ["lit", "todo", "missed"] as const;
export type PartLook = (typeof LOOKS)[number];

/** A part's own icon: in colour, plum while it's still to come, dark red once missed. Its name always stands next to it. */
export function PartIcon({
  part,
  size = "1em",
  look = "lit",
}: {
  part: PartId;
  size?: number | string;
  look?: PartLook;
}) {
  const col = PARTS.findIndex((p) => p.id === part);
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        display: "block",
        flexShrink: 0,
        backgroundImage: `url(${sheet.src})`,
        backgroundSize: `${PARTS.length * 100}% ${LOOKS.length * 100}%`,
        backgroundPosition: `${(col / (PARTS.length - 1)) * 100}% ${(LOOKS.indexOf(look) / (LOOKS.length - 1)) * 100}%`,
      }}
    />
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
