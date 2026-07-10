import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { MembersDirectory } from "@/components/MembersDirectory";
import { members } from "@/lib/data";
import { pageCopy } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { t } from "@/lib/i18n";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/members",
  title: "成員",
  description:
    "勤盛大律師事務所之資深大律師、大律師及外間租戶。可按姓名、資歷及執業範疇搜尋。委聘請聯絡書記。",
});

export default function Page() {
  const copy = t("zh").members;
  return (
    <>
      <PageIntro title={copy.title} lead={pageCopy.zh.membersLeadLong} locale="zh" />
      <div className="container-site py-14 md:py-20">
        <MembersDirectory members={members} locale="zh" />
      </div>
    </>
  );
}
