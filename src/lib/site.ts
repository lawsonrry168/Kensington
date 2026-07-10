/** Site-wide constants for SEO, GEO, and NAP consistency */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://www.kensingtonchambers.hk";

export const SITE = {
  en: {
    name: "Kensington Chambers",
    legalName: "Kensington Chambers",
    shortName: "Kensington",
    tagline: "Diligent advocacy. Distinguished counsel.",
    description:
      "Kensington Chambers is a barristers’ chambers in Central, Hong Kong. Members accept instructions in civil, commercial, and criminal matters, including commercial litigation, civil fraud, arbitration, company and insolvency, and white-collar crime.",
    locale: "en_HK",
  },
  zh: {
    name: "勤盛大律師事務所",
    legalName: "勤盛大律師事務所",
    shortName: "勤盛",
    tagline: "以勤勉立信，以盛名護權。",
    description:
      "勤盛大律師事務所位於香港中環，成員承接民事、商業及刑事委聘，涵蓋商業訴訟、民事欺詐、仲裁、公司及破產，以及白領罪案等範疇。",
    locale: "zh_HK",
  },
} as const;

/** Name / Address / Phone — keep identical across footer, contact, schema */
export const NAP = {
  streetAddress: "Central, Hong Kong",
  streetAddressZh: "香港中環",
  addressLocality: "Central",
  addressRegion: "Hong Kong",
  addressCountry: "HK",
  postalCode: "",
  telephone: "+852 0000 0000",
  fax: "+852 0000 0001",
  email: "clerk@kensingtonchambers.hk",
  geo: {
    latitude: 22.2819,
    longitude: 114.1588,
  },
  openingHours: "Mo-Fr 09:00-18:00",
  areaServed: ["Hong Kong", "Hong Kong SAR"],
} as const;
