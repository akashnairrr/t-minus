import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, Press_Start_2P } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import Providers from "./providers";
import { siteUrl } from "@/lib/site";

// The 8-bit logo keeps its pixel font; headings use Bricolage Grotesque and body text DM Sans.
const logo = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-logo" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

const TITLE = "T-Minus · Build the rocket, escape the Earth";
const DESCRIPTION = "A daily word game. Answer seven prompts to build a rocket before Earth explodes.";
// Absolute, with the GitHub Pages base path: link previews can't resolve relative image URLs.
const SITE = siteUrl();
const OG_IMAGE = {
  url: `${SITE}/og.png`,
  width: 1200,
  height: 630,
  alt: "T-Minus: a rocket on its launch pad at sunset. Build the rocket, escape the Earth.",
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE}/`),
  title: { default: TITLE, template: "%s · T-Minus" },
  description: DESCRIPTION,
  // The tab and iPhone icons come from app/icon*.png and app/apple-icon.png. Next.js doesn't add the base path here.
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/manifest.webmanifest`,
  appleWebApp: { title: "T-Minus", statusBarStyle: "black" },
  openGraph: {
    type: "website",
    siteName: "T-Minus",
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE}/`,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e0b1c",
  // the same colours whatever the device is set to (see also app/theme.ts)
  colorScheme: "only light",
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
