"use client";
import dynamic from "next/dynamic";

// Party mode reads the address and localStorage as it starts, so it only renders in the browser.
const Party = dynamic(() => import("./Party"), { ssr: false });

export default function PartyLoader() {
  return <Party />;
}
