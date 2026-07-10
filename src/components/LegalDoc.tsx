import { PageIntro } from "@/components/PageIntro";
import { t, type Locale } from "@/lib/i18n";

export function LegalDoc({
  locale,
  kind,
}: {
  locale: Locale;
  kind: "disclaimer" | "privacy";
}) {
  const copy = t(locale)[kind];
  return (
    <>
      <PageIntro title={copy.title} lead={copy.lead} locale={locale} />
      <div className="container-site max-w-3xl py-12 md:py-16">
        <div className="prose-chambers space-y-4">
          {copy.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </div>
    </>
  );
}
