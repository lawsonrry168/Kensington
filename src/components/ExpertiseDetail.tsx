import Link from "next/link";
import { notFound } from "next/navigation";
import {
  expertiseBody,
  expertiseBullets,
  expertiseFaqs,
  getExpertise,
  members,
} from "@/lib/data";
import { getAllUpdates } from "@/lib/updates";
import { UpdateList } from "@/components/UpdateList";
import { TextLink } from "@/components/PageIntro";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { pageCopy } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import {
  expertiseDisplayName,
  expertiseSummary,
  localizePath,
  memberDisplayName,
  seniorityLabel,
  t,
  type Locale,
} from "@/lib/i18n";

export function ExpertiseDetail({ slug, locale }: { slug: string; locale: Locale }) {
  const area = getExpertise(slug);
  if (!area) notFound();
  const copy = t(locale).expertise;
  const labels = pageCopy[locale];
  const relatedMembers = members.filter((m) => m.areas.includes(area.slug));
  const relatedUpdates = getAllUpdates().filter((u) => u.expertise?.includes(area.slug)).slice(0, 5);
  const name = expertiseDisplayName(area, locale);
  const body = expertiseBody(area, locale);
  const bullets = expertiseBullets(area, locale);
  const faqs = expertiseFaqs(area, locale);

  return (
    <div className="container-site py-12 md:py-16">
      <JsonLd
        data={[
          serviceJsonLd({
            locale,
            name,
            description: expertiseSummary(area, locale),
            path: `/expertise/${slug}`,
          }),
          breadcrumbJsonLd(
            [
              { name: locale === "zh" ? "首頁" : "Home", path: "/" },
              { name: copy.title, path: "/expertise" },
              { name, path: `/expertise/${slug}` },
            ],
            locale,
          ),
          ...(faqs.length ? [faqJsonLd(faqs)] : []),
        ]}
      />
      <TextLink href={localizePath("/expertise", locale)}>{copy.back}</TextLink>
      <h1 className={`mt-8 text-4xl text-ink md:text-5xl ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
        {name}
      </h1>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
        {expertiseSummary(area, locale)}
      </p>

      <section className="mt-12 max-w-3xl">
        <h2 className={`text-2xl text-ink ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
          {labels.expertiseBodyTitle}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{body}</p>
        {bullets.length ? (
          <ul className="mt-6 space-y-2 text-sm text-muted md:text-base">
            {bullets.map((b) => (
              <li key={b} className="border-l border-brass/50 pl-4">
                {b}
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {relatedMembers.length ? (
        <section className="mt-14">
          <h2 className={`text-2xl text-ink ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
            {copy.members}
          </h2>
          <ul className="mt-4 divide-y divide-rule border-y border-rule">
            {relatedMembers.map((m) => (
              <li key={m.slug}>
                <Link
                  href={localizePath(`/members/${m.slug}`, locale)}
                  className="flex items-baseline justify-between gap-4 py-3 hover:text-brass-dim"
                >
                  <span className={`text-lg ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
                    {memberDisplayName(m, locale)}
                  </span>
                  <span className="text-xs text-muted">{seniorityLabel[locale][m.seniority]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {relatedUpdates.length ? (
        <section className="mt-14">
          <h2 className={`text-2xl text-ink ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
            {labels.expertiseRelatedTitle}
          </h2>
          <div className="mt-6">
            <UpdateList updates={relatedUpdates} locale={locale} />
          </div>
        </section>
      ) : null}

      <FaqSection title={labels.expertiseFaqTitle} items={faqs} locale={locale} />
    </div>
  );
}
