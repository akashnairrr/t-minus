import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Lost in space" };

// Exported as 404.html, which GitHub Pages serves for any missing page.
export default function NotFound() {
  return (
    <InfoPage title="404 · Lost in space">
      <p>This page drifted out of orbit, or never existed. The rocket is still on the launch pad.</p>
      <p>
        <Link href="/">
          <strong>Back to today&apos;s puzzle ▸</strong>
        </Link>
      </p>
    </InfoPage>
  );
}
