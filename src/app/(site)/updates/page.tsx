import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { UpdateFilters, UpdateList } from "@/components/UpdateList";
import { getAllUpdates } from "@/lib/updates";
import type { UpdateType } from "@/lib/types";
import { pageCopy } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { t } from "@/lib/i18n";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/updates",
  title: "Case Updates",
  description:
    "Case outcomes, chambers news, and publications from Kensington Chambers in Hong Kong. Summaries for information only — not legal advice.",
});

type Props = { searchParams: Promise<{ type?: string }> };

export default async function UpdatesPage({ searchParams }: Props) {
  const locale = "en" as const;
  const copy = t(locale).updates;
  const { type } = await searchParams;
  const valid = type === "case" || type === "news" || type === "publication" ? (type as UpdateType) : undefined;
  const updates = getAllUpdates({ type: valid });

  return (
    <>
      <PageIntro title={copy.title} lead={pageCopy.en.updatesLeadLong} locale="en" />
      <div className="container-site py-12 md:py-16">
        <UpdateFilters active={valid || "all"} locale={locale} />
        <div className="mt-10">
          <UpdateList updates={updates} locale={locale} />
        </div>
      </div>
    </>
  );
}
