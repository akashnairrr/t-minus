// The twenty Stowaways, dressed-up animals in space suits (art/party/stowaways.py). There are no uploads, so there is nothing personal to store or check.
import sheet from "./stowaways.webp";

/** In the order they sit in the sheet, five a row, then the same twenty knocked out. */
const CREW = [
  "Cat",
  "Dog",
  "Fox",
  "Bear",
  "Giraffe",
  "Tiger",
  "Wolf",
  "Monkey",
  "Raccoon",
  "Goat",
  "Pig",
  "Panda",
  "Lion",
  "Koala",
  "Deer",
  "Cow",
  "Elephant",
  "Owl",
  "Rabbit",
  "Rooster",
];
const COLUMNS = 5;
const ROWS = 8;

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
        backgroundImage: `url(${sheet.src})`,
        backgroundSize: `${COLUMNS * 100}% ${ROWS * 100}%`,
        backgroundPosition: `${((i % COLUMNS) / (COLUMNS - 1)) * 100}% ${(row / (ROWS - 1)) * 100}%`,
      }}
    />
  );
}
