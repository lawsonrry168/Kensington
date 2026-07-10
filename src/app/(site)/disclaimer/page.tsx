import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/disclaimer",
  title: "Disclaimer",
  description:
    "Disclaimer for the Kensington Chambers website. Information only — not legal advice. Past results do not guarantee similar outcomes.",
});

export default function DisclaimerPage() {
  return <LegalDoc locale="en" kind="disclaimer" />;
}
