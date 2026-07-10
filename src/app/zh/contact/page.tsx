import type { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/contact",
  title: "聯絡我們",
  description:
    "聯絡勤盛大律師事務所書記（香港中環）。延聘律師及直接委聘查詢：電話、電郵及查詢表格。",
});

export default function Page() {
  return <ContactContent locale="zh" />;
}
