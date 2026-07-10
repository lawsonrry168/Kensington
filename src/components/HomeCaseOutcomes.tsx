import Link from "next/link";
import type { Update } from "@/lib/types";
import { getExpertise } from "@/lib/data";
import { TextLink } from "@/components/PageIntro";
import { TypeTag } from "@/components/UpdateList";
import {
  expertiseDisplayName,
  localizePath,
  t,
  type Locale,
} from "@/lib/i18n";

function formatDate(iso: string, locale: Locale) {
  return new Date(iso).toLocaleDateString(locale === "zh" ? "zh-HK" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function caseTitle(u: Update, locale: Locale) {
  return locale === "zh" && u.titleZh ? u.titleZh : u.title;
}

function caseResult(u: Update, locale: Locale) {
  if (locale === "zh") return u.resultLineZh || u.resultLine || u.excerptZh || u.excerpt;
  return u.resultLine || u.excerpt;
}

function caseCourt(u: Update, locale: Locale) {
  return locale === "zh" ? u.courtZh || u.court : u.court;
}

function caseProcedure(u: Update, locale: Locale) {
  return locale === "zh" ? u.procedureZh || u.procedure : u.procedure;
}

function courtProcedureLine(u: Update, locale: Locale) {
  const court = caseCourt(u, locale);
  const procedure = caseProcedure(u, locale);
  if (court && procedure) return `${court} · ${procedure}`;
  return court || procedure || "";
}

function ExpertiseLinks({ update, locale }: { update: Update; locale: Locale }) {
  const slugs = (update.expertise || []).slice(0, 3);
  if (!slugs.length) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
      {slugs.map((slug) => {
        const area = getExpertise(slug);
        if (!area) return null;
        return (
          <li key={slug}>
            <Link
              href={localizePath(`/expertise/${slug}`, locale)}
              className="text-xs tracking-wide text-brass-dim hover:text-ink"
            >
              {expertiseDisplayName(area, locale)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function HomeCaseOutcomes({
  cases,
  locale,
}: {
  cases: Update[];
  locale: Locale;
}) {
  const copy = t(locale).home;
  const details = t(locale).updates.details;
  if (!cases.length) return null;

  const [featured, ...rest] = cases;
  const secondary = rest.slice(0, 3);
  const featuredMeta = courtProcedureLine(featured, locale);

  return (
    <section className="border-b border-rule bg-paper">
      <div className="container-site py-16 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
          <h2
            className={`text-3xl text-ink md:text-4xl ${
              locale === "zh" ? "font-serif-tc" : "font-display"
            }`}
          >
            {copy.caseOutcomes}
          </h2>
          <TextLink href={`${localizePath("/updates", locale)}?type=case`}>{copy.viewAllCases}</TextLink>
        </div>

        {/* Featured — asymmetric editorial: title left, result/meta right */}
        <article className="grid gap-8 border-t border-ink pt-10 md:grid-cols-12 md:gap-10 md:pt-14">
          <div className="md:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <TypeTag type="case" locale={locale} />
              <time className="text-xs tabular-nums text-muted" dateTime={featured.date}>
                {formatDate(featured.date, locale)}
              </time>
            </div>
            <h3
              className={`mt-5 text-2xl font-medium leading-snug text-ink md:text-[2.35rem] md:leading-[1.25] ${
                locale === "zh" ? "font-serif-tc" : "font-display"
              }`}
            >
              <Link
                href={localizePath(`/updates/${featured.slug}`, locale)}
                className="hover:text-brass-dim"
              >
                {caseTitle(featured, locale)}
              </Link>
            </h3>
            <ExpertiseLinks update={featured} locale={locale} />
          </div>
          <div className="flex flex-col justify-between md:col-span-5 md:border-l md:border-rule md:pl-10">
            {featuredMeta ? (
              <p className="section-kicker mb-4">{featuredMeta}</p>
            ) : (
              <p className="section-kicker mb-4">{copy.featuredCase}</p>
            )}
            <p className="text-base leading-relaxed text-ink/80 md:text-lg">
              {caseResult(featured, locale)}
            </p>
            <div className="mt-8">
              <TextLink href={localizePath(`/updates/${featured.slug}`, locale)}>{details}</TextLink>
            </div>
          </div>
        </article>

        {/* Secondary — denser list with brass hover bar */}
        {secondary.length ? (
          <ul className="mt-4 divide-y divide-rule border-b border-rule md:mt-6">
            {secondary.map((u) => (
              <li key={u.slug} className="case-row group">
                <div className="grid gap-3 py-6 pl-3 md:grid-cols-[8.5rem_1fr_auto] md:items-baseline md:gap-8 md:py-7 md:pl-4">
                  <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-start md:gap-2">
                    <time className="text-xs tabular-nums text-muted" dateTime={u.date}>
                      {formatDate(u.date, locale)}
                    </time>
                    {courtProcedureLine(u, locale) ? (
                      <span className="text-[0.7rem] leading-snug text-muted/80">
                        {courtProcedureLine(u, locale)}
                      </span>
                    ) : null}
                  </div>
                  <div>
                    <h3
                      className={`text-lg font-medium leading-snug text-ink md:text-xl ${
                        locale === "zh" ? "font-serif-tc" : "font-display"
                      }`}
                    >
                      <Link
                        href={localizePath(`/updates/${u.slug}`, locale)}
                        className="hover:text-brass-dim"
                      >
                        {caseTitle(u, locale)}
                      </Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-relaxed text-muted">
                      {caseResult(u, locale)}
                    </p>
                  </div>
                  <Link
                    href={localizePath(`/updates/${u.slug}`, locale)}
                    className="hidden text-xs tracking-wider text-brass-dim transition-colors hover:text-ink md:inline"
                  >
                    {details}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
