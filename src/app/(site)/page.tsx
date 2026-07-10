import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: "Kensington Chambers | Barristers’ Chambers in Hong Kong",
  description: SITE.en.description,
  absoluteTitle: true,
});

export default function Page() {
  return <HomePage locale="en" />;
}
