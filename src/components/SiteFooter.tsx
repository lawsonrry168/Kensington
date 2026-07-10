"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { getLocaleFromPath, localizePath, switchLocalePath, t } from "@/lib/i18n";

export function SiteFooter() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const f = t(locale).footer;
  const n = t(locale).nav;

  const links = [
    { href: localizePath("/members", locale), label: n.members },
    { href: localizePath("/updates", locale), label: n.updates },
    { href: localizePath("/expertise", locale), label: n.expertise },
    { href: localizePath("/join", locale), label: n.join },
    { href: localizePath("/contact", locale), label: n.contact },
  ];

  return (
    <footer className="mt-auto bg-ink text-paper">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brass/50 to-transparent" />
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-20">
        <div className="md:col-span-4">
          <p className="text-[0.7rem] font-medium tracking-[0.08em] text-brass">{f.clerk}</p>
          <p className="mt-5 text-sm leading-relaxed text-paper/75">
            {f.address}
            <br />
            <span className="text-paper/45">{f.addressNote}</span>
          </p>
          <p className="mt-5 space-y-1.5 text-sm text-paper/75">
            <a href="tel:+85200000000" className="block transition-colors hover:text-brass">
              {f.phone}
            </a>
            <span className="block text-paper/45">
              {f.faxLabel} {f.fax}
            </span>
            <a href="mailto:clerk@kensingtonchambers.hk" className="block transition-colors hover:text-brass">
              {f.email}
            </a>
          </p>
        </div>

        <div className="md:col-span-3 md:col-start-6">
          <p className="text-[0.7rem] font-medium tracking-[0.08em] text-brass">{f.navigate}</p>
          <ul className="mt-5 space-y-2.5 text-sm text-paper/75">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-brass">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 md:col-start-10">
          <Logo variant="mark" inverted locale={locale} className="mb-5" />
          <p
            className={`text-xl text-paper ${locale === "zh" ? "font-serif-tc tracking-[0.2em]" : "font-display tracking-[0.18em] uppercase"}`}
          >
            {locale === "zh" ? "勤盛" : "Kensington"}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/55">{f.tagline}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-wrap items-center justify-between gap-3 py-4 text-xs text-paper/50">
          <p>{f.copyright}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href={localizePath("/disclaimer", locale)} className="hover:text-brass">
              {f.disclaimer}
            </Link>
            <Link href={localizePath("/privacy", locale)} className="hover:text-brass">
              {f.privacy}
            </Link>
            <span>
              <Link
                href={switchLocalePath(pathname, "en")}
                className={locale === "en" ? "text-paper/80" : "hover:text-brass"}
              >
                EN
              </Link>
              <span className="mx-2">|</span>
              <Link
                href={switchLocalePath(pathname, "zh")}
                className={locale === "zh" ? "text-paper/80" : "hover:text-brass"}
              >
                繁
              </Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
