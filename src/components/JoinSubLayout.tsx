import { PageIntro, TextLink } from "@/components/PageIntro";
import { localizePath, t, type Locale } from "@/lib/i18n";

export function JoinSubLayout({
  locale,
  title,
  children,
}: {
  locale: Locale;
  title: string;
  children: React.ReactNode;
}) {
  const copy = t(locale).join;
  return (
    <>
      <PageIntro title={title} locale={locale} />
      <div className="container-site max-w-3xl py-14 md:py-20">
        <TextLink href={localizePath("/join", locale)}>{copy.back}</TextLink>
        <div className="prose-chambers mt-10">{children}</div>
      </div>
    </>
  );
}
