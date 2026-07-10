import type { Metadata } from "next";
import { SITE, SITE_URL, NAP } from "./site";
import type { Locale } from "./i18n";
import { localizePath } from "./i18n";

type PageMetaInput = {
  locale: Locale;
  /** Path without locale prefix, e.g. "/about" or "/" */
  path: string;
  title: string;
  description: string;
  /** Absolute title (no template suffix) */
  absoluteTitle?: boolean;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
};

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
  ogType = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: PageMetaInput): Metadata {
  const brand = SITE[locale].name;
  const canonicalPath = localizePath(path, locale);
  const canonical = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;
  const enPath = localizePath(path, "en");
  const zhPath = localizePath(path, "zh");
  const enUrl = `${SITE_URL}${enPath === "/" ? "" : enPath}`;
  const zhUrl = `${SITE_URL}${zhPath === "/" ? "" : zhPath}`;

  const fullTitle = absoluteTitle ? title : title;

  return {
    title: absoluteTitle ? { absolute: fullTitle } : fullTitle,
    description,
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        "zh-HK": zhUrl,
        "zh-Hant": zhUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      type: ogType,
      locale: SITE[locale].locale,
      alternateLocale: locale === "en" ? ["zh_HK"] : ["en_HK"],
      url: canonical,
      siteName: brand,
      title: absoluteTitle ? title : `${title} | ${brand}`,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${brand}`,
      description,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export function organizationJsonLd(locale: Locale) {
  const s = SITE[locale];
  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "Organization"],
    "@id": `${SITE_URL}/#organization`,
    name: s.name,
    alternateName: locale === "zh" ? ["勤盛", "Kensington Chambers"] : ["Kensington", "勤盛大律師事務所"],
    legalName: s.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/logos/c5/icon-on-ink.png`,
    image: `${SITE_URL}/logos/c5/icon-on-ink.png`,
    description: s.description,
    email: NAP.email,
    telephone: NAP.telephone,
    faxNumber: NAP.fax,
    address: {
      "@type": "PostalAddress",
      streetAddress: locale === "zh" ? NAP.streetAddressZh : NAP.streetAddress,
      addressLocality: NAP.addressLocality,
      addressRegion: NAP.addressRegion,
      addressCountry: NAP.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: NAP.geo.latitude,
      longitude: NAP.geo.longitude,
    },
    areaServed: NAP.areaServed.map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    knowsAbout: [
      "Barristers",
      "Hong Kong Bar",
      "Commercial litigation",
      "Civil fraud",
      "Arbitration",
      "White-collar crime",
      "Company and insolvency",
    ],
    sameAs: [],
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE[locale].name,
    description: SITE[locale].description,
    inLanguage: locale === "zh" ? ["zh-HK", "zh-Hant"] : ["en"],
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
  locale: Locale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${localizePath(item.path, locale) === "/" ? "" : localizePath(item.path, locale)}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function attorneyJsonLd(input: {
  locale: Locale;
  name: string;
  urlPath: string;
  description: string;
  jobTitle: string;
  callYear: number;
  knowsAbout: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Attorney",
    name: input.name,
    url: `${SITE_URL}${localizePath(input.urlPath, input.locale)}`,
    description: input.description,
    jobTitle: input.jobTitle,
    worksFor: { "@id": `${SITE_URL}/#organization` },
    knowsAbout: input.knowsAbout,
    address: {
      "@type": "PostalAddress",
      addressLocality: NAP.addressLocality,
      addressRegion: NAP.addressRegion,
      addressCountry: NAP.addressCountry,
    },
  };
}

export function articleJsonLd(input: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified || input.datePublished,
    inLanguage: input.locale === "zh" ? "zh-HK" : "en",
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}${localizePath(input.path, input.locale)}`,
  };
}

export function serviceJsonLd(input: {
  locale: Locale;
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: `${SITE_URL}${localizePath(input.path, input.locale)}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: NAP.areaServed.map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    serviceType: "Legal service",
  };
}
