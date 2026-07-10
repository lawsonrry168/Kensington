import type { Metadata } from "next";
import { ExpertiseIndex } from "@/components/ExpertiseIndex";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/expertise",
  title: "Expertise",
  description:
    "Practice areas at Kensington Chambers: commercial litigation, civil fraud, arbitration, company and insolvency, land, white-collar crime, and more. Hong Kong barristers.",
});

export default function ExpertisePage() {
  return <ExpertiseIndex locale="en" />;
}
