import type { Metadata } from "next";
import { JoinSubLayout } from "@/components/JoinSubLayout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/join/pupillage",
  title: "實習大律師",
  description:
    "申請勤盛大律師事務所實習大律師席位。為期十二個月，涵蓋民事、商業及刑事。要求、時程及申請方法。",
});

export default function Page() {
  return (
    <JoinSubLayout locale="zh" title="實習大律師">
      <p>
        勤盛大律師事務所為具優秀學術及實務潛質的申請人提供為期十二個月的實習大律師席位。實習期間，學員在導師指導下接觸民事、商業及刑事工作，包括諮詢、非正審申請，以及在檔期許可下的審訊旁聽或協助。
      </p>
      <h2>實習內容</h2>
      <ul>
        <li>由經驗豐富的導師指導，涵蓋事務所主要執業範疇</li>
        <li>草擬、研究及按實習階段適當的出庭機會</li>
        <li>位於香港中環的同儕事務所環境</li>
      </ul>
      <h2>要求</h2>
      <ul>
        <li>符合香港大律師認許資格，或具備清晰的認許途徑</li>
        <li>優秀學術成績及訟辯潛質</li>
        <li>提交履歷、成績單及簡短求職信</li>
      </ul>
      <h2>時程</h2>
      <p>
        申請按滾動方式審核，適用於下一實習年度；入圍者將獲邀面試。檔期及導師安排緊張時，建議盡早提交。
      </p>
      <h2>申請清單</h2>
      <ul>
        <li>履歷及成績單</li>
        <li>求職信</li>
        <li>電郵至 clerk@kensingtonchambers.hk，主旨「Pupillage Application」</li>
      </ul>
      <h2>申請</h2>
      <p>
        請將申請材料電郵至 <a href="mailto:clerk@kensingtonchambers.hk">clerk@kensingtonchambers.hk</a>
        。微型實習及租用席位另見「加入我們」索引。
      </p>
    </JoinSubLayout>
  );
}
