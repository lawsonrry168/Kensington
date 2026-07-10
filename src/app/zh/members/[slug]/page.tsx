import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMember, expertiseAreas, members, memberBioLong } from "@/lib/data";
import { getAllUpdates } from "@/lib/updates";
import { UpdateList } from "@/components/UpdateList";
import { TextLink } from "@/components/PageIntro";
import { InstructStrip } from "@/components/InstructStrip";
import { JsonLd } from "@/components/JsonLd";
import { attorneyJsonLd, breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { localizePath, memberBio, memberDisplayName, seniorityLabel, t } from "@/lib/i18n";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) return { title: "成員" };
  const name = member.nameZh || member.name;
  const areas = expertiseAreas
    .filter((e) => member.areas.includes(e.slug))
    .map((e) => e.nameZh)
    .join("、");
  return buildPageMetadata({
    locale: "zh",
    path: `/members/${slug}`,
    title: `${name} — ${seniorityLabel.zh[member.seniority]}`,
    description: `${name}為勤盛大律師事務所${seniorityLabel.zh[member.seniority]}，${member.callYear}年獲認許。執業範疇：${areas}。${member.bioZh || member.bio}`,
  });
}

export default async function Page({ params }: Props) {
  const locale = "zh" as const;
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) notFound();
  const copy = t(locale).members;
  const areas = expertiseAreas.filter((e) => member.areas.includes(e.slug));
  const related = getAllUpdates().filter((u) => u.members?.includes(member.slug)).slice(0, 5);
  const displayName = memberDisplayName(member, locale);
  const longBio = memberBioLong(member, locale);

  return (
    <div className="container-site py-12 md:py-16">
      <JsonLd
        data={[
          attorneyJsonLd({
            locale,
            name: displayName,
            urlPath: `/members/${slug}`,
            description: memberBio(member, locale),
            jobTitle: seniorityLabel.zh[member.seniority],
            callYear: member.callYear,
            knowsAbout: areas.map((a) => a.nameZh),
          }),
          breadcrumbJsonLd(
            [
              { name: "首頁", path: "/" },
              { name: "成員", path: "/members" },
              { name: displayName, path: `/members/${slug}` },
            ],
            locale,
          ),
        ]}
      />
      <TextLink href={localizePath("/members", locale)}>{copy.back}</TextLink>
      <p className="mt-8 text-xs uppercase tracking-wider text-muted">
        {seniorityLabel[locale][member.seniority]} · {copy.called} {member.callYear}
      </p>
      <h1 className="font-serif-tc mt-2 text-4xl text-ink md:text-5xl">{displayName}</h1>
      <p className="mt-2 text-sm text-muted">{SITE.zh.name}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {areas.map((a) => (
          <Link
            key={a.slug}
            href={localizePath(`/expertise/${a.slug}`, locale)}
            className="border border-rule px-2.5 py-1 text-xs tracking-wide text-muted hover:border-ink hover:text-ink"
          >
            {a.nameZh}
          </Link>
        ))}
      </div>

      <div className="mt-10 max-w-3xl space-y-4 text-base leading-relaxed text-muted md:text-lg">
        {longBio.split(/\n\n+/).map((para) => (
          <p key={para.slice(0, 40)}>{para}</p>
        ))}
      </div>
      <InstructStrip locale={locale} memberName={displayName} />

      {related.length ? (
        <section className="mt-16">
          <h2 className="font-display text-2xl text-ink">{copy.related}</h2>
          <div className="mt-6">
            <UpdateList updates={related} locale={locale} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
