import { PageIntro, TextLink } from "@/components/PageIntro";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { aboutContent, faqsForLocale } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from "@/lib/seo";
import { localizePath, t, type Locale } from "@/lib/i18n";

export function AboutContent({ locale }: { locale: Locale }) {
  const copy = t(locale).about;
  const extra = aboutContent[locale];
  const faqs = faqsForLocale(locale);

  return (
    <>
      <JsonLd
        data={[
          organizationJsonLd(locale),
          breadcrumbJsonLd(
            [
              { name: locale === "zh" ? "首頁" : "Home", path: "/" },
              { name: copy.title, path: "/about" },
            ],
            locale,
          ),
          faqJsonLd(faqs),
        ]}
      />
      <PageIntro title={copy.title} lead={copy.lead} locale={locale} />
      <div className="container-site grid gap-14 py-14 md:grid-cols-12 md:gap-10 md:py-24">
        <div className="md:col-span-7">
          <h2 className={`text-2xl text-ink md:text-3xl ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
            {copy.nameTitle}
          </h2>
          <p className="mt-5 leading-relaxed text-muted">{copy.nameBody1}</p>
          <p className="mt-4 leading-relaxed text-muted">{copy.nameBody2}</p>
          <p className="mt-4 leading-relaxed text-muted">{extra.introExtra}</p>

          <h2 className={`mt-14 text-2xl text-ink md:text-3xl ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
            {extra.howWeWorkTitle}
          </h2>
          <ul className="mt-6 space-y-5">
            {extra.howWeWork.map((item) => (
              <li key={item} className="border-l-2 border-brass/40 pl-5 text-sm leading-relaxed text-muted md:text-base">
                {item}
              </li>
            ))}
          </ul>

          <h2 className={`mt-14 text-2xl text-ink md:text-3xl ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
            {extra.instructTitle}
          </h2>
          <p className="mt-5 leading-relaxed text-muted">{extra.instructBody}</p>

          <h2 className={`mt-14 text-2xl text-ink md:text-3xl ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
            {extra.locationTitle}
          </h2>
          <p className="mt-5 leading-relaxed text-muted">{extra.locationBody}</p>
        </div>

        <aside className="md:col-span-4 md:col-start-9">
          <div className="sticky top-28 border-t border-brass/45 bg-paper-elev/80 pt-8 md:border-t-0 md:border-l md:border-rule md:bg-transparent md:pl-8 md:pt-0">
            <p className="section-kicker">{copy.particulars}</p>
            <dl className="mt-6 space-y-6 text-sm">
              <div>
                <dt className="text-xs text-muted">{copy.chambers}</dt>
                <dd className="mt-1.5 text-ink">{copy.chambersName}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">{copy.location}</dt>
                <dd className="mt-1.5 text-ink">{copy.locationValue}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">{copy.clerk}</dt>
                <dd className="mt-1.5">
                  <a href="mailto:clerk@kensingtonchambers.hk" className="text-brass-dim hover:text-ink">
                    clerk@kensingtonchambers.hk
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">{copy.directAccess}</dt>
                <dd className="mt-1.5 leading-relaxed text-ink">{copy.directAccessBody}</dd>
              </div>
            </dl>
            <div className="mt-8">
              <TextLink href={localizePath("/contact", locale)}>
                {locale === "zh" ? "聯絡書記" : "Contact the Clerk"}
              </TextLink>
            </div>
          </div>
        </aside>
      </div>

      <div className="border-y border-rule bg-paper-elev">
        <div className="container-site grid gap-0 py-4 md:grid-cols-3">
          {[
            { title: copy.measured, body: copy.measuredBody },
            { title: copy.authoritative, body: copy.authoritativeBody },
            { title: copy.resolute, body: copy.resoluteBody },
          ].map((v, i) => (
            <div
              key={v.title}
              className={`py-10 md:px-8 md:py-14 ${i > 0 ? "border-t border-rule md:border-t-0 md:border-l" : ""}`}
            >
              <span className="font-display text-4xl text-brass/25 tabular-nums">0{i + 1}</span>
              <h3 className={`mt-3 text-2xl text-ink ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
                {v.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="container-site pb-16 md:pb-24">
        <FaqSection
          title={locale === "zh" ? "常見問題" : "Frequently asked questions"}
          items={faqs}
          locale={locale}
        />
      </div>
    </>
  );
}
