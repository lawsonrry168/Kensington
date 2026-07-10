import Link from "next/link";
import type { Locale } from "@/lib/i18n";

type PageIntroProps = {
  title: string;
  lead?: string;
  /** Optional small label above title — use sparingly */
  kicker?: string;
  locale?: Locale;
};

export function PageIntro({ title, lead, kicker, locale = "en" }: PageIntroProps) {
  return (
    <div className="border-b border-rule bg-paper">
      <div className="container-site py-14 md:py-20">
        {kicker ? <p className="section-kicker mb-4">{kicker}</p> : null}
        <h1
          className={`max-w-3xl text-4xl font-medium leading-[1.15] tracking-tight text-ink md:text-5xl ${
            locale === "zh" ? "font-serif-tc" : "font-display"
          }`}
        >
          {title}
        </h1>
        {lead ? (
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:mt-6 md:text-lg">{lead}</p>
        ) : null}
        <div className="mt-8 h-px w-16 bg-brass/50" aria-hidden />
      </div>
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-sm tracking-wide text-brass-dim transition-colors hover:text-ink"
    >
      <span className="border-b border-brass/60 pb-0.5 group-hover:border-ink">{children}</span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}
