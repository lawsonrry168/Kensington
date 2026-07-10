# SEO & GEO notes

## Goals

- Rank for instructing-solicitor queries (Hong Kong barristers / 香港大律師 / practice areas).
- Be citable by AI overviews (clear FAQs, entity NAP, dated case notes).
- Keep EN and ZH as separate language versions with hreflang.

## Technical

| Item | Location |
|------|----------|
| Canonical + hreflang | `src/lib/seo.ts` → `buildPageMetadata` |
| Sitemap | `src/app/sitemap.ts` |
| Robots | `src/app/robots.ts` |
| Organization / LegalService JSON-LD | `organizationJsonLd` |
| FAQ / Article / Attorney / Service | page-level `JsonLd` |
| NAP constants | `src/lib/site.ts` |

Set `NEXT_PUBLIC_SITE_URL` in production (default `https://www.kensingtonchambers.hk`).

## Content depth

- Expertise pages: summary + body + bullets + area FAQ
- Members: short bio + long bio + Attorney schema
- About / Home / Contact: shared chambers FAQs
- Updates: structured case notes with disclaimer + internal links to expertise/members

## GEO checklist

- [x] Consistent NAP (name, address, phone, email)
- [x] FAQ answers that stand alone without the page chrome
- [x] Entity aliases (勤盛 / Kensington Chambers)
- [x] Dated articles with author = organization
- [ ] Replace demo address / phone before launch
- [ ] Add `sameAs` (LinkedIn, directories) when available
- [ ] Submit sitemap in Google Search Console / Bing
