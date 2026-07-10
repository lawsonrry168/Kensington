import Link from "next/link";
import type { Update, UpdateType } from "@/lib/types";
import { localizePath, t, type Locale } from "@/lib/i18n";

function typeLabel(locale: Locale, type: UpdateType) {
  const u = t(locale).updates;
  if (type === "case") return u.typeCase;
  if (type === "news") return u.typeNews;
  return u.typePublication;
}

export function TypeTag({ type, locale = "en" }: { type: UpdateType; locale?: Locale }) {
  const label = typeLabel(locale, type);
  if (type === "case") {
    return (
      <span className="inline-block bg-ink px-2 py-0.5 text-[0.65rem] font-medium tracking-wide text-paper">
        {label}
      </span>
    );
  }
  if (type === "news") {
    return (
      <span className="inline-block border border-brass px-2 py-0.5 text-[0.65rem] font-medium tracking-wide text-brass">
        {label}
      </span>
    );
  }
  return (
    <span className="inline-block border border-muted px-2 py-0.5 text-[0.65rem] font-medium tracking-wide text-muted">
      {label}
    </span>
  );
}

function formatDate(iso: string, locale: Locale) {
  return new Date(iso).toLocaleDateString(locale === "zh" ? "zh-HK" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function UpdateList({ updates, locale = "en" }: { updates: Update[]; locale?: Locale }) {
  const copy = t(locale).updates;
  if (!updates.length) {
    return <p className="text-muted">{copy.empty}</p>;
  }

  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {updates.map((u) => {
        const title = locale === "zh" && u.titleZh ? u.titleZh : u.title;
        const excerpt = locale === "zh" && u.excerptZh ? u.excerptZh : u.excerpt;
        return (
          <li key={u.slug} className="case-row group">
            <Link
              href={localizePath(`/updates/${u.slug}`, locale)}
              className="grid gap-3 py-6 pl-3 transition-colors md:grid-cols-[9.5rem_1fr] md:gap-8 md:py-7 md:pl-4"
            >
              <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-start md:gap-2">
                <TypeTag type={u.type} locale={locale} />
                <time className="text-xs tabular-nums text-muted" dateTime={u.date}>
                  {formatDate(u.date, locale)}
                </time>
              </div>
              <div>
                <h3
                  className={`text-xl font-medium leading-snug text-ink transition-colors group-hover:text-brass-dim md:text-2xl ${
                    locale === "zh" ? "font-serif-tc" : "font-display"
                  }`}
                >
                  {title}
                </h3>
                <p className="mt-2 line-clamp-2 max-w-3xl text-sm leading-relaxed text-muted">{excerpt}</p>
                <span className="mt-3 inline-block text-xs tracking-wider text-brass-dim">{copy.details}</span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function UpdateFilters({ active, locale = "en" }: { active?: string; locale?: Locale }) {
  const copy = t(locale).updates;
  const base = localizePath("/updates", locale);
  const items = [
    { href: base, label: copy.all, key: "all" },
    { href: `${base}?type=case`, label: copy.cases, key: "case" },
    { href: `${base}?type=news`, label: copy.news, key: "news" },
    { href: `${base}?type=publication`, label: copy.publications, key: "publication" },
  ];
  const current = active || "all";

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-rule" role="tablist" aria-label="Filter updates">
      {items.map((item) => {
        const selected = current === item.key;
        return (
          <Link
            key={item.key}
            href={item.href}
            role="tab"
            aria-selected={selected}
            className={`relative -mb-px border-b-2 pb-3 text-xs tracking-wider transition-colors ${
              selected
                ? "border-ink text-ink"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
