import type { Metadata } from "next";
import { JoinSubLayout } from "@/components/JoinSubLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/join/mini-pupillage",
  title: "微型實習",
  description: "勤盛大律師事務所微型實習——為有意投身大律師行業者提供短期觀察機會。",
});

export default function Page() {
  return (
    <JoinSubLayout locale="zh" title="微型實習">
      <p>
        微型實習為有意投身大律師行業者提供短期觀察機會。勤盛名額有限，競爭激烈。獲錄取者可觀察事務所日常，並在適當情況下旁聽選定聆訊。
      </p>
      <h2>申請清單</h2>
      <ul>
        <li>履歷</li>
        <li>簡短意向說明</li>
        <li>電郵主旨「Mini Pupillage」</li>
      </ul>
      <h2>申請</h2>
      <p>
        請將履歷及意向說明電郵至{" "}
        <a href="mailto:clerk@kensingtonchambers.hk">clerk@kensingtonchambers.hk</a>。
      </p>
    </JoinSubLayout>
  );
}
