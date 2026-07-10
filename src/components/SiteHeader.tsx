"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import {
  getLocaleFromPath,
  localizePath,
  switchLocalePath,
  t,
  type Locale,
} from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const locale: Locale = getLocaleFromPath(pathname);
  const copy = t(locale).nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [updatesOpen, setUpdatesOpen] = useState(false);
  /** Avoid scroll-dependent styles until after mount (SSR/client first paint match). */
  const [mounted, setMounted] = useState(false);

  const isHome = pathname === "/" || pathname === "/zh";
  const onDark = isHome && (!mounted || !scrolled);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setUpdatesOpen(false);
  }, [pathname]);

  const nav = [
    { href: localizePath("/about", locale), label: copy.about, match: "/about" },
    { href: localizePath("/members", locale), label: copy.members, match: "/members", emphasize: true },
    { href: localizePath("/expertise", locale), label: copy.expertise, match: "/expertise" },
    { href: localizePath("/updates", locale), label: copy.updates, match: "/updates", hasSub: true },
    { href: localizePath("/join", locale), label: copy.join, match: "/join" },
    { href: localizePath("/contact", locale), label: copy.contact, match: "/contact" },
  ];

  const updatesSubs = [
    { href: localizePath("/updates", locale), label: copy.updates },
    { href: `${localizePath("/updates", locale)}?type=case`, label: copy.cases },
    { href: `${localizePath("/updates", locale)}?type=news`, label: copy.news },
    { href: `${localizePath("/updates", locale)}?type=publication`, label: copy.publications },
  ];

  function isActive(match: string) {
    const base = pathname.replace(/^\/zh/, "") || "/";
    return base === match || base.startsWith(`${match}/`);
  }

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300"
      style={
        onDark
          ? { backgroundColor: "rgba(14,26,36,0.88)", borderColor: "transparent", color: "#F7F5F0" }
          : { backgroundColor: "rgba(247,245,240,0.96)", borderColor: "#D4CFC5", color: "#0E1A24" }
      }
    >
      <div className="container-site flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link href={localizePath("/", locale)} className="shrink-0" onClick={() => setOpen(false)}>
          <span className="hidden sm:inline-flex">
            <Logo variant="full" inverted={onDark} locale={locale} />
          </span>
          <span className="sm:hidden">
            <Logo variant="mark" inverted={onDark} locale={locale} />
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = isActive(item.match);
            if (item.hasSub) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setUpdatesOpen(true)}
                  onMouseLeave={() => setUpdatesOpen(false)}
                >
                  <Link
                    href={item.href}
                    className="group relative text-[0.8rem] tracking-wide"
                    style={{
                      color: active ? "#A68A4B" : onDark ? "rgba(247,245,240,0.85)" : "#5C6670",
                      fontWeight: item.emphasize ? 600 : 400,
                    }}
                  >
                    {item.label}
                    <span
                      className="absolute -bottom-1 left-0 h-px transition-all duration-300 group-hover:w-full"
                      style={{ width: active ? "100%" : 0, backgroundColor: "#A68A4B" }}
                    />
                  </Link>
                  {updatesOpen ? (
                    <div
                      className="absolute left-0 top-full pt-3"
                      style={{ minWidth: "11rem" }}
                    >
                      <div className="border border-rule bg-paper py-2 shadow-sm">
                        {updatesSubs.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block px-4 py-2 text-xs tracking-wide text-muted hover:bg-paper-elev hover:text-ink"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative text-[0.8rem] tracking-wide"
                style={{
                  color: active ? "#A68A4B" : onDark ? "rgba(247,245,240,0.85)" : "#5C6670",
                  fontWeight: item.emphasize ? 600 : 400,
                }}
              >
                {item.label}
                <span
                  className="absolute -bottom-1 left-0 h-px transition-all duration-300 group-hover:w-full"
                  style={{ width: active ? "100%" : 0, backgroundColor: "#A68A4B" }}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <span className="text-[0.75rem] tracking-wider" style={{ color: onDark ? "rgba(247,245,240,0.55)" : "#5C6670" }}>
            <Link
              href={switchLocalePath(pathname, "en")}
              style={{ color: locale === "en" ? (onDark ? "#F7F5F0" : "#0E1A24") : "inherit" }}
              aria-current={locale === "en" ? "page" : undefined}
            >
              EN
            </Link>
            <span className="mx-1.5">|</span>
            <Link
              href={switchLocalePath(pathname, "zh")}
              style={{ color: locale === "zh" ? (onDark ? "#F7F5F0" : "#0E1A24") : "inherit" }}
              aria-current={locale === "zh" ? "page" : undefined}
            >
              繁
            </Link>
          </span>
          <Link href={localizePath("/contact", locale)} className="text-[0.8rem] tracking-wide" style={{ color: "#A68A4B" }}>
            {copy.instruct}
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden text-sm tracking-wide"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          style={{ color: onDark ? "#F7F5F0" : "#0E1A24" }}
        >
          {open ? copy.close : copy.menu}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t lg:hidden"
          style={{
            borderColor: onDark ? "rgba(212,207,197,0.2)" : "#D4CFC5",
            backgroundColor: onDark ? "#0E1A24" : "#F7F5F0",
            color: onDark ? "#F7F5F0" : "#0E1A24",
          }}
        >
          <nav className="container-site flex flex-col gap-1 py-4" aria-label="Mobile">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="py-2 text-sm tracking-wide" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-3 border-t border-rule/40 pt-4 text-sm">
              <Link href={switchLocalePath(pathname, "en")} onClick={() => setOpen(false)}>
                EN
              </Link>
              <span>|</span>
              <Link href={switchLocalePath(pathname, "zh")} onClick={() => setOpen(false)}>
                繁
              </Link>
            </div>
            <Link
              href={localizePath("/contact", locale)}
              className="mt-2 py-2 text-sm"
              style={{ color: "#A68A4B" }}
              onClick={() => setOpen(false)}
            >
              {copy.instruct}
            </Link>
            <a href="tel:+85200000000" className="py-1 text-xs text-muted">
              +852 0000 0000
            </a>
            <a href="mailto:clerk@kensingtonchambers.hk" className="py-1 text-xs text-muted">
              clerk@kensingtonchambers.hk
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
