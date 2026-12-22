// The colours of the scene: a dying sky that catches fire as the Earth gets closer to the end.

/** The sky from top to bottom: where each colour sits, as a share of the scene's height, while calm and at the end. */
export const SKY: readonly (readonly [at: number, calm: string, doom: string])[] = [
  [-0.75, "#070506", "#0a0403"],
  [-0.3, "#0b0809", "#140605"],
  [0.26, "#141012", "#2b0a06"],
  [0.38, "#231718", "#5a1208"],
  [0.5, "#3f1c18", "#9a1f08"],
  [0.6, "#6a2517", "#d63a0a"],
  [0.69, "#9a3516", "#ff6412"],
  [0.76, "#c04a18", "#ff9326"],
  [0.86, "#d9681f", "#ffc453"],
];
/** The sun through the smoke, top to bottom, and the light around it (red, green, blue). */
export const SUN_FACE = ["#c8492a", "#a9301a", "#7c1f13"] as const;
export const SUN_HALO = { calm: "214, 74, 30", doom: "255, 120, 40" } as const;
/** The ground below the far hills and below the near ones. */
export const LAND = { far: "#2a1613", near: "#120b0b" } as const;
export const ASH = "#cbbcb0";
/** The parts still to come: their fill and their edge. */
export const TO_BUILD = { fill: "#1a1211", edge: "#c98a6c" } as const;

/** Blends two "#rrggbb" colours: 0 is all `a`, 1 is all `b`. */
export const blend = (a: string, b: string, t: number) =>
  `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)).join()})`;
