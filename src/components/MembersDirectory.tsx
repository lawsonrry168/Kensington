"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Member } from "@/lib/types";
import { expertiseAreas } from "@/lib/data";
import {
  expertiseDisplayName,
  localizePath,
  memberDisplayName,
  seniorityLabel,
  t,
  type Locale,
} from "@/lib/i18n";

type Props = {
  members: Member[];
  locale: Locale;
};

export function MembersDirectory({ members, locale }: Props) {
  const copy = t(locale).members;
  const [q, setQ] = useState("");
  const [seniority, setSeniority] = useState("all");
  const [area, setArea] = useState("all");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return members.filter((m) => {
      if (seniority !== "all" && m.seniority !== seniority) return false;
      if (area !== "all" && !m.areas.includes(area)) return false;
      if (!query) return true;
      return (
        m.name.toLowerCase().includes(query) ||
        (m.nameZh && m.nameZh.includes(q.trim())) ||
        m.slug.includes(query)
      );
    });
  }, [members, q, seniority, area]);

  const field =
    "border-0 border-b border-rule bg-transparent px-0 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink";

  return (
    <div>
      <div className="mb-10 grid gap-6 border-b border-rule pb-8 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={copy.search}
          className={field}
          aria-label={copy.search}
        />
        <select
          className={`${field} appearance-none`}
          value={seniority}
          onChange={(e) => setSeniority(e.target.value)}
          aria-label={copy.seniority}
        >
          <option value="all">{copy.allSeniority}</option>
          <option value="Senior Counsel">{seniorityLabel[locale]["Senior Counsel"]}</option>
          <option value="Counsel">{seniorityLabel[locale].Counsel}</option>
          <option value="Door Tenant">{seniorityLabel[locale]["Door Tenant"]}</option>
        </select>
        <select
          className={`${field} appearance-none`}
          value={area}
          onChange={(e) => setArea(e.target.value)}
          aria-label={copy.areas}
        >
          <option value="all">{copy.allAreas}</option>
          {expertiseAreas.map((a) => (
            <option key={a.slug} value={a.slug}>
              {expertiseDisplayName(a, locale)}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted">{copy.empty}</p>
      ) : (
        <ul className="divide-y divide-rule border-y border-rule">
          {filtered.map((m) => {
            const areas = m.areas
              .slice(0, 3)
              .map((slug) => {
                const a = expertiseAreas.find((x) => x.slug === slug);
                return a ? expertiseDisplayName(a, locale) : slug;
              })
              .join(" · ");
            return (
              <li key={m.slug}>
                <Link
                  href={localizePath(`/members/${m.slug}`, locale)}
                  className="case-row group grid grid-cols-[4.5rem_1fr] items-start gap-5 py-7 pl-1 md:grid-cols-[5.5rem_minmax(0,1fr)_7rem] md:items-baseline md:gap-10 md:py-8"
                >
                  <span className="font-display text-2xl tabular-nums text-brass/65 transition-colors group-hover:text-brass md:text-3xl">
                    {m.callYear}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-xl text-ink transition-colors group-hover:text-brass-dim md:text-2xl ${
                        locale === "zh" ? "font-serif-tc" : "font-display"
                      }`}
                    >
                      {memberDisplayName(m, locale)}
                    </span>
                    <span className="mt-1.5 block text-xs tracking-wide text-muted">
                      {seniorityLabel[locale][m.seniority]}
                    </span>
                    <span className="mt-2 block text-sm leading-snug text-muted/90 md:mt-2.5">{areas}</span>
                  </span>
                  <span
                    aria-hidden
                    className="hidden justify-self-end text-brass/0 transition-all group-hover:translate-x-1 group-hover:text-brass md:block"
                  >
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
