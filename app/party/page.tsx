import type { Metadata } from "next";
import PartyLoader from "@/components/party/PartyLoader";

export const metadata: Metadata = {
  title: "Party mode",
  description: "Pass the leaking power cell round your friends: answer before the clock runs out.",
  // a room's address is for the people invited to it
  referrer: "no-referrer",
};

export default function PartyPage() {
  return <PartyLoader />;
}
