import type { Metadata, Viewport } from "next";
import { Press_Start_2P, Share_Tech_Mono, Tektur } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import Providers from "./providers";

// The 8-bit logo keeps its pixel font; headings use Tektur and body text Share Tech Mono.
const logo = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-logo" });
const display = Tektur({ subsets: ["latin"], variable: "--font-display" });
const body = Share_Tech_Mono({ weight: "400", subsets: ["latin"], variable: "--font-body" });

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
    <html lang="en" className={`${logo.variable} ${display.variable} ${body.variable}`}>
      <body>
        <AppRouterCacheProvider>
          <Providers>{children}</Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
