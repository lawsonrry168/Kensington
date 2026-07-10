import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getUpdateBySlug, getUpdateSlugs, markdownToHtml } from "@/lib/updates";
import { TypeTag } from "@/components/UpdateList";
import { TextLink } from "@/components/PageIntro";
import { InstructStrip } from "@/components/InstructStrip";
import { JsonLd } from "@/components/JsonLd";
import { getExpertise, getMember } from "@/lib/data";
import { articleJsonLd, breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { localizePath, memberDisplayName, t } from "@/lib/i18n";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getUpdateSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const update = getUpdateBySlug(slug);
  if (!update) return { title: "動態" };
  const title = update.titleZh || update.title;
  const description = update.excerptZh || update.excerpt;
  return buildPageMetadata({
    locale: "zh",
    path: `/updates/${slug}`,
    title,
    description,
    ogType: "article",
    publishedTime: update.date,
  });
}

export default async function Page({ params }: Props) {
  const locale = "zh" as const;
  const copy = t(locale).updates;
  const { slug } = await params;
  const update = getUpdateBySlug(slug);
  if (!update || !update.published) notFound();

  const bodySource = update.bodyZh || update.body;
  const html = await markdownToHtml(bodySource);
  const dateLabel = new Date(update.date).toLocaleDateString("zh-HK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const title = update.titleZh || update.title;

  return (
    <article className="container-site py-12 md:py-16">
      <JsonLd
        data={[
          articleJsonLd({
            locale,
            title,
            description: update.excerptZh || update.excerpt,
            path: `/updates/${slug}`,
            datePublished: update.date,
          }),
          breadcrumbJsonLd(
            [
              { name: "首頁", path: "/" },
              { name: "案例動態", path: "/updates" },
              { name: title, path: `/updates/${slug}` },
            ],
            locale,
          ),
        ]}
      />
      <TextLink href={localizePath("/updates", locale)}>{copy.back}</TextLink>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <TypeTag type={update.type} locale={locale} />
        <time className="text-sm tabular-nums text-muted" dateTime={update.date}>
          {dateLabel}
        </time>
      </div>
      <h1 className="font-serif-tc mt-4 max-w-4xl text-3xl font-medium leading-tight text-ink md:text-5xl">
        {title}
      </h1>

      <div className="prose-chambers mt-10 max-w-3xl border-t border-rule pt-10" dangerouslySetInnerHTML={{ __html: html }} />

      <aside className="mt-12 grid max-w-3xl gap-8 border-t border-rule pt-10 md:grid-cols-2">
        {update.expertise?.length ? (
          <div>
            <h2 className="text-xs uppercase tracking-wider text-muted">{copy.expertise}</h2>
            <ul className="mt-3 space-y-2">
              {update.expertise.map((s) => {
                const area = getExpertise(s);
                if (!area) return null;
                return (
                  <li key={s}>
                    <Link href={localizePath(`/expertise/${s}`, locale)} className="text-sm text-brass-dim hover:text-ink">
                      {area.nameZh}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
        {update.members?.length ? (
          <div>
            <h2 className="text-xs uppercase tracking-wider text-muted">{copy.counsel}</h2>
            <ul className="mt-3 space-y-2">
              {update.members.map((s) => {
                const member = getMember(s);
                if (!member) return null;
                return (
                  <li key={s}>
                    <Link href={localizePath(`/members/${s}`, locale)} className="text-sm text-brass-dim hover:text-ink">
                      {memberDisplayName(member, locale)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </aside>

      <InstructStrip locale={locale} />
    </article>
  );
}
