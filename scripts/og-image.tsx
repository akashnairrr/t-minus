// Draws the link-preview image (Open Graph / Twitter card) to public/og.png.
// Run again after changing the logo or tagline: pnpm og
import { readFileSync, writeFileSync } from "node:fs";
import { ImageResponse } from "next/og";

const FONTS = "https://raw.githubusercontent.com/google/fonts/main/ofl";
const font = async (path: string) => (await fetch(`${FONTS}/${path}`)).arrayBuffer();

const rocket = `data:image/svg+xml;base64,${readFileSync("app/icon.svg").toString("base64")}`;
// A few fixed pixel stars.
const STARS = [
  [70, 60],
  [210, 540],
  [520, 90],
  [640, 560],
  [1120, 70],
  [1150, 420],
  [880, 600],
  [380, 300],
];

async function main() {
  const image = new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 56,
        padding: "0 90px",
        color: "#f3ead7",
        background: "radial-gradient(ellipse at 50% 120%, #4a1230 0%, #0b0712 60%)",
      }}
    >
      {STARS.map(([x, y]) => (
        <div
          key={`${x}-${y}`}
          style={{ position: "absolute", left: x, top: y, width: 6, height: 6, background: "#a79bb8" }}
        />
      ))}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={rocket} width={320} height={320} alt="" style={{ boxShadow: "0 0 0 6px #000" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ fontFamily: "Logo", fontSize: 84, color: "#fbbf24", textShadow: "6px 6px 0 #9c221c" }}>
          T-MINUS
        </div>
        <div style={{ fontFamily: "Body", fontSize: 44 }}>Build the rocket.</div>
        <div style={{ fontFamily: "Body", fontSize: 44, marginTop: -20 }}>Escape the Earth.</div>
        <div style={{ fontFamily: "Body", fontSize: 28, color: "#38bdf8" }}>Daily word game · 7 prompts · 25s each</div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Logo", data: await font("pressstart2p/PressStart2P-Regular.ttf") },
        { name: "Body", data: await font("sharetechmono/ShareTechMono-Regular.ttf") },
      ],
    },
  );
  writeFileSync("public/og.png", Buffer.from(await image.arrayBuffer()));
  console.log("Wrote public/og.png");
}

void main();
