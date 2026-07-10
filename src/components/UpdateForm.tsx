"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Update, UpdateType } from "@/lib/types";

type Props = {
  mode: "create" | "edit";
  initial?: Update;
};

export function UpdateForm({ mode, initial }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [titleZh, setTitleZh] = useState(initial?.titleZh ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [type, setType] = useState<UpdateType>(initial?.type ?? "case");
  const [date, setDate] = useState(initial?.date ?? new Date().toISOString().slice(0, 10));
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [expertise, setExpertise] = useState((initial?.expertise ?? []).join(", "));
  const [members, setMembers] = useState((initial?.members ?? []).join(", "));
  const [published, setPublished] = useState(initial?.published ?? true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/updates", {
        method: mode === "create" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: mode === "edit" ? initial?.slug : slug,
          newSlug: mode === "edit" ? slug : undefined,
          title,
          titleZh,
          type,
          date,
          excerpt,
          body,
          expertise: expertise
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          members: members
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          published,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!initial?.slug) return;
    if (!confirm("Delete this update permanently?")) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/updates?slug=${encodeURIComponent(initial.slug)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Delete failed");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
      setSaving(false);
    }
  }

  const field = "mt-1.5 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink";

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-5">
      {error ? <p className="border border-red-800/30 bg-red-50 px-3 py-2 text-sm text-red-900">{error}</p> : null}

      <div>
        <label className="text-xs uppercase tracking-wider text-muted">Title</label>
        <input className={field} value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>
      <div>
        <label className="text-xs uppercase tracking-wider text-muted">Title (ZH)</label>
        <input className={field} value={titleZh} onChange={(e) => setTitleZh(e.target.value)} />
      </div>
      <div>
        <label className="text-xs uppercase tracking-wider text-muted">Slug</label>
        <input
          className={field}
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          required
          pattern="[a-z0-9\-]+"
          title="lowercase letters, numbers, hyphens"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-xs uppercase tracking-wider text-muted">Type</label>
          <select className={field} value={type} onChange={(e) => setType(e.target.value as UpdateType)}>
            <option value="case">Case Update</option>
            <option value="news">News</option>
            <option value="publication">Publication</option>
          </select>
        </div>
        <div>
          <label className="text-xs uppercase tracking-wider text-muted">Date</label>
          <input className={field} type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>
      </div>
      <div>
        <label className="text-xs uppercase tracking-wider text-muted">Excerpt</label>
        <textarea className={field} rows={3} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required />
      </div>
      <div>
        <label className="text-xs uppercase tracking-wider text-muted">Body (Markdown)</label>
        <textarea className={`${field} font-mono text-xs`} rows={14} value={body} onChange={(e) => setBody(e.target.value)} required />
      </div>
      <div>
        <label className="text-xs uppercase tracking-wider text-muted">Expertise slugs (comma-separated)</label>
        <input className={field} value={expertise} onChange={(e) => setExpertise(e.target.value)} placeholder="commercial-law, civil-fraud" />
      </div>
      <div>
        <label className="text-xs uppercase tracking-wider text-muted">Member slugs (comma-separated)</label>
        <input className={field} value={members} onChange={(e) => setMembers(e.target.value)} placeholder="alexandra-chen" />
      </div>
      <label className="flex items-center gap-2 text-sm text-ink">
        <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
        Published
      </label>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="border border-ink bg-ink px-5 py-2.5 text-xs tracking-wider text-paper disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save"}
        </button>
        {mode === "edit" ? (
          <button
            type="button"
            onClick={onDelete}
            disabled={saving}
            className="border border-rule px-5 py-2.5 text-xs tracking-wider text-muted hover:border-ink hover:text-ink"
          >
            Delete
          </button>
        ) : null}
      </div>
    </form>
  );
}
