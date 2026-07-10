import type { Metadata } from "next";
import { JoinIndex } from "@/components/JoinIndex";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/join",
  title: "加入我們",
  description:
    "勤盛大律師事務所實習大律師、租用席位及微型實習。申請要求及如何經書記提交申請。",
});

export default function Page() {
  return <JoinIndex locale="zh" />;
}
