# Brand DNA: 勤盛 Kensington Chambers

## Positioning

| Item | Decision |
|------|----------|
| Type | Barristers’ Chambers (大律師事務所) |
| Chinese name | 勤盛 |
| English name | Kensington Chambers |
| Full Chinese | 勤盛大律師事務所 |
| Content strategy | Case outcomes (wins / rulings) as spine; mixed with News + Publications |
| Practice areas | Demo set of standard Hong Kong chambers practice areas |

## Brand line

**勤盛 Kensington — 以勤勉立信，以盛名護權。**

English tone: **Diligent advocacy. Distinguished counsel.**

## Brand personality (3 words)

1. **Measured（克制）** — Trust comes from precision and calm, not noise.
2. **Authoritative（權威）** — Courtroom language, precedent thinking, professional distance.
3. **Resolute（堅毅）** — 「勤」= sustained effort; 「盛」= earned standing, not ornament.

## Experience principles

1. **Clarity over ornament** — Hierarchy via type, whitespace, alignment; few cards, no badge stacks.
2. **Evidence over claim** — Prove strength with updates, recognition, and expertise; avoid empty slogans.
3. **Continuity of mark** — Logo line weight, proportion, and colour language carry into nav, rules, tags, and CMS UI.

## Naming system

| Use | Form |
|-----|------|
| Full | 勤盛大律師事務所 / Kensington Chambers |
| Short | 勤盛 / Kensington |
| Icon | **KK** (Kensington × 勤盛 bilingual monogram) |
| Update labels (EN) | Case Update / News / Publication |
| Update labels (ZH) | 案例更新 / 新聞 / 刊物 |

## Voice

- Chinese: written register, concise; no colloquial marketing tone.
- English: formal British legal register (Hong Kong Bar).
- Forbidden: emoji, stacked exclamation marks, unsourced “best / No.1” claims.

## Colour system — Ink & Brass

| Token | Hex | Role |
|-------|-----|------|
| `--ink` | `#0E1A24` | Primary text, nav, deep fields |
| `--ink-soft` | `#1C2B36` | Secondary dark, footer |
| `--brass` | `#A68A4B` | Sole accent: CTA underline, hover, logo detail |
| `--brass-dim` | `#7A6640` | Secondary accent / visited |
| `--paper` | `#F7F5F0` | Page ground (warm, not cream-yellow) |
| `--paper-elev` | `#FFFFFF` | Content panels, forms |
| `--rule` | `#D4CFC5` | Hairline dividers |
| `--muted` | `#5C6670` | Meta, dates, captions |

### Semantic tags

- **Case Update:** `--ink` fill + white text
- **News:** `--brass` outline + brass text
- **Publication:** `--muted` outline

**Rule:** ~90% ink / paper / rule; brass is a signature stroke only — never large gold fills.

## Typography

| Role | Family |
|------|--------|
| Display / brand | Cormorant Garamond |
| Chinese titles | Noto Serif TC |
| UI / body | Source Sans 3 + Noto Sans TC |
| Dates / figures | Source Sans 3 tabular nums |

## Form language

- Square corners or ≤2px radius (document feel).
- 1px hairlines; no heavy card shadows.
- Case list: type + date left, title + excerpt right (Simon So density).
- Motion (2–3 only): nav underline slide; hero title fade-up; case row left brass bar on hover.

## Imagery

- Real Hong Kong legal atmosphere: Central façades, corridor light, paper and pen detail.
- Forbidden: gavel/scales clipart, purple gradients, flashy portrait collages.

## Logo system overview

Fifteen independent concepts (A1–A5, B1–B5, C1–C5). See `LOGO_CONCEPTS.md`.

**Selected primary (implementation default):** **C1 Seal + Word** — Mirror Seal KK mark + Editorial wordmark for header; KK alone for favicon.

Concept boards: `public/logos/logo-series-a.png`, `logo-series-b.png`, `logo-series-c.png`.  
Lockup notes: `.design/kensington-chambers/LOGO_SELECTED.md`.  
Implemented SVG: `src/components/Logo.tsx`.

### Usage rules (locked)

- Clear space ≥ 0.5× mark height on all sides.
- Minimum digital: KK mark 24px; full lockup 120px wide.
- Allowed: ink on paper, paper on ink, brass single-colour, brass+ink on paper.
- Forbidden: skew, drop shadow, purple/gold flood fills, outline-only distortion.
- Favicon = KK only; OG image = wordmark on `--paper`.

## Demo practice areas

**Civil & Commercial:** commercial litigation; company / restructuring / insolvency; banking & finance; civil fraud, asset recovery & injunctions; arbitration; construction; land; employment; defamation; family & private client; IP; professional negligence.

**Criminal:** prosecution, defence & appeals; white-collar crime; regulatory offences & market misconduct; extradition, restraint, confiscation, forfeiture & MLA.
