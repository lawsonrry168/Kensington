import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/privacy",
  title: "Privacy",
  description:
    "Privacy notice for enquiries submitted to Kensington Chambers via this website. Contact data is used to respond and administer chambers business.",
});

export default function PrivacyPage() {
  return <LegalDoc locale="en" kind="privacy" />;
}
