// The twelve ready-made scrap bots, robots knocked together from rocket junk and rendered low-poly like the
// rocket (art/party). There are no uploads, so there is nothing personal to store or check.
import sheet from "./bots.webp";

/** In the order the bots sit in the sheet, six a row, then the same twelve knocked out. */
const CREW = [
  "Tin Can",
  "Nose Cone",
  "Traffic Cone",
  "Pot Lid",
  "Fuel Tank",
  "Porthole",
  "Battery",
  "Boxhead",
  "Monitor",
  "Jerry",
  "Bell",
  "Toaster",
];
const COLUMNS = 6;
const ROWS = 4;

export const crewName = (i: number) => CREW[i] ?? "Crew";

/** One player's bot. Without a `size` it fills the width it's given. */
export default function Avatar({
  crew,
  size,
  title,
  out,
}: {
  crew: number;
  size?: number;
  title?: string;
  out?: boolean;
}) {
  const i = CREW[crew] ? crew : 0;
  const row = (out ? ROWS / 2 : 0) + Math.floor(i / COLUMNS);
  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{
        display: "block",
        flexShrink: 0,
        // the art has air round it, so it is drawn a little larger than the room it takes, and stands high
        // enough for the name plate to sit under its shoulders
        width: size ? size * 1.16 : "100%",
        margin: size ? `${-size * 0.22}px 0 ${-size * 0.02}px` : undefined,
        aspectRatio: "1",
        backgroundImage: `url(${sheet.src})`,
        backgroundSize: `${COLUMNS * 100}% ${ROWS * 100}%`,
        backgroundPosition: `${((i % COLUMNS) / (COLUMNS - 1)) * 100}% ${(row / (ROWS - 1)) * 100}%`,
      }}
    />
  );
}
