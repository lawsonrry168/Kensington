import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/about",
  title: "About Us",
  description:
    "About Kensington Chambers — a barristers’ chambers in Central, Hong Kong. How we work, Direct Access, and how instructing solicitors contact the Chambers Clerk.",
});

export default function AboutPage() {
  return <AboutContent locale="en" />;
}
