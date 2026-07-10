import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/",
  title: "勤盛大律師事務所 | 香港中環大律師樓",
  description: SITE.zh.description,
  absoluteTitle: true,
});

export default function ZhHomePage() {
  return <HomePage locale="zh" />;
}
