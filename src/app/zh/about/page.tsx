import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/about",
  title: "關於我們",
  description:
    "關於勤盛大律師事務所——位於香港中環的大律師樓。工作方式、直接委聘，以及延聘律師如何聯絡書記。",
});

export default function Page() {
  return <AboutContent locale="zh" />;
}
