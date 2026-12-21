// Site-wide details for the info pages, the footer and share previews.

// TODO(Akash): fill these in before launch. They appear on the privacy, terms and FAQ pages.
export const OWNER_NAME = "Akash Nair";
export const CONTACT_EMAIL = "akxshn+tminus@gmail.com";
/** The same address for links. Its plus is encoded, because some mail apps read a bare one as a space. */
export const CONTACT_LINK = `mailto:${CONTACT_EMAIL.replace("+", "%2B")}`;

export const REPO_URL = "https://github.com/akashnairrr/t-minus";
export const FEEDBACK_URL = `${REPO_URL}/issues`;

/** The deployed site's address, with the GitHub Pages base path. Set NEXT_PUBLIC_SITE_URL for a custom domain. */
export function siteUrl(env: Record<string, string | undefined> = process.env): string {
  const url = env.NEXT_PUBLIC_SITE_URL || `https://akashnairrr.github.io${env.NEXT_PUBLIC_BASE_PATH ?? ""}`;
  return url.replace(/\/$/, "");
}

/** Pages linked from the game's footer. */
export const INFO_PAGES = [
  { href: "/faq/", label: "FAQ" },
  { href: "/feedback/", label: "Feedback" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
  { href: "/credits/", label: "Credits" },
] as const;
