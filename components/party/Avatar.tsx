// The twelve ready-made crew members, drawn as flat facets like the rocket. There are no uploads, so
// there is nothing personal to store or check.

/** Each crew member: their name, their colour in two shades, and what sets them apart. */
const CREW: { name: string; light: string; dark: string; extra: Extra }[] = [
  { name: "Captain", light: "#ffc145", dark: "#c4871f", extra: "star" },
  { name: "Pilot", light: "#ff5a3c", dark: "#b52d17", extra: "goggles" },
  { name: "Engineer", light: "#ff9a3d", dark: "#c2641a", extra: "hardhat" },
  { name: "Medic", light: "#f4eadf", dark: "#b9aa9e", extra: "cross" },
  { name: "Botanist", light: "#6fcf7c", dark: "#34874a", extra: "sprout" },
  { name: "Cook", light: "#8fd3e8", dark: "#4a93a8", extra: "chef" },
  { name: "Robot", light: "#a9b4bd", dark: "#66717c", extra: "robot" },
  { name: "Cat", light: "#f2a35e", dark: "#b96a2c", extra: "cat" },
  { name: "Dog", light: "#c99a6b", dark: "#8a6140", extra: "dog" },
  { name: "Alien", light: "#b5e655", dark: "#74a324", extra: "alien" },
  { name: "Scientist", light: "#b58cff", dark: "#7650c4", extra: "glasses" },
  { name: "Rookie", light: "#5b9dff", dark: "#2b64bd", extra: "antenna" },
];

type Extra =
  | "star"
  | "goggles"
  | "hardhat"
  | "cross"
  | "sprout"
  | "chef"
  | "robot"
  | "cat"
  | "dog"
  | "alien"
  | "glasses"
  | "antenna";

export const crewName = (i: number) => CREW[i]?.name ?? "Crew";

const INK = "#170703";
const SKIN = ["#f0bd92", "#d99a6c", "#a86c45", "#7c4b30"];

export default function Avatar({ crew, size = 48, title }: { crew: number; size?: number; title?: string }) {
  const c = CREW[crew] ?? CREW[0];
  const skin = SKIN[crew % SKIN.length];
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{ display: "block", flexShrink: 0 }}
    >
      {head(c, skin)}
      {EXTRAS[c.extra](c)}
    </svg>
  );
}

/** A faceted helmet with a face in it; the robot, cat, dog and alien have heads of their own. */
function head(c: (typeof CREW)[number], skin: string) {
  if (c.extra === "robot")
    return (
      <>
        <polygon points="12,18 52,18 56,50 8,50" fill={c.light} />
        <polygon points="32,18 52,18 56,50 32,50" fill={c.dark} />
        <polygon points="22,50 42,50 46,60 18,60" fill={c.dark} />
      </>
    );
  if (c.extra === "cat" || c.extra === "dog")
    return (
      <>
        <polygon points="14,22 32,14 50,22 54,40 42,54 22,54 10,40" fill={c.light} />
        <polygon points="32,14 50,22 54,40 42,54 32,54" fill={c.dark} />
        <polygon points="24,40 40,40 38,52 26,52" fill="#f4eadf" />
        <polygon points="28,40 36,40 32,45" fill={INK} />
        <polygon points="19,30 25,28 25,34 19,35" fill={INK} />
        <polygon points="45,30 39,28 39,34 45,35" fill={INK} />
      </>
    );
  if (c.extra === "alien")
    return (
      <>
        <polygon points="32,6 54,18 52,36 40,56 24,56 12,36 10,18" fill={c.light} />
        <polygon points="32,6 54,18 52,36 40,56 32,56" fill={c.dark} />
        <polygon points="16,26 28,30 28,39 19,36" fill={INK} />
        <polygon points="48,26 36,30 36,39 45,36" fill={INK} />
        <polygon points="27,47 37,47 32,50" fill={INK} />
      </>
    );
  return (
    <>
      <polygon points="32,6 52,14 58,34 50,54 14,54 6,34 12,14" fill={c.light} />
      <polygon points="32,6 52,14 58,34 50,54 32,54" fill={c.dark} />
      <polygon points="20,22 44,22 50,34 44,46 20,46 14,34" fill="#2a1f1d" />
      <polygon points="22,25 42,25 45,35 38,45 26,45 19,35" fill={skin} />
      <polygon points="24,32 29,31 29,35 24,35" fill={INK} />
      <polygon points="40,32 35,31 35,35 40,35" fill={INK} />
      <polygon points="27,39 37,39 32,42" fill={INK} />
      <polygon points="16,54 48,54 54,62 10,62" fill={c.dark} />
    </>
  );
}

const EXTRAS: Record<Extra, (c: (typeof CREW)[number]) => React.ReactNode> = {
  star: () => <polygon points="32,8 34,14 40,14 35,17 37,23 32,19 27,23 29,17 24,14 30,14" fill="#fffbe6" />,
  goggles: () => (
    <>
      <polygon points="8,20 56,20 56,23 8,23" fill={INK} />
      <polygon points="17,15 29,15 31,22 27,27 19,27 15,22" fill="#8fd3e8" stroke={INK} strokeWidth="2" />
      <polygon points="35,15 47,15 49,22 45,27 37,27 33,22" fill="#8fd3e8" stroke={INK} strokeWidth="2" />
    </>
  ),
  hardhat: () => (
    <>
      <polygon points="14,22 18,9 32,3 46,9 50,22" fill="#ffd23f" />
      <polygon points="32,3 46,9 50,22 32,22" fill="#c99a12" />
      <polygon points="8,21 56,21 54,25 10,25" fill="#ffd23f" />
    </>
  ),
  cross: () => (
    <polygon points="29,8 35,8 35,13 40,13 40,19 35,19 35,23 29,23 29,19 24,19 24,13 29,13" fill="#e5352b" />
  ),
  sprout: () => (
    <>
      <polygon points="31,16 33,16 33,6 31,6" fill="#2f7d3f" />
      <polygon points="32,9 22,2 18,8 25,12" fill="#8be08f" />
      <polygon points="32,9 42,2 46,8 39,12" fill="#4fb35e" />
    </>
  ),
  chef: () => (
    <>
      <polygon points="18,20 18,14 11,11 14,3 24,4 32,0 40,4 50,3 53,11 46,14 46,20" fill="#fbf6ef" />
      <polygon points="32,0 40,4 50,3 53,11 46,14 46,20 32,20" fill="#d8cec4" />
    </>
  ),
  robot: () => (
    <>
      <polygon points="31,18 33,18 33,9 31,9" fill="#66717c" />
      <polygon points="32,3 37,8 32,13 27,8" fill="#ff4b14" />
      <polygon points="16,28 27,28 27,36 16,36" fill="#7ef0ff" />
      <polygon points="37,28 48,28 48,36 37,36" fill="#7ef0ff" />
      <polygon points="20,42 44,42 42,46 22,46" fill={INK} />
    </>
  ),
  cat: (c) => (
    <>
      <polygon points="12,28 14,6 28,16" fill={c.light} />
      <polygon points="52,28 50,6 36,16" fill={c.dark} />
      <polygon points="16,18 17,11 23,16" fill="#f7b7b0" />
      <polygon points="48,18 47,11 41,16" fill="#f7b7b0" />
    </>
  ),
  dog: (c) => (
    <>
      <polygon points="18,16 6,20 4,42 14,44 18,30" fill={c.dark} />
      <polygon points="46,16 58,20 60,42 50,44 46,30" fill="#6d4a2e" />
    </>
  ),
  alien: () => null,
  glasses: () => (
    <>
      <polygon points="20,28 30,28 31,37 21,37" fill="none" stroke="#f4eadf" strokeWidth="2.5" />
      <polygon points="34,28 44,28 43,37 33,37" fill="none" stroke="#f4eadf" strokeWidth="2.5" />
      <polygon points="30,30 34,30 34,32 30,32" fill="#f4eadf" />
    </>
  ),
  antenna: () => (
    <>
      <polygon points="44,14 46,16 54,6 52,4" fill="#f4eadf" />
      <polygon points="54,0 60,5 55,11 49,6" fill="#ffc145" />
    </>
  ),
};
