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
import { localizePath, memberBio, seniorityLabel, t } from "@/lib/i18n";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) return { title: "Member" };
  const areas = expertiseAreas
    .filter((e) => member.areas.includes(e.slug))
    .map((e) => e.name)
    .join(", ");
  return buildPageMetadata({
    locale: "en",
    path: `/members/${slug}`,
    title: `${member.name} — ${seniorityLabel.en[member.seniority]}`,
    description: `${member.name} is ${seniorityLabel.en[member.seniority]} at Kensington Chambers, called ${member.callYear}. Practice: ${areas}. ${member.bio}`,
  });
}

export default async function MemberDetailPage({ params }: Props) {
  const locale = "en" as const;
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) notFound();
  const copy = t(locale).members;
  const areas = expertiseAreas.filter((e) => member.areas.includes(e.slug));
  const related = getAllUpdates().filter((u) => u.members?.includes(member.slug)).slice(0, 5);
  const longBio = memberBioLong(member, locale);

  return (
    <div className="container-site py-12 md:py-16">
      <JsonLd
        data={[
          attorneyJsonLd({
            locale,
            name: member.name,
            urlPath: `/members/${slug}`,
            description: memberBio(member, locale),
            jobTitle: seniorityLabel.en[member.seniority],
            callYear: member.callYear,
            knowsAbout: areas.map((a) => a.name),
          }),
          breadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Members", path: "/members" },
              { name: member.name, path: `/members/${slug}` },
            ],
            locale,
          ),
        ]}
      />
      <TextLink href={localizePath("/members", locale)}>{copy.back}</TextLink>
      <p className="mt-8 text-xs uppercase tracking-wider text-muted">
        {seniorityLabel[locale][member.seniority]} · {copy.called} {member.callYear}
      </p>
      <h1 className="font-display mt-2 text-4xl text-ink md:text-5xl">{member.name}</h1>
      <p className="mt-2 text-sm text-muted">{SITE.en.name}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {areas.map((a) => (
          <Link
            key={a.slug}
            href={localizePath(`/expertise/${a.slug}`, locale)}
            className="border border-rule px-2.5 py-1 text-xs tracking-wide text-muted hover:border-ink hover:text-ink"
          >
            {a.name}
          </Link>
        ))}
      </div>

      <div className="mt-10 max-w-3xl space-y-4 text-base leading-relaxed text-muted md:text-lg">
        {longBio.split(/\n\n+/).map((para) => (
          <p key={para.slice(0, 40)}>{para}</p>
        ))}
      </div>
      <InstructStrip locale={locale} memberName={member.name} />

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
