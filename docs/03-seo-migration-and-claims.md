# 03 — Master Revamp: SEO · Migration · Claims · Laser Experts Germany

Status: **Prototype v0.1 (pre-launch)** · Date: 2026-09-29
Implements: `md files/03_MASTER_REVAMP_SEO_PROMPT.md`
Source audited: https://www.laserxprts.com (23 pages crawled 2026-09-29)

---

## A. Executive summary

- The current site is an **India-positioned, English site** with JS-based language switching on the same URL, no canonicals (22 of 23 pages), no hreflang, weak/duplicate H1s and many unverifiable superlatives ("India's #1", "Official AMADA retrofit", "Authorized IPG diagnostics").
- The Germany prototype rebuilds the presentation around **German B2B decision logic** (problem → service → scope → systems → process → proof → enquiry) with native German copy, localized URLs, reciprocal hreflang, self-canonicals and a factual schema set.
- The strongest real evidence is photographic: machines labelled **"Retrofitted by Laser Experts India"** (AMADA FO-3015NT, AMADA Quattro) and a visible **GW Laser Tech** source label. These carry the reference section.
- Every numeric or superlative claim is tagged in the HTML (`data-claim`) and listed below. **Nothing should be published until it is verified.**
- **Blocking before launch:** legal entity & Impressum, Germany service model, form backend + privacy notice (incl. third-country transfer), native German review, claim verification, competitor/keyword research (§G, §L — not yet performed).

## B. Current-site audit

| Current URL | Title (abridged) | H1 | Issues |
|-------------|------------------|----|--------|
| index.html | Laser Cutting Machine Service & Repair India | PRECISION LASER SOLUTIONS | H1 generic; "India's #1"; rating/stat claims; EuroBLECH popup; hero video autoplay |
| aboutus.html | About Us – Laser Services & Automation | LASER CUTTING MACHINES | H1 unrelated to page |
| gallery.html | Laser Services & Machine Spares Gallery | Laser Experts India Projects Gallery | 12 duplicate images, 6.8 MB file |
| careers.html | Careers & Job Opportunities | JOIN OUR ENGINEERING TEAM | only page with canonical (non-www → inconsistent) |
| contactus.html | Contact Us – Service, Sales & Support | CONTACT US | Indian branches only |
| fieldservice.html | Laser Cutting Machine Service & Field Support | FIELD SERVICE | "zero downtime" claim |
| amada-co2-to-fiber-laser-retrofit.html | AMADA FO 3015 … Retrofit | AMADA FO 3015 \| FOM2 … RETROFIT | meta says "**Official** AMADA retrofit"; 3×/70 % claims |
| fiber-laser-upgrade.html | Fiber Laser Source & Power Upgrade India | FIBER LASER SOURCE & POWER UPGRADE | power range claims |
| laser-cutting-head-repair.html | Laser Head Repair Service India | LASER CUTTING HEAD REPAIR SERVICE | brand list in title |
| periodic-maintenance.html | Periodic Maintenance & Preventive Care | PERIODIC MAINTENANCE & PREVENTIVE CARE | "up to 70 %" cost claim |
| pre-purchase-consultation.html | Pre-Purchase Inspection & Consultation | PRE-PURCHASE CONSULTATION & USED MACHINE AUDIT | "50-point audit" |
| fiber-laser-source-repair.html | Fiber Laser Source Repair India \| IPG, Raycus, MAX, JPT | FIBER LASER SOURCE | "Certified diagnostics" |
| ipg-repair.html | IPG Fiber Laser Source Repair | **WHAT WE DOING** | ungrammatical, duplicate H1; "Authorized" in meta |
| max-repair.html | MAX Fiber Laser Source Repair | **WHAT WE DOING** | duplicate H1; "Certified" |
| raycus-repair.html | Raycus Fiber Laser Source Repair | RAYCUS | thin H1 |
| remanufacturing.html | CO₂ to Fiber Laser Retrofit & Remanufacturing | REMANUFACTURING | competes with retrofit page for same intent |
| adaptive-optics.html | Adaptive Optics Repair & Reconditioning | ADAPTIVE OPTICS | |
| fanuc-vacuum.html | Fanuc Vacuum Pump Service & Repair | FANUC VACUUM PUMP | |
| oem.html | OEM Mirror Failure Analysis | INTERNAL AND OEM | unclear H1 |
| turbo-blower.html | Laser Turbo Blower Maintenance & Rebuilding | TURBO BLOWER | |
| amc-annual-maintenance-contract.html | Laser Machine AMC India | ANNUAL MAINTENANCE CONTRACTS (AMC) | "98 % repeat", "4000+ pan-India" |
| laser-welding-service.html | Handheld Fiber Laser Welding Machine Repair India | HANDHELD LASER WELDING REPAIR | |
| laser-chiller-repair.html | Industrial Laser Chiller Service & Repair India | INDUSTRIAL LASER CHILLER REPAIR | refrigerant work (EU F-gas relevance) |

## C. Current SEO audit — key findings

1. **No canonical** on 22/23 pages; careers canonical points to `https://laserxprts.com/` (non-www) while the site runs on `www.` → host inconsistency.
2. **No hreflang**; languages switched client-side via `data-lang` on the same URL → other languages are not indexable.
3. **India-specific signals** in every title ("India", "LEI"), H1s, addresses, +91 phones, "pan-India" delivery → no German relevance.
4. **Weak H1s** (generic, duplicated, ungrammatical).
5. **Keyword cannibalisation**: retrofit intent on `amada-…-retrofit.html` and `remanufacturing.html`.
6. **Performance**: autoplay hero video, Bootstrap + plugin stack, 1 MB logo, 6.8 MB gallery image, inline styles.
7. **Trust**: 4.9/4.98 ratings without source, "honorable awards" without names, stock avatar for testimonials.

## D. Existing content inventory

Services: field service · CO2 & fibre maintenance · CO2→fibre retrofit (AMADA FO/LC/HV/Pulsar, TRUMPF TruLaser/Trumatic, Bystronic Bysprint/Byspeed, BLM/Adige, LVD Impuls/Sirius) · fibre source repair (IPG, MAX, Raycus, JPT, GW) · source power upgrade (1–3 kW → 6/12/20/30 kW) · cutting head repair (Precitec, Raytools, Ospri, Bodor, HSG, Bystronic, BOCI) · periodic maintenance · AMC · pre-purchase audit · remanufacturing (turbo blower, FANUC vacuum pump, adaptive optics, OEM mirror analysis) · chiller repair (S&A, Hanli, Tongfei) · handheld laser welding (1–3 kW) · spares shop (shop.laserxprts.com).
Company: founded 2017 in Hosur; timeline (1,000+ → 3,000+ → 4,000+ machines; UAE expansion; Zuesskill Forge Foundation); leadership (2 names); network (Laser Experts UAE, Falcon Trading LLC, Zuesskill).
Evidence: 3 testimonials (India), retrofit videos (7), MAX 20 kW and Raycus 6 kW repair videos, gallery.
Germany: **EuroBLECH 2026, Hannover, 20–23 Oct, Hall 12, Stand 26** (popup on homepage).

## E. Existing asset inventory

See `01-design-system.md` §L (logos, 10 key photos, 39 gallery files incl. 12 duplicates, 10 videos, catalogue PDF).

## F. Claims verification matrix

Type: **Q** quantitative · **S** superlative · **A** authorisation/relationship · **P** process promise · **F** fact.
Status: all **unverified** as of 2026-09-29. "Tag" = present in the prototype HTML as `data-claim`.

| ID | Claim | Current source | Type | Evidence required | German-site action | Tag |
|----|-------|----------------|------|-------------------|--------------------|-----|
| C01 | 4,000+ machines serviced ("reviewed" on home) | index, about, AMC | Q | Service records/job list; define "serviced" | Keep only if substantiated; wording "betreute Maschinen" | ✔ |
| C02 | 40+ years combined CNC experience | index, about | Q | Team CVs | Keep as "Team, kumuliert" only if proven | ✔ |
| C03 | 10+ years CO2 & fibre experience | index | Q | conflicts with founding 2017 → clarify (pre-2017 employment?) | Omit until clarified | – |
| C04 | 24/7 support | index hero | P | Staffed rota, Germany time zone, language | Omitted | – |
| C05 | 98 % repeat customers | AMC meta | Q | CRM data, method | Omitted | – |
| C06 | 100+ field engineers (60+ in brief) | about timeline | Q | Payroll/HR count; figures conflict | Omitted | – |
| C07 | 3× faster cutting, 65–70 % energy savings after retrofit | home, retrofit | Q | Before/after measurements per case, method | Home: shown as "up to 3× / around 65 %", tagged (requested by client); retrofit page: "values verified before publication" | ✔ |
| C08 | 2.5× higher uptime | reference mockup only | Q | None known | Omitted | – |
| C09 | 4,500+ industrial clients | index, about | Q | Customer list | Omitted | – |
| C10 | 4.9 / 4.98 rating, "3K reviews", "industry rating" | index | Q | Named, verifiable review source | Omitted; no rating schema | – |
| C11 | "India's #1", "India's first CO2 service provider", "India's best" | index, footer | S | Independent proof | Never on DE site | – |
| C12 | "OEM-quality" service/spares | many pages | S | Definition + evidence | Omitted | – |
| C13 | "Authorized"/"Certified" diagnostics for IPG/MAX/Raycus | source pages meta | A | Written OEM authorisation | Explicit **non-authorisation disclaimer** used instead | – |
| C14 | Founded 2017 | about | F | Company registration | Keep after verification | ✔ |
| C15 | EuroBLECH 2026, Hannover, Hall 12, Stand 26 | home popup | F | Exhibitor listing / contract | Popup only (top bar removed); remove after 23 Oct 2026. Popup uses the official EuroBLECH logo (`assets/logos/euroblech.png`, low-res, from client screenshot) and artwork cropped from a EuroBLECH visual (`assets/images/euroblech-art.jpg`) — confirm exhibitor usage rights and get the logo file from the exhibitor media kit | ✔ |
| C16 | 2-year LEI source warranty | retrofit page | P | Warranty terms for DE customers | FAQ says "defined in quote" | ✔ |
| C17 | Response within 2 hours, certified engineer assigned | process section | P | SLA | Omitted | – |
| C18 | Supported brands/platforms lists | several | A/F | Per brand: job evidence (photos, invoices) | Shown with disclaimer; remove any brand without evidence | ✔ |
| C19 | In-house repair lab & FANUC rigs | retrofit | F | Photos of lab/test rigs | Omitted until photographed | – |
| C20 | 10+ year lifespan after retrofit | retrofit | Q | — | Omitted | – |
| C21 | 24–48 h pan-India spares delivery | index | P | India only | Not transferable | – |
| C22 | "**Official** AMADA retrofit" | retrofit meta | A | AMADA agreement | **High legal risk** — never use | – |
| C23 | Locations/coverage (India, UAE, Germany service) | about, contact | F | Entities, addresses, DE service model | Shown as "in Klärung" | ✔ |
| C24 | Written findings / service report / test protocol | process copy | P | Sample report | Confirm the team delivers this consistently | – |
| C25 | Power upgrades 1–3 kW → 6/12/20/30 kW | upgrade page | F | Completed upgrade examples | Generic wording, tagged | ✔ |
| C26 | 50-point pre-purchase audit | consultation | F | Checklist document | Omitted until checklist is provided | – |
| C27 | German as project language | new | F | German-speaking staff | Tagged — **must be true** or removed | ✔ |
| C28 | business@laserxprts.com is the right inbox for DE enquiries | decoded from site | F | Company confirmation | Tagged | ✔ |
| C29 | Chiller refrigerant work by certified personnel | new wording | A | EU F-gas certificates | Tagged; otherwise exclude refrigerant work | ✔ |
| C30 | Spare-part delivery to Germany | new | P | Shipping/customs setup | Tagged | ✔ |
| C31 | Substantial-modification / CE assessment handled with expert | new wording | P | Named partner/process | Tagged | ✔ |
| C32 | Original machine functions preserved after retrofit | retrofit | P | Per control type | Conditional FAQ, tagged | ✔ |
| C33 | MAX 20 kW / Raycus 6 kW repairs documented | video file names | F | Videos + job records | Tagged | ✔ |
| C34 | Repair location & logistics for DE | new | P | Process | Tagged | ✔ |
| C35 | Timeline milestones (1,000+/3,000+/4,000+) | about | Q | Dates + records | Omitted | – |

## G. German market benchmark — **not yet performed**

Live competitor research was not carried out in this first iteration. Next step (browse at execution time, do not copy wording or design):

- TRUMPF Deutschland (Service, Ersatzteile, Retrofit/Upgrade), Bystronic Deutschland, BLM GROUP Deutschland
- ≥ 3 independent German/European laser service or retrofit specialists
- Google Search Central: internationale/mehrsprachige Websites, hreflang, title links
- Compare: navigation, service/product separation, terminology, case studies, downloads, local contact strategy, CTA wording, mobile UX.

## H. German UX & content principles (applied)

Formal "Sie" · verbs in CTAs ("Technische Anfrage stellen", "Machbarkeit prüfen lassen", "Fehlerbild schildern") · problem-first service descriptions · explicit "what happens after your enquiry" · honesty sections (when a retrofit is not advisable, warranty impact of third-party repair) · safety/compliance addressed (1 µm wavelength, substantial modification) · no superlatives.

## I. Final sitemap

See `01-design-system.md` §C.

## J. URL structure

```
https://TARGET-DOMAIN.de/                                   de-DE
https://TARGET-DOMAIN.de/dienstleistungen/<leistung>/        de-DE
https://TARGET-DOMAIN.de/referenzen/#<fall>  → later /referenzen/<fall>/
https://TARGET-DOMAIN.de/en/                                 en
https://TARGET-DOMAIN.de/en/services/<service>/              en
```
Lower-case, hyphenated, ASCII (`schweiss` not `schweiß`), trailing slash, no query-string language switching, one canonical per language.

## K. Page-by-page migration map

The German site is a **new localized launch**, not a migration of the Indian domain — it does not inherit laserxprts.com's history. Map below = content source → new destination.

| Current (laserxprts.com) | New DE | New EN | Status |
|--------------------------|--------|--------|--------|
| index.html | `/` | `/en/` | ✔ |
| fieldservice.html | `/dienstleistungen/feldservice/` (now `#feldservice`) | `/en/services/field-service/` | ○ |
| fiber-laser-source-repair.html + ipg/max/raycus-repair.html | `/dienstleistungen/laserquellen-reparatur/` (brands as sections) | `/en/services/laser-source-repair/` | ✔ |
| fiber-laser-upgrade.html | `/dienstleistungen/faserlaser-upgrade/` | `/en/services/fiber-laser-upgrade/` | ○ |
| amada-co2-to-fiber-laser-retrofit.html | `/dienstleistungen/co2-zu-faserlaser-retrofit/` | `/en/services/co2-to-fiber-laser-retrofit/` | ✔ |
| laser-cutting-head-repair.html | `/dienstleistungen/laserschneidkopf-reparatur/` | `/en/services/cutting-head-repair/` | ○ |
| periodic-maintenance.html + amc-annual-maintenance-contract.html | `/dienstleistungen/wartung-instandhaltung/` (Servicevertrag as section) | `/en/services/maintenance/` | ○ |
| laser-chiller-repair.html | `/dienstleistungen/laser-chiller-reparatur/` | `/en/services/laser-chiller-repair/` | ○ (C29) |
| laser-welding-service.html | `/dienstleistungen/laser-schweissmaschinen-service/` | `/en/services/laser-welding-machine-service/` | ○ |
| remanufacturing.html + turbo-blower / fanuc-vacuum / adaptive-optics / oem | `/dienstleistungen/remanufacturing/` (4 sections) | `/en/services/remanufacturing/` | ○ |
| pre-purchase-consultation.html | `/dienstleistungen/gebrauchtmaschinen-beratung/` | `/en/services/pre-purchase-consultation/` | ○ |
| gallery.html | `/referenzen/` | `/en/references/` | ✔ |
| aboutus.html | `/unternehmen/` | `/en/company/` | ✔ |
| contactus.html | `/kontakt/` | `/en/contact/` | ✔ |
| careers.html | — (only if hiring in DE) | — | – |
| shop.laserxprts.com | external link from `#ersatzteile` | same | ✔ |

## L. Keyword clusters (seed terms — **volumes not measured**)

Validate each with a current dataset (Google Ads Keyword Planner, Sistrix, Ahrefs) and SERP review before finalising.

| Cluster | Seed terms (DE) |
|---------|-----------------|
| Service (generic) | Laserschneidanlage Service · Lasermaschinen Service · technischer Kundendienst Laserschneidmaschine · Laserservice Deutschland |
| Repair – source | Faserlaser Reparatur · Laserquelle Reparatur · IPG Laserquelle Reparatur · Raycus Reparatur |
| Repair – head | Laserschneidkopf Reparatur · Schneidkopf Service · Precitec Schneidkopf Reparatur |
| Retrofit | CO2 Laser Retrofit · CO2 auf Faserlaser umrüsten · Lasermaschine Retrofit · Lasermaschine modernisieren |
| Upgrade | Faserlaser Leistung erhöhen · Laserquelle Upgrade |
| Maintenance | Laserschneidanlage Wartung · Laserschneidanlage Instandhaltung · Wartungsvertrag Laserschneidanlage |
| Parts | Laser Ersatzteile · Laser Verbrauchsteile · Schutzglas Laserschneidkopf |
| Chiller | Laser Chiller Reparatur · Kühlgerät Laser Störung |
| Research | CO2 vs Faserlaser · Retrofit oder Neumaschine · Lebensdauer Laserschneidanlage |
| Brand/machine | AMADA FO 3015 Retrofit · TRUMPF TruLaser Retrofit (only with evidence, no implied affiliation) |

## M. Page-to-keyword mapping

| Page | Primary intent | Primary term | Secondary | Stage | CTA | Depth | Internal links to |
|------|----------------|--------------|-----------|-------|-----|-------|-------------------|
| `/` | Navigational/commercial | Laserschneidanlage Service | Reparatur, Retrofit | all | Technische Anfrage | overview | all services, Referenzen |
| `/dienstleistungen/` | Commercial | Leistungen Laserschneidanlage | Wartung, Reparatur | consideration | Anfrage | index | every service |
| `/…/co2-zu-faserlaser-retrofit/` | Commercial | CO2 auf Faserlaser umrüsten | CO2 Laser Retrofit, Lasermaschine modernisieren | consideration/decision | Machbarkeit prüfen | deep | Referenz AMADA, Laserquellen, Upgrade |
| `/…/laserquellen-reparatur/` | Transactional | Faserlaser Reparatur | Laserquelle Reparatur, IPG/Raycus/MAX | decision | Fehlerbild schildern | deep | Schneidkopf, Chiller, Upgrade |
| `/referenzen/` | Proof | Referenzen Laser Retrofit | — | decision | Anfrage | medium | Retrofit, Laserquellen |
| `/unternehmen/` | Trust | Laser Experts | — | decision | Anfrage | medium | Kontakt |
| `/kontakt/` | Transactional | Kontakt Laser Experts | Serviceanfrage | decision | Anfrage senden | form | — |

## N. Title / H1 / meta framework

- Title: `[Primärer Suchintent – natürlich formuliert] | Laser Experts`, ≤ 60 characters, unique (checked by `qa.mjs`).
- H1: page topic in full words, matches title intent, no brand stuffing.
- Meta description: 120–160 characters, service + scope + differentiator, no superlatives.
- EN mirrors intent, not word order.

## O. Internal linking strategy

Implemented chains: *Laserquellen-Reparatur → Schneidkopf / Chiller / Upgrade → Kontakt* · *Retrofit → Referenz AMADA → Laserquellen / Upgrade → Kontakt* · *Home finder → every service* · *Compatibility matrix → matching service*. Anchors are descriptive ("Details zur Laserquellen-Reparatur"), never "hier klicken".

## P. Hreflang strategy

Each page lists `de-DE`, `en` and `x-default` (→ German) in the `<head>` **and** in `sitemap.xml`; every set includes the page itself and is reciprocal (verified automatically). No IP or Accept-Language redirects.

## Q. Canonical strategy

Every page self-canonicalises to its own absolute URL (trailing slash, final host). German pages never canonicalise to English equivalents. Legal pages: `noindex, follow` with self-canonical.

## R. Sitemap / robots strategy

`sitemap.xml` lists only the 14 canonical, indexable URLs with hreflang annotations (checked against the pages). `robots.txt` allows everything except `/tools/` and references the sitemap. Submission helps discovery; it does not guarantee indexing.

## S. Structured data strategy

See `02-engineering.md` §10. No LocalBusiness until a real German location exists; no rating/review markup.

## T. Case-study strategy

Template (as implemented on `/referenzen/#amada-fo-3015`): Anlage/Modell · Kunde (with approval) · Problem · Befund · Lösung · Ergebnis (measured only) · photos (before/after same angle) · related service · CTA.
Pipeline: (1) AMADA FO 3015 — needs measurements + customer approval; (2) AMADA Quattro — needs full write-up; (3) MAX 20 kW and (4) Raycus 6 kW — stills from existing videos + findings. Promote each to its own URL (`/referenzen/<fall>/`) once complete.

## U. Technical-content strategy

Publish only what the team can substantiate. Candidate articles, in priority order:
1. „CO2 oder Faserlaser: Wann lohnt sich ein Retrofit?“ (supports retrofit page)
2. „Laserquelle reparieren oder ersetzen?“
3. „Rückreflexion und Kondensation: häufige Ursachen für Faserlaser-Ausfälle“
4. „Schutzglas und Optik am Schneidkopf richtig warten“
5. „Wartungsintervalle für Laserschneidanlagen“
Each article: author (named technician), date, sources, internal link to the matching service.

## V. Cookie / privacy / security requirements

- Current build: no cookies, no trackers, self-hosted fonts, no third-party requests → no consent banner required today (TDDDG § 25 exception for the stored choice only).
- Before launch: controller identity, form processor, retention, **third-country transfer** (if enquiries are handled in India/UAE: SCCs + transfer impact assessment), Art. 27 GDPR EU representative if no EU establishment.
- Legal references to validate at launch: DDG § 5 (Impressum), TDDDG § 25, GDPR Art. 13, BFSG applicability.
- **BFSG:** applies to specified products/services for consumers; a pure B2B service website is likely out of scope, and micro-enterprises are exempt for services — **perform and document an applicability assessment**, keep WCAG 2.2 AA as the engineering baseline regardless.
- Security: see `02-engineering.md` §11 and §16.

## W. Accessibility requirements

WCAG 2.2 AA baseline — implemented items in `02-engineering.md` §8. Pending: axe scan, NVDA/VoiceOver test, 200 % zoom test, real-device test.

## X. Performance requirements

Targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (targets, not guarantees). Implemented: no frameworks, ~20 KB JS (unminified), self-hosted WOFF2 with preload, hero preloaded with `fetchpriority="high"`, all other images lazy with intrinsic dimensions, no video in hero. Pending: WebP/AVIF conversion + responsive `srcset`, CSS concatenation/minification, measurement on the live host.

## Y. Redirect plan

- New .de domain → **no redirects required** from laserxprts.com; link from the international site to the German site (and back via footer "Laser Experts International").
- If the German site is later placed on a domain that previously served the old `.html` pages, use the commented 1:1 rules in `.htaccess` (map from §K) — no mass redirect to the homepage, no chains.
- After launch: monitor Search Console (coverage, hreflang errors, queries).

## Z. Launch QA checklist

- [ ] Domain replaced everywhere (`TARGET-DOMAIN.de`)
- [ ] `node tools/qa.mjs` → 0 errors
- [ ] All `data-claim` items verified or removed; `draft.css` link removed
- [ ] Legal pages complete, reviewed; no `.todo` markers left (`grep -r 'class="todo"'`)
- [ ] Native German review of all copy
- [ ] Form endpoint live; test submission received; CSP updated for its origin only
- [ ] Security headers verified on the live host; HSTS staged
- [ ] Images optimised; hero ≥ 2400 px; OG image present
- [ ] Lighthouse mobile ≥ targets; axe 0 critical issues
- [ ] Search Console property, sitemap submitted, hreflang report clean
- [ ] EuroBLECH notice removed after 23 Oct 2026

### Quality gate (§29) — current answers

| Area | Question | Answer |
|------|----------|--------|
| Design | Recognisably Laser Experts / distinctive / not generic / info-first | Yes |
| German market | Natural wording, correct terms, clear CTAs | Yes, pending native review |
| Trust | Claims verified / legal entity real | **No** — blocking |
| SEO | Intents mapped, unique titles, sensible URLs, reciprocal hreflang, canonicals, sitemap | Yes |
| SEO | Keyword research with data, competitor benchmark | **No** — next step |
| Security/Privacy | No secrets, no optional cookies, headers planned, form protected | Yes (backend pending) |
| Security/Privacy | Privacy notice reflects actual processing | **No** — needs company decisions |
| Performance | Hero fast, animations light, reduced motion, stable layout | Yes; images still to optimise |


---

## v0.2 update (2026-09-29): full page set of laserxprts.com rebuilt

### Page coverage — old site → new site

Every page reachable from the old navigation (and its footer) now exists in DE and EN:

| Old menu / page | New DE | New EN |
|-----------------|--------|--------|
| Home | `/` | `/en/` |
| About LEI → About | `/unternehmen/` | `/en/company/` |
| About LEI → Gallery | `/referenzen/galerie/` (+ `/referenzen/`) | `/en/references/gallery/` |
| About LEI → Careers | `/karriere/` | `/en/careers/` |
| About LEI → Contact | `/kontakt/` | `/en/contact/` |
| Field Service | `/dienstleistungen/feldservice/` | `/en/services/field-service/` |
| → CO2 Into Fiber Retrofitting | `/dienstleistungen/co2-zu-faserlaser-retrofit/` | `/en/services/co2-to-fiber-laser-retrofit/` |
| → Fiber Laser Upgrade | `/dienstleistungen/faserlaser-upgrade/` | `/en/services/fiber-laser-upgrade/` |
| → Laser Head Repair Service | `/dienstleistungen/laserschneidkopf-reparatur/` | `/en/services/cutting-head-repair/` |
| → Periodic Maintenance | `/dienstleistungen/wartung-instandhaltung/` | `/en/services/maintenance/` |
| → Pre-Purchase Consultation | `/dienstleistungen/gebrauchtmaschinen-beratung/` | `/en/services/pre-purchase-consultation/` |
| Footer: Laser AMC | `/dienstleistungen/servicevertrag/` | `/en/services/service-contract/` |
| Footer: Chiller Repair | `/dienstleistungen/laser-chiller-service/` | `/en/services/laser-chiller-service/` |
| Footer: Laser Welding | `/dienstleistungen/laserschweissgeraete-service/` | `/en/services/laser-welding-machine-service/` |
| Fiber Laser Source | `/dienstleistungen/laserquellen-reparatur/` | `/en/services/laser-source-repair/` |
| → IPG / MAX / RAYCUS | `…/laserquellen-reparatur/ipg/` · `/max/` · `/raycus/` | `…/laser-source-repair/ipg/` · `/max/` · `/raycus/` |
| Remanufacturing | `/dienstleistungen/remanufacturing/` | `/en/services/remanufacturing/` |
| → Adaptive Optics | `…/remanufacturing/adaptive-optik/` | `…/remanufacturing/adaptive-optics/` |
| → Fanuc Vacuum Pump | `…/remanufacturing/fanuc-vakuumpumpe/` | `…/remanufacturing/fanuc-vacuum-pump/` |
| → OEM Mirror Failure Analysis | `…/remanufacturing/spiegel-schadensanalyse/` | `…/remanufacturing/mirror-failure-analysis/` |
| → Turbo Blower | `…/remanufacturing/turbogeblaese/` | `…/remanufacturing/turbo-blower/` |
| Spares & Consumables | external link to shop.laserxprts.com (unchanged) | same |

Brand colour changed to **#FFC700** (client instruction).

### New claims (tagged `data-claim`)

| ID | Claim | Source | Evidence required | Action |
|----|-------|--------|-------------------|--------|
| C36 | 200+ vacuum pumps replaced; warranty on refurbished pumps (old site: 12,000 h) | fanuc-vacuum.html | Job records, warranty terms | Numbers omitted; warranty "defined in quote" |
| C38 | 30+ turbo blowers installed; warranty on rebuilt blowers | turbo-blower.html | Job records, terms | Numbers omitted |
| C39 | "Ultra Clean" method: 75–85 % savings, 99 % reflectivity, 4,000 h interval | adaptive-optics.html, oem.html | Measurements per job | Numbers omitted, "documented per job" |
| C40 | AMC terms (6 visits/yr, 48 h response, 90 % uptime) and lens-failure case study | amc…html | Contract template for DE; case data + customer approval | Case kept (no customer named); terms marked TODO |
| C41 | IPG 12 kW QD cable replacement on site | ipg-repair.html (LinkedIn) | LinkedIn post, job record | Kept, tagged |
| C42 | Up to 70 % maintenance cost reduction; lower power/gas use after reconditioning | periodic-maintenance, remanufacturing | Before/after data | Percentages omitted |
| C43 | Chiller brands serviced | laser-chiller-repair.html | Job evidence | Kept, tagged |
| C45 | Open positions / locations | careers.html | HR confirmation | India/UAE stated, DE TODO |
| C46 | Upgrade speed "+300 %" | fiber-laser-upgrade.html | Test data | Omitted, "after feasibility check" |
| C47 | AMC: priority breakdown support, discounted spare parts ("zero downtime" softened to "minimum downtime") | home (old site "What we do") | Contract template for DE, price list | Shown, tagged |
| C48 | Case studies 02–04 on the home carousel (AMADA display fault, laser welding call-out, MAX 6 kW + 1.5 kW source repair) | Customer reviews quoted on the previous website (Sakthivel M., Karthik B., Gayathri K.) | Reviewer consent for reuse; confirm the reviews are genuine customer reviews (Google listing shows template-like wording on several reviews); ideally replace with documented job records | Shown, tagged, reviewer named by first name + initial only |
| C49 | Company journey milestones (2019: 1,000+, 2023: 3,000+, 2024: 4,000+ machines; 2021 fibre/retrofit launch; 2022 UAE) and mission 2030 (10,000+ machines, 100+ engineers) | old aboutus.html (timeline, vision & mission) | Internal service records; the old site also says 4,500+ machines / clients in places – one consistent figure is needed | Shown, tagged |
| C50 | "India's first CO2 laser machine service provider", "most trusted", "98 % repeat customer rate", "100+ field engineers" (2023) | old aboutus.html | Evidence for each; superlatives are risky under § 5 UWG | NOT used on the new site |
| C51 | "Emergency service 24/7", "24-hour response", "pan-India coverage", "certified engineers" | old contactus.html (hero) | Service terms for Germany, certification proof | NOT used on the new site |
| C52 | Topic contacts: Naveen Kumar (service), Manikandan (repair), Abinaya (sales) with e-mail and phone | old contactus.html | Confirm the roles are current and that all three agree to being named on the German site | Shown, tagged |
| C53 | Office addresses Chennai, Coimbatore, Pune, Delhi NCR (Gurugram); remote support Bengaluru / Hyderabad | old contactus.html | Confirm the offices are current | Shown, tagged |
| C54 | "98 % first-time fix rate" (laser source repair) | laserexpertz.com/fiber-repair | Internal repair statistics (period, number of sources, definition of "first-time fix") | Shown, tagged |
| C55 | "6-month warranty on repairs" (laser source repair) | laserexpertz.com/fiber-repair | Written warranty terms for customers in Germany (must match C16 / quote wording) | Shown, tagged |
| C56 | Retrofit projects AMADA FO MII 3015 NT (CO2 to fiber) and BLM LT120 with Rofin CO2; photos from the client's flyers (O:/info/9.pdf, 12.pdf) | client flyers | Confirm both projects are completed retrofits by Laser Experts and that the customers agree to the photos being shown | Shown, tagged |
| C57 | "60+ engineers" (company hero, facts, why-us) | laserexpertz.com/about ("60+ Professional Engineers"); flyer 8.pdf says "65+ service experts" | Current headcount – pick one number for all pages | Shown, tagged |
| C58 | "100 hours of training per person per year" | laserexpertz.com/about | Training records / plan | Shown, tagged |
| C59 | Founder biographies (Prabakaran: CNC maintenance 2007, FANUC India field engineer; Namesh Balakumar: FANUC India repair engineer 2010) and the 2017–2026 timeline (8,000 sq ft Hosur HQ 2022, Coimbatore 2023, UAE LLC 2025, Chennai & Pune 2026) | laserexpertz.com/about | Confirm dates and sizes; Namesh Balakumar agrees to being named. NOTE: the old timeline said UAE 2022, flyer 7.pdf says 2024, the about page says 2025 – the new page uses 2025 | Shown, tagged |
| C60 | "Patent filed for CO2-to-fiber laser retrofit" (2024) | laserexpertz.com/about | Application number / filing receipt | Shown, tagged |
| C61 | Customers in India, UAE, Malaysia, Indonesia, Turkey, USA | laserexpertz.com/about ("Global presence") | Confirm the list is current | Shown, tagged |
| C62 | Team section: "65+ team members", "6.2 years average experience", "95 % engineering degrees"; leader details (Prabakaran 20+ yrs, Harisha 10+ yrs, highlights incl. "patent registrations for the retrofit", GST compliance, zero delay, 100 % factory compliance); five team members with role, department, joining year, specialty, fun fact, favourite tool; photos aman-kumar.jpg, prasanna.jpg and team-group.jpg from laserexpertz.com/team | laserexpertz.com/team | Confirm figures (65+ vs 60+ in C57), roles and years; every person shown (incl. those in the group photo) agrees to appear on the German site | Shown, tagged |
| C63 | Germany contact: Dinesh Rajendran, Machine Tool Specialist – 22+ years international experience (industrial automation, PLC/CNC software, drive systems, commissioning, remote diagnostics), degree in Mechatronics Engineering, management qualifications; photo dinesh-rajendran.jpg | client (chat, 30 Sep 2026) | MISSING before launch: city/region in Germany, e-mail, phone, languages (shown as placeholders); his consent to being named and pictured | Shown, tagged, placeholders |
| C64 | TRUMPF CO2-to-fiber retrofit (TruFlow 6000 resonator): fiber source and chiller installed, control cabinet adapted to existing Siemens drives and AS-i safety, cutting tests; photos/video from client WhatsApp export (Oct 2026), shown on retrofit page, gallery and home carousel | client media | Confirm project facts and wording, machine model (TruLaser type), that it is completed, and the customer's consent to photos/video | Shown, tagged |

Also carried over and still unverified: C19 cleanroom lab (class-100 claim on old site), C26 "50-point" audit, C29 refrigerant work (EU F-gas certification).

### Image findings

- **Old gallery captions are unreliable:** 12 photos appear twice with different captions (e.g. the same file is "LVD CO2 retrofit" and "QBH cable alignment"). All new captions describe only what is visible.
- **Stock / non-evidence images on the old site** (not used on the new site): `branded-laser.png` (generic sparks), `periodic-img.webp` (generic sparks), `consultation.webp` (office stock), `co2fiber.webp` (welding stock), `fiberlaser.webp` (English infographic). Origin of `remanufacturing.webp` (component line-up) unclear — not used.
- Missing real photos: chiller service, laser welding service (placeholders on those pages).

### Security finding on the LIVE site (laserxprts.com) — action required

`careers.html` contains the HR admin login in public JavaScript, including the plain-text password for `career@laserxprts.com`. Anyone can read it via "view source". The "admin dashboard" only edits job listings in the visitor's own browser (localStorage), so the website itself is not compromised — but:

1. Remove the admin login code from the live page.
2. If this password is used for the real mailbox or any other system, **change it immediately** and check the mailbox for unauthorised access.
3. Manage job postings server-side (or edit the HTML) instead of client-side "admin" logic.

Nothing from this code was carried into the new site.

## Manufacturer logos (homepage "Brands we service")

Added 2026-09-29 at the client's request. Files in `website/assets/logos/brands/`.

| Brand | Source |
|---|---|
| IPG, TRUMPF, LVD | Wikimedia Commons (marked public domain as simple logos) |
| AMADA | Wikimedia Commons, CC BY-SA 3.0 |
| Bystronic | bystronic.com (header SVG, cropped to the wordmark band) |
| Precitec | precitec.com |
| Bodor | bodor.com (header SVG, recoloured from white to dark for a light background) |
| HSG | hsglaser.com |
| BLM GROUP | blmgroup.com (inline `<style>` converted to fill attributes for the CSP) |
| Raycus | en.raycuslaser.com |
| JPT | en.jptoe.com |
| MAX | maxphotonics.com (cropped to the "MAX" wordmark, Chinese characters removed) |
| Raytools | raytools.ch |
| GW, Ospri, BOCI, Tanaka | No verifiable official logo found — shown as name tiles |

**Legal check required before launch:** showing third-party logos (not only names) can suggest an official partnership (§ 14 MarkenG, § 5 UWG). The fineprint disclaimer under the section remains; legal should confirm that logo use for compatibility information is acceptable, or the logos should be replaced with name tiles.


## Fiber laser source & retrofit pages (content source)

Rebuilt from the client's flyers (`O:/info/1-4.pdf`, `9.pdf`, `12.pdf`) and the client's own site laserexpertz.com (`/fiber-repair`, `/retrofit`).
Deliberately **not** used: prices from `/retrofit` ("From $2,450" etc.), "500+ certified engineers", "48 countries", "15K+ service calls/year", "4.9/5 rating" (contradict the flyer's "65+ service experts" and are unverified), "48h emergency response" (no service terms for Germany yet, see C51), and power ranges such as "6–20 kW" / "30 kW max".
Photos cropped from the flyers: `source-repair-max.jpg`, `source-repair-ipg.jpg`, `source-repair-raycus.jpg`, `source-repair-before-after.jpg`, `retrofit-amada-fo-mi-3015.jpg`, `retrofit-blm-lt120.jpg`, `retrofit-blm-cutting.jpg`. Higher-resolution originals should be requested for the source-repair photos (cropped from flyer artwork, ~1280 px).


## Company page (About content)

Rebuilt from laserexpertz.com/about: history and founders, focus areas (9), Service First / Quality / Systematic approach, why-us (6), timeline 2017–2026, vision & mission with ZUES / 2030 / 10,000+.
Deliberately **not** used: superlatives without proof – "First in India" (AMADA/LVD CO2 service, 2018), "World's first AMADA CO2 into fiber retrofit" (2021), "only team in the world…", "one and only team…" (risky under German unfair-competition law); the "Freelancer & others" campaign text; the stats "20+ years experience, 10+ countries, 10K+ clients, 1M+ parts supplied" (contradict the 2017 founding and C01); "24–48 h response / pan-India service" (see C51). If proof exists, the superlatives can be added back with a source.

Team page (laserexpertz.com/team) – deliberately **not** used: "creator of India's fiber laser ecosystem", "country's first CO2-to-fiber retrofits" (superlatives), "2000+ projects", "18 patents filed" (contradicts "patent filed" / "2 patent registrations"), "12 industries", "15+ countries", industry-award badges and the stock Unsplash images. Harisha's title on the team page is "CFO – Chief Future Officer"; the site keeps "Director" until confirmed.


## Google Analytics 4 (G-C1R761SEKX) – added 1 Oct 2026

- Loaded only after consent to "Statistik/Statistics" (js/analytics.js, registered in data/consent-config.js, consent version 2 → every visitor is asked again).
- CSP extended (website/.htaccess and tools/serve.mjs): script-src https://www.googletagmanager.com; connect-src https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; img-src https://*.google-analytics.com https://www.googletagmanager.com.
- Privacy policy section 6a and cookie policy updated (provider, cookies _ga / _ga_C1R761SEKX, legal basis §25(1) TDDDG + Art. 6(1)(a) GDPR, DPF transfer, withdrawal).
- BEFORE LAUNCH: data processing terms accepted in the GA account; IP/data retention set in the GA property and entered in the privacy policy (placeholder); Google signals and ad personalisation off; legal review of the new texts.
