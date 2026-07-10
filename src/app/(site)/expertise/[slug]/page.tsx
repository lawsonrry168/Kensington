import type { Metadata } from "next";
import { expertiseAreas } from "@/lib/data";
import { ExpertiseDetail } from "@/components/ExpertiseDetail";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return expertiseAreas.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = expertiseAreas.find((e) => e.slug === slug);
  if (!area) return { title: "Expertise" };
  return buildPageMetadata({
    locale: "en",
    path: `/expertise/${slug}`,
    title: area.name,
    description: `${area.name} at Kensington Chambers, Hong Kong. ${area.summary} Instruct via the Chambers Clerk.`,
  });
}

export default async function ExpertiseDetailPage({ params }: Props) {
  const { slug } = await params;
  return <ExpertiseDetail slug={slug} locale="en" />;
}
