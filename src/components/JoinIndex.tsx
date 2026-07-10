import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { localizePath, t, type Locale } from "@/lib/i18n";
import { pageCopy } from "@/lib/content";

const paths = [
  {
    path: "/join/pupillage",
    titleEn: "Pupillage",
    titleZh: "實習大律師",
    copyEn: "A twelve-month pupillage with exposure across chambers’ practice areas.",
    copyZh: "為期十二個月的實習，涵蓋事務所主要執業範疇。",
    checklistEn: ["CV and academic transcripts", "Covering letter", "Interview if shortlisted"],
    checklistZh: ["履歷及成績單", "求職信", "入圍者面試"],
  },
  {
    path: "/join/tenancy",
    titleEn: "Tenancy",
    titleZh: "租用席位",
    copyEn: "Applications from established practitioners seeking a collegiate set.",
    copyZh: "歡迎尋求同儕環境的執業大律師查詢租用席位。",
    checklistEn: ["Practice profile", "References where appropriate", "Confidential enquiry to the Clerk"],
    checklistZh: ["執業簡介", "適當推薦", "向書記提出保密查詢"],
  },
  {
    path: "/join/mini-pupillage",
    titleEn: "Mini Pupillage",
    titleZh: "微型實習",
    copyEn: "Short observational placements for those considering a career at the Bar.",
    copyZh: "為有意投身大律師行業者提供短期觀察實習。",
    checklistEn: ["CV", "Brief statement of interest", "Limited places"],
    checklistZh: ["履歷", "簡短意向說明", "名額有限"],
  },
];

export function JoinIndex({ locale }: { locale: Locale }) {
  const copy = t(locale).join;
  return (
    <>
      <PageIntro title={copy.title} lead={pageCopy[locale].joinLeadLong} locale={locale} />
      <div className="container-site py-14 md:py-20">
        <ul className="divide-y divide-rule border-y border-rule">
          {paths.map((p) => {
            const title = locale === "zh" ? p.titleZh : p.titleEn;
            return (
              <li key={p.path}>
                <Link
                  href={localizePath(p.path, locale)}
                  className="case-row group flex flex-col gap-4 py-9 pl-1 md:flex-row md:items-start md:justify-between md:py-10"
                >
                  <div className="max-w-xl">
                    <h2
                      className={`text-2xl text-ink transition-colors group-hover:text-brass-dim md:text-3xl ${
                        locale === "zh" ? "font-serif-tc" : "font-display"
                      }`}
                    >
                      {title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {locale === "zh" ? p.copyZh : p.copyEn}
                    </p>
                    <p className="section-kicker mt-6">{copy.checklist}</p>
                    <ul className="mt-3 space-y-1.5 text-sm text-muted">
                      {(locale === "zh" ? p.checklistZh : p.checklistEn).map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-brass/60" aria-hidden>
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="shrink-0 text-xs tracking-wider text-brass-dim transition-transform group-hover:translate-x-0.5">
                    {copy.details} →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-10 text-sm text-muted">
          {copy.enquiries}:{" "}
          <a href="mailto:clerk@kensingtonchambers.hk" className="text-brass-dim hover:underline">
            clerk@kensingtonchambers.hk
          </a>
        </p>
      </div>
    </>
  );
}
