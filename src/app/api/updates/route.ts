import { NextRequest, NextResponse } from "next/server";
import { deleteUpdate, getUpdateBySlug, saveUpdate, slugify } from "@/lib/updates";
import type { UpdateType } from "@/lib/types";

export const runtime = "nodejs";

type Parsed =
  | { error: string }
  | {
      title: string;
      titleZh: string;
      type: UpdateType;
      date: string;
      excerpt: string;
      body: string;
      published: boolean;
      expertise: string[];
      members: string[];
    };

function parseBody(data: Record<string, unknown>): Parsed {
  const title = String(data.title ?? "").trim();
  const type = String(data.type ?? "news") as UpdateType;
  const date = String(data.date ?? "").trim();
  const excerpt = String(data.excerpt ?? "").trim();
  const body = String(data.body ?? "").trim();
  const published = Boolean(data.published);
  const titleZh = data.titleZh ? String(data.titleZh) : "";
  const expertise = Array.isArray(data.expertise) ? data.expertise.map(String) : [];
  const members = Array.isArray(data.members) ? data.members.map(String) : [];

  if (!title || !date || !excerpt || !body) {
    return { error: "Title, date, excerpt, and body are required." };
  }
  if (!["case", "news", "publication"].includes(type)) {
    return { error: "Invalid type." };
  }

  return { title, titleZh, type, date, excerpt, body, published, expertise, members };
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const parsed = parseBody(data);
    if ("error" in parsed) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }
    let slug = String(data.slug ?? "").trim() || slugify(parsed.title);
    slug = slugify(slug);
    if (!slug) return NextResponse.json({ error: "Invalid slug." }, { status: 400 });
    if (getUpdateBySlug(slug)) {
      return NextResponse.json({ error: "Slug already exists." }, { status: 409 });
    }
    saveUpdate({ slug, ...parsed });
    return NextResponse.json({ ok: true, slug });
  } catch {
    return NextResponse.json({ error: "Failed to create update." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    const parsed = parseBody(data);
    if ("error" in parsed) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }
    const currentSlug = String(data.slug ?? "").trim();
    if (!currentSlug || !getUpdateBySlug(currentSlug)) {
      return NextResponse.json({ error: "Update not found." }, { status: 404 });
    }
    let nextSlug = String(data.newSlug ?? currentSlug).trim() || currentSlug;
    nextSlug = slugify(nextSlug);
    if (!nextSlug) return NextResponse.json({ error: "Invalid slug." }, { status: 400 });

    if (nextSlug !== currentSlug) {
      if (getUpdateBySlug(nextSlug)) {
        return NextResponse.json({ error: "New slug already exists." }, { status: 409 });
      }
      deleteUpdate(currentSlug);
    }
    saveUpdate({ slug: nextSlug, ...parsed });
    return NextResponse.json({ ok: true, slug: nextSlug });
  } catch {
    return NextResponse.json({ error: "Failed to update." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!slug) return NextResponse.json({ error: "Missing slug." }, { status: 400 });
  const ok = deleteUpdate(slug);
  if (!ok) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
