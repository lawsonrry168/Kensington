import Link from "next/link";
import { localizePath, t, type Locale } from "@/lib/i18n";

export function InstructStrip({
  locale,
  memberName,
}: {
  locale: Locale;
  memberName?: string;
}) {
  const copy = t(locale).members;
  return (
    <div className="mt-10 border border-rule bg-paper-elev px-5 py-5 md:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-brass-dim">{copy.instruct}</p>
      <p className="mt-2 text-sm text-muted">
        {copy.instructBody}
        {memberName ? (
          <>
            {" "}
            ({memberName})
          </>
        ) : null}
      </p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <a href="mailto:clerk@kensingtonchambers.hk" className="text-brass-dim hover:text-ink hover:underline">
          clerk@kensingtonchambers.hk
        </a>
        <Link href={localizePath("/contact", locale)} className="text-brass-dim hover:text-ink hover:underline">
          {t(locale).nav.instruct}
        </Link>
      </div>
    </div>
  );
}
