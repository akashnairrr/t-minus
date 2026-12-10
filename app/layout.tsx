import type { Metadata, Viewport } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-pixel" });
const term = VT323({ weight: "400", subsets: ["latin"], variable: "--font-term" });

export const metadata: Metadata = {
  title: "T-Minus · Build the rocket, escape the Earth",
  description: "A daily word game. Answer seven prompts to build a rocket before Earth explodes.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0712",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pixel.variable} ${term.variable}`}>
      <body>{children}</body>
    </html>
  );
}
