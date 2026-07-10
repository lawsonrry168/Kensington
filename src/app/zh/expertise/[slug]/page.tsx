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
  if (!area) return { title: "執業範疇" };
  return buildPageMetadata({
    locale: "zh",
    path: `/expertise/${slug}`,
    title: area.nameZh,
    description: `勤盛大律師事務所「${area.nameZh}」執業範疇。${area.summaryZh || area.summary} 委聘請聯絡書記。`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ExpertiseDetail slug={slug} locale="zh" />;
}
