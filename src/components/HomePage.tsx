import Link from "next/link";
import { getAllUpdates } from "@/lib/updates";
import { TextLink } from "@/components/PageIntro";
import { Logo } from "@/components/Logo";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { HomeCaseOutcomes } from "@/components/HomeCaseOutcomes";
import { expertiseAreas, members } from "@/lib/data";
import { faqsForLocale, homeSeo } from "@/lib/content";
import { faqJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import {
  expertiseDisplayName,
  localizePath,
  memberDisplayName,
  seniorityLabel,
  t,
  type Locale,
} from "@/lib/i18n";

export function HomePage({ locale }: { locale: Locale }) {
  const copy = t(locale).home;
  const seo = homeSeo[locale];
  const faqs = faqsForLocale(locale);
  const caseUpdates = getAllUpdates({ type: "case" });
  const featuredMembers = members.slice(0, 4);
  const civil = expertiseAreas.filter(
    (e) =>
      e.group === "civil" &&
      ["commercial-law", "civil-fraud", "arbitration", "company-insolvency", "land-law", "banking"].includes(e.slug),
  );
  const criminal = expertiseAreas.filter(
    (e) =>
      e.group === "criminal" &&
      ["white-collar-crime", "criminal-appeals", "regulatory"].includes(e.slug),
  );

  return (
    <>
      <JsonLd data={[organizationJsonLd(locale), websiteJsonLd(locale), faqJsonLd(faqs)]} />

      {/* Hero — full-bleed banner + centered C5 stacked lockup */}
      <section className="hero-brand relative min-h-[85vh] overflow-hidden bg-[#0E1A24]">
        <div
          className="pointer-events-none absolute inset-0 scale-105"
          aria-hidden
          style={{
            backgroundColor: "#0E1A24",
            backgroundImage:
              "url('https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
            filter: "grayscale(0.35) contrast(1.05)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(14,26,36,0.55) 0%, rgba(14,26,36,0.82) 55%, rgba(14,26,36,0.94) 100%)",
          }}
        />
        <div className="container-site relative z-10 flex min-h-[85vh] flex-col items-center justify-center px-4 pb-16 pt-24 text-center md:pb-20 md:pt-28">
          <h1 className="sr-only">{copy.brand}</h1>
          <div className="animate-fade-up">
            <Logo variant="stacked" inverted size="hero" locale={locale} />
          </div>
          <p
            className="animate-fade-up mt-8 max-w-md text-base leading-relaxed md:mt-10 md:text-lg"
            style={{ color: "rgba(247,245,240,0.78)" }}
          >
            {copy.tagline}
          </p>
          <div className="animate-fade-up mt-10 flex flex-wrap items-center justify-center gap-8">
            <Link
              href={localizePath("/updates", locale)}
              className="border-b border-brass pb-1 text-sm tracking-wider text-brass transition-colors hover:border-[#F7F5F0] hover:text-[#F7F5F0]"
            >
              {copy.ctaUpdates}
            </Link>
            <Link
              href={localizePath("/contact", locale)}
              className="border-b pb-1 text-sm tracking-wider transition-colors hover:border-brass hover:text-brass"
              style={{ color: "rgba(247,245,240,0.85)", borderColor: "rgba(247,245,240,0.4)" }}
            >
              {copy.ctaInstruct}
            </Link>
          </div>
          <p className="mt-14 text-[0.65rem] uppercase tracking-[0.35em] text-paper/35 md:mt-16">
            {copy.scroll}
          </p>
        </div>
      </section>

      <HomeCaseOutcomes cases={caseUpdates} locale={locale} />

      {/* Members — year-led editorial strip, not 4 equal cells */}
      <section className="border-y border-rule bg-paper-elev">
        <div className="container-site py-16 md:py-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                className={`text-3xl text-ink md:text-4xl ${
                  locale === "zh" ? "font-serif-tc" : "font-display"
                }`}
              >
                {copy.membersTitle}
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted">
                {locale === "zh"
                  ? "資深大律師、大律師及外間租戶。"
                  : "Senior Counsel, Counsel, and Door Tenants."}
              </p>
            </div>
            <TextLink href={localizePath("/members", locale)}>{copy.viewMembers}</TextLink>
          </div>
          <ul className="divide-y divide-rule border-y border-rule">
            {featuredMembers.map((m) => (
              <li key={m.slug}>
                <Link
                  href={localizePath(`/members/${m.slug}`, locale)}
                  className="group grid grid-cols-[4.5rem_1fr] items-baseline gap-6 py-6 md:grid-cols-[6rem_1fr_auto] md:gap-10 md:py-7"
                >
                  <span className="font-display text-2xl tabular-nums text-brass/70 transition-colors group-hover:text-brass md:text-3xl">
                    {m.callYear}
                  </span>
                  <span>
                    <span
                      className={`block text-xl text-ink transition-colors group-hover:text-brass-dim md:text-2xl ${
                        locale === "zh" ? "font-serif-tc" : "font-display"
                      }`}
                    >
                      {memberDisplayName(m, locale)}
                    </span>
                    <span className="mt-1 block text-xs tracking-wide text-muted">
                      {seniorityLabel[locale][m.seniority]}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="hidden text-brass/0 transition-all group-hover:translate-x-1 group-hover:text-brass md:inline"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Expertise — dual column Civil / Criminal */}
      <section className="container-site py-16 md:py-24">
        <div className="mb-12 md:mb-14">
          <h2
            className={`text-3xl text-ink md:text-4xl ${
              locale === "zh" ? "font-serif-tc" : "font-display"
            }`}
          >
            {copy.expertiseTitle}
          </h2>
        </div>
        <div className="grid gap-14 md:grid-cols-2 md:gap-20">
          {[
            { title: locale === "zh" ? "民事及商業" : "Civil & commercial", items: civil },
            { title: locale === "zh" ? "刑事及監管" : "Crime & regulatory", items: criminal },
          ].map((col) => (
            <div key={col.title}>
              <p className="section-kicker border-b border-ink pb-3">{col.title}</p>
              <ul className="mt-1">
                {col.items.map((area) => (
                  <li key={area.slug} className="border-b border-rule">
                    <Link
                      href={localizePath(`/expertise/${area.slug}`, locale)}
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <span
                        className={`text-lg text-ink transition-colors group-hover:text-brass-dim ${
                          locale === "zh" ? "font-serif-tc" : "font-display"
                        }`}
                      >
                        {expertiseDisplayName(area, locale)}
                      </span>
                      <span
                        aria-hidden
                        className="text-sm text-brass/0 transition-all group-hover:translate-x-0.5 group-hover:text-brass"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <TextLink href={localizePath("/expertise", locale)}>{copy.allAreas}</TextLink>
        </div>
      </section>

      {/* About + instruct — asymmetric split */}
      <section className="border-t border-rule bg-paper">
        <div className="container-site grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-24">
          <div className="md:col-span-7">
            <h2
              className={`text-3xl leading-snug text-ink md:text-[2.5rem] ${
                locale === "zh" ? "font-serif-tc" : "font-display"
              }`}
            >
              {seo.aboutBlurbTitle}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted md:text-base">{seo.aboutBlurb}</p>
            <div className="mt-8">
              <TextLink href={localizePath("/about", locale)}>
                {locale === "zh" ? "關於我們" : "About chambers"}
              </TextLink>
            </div>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <div className="border-t border-brass/50 pt-6 md:border-t-0 md:border-l md:border-rule md:pl-8 md:pt-0">
              <p className="section-kicker">{locale === "zh" ? "委聘途徑" : "How to instruct"}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{copy.instructLead}</p>
              <div className="mt-6">
                <TextLink href={localizePath("/contact", locale)}>{copy.instructCta}</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instruct band — full bleed ink, left-aligned */}
      <section className="bg-ink text-paper">
        <div className="container-site flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-end md:py-20">
          <div className="max-w-xl">
            <div className="mb-6 h-px w-16 bg-brass/60" />
            <h2
              className={`text-3xl md:text-4xl ${locale === "zh" ? "font-serif-tc" : "font-display"}`}
            >
              {copy.instructTitle}
            </h2>
            <p className="mt-3 text-paper/65">{copy.instructLead}</p>
          </div>
          <Link
            href={localizePath("/contact", locale)}
            className="border-b border-brass pb-1 text-sm tracking-wider text-brass hover:border-paper hover:text-paper"
          >
            {copy.instructCta}
          </Link>
        </div>
      </section>

      <div className="container-site pb-16 md:pb-24">
        <FaqSection title={seo.faqTitle} items={faqs} locale={locale} />
      </div>
    </>
  );
}
