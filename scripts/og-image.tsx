// Draws the link-preview image (Open Graph / Twitter card) to public/og.png.
// Run again after changing the logo, the rocket or the tagline: pnpm og
import { readFileSync, writeFileSync } from "node:fs";
import { ImageResponse } from "next/og";

/** A font as TTF, which is what Google Fonts serves to a client that names no browser. */
async function font(family: string, weight: number) {
  const query = `family=${family.replaceAll(" ", "+")}:wght@${weight}`;
  const css = await (await fetch(`https://fonts.googleapis.com/css2?${query}`)).text();
  const url = /src: url\((.+?)\) format\('truetype'\)/.exec(css)?.[1];
  if (!url) throw new Error(`No TTF for ${family}`);
  return (await fetch(url)).arrayBuffer();
}

const rocket = `data:image/png;base64,${readFileSync("art/rocket/rocket.png").toString("base64")}`;
// The game's sunset: the bottom edge of each band, in pixels.
const SKY: [number, string][] = [
  [200, "#2a0f2e"],
  [285, "#4a1442"],
  [365, "#7a1f4b"],
  [435, "#b8323f"],
  [500, "#e8572a"],
  [550, "#ff8a3d"],
  [630, "#ffc145"],
];
const HILLS = [60, 95, 70, 120, 80, 105, 65, 125, 90, 70];
const STARS = [
  [70, 60],
  [420, 40],
  [560, 110],
  [700, 50],
  [1120, 70],
  [260, 150],
];

async function main() {
  const image = new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#2a0f2e" }}>
      {SKY.map(([bottom, color], i) => {
        const top = SKY[i - 1]?.[0] ?? 0;
        return (
          <div
            key={color}
            style={{ position: "absolute", left: 0, top, width: 1200, height: bottom - top, background: color }}
          />
        );
      })}
      {STARS.map(([x, y]) => (
        <div
          key={`${x}-${y}`}
          style={{ position: "absolute", left: x, top: y, width: 7, height: 7, borderRadius: 7, background: "#fff4e0" }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: 760,
          top: 230,
          width: 330,
          height: 330,
          borderRadius: 330,
          background: "#ffd27a",
        }}
      />
      {HILLS.map((h, i) => (
        <div
          key={i}
          style={{ position: "absolute", left: i * 120, bottom: 0, width: 121, height: h, background: "#3a1430" }}
        />
      ))}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={rocket} height={570} alt="" style={{ position: "absolute", left: 745, top: 36 }} />
      <div style={{ display: "flex", flexDirection: "column", padding: "0 70px", marginTop: -70 }}>
        <div style={{ fontFamily: "Logo", fontSize: 80, color: "#fbbf24", textShadow: "6px 6px 0 #9c221c" }}>
          T-MINUS
        </div>
        <div style={{ fontFamily: "Heading", fontSize: 58, letterSpacing: -1.5, color: "#fff4e0", marginTop: 34 }}>
          Build the rocket.
        </div>
        <div style={{ fontFamily: "Heading", fontSize: 58, letterSpacing: -1.5, color: "#fff4e0", marginTop: -8 }}>
          Escape the Earth.
        </div>
        <div style={{ display: "flex", marginTop: 34 }}>
          <div
            style={{
              fontFamily: "Body",
              fontSize: 28,
              color: "#2b1407",
              background: "#fff4e0",
              border: "4px solid #2b1407",
              borderRadius: 999,
              padding: "10px 26px",
            }}
          >
            Daily word game · 7 prompts · 25s each
          </div>
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Logo", data: await font("Press Start 2P", 400) },
        { name: "Heading", data: await font("Bricolage Grotesque", 800) },
        { name: "Body", data: await font("DM Sans", 700) },
      ],
    },
  );
  writeFileSync("public/og.png", Buffer.from(await image.arrayBuffer()));
  console.log("Wrote public/og.png");
}

void main();
