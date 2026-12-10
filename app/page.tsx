"use client";
import dynamic from "next/dynamic";

// The game reads localStorage as it starts, so it only renders in the browser.
const Game = dynamic(() => import("@/components/Game"), { ssr: false });

export default function Page() {
  return <Game />;
}
