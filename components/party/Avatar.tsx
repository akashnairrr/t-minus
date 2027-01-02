// The Stowaways, animals in space suits (art/party/stowaways.js). There are no uploads, so there is nothing personal to store or check.
import sheet from "./stowaways.webp";

/** In the order they sit in the sheet, five a row, then all of them knocked out. */
const CREW = ["Panda", "Cat", "Bear", "Rabbit", "Dog", "Tiger", "Deer", "Monkey", "Raccoon", "Koala"];
const COLUMNS = 5;
const ROWS = 4;

export const crewName = (i: number) => CREW[i] ?? "Stowaway";

/** One player's Stowaway. Without a `size` it fills the width it's given. */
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
        position: "relative",
        // trims a hair off the top too, where the shoulders of the row above would show as a line
        clipPath: "inset(2% 0 0)",
      }}
    >
      {/* an image, not a background: browsers shrink those with jagged edges */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={sheet.src}
        alt=""
        draggable={false}
        style={{
          position: "absolute",
          width: `${COLUMNS * 100}%`,
          height: `${ROWS * 100}%`,
          maxWidth: "none",
          left: `${(i % COLUMNS) * -100}%`,
          top: `${row * -100}%`,
        }}
      />
    </span>
  );
}
