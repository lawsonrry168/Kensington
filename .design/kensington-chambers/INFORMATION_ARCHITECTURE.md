# Information Architecture: 勤盛 Kensington Chambers

## Site Map

- Home `/`
- About Us `/about`
- Members `/members`
  - Member detail `/members/[slug]`
- Expertise `/expertise`
  - Expertise detail `/expertise/[slug]`
- Case Updates `/updates`
  - Update detail `/updates/[slug]`
- Join Us `/join`
  - Pupillage `/join/pupillage`
  - Tenancy `/join/tenancy`
  - Mini Pupillage `/join/mini-pupillage`
- Contact `/contact`
- Chinese mirror `/zh/*` (same structure)
- CMS Admin `/admin`
  - Updates list `/admin/updates`
  - Update edit `/admin/updates/[id]`
  - New update `/admin/updates/new`

## Navigation Model

- **Primary navigation (max 6):** About · Members · Expertise · Updates · Join Us · Contact
- **Secondary navigation:** Updates filter tabs; Join Us sub-links; Expertise Civil/Criminal groupings
- **Utility navigation:** EN | 繁 · Search (phase 1 optional) · Get in Touch (brass text link)
- **Mobile navigation:** Hamburger → full-screen or drawer with primary + utility

## Content Hierarchy

### Home
1. Brand name (勤盛 / Kensington Chambers) -- hero-level identity
2. One positioning sentence + CTA pair -- orientation
3. Full-bleed atmosphere image -- presence
4. Latest Updates (3–5) -- evidence
5. Expertise highlights -- wayfinding
6. Optional recognition quote -- social proof
7. Contact strip -- conversion

### About
1. Title + short lead
2. Narrative (勤盛 meaning, chambers ethos)
3. Facts (address, contact, Direct Access)
4. Three values aligned to DNA words

### Members list
1. Name
2. Call year / seniority
3. Primary practice areas
4. Optional portrait

### Member detail
1. Name (display type)
2. Practice tags
3. Biography
4. Related case updates
5. Clerk contact

### Expertise index
1. Section intro
2. Civil & Commercial list
3. Criminal list

### Expertise detail
1. Area description
2. Related updates
3. Related members

### Updates index
1. Title + filter tabs
2. Chronological list (type, date, title, excerpt)
3. Pagination / load more

### Update detail
1. Title + type + date
2. Body (rich text)
3. Related expertise / members
4. Back to list

### Join Us
1. Overview of paths
2. Per-path requirements, timeline, apply CTA

### Contact
1. Address, phone, fax, email, map
2. Short enquiry form

### Admin Updates
1. List with status
2. Editor fields (bilingual where applicable)
3. Publish controls

## User Flows

### Instructing solicitor finds relevant counsel
1. Lands on Home
2. Scans Latest Updates or opens Expertise
3. Opens expertise detail or member
4. Contacts via Get in Touch / clerk email

### Follow a case outcome
1. Lands on `/updates` or Home teaser
2. Filters to Cases (optional)
3. Opens detail for facts and counsel named
4. May navigate to related member

### Clerk publishes an update
1. Signs in at `/admin`
2. Creates update: type, dates, EN/ZH fields, relations
3. Saves draft or publishes
4. Public `/updates` and Home teaser refresh

## Naming Conventions

| Concept | Label in UI | Notes |
|---------|-------------|-------|
| Chambers | Kensington Chambers / 勤盛 | Never “firm” in EN primary |
| Barrister | Member / Counsel | Senior Counsel called out in list |
| Content stream | Updates / Case Updates | Prefer Updates in nav |
| Case piece | Case Update | Outcome-focused |
| News piece | News | Chambers life, rankings, events |
| Article/book | Publication | Handbooks, journals |
| Clerk | Chambers Clerk | Contact routing |

## Component Reuse Map

| Component | Used on | Behavior differences |
|-----------|---------|---------------------|
| SiteHeader / SiteFooter | All public pages | Transparent over hero on Home only |
| PageIntro | About, lists, Join, Contact | Title scale slightly smaller on subpages |
| UpdateList | Home, Updates, Expertise/Member related | Home: limit 5, no filters |
| MemberGrid | Members | Detail page uses Profile layout instead |

## Content Growth Plan

- **Updates:** primary growth surface — filters + pagination; CMS-driven
- **Members / Expertise:** slower growth — phase 1 may be file/CMS hybrid; structure supports CMS later
- **Join Us:** mostly static; rare edits

## URL Strategy

- Pattern: `/section` or `/section/[slug]`
- Dynamic segments: member slug, expertise slug, update slug (kebab-case English; ZH may share slug or use `zh` prefix path)
- Query parameters: `?type=case|news|publication` on `/updates`; `?page=n` for pagination
- Admin: `/admin/...` not linked in public footer
