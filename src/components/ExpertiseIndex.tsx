import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { expertiseAreas } from "@/lib/data";
import { expertiseDisplayName, localizePath, t, type Locale } from "@/lib/i18n";

export function ExpertiseIndex({ locale }: { locale: Locale }) {
  const copy = t(locale).expertise;
  const civil = expertiseAreas.filter((e) => e.group === "civil");
  const criminal = expertiseAreas.filter((e) => e.group === "criminal");

  return (
    <>
      <PageIntro title={copy.title} lead={copy.lead} locale={locale} />
      <div className="container-site grid gap-16 py-14 md:grid-cols-2 md:gap-20 md:py-24">
        {[
          { title: copy.civil, items: civil },
          { title: copy.criminal, items: criminal },
        ].map((section) => (
          <section key={section.title}>
            <p className="section-kicker border-b border-ink pb-3">{section.title}</p>
            <ul className="mt-1">
              {section.items.map((area) => (
                <li key={area.slug} className="border-b border-rule">
                  <Link
                    href={localizePath(`/expertise/${area.slug}`, locale)}
                    className="case-row group flex items-center justify-between gap-4 py-4 pl-1"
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
          </section>
        ))}
      </div>
    </>
  );
}
