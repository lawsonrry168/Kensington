import Link from "next/link";
import { getAllUpdates } from "@/lib/updates";
import { TypeTag } from "@/components/UpdateList";

export const dynamic = "force-dynamic";

export default function AdminHomePage() {
  const updates = getAllUpdates({ includeDrafts: true });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-ink">Updates</h1>
          <p className="mt-1 text-sm text-muted">Create and publish Case Updates, News, and Publications.</p>
        </div>
        <Link
          href="/admin/updates/new"
          className="border border-ink bg-ink px-4 py-2 text-xs tracking-wider text-paper hover:bg-ink-soft"
        >
          New update
        </Link>
      </div>
      <ul className="mt-8 divide-y divide-rule border-y border-rule">
        {updates.map((u) => (
          <li key={u.slug} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <TypeTag type={u.type} />
                {!u.published ? (
                  <span className="text-[0.65rem] uppercase tracking-wider text-muted">Draft</span>
                ) : null}
                <time className="text-xs text-muted" dateTime={u.date}>
                  {u.date}
                </time>
              </div>
              <p className="mt-1 font-display text-lg text-ink">{u.title}</p>
            </div>
            <Link href={`/admin/updates/${u.slug}`} className="text-xs tracking-wider text-brass-dim hover:text-ink">
              Edit
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
