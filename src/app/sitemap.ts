import type { MetadataRoute } from "next";
import { expertiseAreas, members } from "@/lib/data";
import { getUpdateSlugs } from "@/lib/updates";
import { SITE_URL } from "@/lib/site";

const staticPaths = [
  "/",
  "/about",
  "/members",
  "/expertise",
  "/updates",
  "/join",
  "/join/pupillage",
  "/join/tenancy",
  "/join/mini-pupillage",
  "/contact",
  "/disclaimer",
  "/privacy",
];

function entry(path: string, changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"], priority: number) {
  const en = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const zh = path === "/" ? `${SITE_URL}/zh` : `${SITE_URL}/zh${path}`;
  return [
    {
      url: en,
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: { languages: { en, "zh-HK": zh, "zh-Hant": zh } },
    },
    {
      url: zh,
      lastModified: new Date(),
      changeFrequency,
      priority: Math.max(0.4, priority - 0.05),
      alternates: { languages: { en, "zh-HK": zh, "zh-Hant": zh } },
    },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [];

  for (const path of staticPaths) {
    const freq = path === "/" || path === "/updates" ? "weekly" : "monthly";
    const pri = path === "/" ? 1 : path === "/updates" || path === "/members" || path === "/expertise" ? 0.9 : 0.7;
    pages.push(...entry(path, freq, pri));
  }

  for (const m of members) {
    pages.push(...entry(`/members/${m.slug}`, "monthly", 0.8));
  }
  for (const e of expertiseAreas) {
    pages.push(...entry(`/expertise/${e.slug}`, "monthly", 0.85));
  }
  for (const slug of getUpdateSlugs()) {
    pages.push(...entry(`/updates/${slug}`, "monthly", 0.75));
  }

  return pages;
}
