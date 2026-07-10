import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import type { Update, UpdateType } from "./types";

const updatesDir = path.join(process.cwd(), "content", "updates");

function ensureDir() {
  if (!fs.existsSync(updatesDir)) {
    fs.mkdirSync(updatesDir, { recursive: true });
  }
}

export function getUpdateSlugs(): string[] {
  ensureDir();
  return fs
    .readdirSync(updatesDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getUpdateBySlug(slug: string): Update | null {
  ensureDir();
  const fullPath = path.join(updatesDir, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: String(data.title ?? ""),
    titleZh: data.titleZh ? String(data.titleZh) : undefined,
    type: (data.type as UpdateType) || "news",
    date: String(data.date ?? ""),
    excerpt: String(data.excerpt ?? ""),
    excerptZh: data.excerptZh ? String(data.excerptZh) : undefined,
    body: content.trim(),
    bodyZh: data.bodyZh ? String(data.bodyZh) : undefined,
    expertise: Array.isArray(data.expertise) ? data.expertise.map(String) : [],
    members: Array.isArray(data.members) ? data.members.map(String) : [],
    published: data.published !== false,
    court: data.court ? String(data.court) : undefined,
    courtZh: data.courtZh ? String(data.courtZh) : undefined,
    procedure: data.procedure ? String(data.procedure) : undefined,
    procedureZh: data.procedureZh ? String(data.procedureZh) : undefined,
    resultLine: data.resultLine ? String(data.resultLine) : undefined,
    resultLineZh: data.resultLineZh ? String(data.resultLineZh) : undefined,
  };
}

export function getAllUpdates(opts?: { type?: UpdateType; includeDrafts?: boolean }): Update[] {
  const updates = getUpdateSlugs()
    .map((slug) => getUpdateBySlug(slug))
    .filter((u): u is Update => Boolean(u))
    .filter((u) => (opts?.includeDrafts ? true : u.published))
    .filter((u) => (opts?.type ? u.type === opts.type : true))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return updates;
}

export async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark().use(html).process(markdown);
  return result.toString();
}

export type UpdateInput = {
  slug: string;
  title: string;
  titleZh?: string;
  type: UpdateType;
  date: string;
  excerpt: string;
  expertise?: string[];
  members?: string[];
  published: boolean;
  body: string;
};

export function saveUpdate(input: UpdateInput): void {
  ensureDir();
  const front = {
    title: input.title,
    titleZh: input.titleZh || "",
    type: input.type,
    date: input.date,
    excerpt: input.excerpt,
    expertise: input.expertise || [],
    members: input.members || [],
    published: input.published,
  };
  const file = matter.stringify(input.body.trim() + "\n", front);
  fs.writeFileSync(path.join(updatesDir, `${input.slug}.md`), file, "utf8");
}

export function deleteUpdate(slug: string): boolean {
  const fullPath = path.join(updatesDir, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return false;
  fs.unlinkSync(fullPath);
  return true;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}
