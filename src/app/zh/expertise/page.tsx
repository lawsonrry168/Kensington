import type { Metadata } from "next";
import { ExpertiseIndex } from "@/components/ExpertiseIndex";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/expertise",
  title: "執業範疇",
  description:
    "勤盛大律師事務所執業範疇：商業訴訟、民事欺詐、仲裁、公司及破產、土地、白領罪案等。香港大律師樓。",
});

export default function Page() {
  return <ExpertiseIndex locale="zh" />;
}
