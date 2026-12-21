import Link from "next/link";
import { Stack } from "@mui/material";
import { C } from "@/app/colors";
import { FEEDBACK_URL, INFO_PAGES } from "@/lib/site";

/** Links to the info pages and to feedback. */
export default function SiteFooter() {
  return (
    <Stack
      component="footer"
      direction="row"
      sx={{
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: 2,
        rowGap: 0.5,
        fontSize: 14,
        "& a": { color: C.muted, textUnderlineOffset: 3 },
        "& a:hover": { color: C.cream },
      }}
    >
      {INFO_PAGES.map((p) => (
        <Link key={p.href} href={p.href}>
          {p.label}
        </Link>
      ))}
      <a
        href={FEEDBACK_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Feedback (opens GitHub in a new tab)"
      >
        Feedback ↗
      </a>
    </Stack>
  );
}
