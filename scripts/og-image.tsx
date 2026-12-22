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

const png = (name: string) => `data:image/png;base64,${readFileSync(`art/rocket/${name}.png`).toString("base64")}`;
const SKY =
  "linear-gradient(180deg, #0b0809 12%, #231718 38%, #4a1c14 52%, #8f3014 66%, #d0501a 80%, #ff8a2a 92%, #ffb547)";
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
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: SKY }}>
      {STARS.map(([x, y]) => (
        <div
          key={`${x}-${y}`}
          style={{ position: "absolute", left: x, top: y, width: 5, height: 5, borderRadius: 5, background: "#ffd9a0" }}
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
          background: "#d8481c",
          boxShadow: "0 0 120px rgba(255, 90, 24, 0.7)",
        }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={png("scenery")} width={1200} height={630} alt="" style={{ position: "absolute", left: 0, top: 0 }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={png("rocket")} height={570} alt="" style={{ position: "absolute", left: 745, top: 36 }} />
      <div style={{ display: "flex", flexDirection: "column", padding: "0 70px", marginTop: -70 }}>
        <div style={{ fontFamily: "Logo", fontSize: 80, color: "#fbbf24", textShadow: "6px 6px 0 #9c221c" }}>
          T-MINUS
        </div>
        <div style={{ fontFamily: "Text", fontSize: 58, color: "#f1e7dc", marginTop: 34 }}>Build the rocket.</div>
        <div style={{ fontFamily: "Text", fontSize: 58, color: "#f1e7dc", marginTop: -8 }}>Escape the Earth.</div>
        <div style={{ display: "flex", marginTop: 34 }}>
          <div
            style={{
              fontFamily: "Text",
              fontSize: 28,
              color: "#170703",
              background: "#ffc145",
              borderRadius: 8,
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
        { name: "Text", data: await font("Chakra Petch", 700) },
      ],
    },
  );
  writeFileSync("public/og.png", Buffer.from(await image.arrayBuffer()));
  console.log("Wrote public/og.png");
}

void main();
