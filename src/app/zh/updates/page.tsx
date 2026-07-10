import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { UpdateFilters, UpdateList } from "@/components/UpdateList";
import { getAllUpdates } from "@/lib/updates";
import type { UpdateType } from "@/lib/types";
import { pageCopy } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { t } from "@/lib/i18n";

export const metadata: Metadata = buildPageMetadata({
  locale: "zh",
  path: "/updates",
  title: "案例動態",
  description:
    "勤盛大律師事務所的庭審結果、新聞及刊物。內容為摘要，僅供參考，不構成法律意見。",
});

type Props = { searchParams: Promise<{ type?: string }> };

export default async function Page({ searchParams }: Props) {
  const locale = "zh" as const;
  const copy = t(locale).updates;
  const { type } = await searchParams;
  const valid = type === "case" || type === "news" || type === "publication" ? (type as UpdateType) : undefined;
  const updates = getAllUpdates({ type: valid });

  return (
    <>
      <PageIntro title={copy.title} lead={pageCopy.zh.updatesLeadLong} locale="zh" />
      <div className="container-site py-12 md:py-16">
        <UpdateFilters active={valid || "all"} locale={locale} />
        <div className="mt-10">
          <UpdateList updates={updates} locale={locale} />
        </div>
      </div>
    </>
  );
}
