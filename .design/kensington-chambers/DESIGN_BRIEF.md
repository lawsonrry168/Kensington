# Design Brief: 勤盛 Kensington Chambers Website

## Problem

A prospective instructing solicitor or client cannot quickly judge whether this chambers is serious, current, and relevant to their matter. Static brochure sites feel interchangeable; without a living case-update stream, expertise looks claimed rather than demonstrated.

## Solution

A bilingual chambers site that leads with brand presence, then proves capability through a continuously updated Case Updates feed (outcomes, news, publications), clear members and expertise maps, and a restrained Ink & Brass visual system that feels like Hong Kong Bar — not a generic law-firm template.

## Experience Principles

1. **Clarity over ornament** -- Type, whitespace, and alignment do the work; avoid card walls and badge clusters.
2. **Evidence over claim** -- Home and Updates centre on published matters and recognition, not slogans.
3. **Continuity of mark** -- Logo line language appears in nav underlines, case tags, and admin chrome.

## Aesthetic Direction

- **Philosophy:** Ink & Brass courtroom editorial — measured authority, hairline structure, bilingual serif display.
- **Tone:** Calm, formal, resolute; professional distance without coldness.
- **Reference points:** [Parkside Chambers](https://parksidechambers.com.hk/) (mixed news/cases), [Simon So Chambers news](https://simonsochambers.com/en/news/) (case-list density), Capital Chambers holiday post (clean news detail).
- **Anti-references:** Purple SaaS gradients; cream + terracotta AI default; broadsheet dense columns; gavel/scales stock; neon dark-mode legal tech.

## Existing Patterns

Greenfield project — no prior tokens or components. All patterns originate from `BRAND_DNA.md`.

- Typography: Cormorant Garamond, Noto Serif TC, Source Sans 3, Noto Sans TC
- Colors: Ink & Brass tokens in `BRAND_DNA.md`
- Spacing: 8px base; section rhythm 64–96px desktop
- Components: none yet — inventory below is net-new

## Component Inventory

| Component | Status | Notes |
| --------- | ------ | ----- |
| SiteHeader | New | Logo lockup C1, primary nav, EN/繁, Contact |
| SiteFooter | New | Contact + quick links + language |
| HeroBrand | New | Full-bleed atmosphere; brand + one line + CTAs |
| UpdateList | New | Type tag, date, title, excerpt, Details |
| UpdateFilters | New | All / Cases / News / Publications |
| MemberGrid | New | Table-like rows, not business cards |
| ExpertiseIndex | New | Dual column Civil / Criminal |
| ContactForm | New | Name, email, message, clerk note |
| PageIntro | New | Title + short lead under header |
| CmsUpdateEditor | New | Admin CRUD for updates |

## Key Interactions

- Filter Updates by type; list reflows without full page chrome change.
- Case row hover: 2px brass bar on left edge.
- Nav active/hover: brass underline slide.
- Language toggle swaps `/` ↔ `/zh` mirror routes.
- CMS: draft → publish; public site ISR/revalidate on publish.

## Responsive Behavior

- Desktop: horizontal nav; hero brand left/centre over full-bleed image.
- Tablet: nav compresses; expertise dual column stacks.
- Mobile: hamburger drawer; update rows stack meta above title; hero CTAs full-width text links.

## Accessibility Requirements

- Body text contrast ≥ 4.5:1 on paper/ink.
- Focus visible rings (ink on paper / paper on ink).
- Filter tabs keyboard-operable with `aria-selected`.
- Form labels associated; error text announced.
- Decorative hero image `alt=""`; meaningful images described.

## Out of Scope

- Live court filing integrations
- Online fee payment / booking
- Full bilingual CMS for Members/Expertise in phase 1 (static demo data OK)
- Scholarship programme detail beyond placeholder
- Native mobile apps
