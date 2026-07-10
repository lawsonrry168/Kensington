import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/disclaimer",
  title: "免責聲明",
  description: "勤盛大律師事務所網站免責聲明。僅供參考，不構成法律意見。過往結果並不保證相若結果。",
});

export default function Page() {
  return <LegalDoc locale="zh" kind="disclaimer" />;
}
