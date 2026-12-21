import type { Metadata } from "next";
import FeedbackForm from "@/components/FeedbackForm";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Feedback" };

export default function Feedback() {
  return (
    <InfoPage title="Call mission control">
      <FeedbackForm />
    </InfoPage>
  );
}
