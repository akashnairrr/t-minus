// The twelve ready-made crew faces, rendered low-poly like the rocket (art/party/crew.py). There are no
// uploads, so there is nothing personal to store or check.
import sheet from "./crew.webp";

/** In the order the faces sit in the sheet, six a row. */
const CREW = [
  "Captain",
  "Pilot",
  "Engineer",
  "Medic",
  "Botanist",
  "Cook",
  "Robot",
  "Cat",
  "Dog",
  "Alien",
  "Scientist",
  "Rookie",
];
const COLUMNS = 6;

export const crewName = (i: number) => CREW[i] ?? "Crew";

/** One crew member's face. Without a `size` it fills the width it's given. */
export default function Avatar({ crew, size, title }: { crew: number; size?: number; title?: string }) {
  const i = CREW[crew] ? crew : 0;
  const rows = Math.ceil(CREW.length / COLUMNS);
  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{
        display: "block",
        flexShrink: 0,
        width: size ?? "100%",
        aspectRatio: "1",
        backgroundImage: `url(${sheet.src})`,
        backgroundSize: `${COLUMNS * 100}% ${rows * 100}%`,
        backgroundPosition: `${((i % COLUMNS) / (COLUMNS - 1)) * 100}% ${(Math.floor(i / COLUMNS) / (rows - 1)) * 100}%`,
      }}
    />
  );
}
