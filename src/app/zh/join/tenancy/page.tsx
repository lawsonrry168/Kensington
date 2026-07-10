import type { Metadata } from "next";
import { JoinSubLayout } from "@/components/JoinSubLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/join/tenancy",
  title: "租用席位",
  description: "查詢於勤盛大律師事務所（香港中環）租用席位。歡迎尋求同儕環境的執業大律師。",
});

export default function Page() {
  return (
    <JoinSubLayout locale="zh" title="租用席位">
      <p>
        歡迎尋求同儕環境的執業大律師，查詢於香港中環勤盛租用席位。我們重視互補的執業範疇，以及對準備工作與專業標準的共同承諾。
      </p>
      <h2>我們重視</h2>
      <ul>
        <li>互補的執業範疇</li>
        <li>對準備工作及同儕標準的承諾</li>
        <li>適當的專業推薦</li>
      </ul>
      <h2>申請清單</h2>
      <ul>
        <li>執業簡介</li>
        <li>適當推薦</li>
        <li>向書記提出保密查詢</li>
      </ul>
      <h2>申請</h2>
      <p>
        保密查詢：<a href="mailto:clerk@kensingtonchambers.hk">clerk@kensingtonchambers.hk</a>。
      </p>
    </JoinSubLayout>
  );
}
