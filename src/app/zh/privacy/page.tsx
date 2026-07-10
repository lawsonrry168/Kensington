import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/privacy",
  title: "私隱",
  description: "勤盛大律師事務所網站私隱說明。經本站提交的查詢資料僅用於回覆及處理事務所事務。",
});

export default function Page() {
  return <LegalDoc locale="zh" kind="privacy" />;
}
