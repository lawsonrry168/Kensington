import { PageIntro } from "@/components/PageIntro";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { faqsForLocale, pageCopy } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd } from "@/lib/seo";
import { t, type Locale } from "@/lib/i18n";

export function ContactContent({ locale }: { locale: Locale }) {
  const copy = t(locale).contact;
  const faqs = faqsForLocale(locale).slice(0, 3);
  return (
    <>
      <JsonLd
        data={[
          organizationJsonLd(locale),
          breadcrumbJsonLd(
            [
              { name: locale === "zh" ? "首頁" : "Home", path: "/" },
              { name: copy.title, path: "/contact" },
            ],
            locale,
          ),
          faqJsonLd(faqs),
        ]}
      />
      <PageIntro title={copy.title} lead={pageCopy[locale].contactLeadLong} locale={locale} />
      <div className="container-site grid gap-14 py-14 md:grid-cols-12 md:gap-10 md:py-24">
        <div className="md:col-span-5">
          <p className="section-kicker">{copy.particulars}</p>
          <dl className="mt-8 space-y-7 text-sm">
            <div>
              <dt className="text-xs text-muted">{copy.address}</dt>
              <dd className="mt-2 whitespace-pre-line text-base leading-relaxed text-ink">{copy.addressValue}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{copy.telephone}</dt>
              <dd className="mt-2">
                <a href="tel:+85200000000" className="text-lg text-ink hover:text-brass-dim">
                  +852 0000 0000
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{copy.fax}</dt>
              <dd className="mt-2 text-ink">+852 0000 0001</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{copy.email}</dt>
              <dd className="mt-2">
                <a href="mailto:clerk@kensingtonchambers.hk" className="text-brass-dim hover:underline">
                  clerk@kensingtonchambers.hk
                </a>
              </dd>
            </div>
          </dl>

          {/* Atmospheric map placeholder — ink field, not empty box */}
          <div className="relative mt-12 aspect-[16/10] overflow-hidden bg-ink">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background: `
                  radial-gradient(ellipse 60% 50% at 35% 45%, rgba(166,138,75,0.25) 0%, transparent 55%),
                  linear-gradient(145deg, #0E1A24 0%, #1C2B36 100%)
                `,
              }}
            />
            <div className="absolute inset-y-0 left-[22%] w-px bg-paper/10" />
            <div className="absolute inset-y-0 left-[48%] w-px bg-brass/20" />
            <div className="absolute inset-x-0 top-[58%] h-px bg-paper/10" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <p className="text-[0.65rem] tracking-[0.2em] text-brass/80 uppercase">
                {locale === "zh" ? "香港中環" : "Central"}
              </p>
              <p className="text-[0.65rem] tracking-wider text-paper/40">{copy.map}</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="border-t border-brass/40 pt-8 md:border-t-0 md:border-l md:border-rule md:pl-10 md:pt-0">
            <h2 className={`text-2xl text-ink md:text-3xl ${locale === "zh" ? "font-serif-tc" : "font-display"}`}>
              {copy.enquiry}
            </h2>
            <p className="mt-3 text-sm text-muted">{copy.enquiryNote}</p>
            <form className="mt-10 space-y-7" action="#" method="post">
              <div>
                <label htmlFor={`name-${locale}`} className="block text-xs text-muted">
                  {copy.name}
                </label>
                <input
                  id={`name-${locale}`}
                  name="name"
                  type="text"
                  className="mt-2 w-full border-0 border-b border-rule bg-transparent px-0 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink"
                />
              </div>
              <div>
                <label htmlFor={`email-${locale}`} className="block text-xs text-muted">
                  {copy.email}
                </label>
                <input
                  id={`email-${locale}`}
                  name="email"
                  type="email"
                  className="mt-2 w-full border-0 border-b border-rule bg-transparent px-0 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink"
                />
              </div>
              <div>
                <label htmlFor={`message-${locale}`} className="block text-xs text-muted">
                  {copy.message}
                </label>
                <textarea
                  id={`message-${locale}`}
                  name="message"
                  rows={5}
                  className="mt-2 w-full resize-y border-0 border-b border-rule bg-transparent px-0 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink"
                />
              </div>
              <button
                type="submit"
                className="mt-2 border-b border-brass pb-1 text-sm tracking-wider text-brass transition-colors hover:border-ink hover:text-ink"
              >
                {copy.send}
              </button>
            </form>
          </div>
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
