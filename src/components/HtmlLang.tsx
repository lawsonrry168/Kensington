"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getLocaleFromPath } from "@/lib/i18n";

/** Keep <html lang> in sync with the active locale route. */
export function HtmlLang() {
  const pathname = usePathname();
  useEffect(() => {
    const locale = getLocaleFromPath(pathname);
    document.documentElement.lang = locale === "zh" ? "zh-HK" : "en";
  }, [pathname]);
  return null;
}
