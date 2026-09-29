# 01 — Design & Information System · Laser Experts Germany

Status: **Prototype v0.1 (pre-launch)** · Date: 2026-09-29
Implements: `md files/01_DESIGN_AND_INFORMATION_PROMPT.md`
Code: `website/` · Claims: see `03-seo-migration-and-claims.md` → Claims matrix

---

## A. Design concept name

**„Messlinie“ (measurement line)**. The site is built like a technical drawing: hairline rules, dimension ticks, index numbers, mono labels and one yellow marker. Nothing decorates without a job.

## B. Design rationale

- **Information before impression.** A German industrial buyer wants to know within seconds *what* the company does, *for which machines*, *how*, and *what happens after the enquiry*. Every section answers one of the ten buyer questions in the brief (§7), in that order.
- **Evidence over claims.** Proof strips, spec lists and case sheets use the structure *Anlage → Problem → Befund → Lösung → Ergebnis*. Unverified numbers are tagged in markup (`data-claim`) and flagged visually by `draft.css` until they are cleared.
- **Not a template.** The section rhythm deliberately breaks the "hero → 6 cards → stats → cards" pattern:
  split hero → proof strip → **problem-led service finder (tabs)** → editorial split → **typographic compatibility matrix** → dark process timeline with a drawing line → **engineering case sheet** → two-column technology comparison → enquiry with checklist.
- **Brand continuity.** Black / white / graphite with Laser Experts yellow used only for CTAs, active states, key values, ticks and progress. The official round badge is used unaltered.

## C. Sitemap

Built (✔) · planned (○) · only if real content exists (△)

```
/                                   ✔  Startseite
/dienstleistungen/                  ✔  Leistungen (hub, all 11 services with anchors)
  co2-zu-faserlaser-retrofit/       ✔
  laserquellen-reparatur/           ✔
  laserschneidkopf-reparatur/       ○
  faserlaser-upgrade/               ○
  wartung-instandhaltung/           ○  (incl. Servicevertrag)
  feldservice/                      ○  (after Germany coverage is defined)
  laser-chiller-reparatur/          ○  (F-gas certification question — see missing info)
  laser-schweissmaschinen-service/  ○
  remanufacturing/                  ○  (turbo blower, vacuum pump, adaptive optics, mirror analysis)
  ersatzteile-verbrauchsteile/      ○  (depends on EU delivery)
  gebrauchtmaschinen-beratung/      ○
/technologie/                       △  (currently a section on the homepage: #technologie)
/branchen/                          △  (no substantiated industry content yet)
/referenzen/                        ✔  (1 full case + 3 in documentation)
/wissen/                            △  (only with substantiated technical articles)
/unternehmen/                       ✔
/kontakt/                           ✔
/impressum/ /datenschutz/ /cookie-richtlinie/   ✔ (structure; legal data missing)

/en/ …                              ✔  mirror for every built German page
```

## D. Homepage wireframe (as built)

| # | Section | Answers buyer question | Pattern |
|---|---------|------------------------|---------|
| 01 | Utility bar (EuroBLECH 2026, e-mail, contact) | 9 | thin black bar |
| 02 | Header: badge + name, 5 nav items, DE/EN, CTA | — | sticky, white |
| 03 | Hero: H1 = what we do, 2 CTAs, competence ruler | 1, 2 | split: text column / photo |
| 04 | Proof strip: founded, machines, technologies, multi-brand | 6 | 4-column data row |
| 05 | Service finder: 6 problems → service, scope, link | 3, 7 | accessible vertical tabs |
| 06 | Positioning + facts table | 1, 9 | editorial split with framed photo |
| 07 | Compatibility matrix + disclaimer | 4 | typographic rows, not a logo wall |
| 08 | Process: 5 steps with drawing line | 5, 10 | dark, grid background |
| 09 | Case sheet: AMADA FO 3015 retrofit | 6 | spec-sheet card |
| 10 | CO2 vs. fibre | 4 | two-column dark comparison |
| 12 | Enquiry: headline, contacts, "what to have ready" checklist | 7, 8, 10 | split on grid paper |
| 13 | Footer: services, company, contact, legal, cookie settings | 9 | black, yellow top rule |

(Section 11 "Technical knowledge" is intentionally omitted until substantiated articles exist — no teaser cards linking to nothing.)

## E. Desktop layout direction

- 12-column thinking, max container 80rem (84rem ≥ 1440 px), fluid gutters.
- Asymmetric splits (7/5, 5/7) instead of equal cards.
- Section heads are left-aligned with a mono index ("01 — Leistungen") and an optional lead on the right.
- Hero ≥ 1024 px: solid ink text column (46 %) + photo on the right with a yellow registration line at the seam.

## F. Mobile layout direction

- Designed, not squeezed: full-bleed hero with bottom-up gradient, tabs stack above panels, spec lists collapse to label-over-value, process becomes a vertical timeline.
- Header < 480 px: badge + icon-only menu button + DE/EN (verified: no horizontal overflow at 320 px).
- Sticky thumb-zone CTA "Technische Anfrage stellen", hidden automatically while the enquiry section or footer is visible.
- Long German compounds carry `&shy;` break points in headings (Chrome on Windows does not hyphenate German automatically).

## G. Colour system

| Token | Value | Use |
|-------|-------|-----|
| `--c-signal` | `#f6b40e` | Primary CTA, active nav tick, key values, markers — **confirm against master brand file** |
| `--c-signal-strong` | `#e5a300` | CTA hover |
| `--c-ink` | `#0e0f11` | Text, dark sections |
| `--c-ink-2` | `#17191c` | Raised dark surface |
| `--c-graphite` | `#2a2d32` | Dark borders |
| `--c-steel` | `#5b6068` | Secondary text on white (≈ 6.3 : 1, AA) |
| `--c-steel-light` | `#a3a8af` | Secondary text on ink (≈ 8 : 1) |
| `--c-line` / `--c-line-dark` | `#dcdee1` / `#34373c` | Hairlines |
| `--c-paper` / `--c-paper-2` | `#ffffff` / `#f4f4f2` | Backgrounds |

Yellow is never used for body text on white (insufficient contrast); on white it appears only as a fill with ink text (≈ 10.5 : 1).

**Exception (client decision, 2026-09-29):** the homepage heading highlight (`.hl`, e.g. "Precision **laser services**") uses #FFC700 text on white as well. Contrast is ≈ 1.6 : 1, below the WCAG 2.2 AA minimum of 3 : 1 for large text — an accepted accessibility deviation. Compliant alternative if needed: `#B28B00` (3.2 : 1).

## H. Typography system

| Role | Family | Notes |
|------|--------|-------|
| Display / headings | **Archivo** (variable, OFL) | 700–750, tight tracking, industrial but not futuristic |
| Body | **Inter** (variable, OFL) | 17 px base, 1.6 line height |
| Technical labels, indices, numbers | **IBM Plex Mono** 500 (OFL) | uppercase + 0.08 em tracking for labels |

All fonts self-hosted (`assets/fonts`), `font-display: swap`, system fallbacks defined. Fluid scale `--fs-xs … --fs-hero` via `clamp()`.

## I. Spacing system

8 px base: `--s-1` 4 px … `--s-10` 128 px. Section padding `--section-y: clamp(4rem, …, 8rem)`. Radius 0–4 px (engineering, not SaaS).

## J. Components

Buttons (primary / ghost / dark / sm) · text link with yellow underline · kicker (mono index label) · tag · split hero with competence ruler · proof strip · **service finder (ARIA tabs)** · spec list (`<dl>`) · framed figure with registration corners · asset placeholder · facts table · compatibility matrix · process timeline with drawing line · **case sheet** · case card · tech comparison · checklist (numbered) · contact lines · page hero (plain / image) · breadcrumbs · service index · prose (legal, long form) · aside card (sticky) · FAQ (`<details>`) · **before/after slider** (range input) · form fields with error states · honeypot · consent panel · embed gate · mobile sticky CTA · footer.

## K. Animation list

| Motion | Where | Implementation |
|--------|-------|----------------|
| Hero image settle (scale 1.06 → 1, once) | Home hero | CSS transition, class set by JS |
| Fade-up reveal, staggered | Compat rows, process steps | `[data-reveal]` + IntersectionObserver |
| Image mask reveal | Positioning photo | `[data-reveal="mask"]` clip-path |
| Measurement line draw | Process timeline | `[data-draw-line]` → CSS `--progress` |
| Counter | Proof strip (only verified figures) | `[data-count-to]`, rAF, cancellable |
| Nav tick, CTA arrow, tab state | Global | CSS transitions |
| Before/after | Case (when photos exist) | Native range input |

`prefers-reduced-motion`: JS never sets `html.motion-ok`, so all content is visible immediately; CSS also neutralises durations. No loaders, no parallax loops, nothing animates behind text.

## L. Asset inventory (from laserxprts.com, downloaded 2026-09-29)

| Asset | Source file | Project path | Notes |
|-------|-------------|--------------|-------|
| Official badge logo 200 px | `images/laser_expert_logo.png` | `assets/logos/laser-experts-logo.png` | Round "Laser Experts · Service First" badge, saffron/white/green |
| Badge master 1020 px (1 MB) | `images/laser-expert-circle.png` | `assets/logos/laser-experts-logo-footer.png` | Too heavy for web; keep as master |
| Favicon | `images/laser_expert_logo.ico` | `assets/logos/favicon.ico` | |
| AMADA LASMAC head cutting, "Laser Experts India" label | `amada-hero/amada-cutting-head-sparks.jpg` | `assets/images/hero-laser-cutting-head.jpg` | **1024 × 682 only** |
| AMADA FO-3015NT "Retrofitted by Laser Experts India" | `amada-hero/amada-fo-3015-retrofit.jpg` | `assets/images/case-amada-fo-3015-retrofit.jpg` | Strong evidence |
| AMADA Quattro CO2→Fiber, engineer | `amada-hero/amada-quattro-engineer.jpg` | `assets/images/case-amada-quattro-engineer.jpg` | |
| AMADA Quattro + GW Laser Tech label, 2 engineers | `amada-hero/amada-quattro-team.jpg` | `assets/images/case-amada-quattro-team.jpg` | Confirms GW source |
| Workshop team photo with Quattro | `amada-hero/amada-quattro-full-team.jpg` | `assets/images/case-amada-quattro-full-team.jpg` | Company page hero |
| Engineer at Tanaka TF6000 LMZ | `2017 home.jpg` | `assets/images/company-service-engineer.jpg` | 1600 × 1201 |
| Second 2017 photo | `2017 home2.jpg` | `assets/images/company-workshop.jpg` | not yet used |
| Service imagery (source, upgrade, CO2/fibre, maintenance, consultation, remanufacturing, turbo blower, FANUC pump, mirror, adaptive optics) | `*.webp` | `assets/images/service-*.webp` | for upcoming detail pages |
| Source brand images (IPG, MAX, Raycus) | `laser-expert-*.png` | `assets/images/source-*.png` | third-party marks — use only as compatibility info |
| Gallery (39 files) | `images/gallery/*` | `assets/images/gallery/*` | **12 byte-identical duplicates** (gal1=ls4, gal3=r10, gal4=r8 …); gal2 = 6.8 MB |
| Videos (not downloaded) | `video/30 SEC VIDEO.mp4`, `AMC.mp4`, `Laser head service.mp4`, `max-20kw-linkedin.mp4`, `raycus-6kw-linkedin.mp4`, `retrofit/*.mp4` | — | Candidates for case studies (poster stills needed) |
| Catalogue PDF | `images/CATALAUGE.pdf` | — | Not reviewed; English/India content |

## M. Asset → section mapping

| Section | Asset |
|---------|-------|
| Home hero | hero-laser-cutting-head.jpg |
| Home positioning | company-service-engineer.jpg |
| Home case / Referenz 01 / Retrofit reference | case-amada-fo-3015-retrofit.jpg |
| Retrofit page hero | case-amada-quattro-engineer.jpg |
| Referenz 02 card | case-amada-quattro-team.jpg |
| Company page hero | case-amada-quattro-full-team.jpg |
| Referenz 03/04, before/after | **placeholders** (stills from existing videos needed) |

## N. Content hierarchy (per page)

1. H1 = page topic in plain German (service + object)
2. Lead = problem the page solves
3. Primary CTA (one), secondary CTA (optional)
4. Technical content: symptoms → approach → scope → supported systems → safety/compliance
5. Proof (reference, documented repair)
6. FAQ only where genuinely useful
7. Related services (internal links with descriptive anchors)

## O. Language strategy

- German (`de-DE`) is the default at `/`, English at `/en/` with **localized slugs** (`/dienstleistungen/` ↔ `/en/services/`).
- Formal "Sie", German engineering terminology (Laserschneidanlage, Laserquelle, Schneidkopf, Befund, Instandsetzung, Retrofit, Abnahme).
- English uses British spelling ("fibre", "modernise") for the European audience; slugs keep "fiber" to match international search usage.
- Every UI string written by JS lives in `js/language.js` (`de`, `en`); consent texts in `js/consent.js`. A new locale = new folder + new dictionary key; no component changes.
- Language switch = plain links to the counterpart URL (no JS, no cookies, no IP redirects).
- German copy was written natively, not translated — **still requires review by a German-speaking technician** before launch.

## P. Trust & credibility strategy

- Real photos with visible "Retrofitted by Laser Experts" labels instead of stock imagery.
- Spec-sheet references with explicit "values published only when measured and approved".
- Compatibility disclaimer on every brand listing (no OEM authorisation implied).
- Honest "when we advise against a retrofit" section; laser safety & CE conformity addressed on the retrofit page.
- Transparent Germany section on the company page (contact person, on-site coverage, workshop logistics) — to be filled with real data.
- EuroBLECH 2026 presence as a concrete German touchpoint (verify).

## Q. Missing assets

1. **Vector logo (SVG)** and a horizontal/wordmark version. The reference mockups (`Reference/R!.png`, `r2.png`) show a black/yellow "LASER EXPERTS · Service · Retrofit · Engineering" wordmark that **does not exist on the live site** — confirm whether it is an approved brand asset.
2. Decision on the badge's national colours for the German market (brand decision — not changed here).
3. Hero photo ≥ 2400 px wide (current 1024 px looks soft on large screens).
4. Before/after photo pairs (same angle) for retrofit references.
5. Stills or short clips for the MAX 20 kW and Raycus 6 kW repairs.
6. Open Graph image `assets/images/og/og-default.jpg` (1200 × 630).
7. Portrait of the German contact person.
8. Workshop / test-bench photos (laser power measurement) to support the "Prüfprotokoll" claim.

## R. Missing information

- Legal entity operating the German site, address, representative, register, VAT ID (Impressum).
- Who handles German enquiries, in which language, from where (privacy notice, third-country transfer).
- On-site service coverage in Germany; travel model; response expectations.
- Where German laser sources are repaired; shipping, customs, ATA carnet/export procedures.
- Refrigerant work on chillers: is personnel certified under the EU F-gas rules? (otherwise exclude from DE offer)
- CE / substantial-modification handling for retrofits: who performs the risk assessment?
- EU delivery of spare parts from shop.laserxprts.com.
- Warranty terms offered to German customers.
- Customer approvals for naming references.
- Production domain (`TARGET-DOMAIN.de` placeholder).

## S. Claims requiring verification

See the full matrix (C01–C35) in `03-seo-migration-and-claims.md`. All are tagged `data-claim="C##"` in the HTML.

## T. Design QA checklist

- [x] Recognisably Laser Experts (badge, black/yellow team colours, real photos)
- [x] Avoids the generic hero-cards-stats-cards pattern
- [x] One H1 per page, logical heading order (automated check)
- [x] No horizontal overflow at 320 / 375 / 390 / 430 / 768 / 1024 / 1440 / 1920 px (automated check, all 21 pages)
- [x] Keyboard: skip link, visible focus, tabs with arrow/Home/End, Escape closes menu, focus returns
- [x] Reduced motion respected
- [x] Colour never the only carrier of meaning (errors have icon + text)
- [ ] Native German review of all copy
- [ ] Brand yellow confirmed against master file
- [ ] Real legal data in Impressum/Datenschutz
- [ ] All `data-claim` items verified or removed; `draft.css` removed
- [ ] Visual review on real devices (iOS Safari, Android Chrome)
