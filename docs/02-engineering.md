# 02 — Engineering: HTML · CSS · JS · Security · Laser Experts Germany

Status: **Prototype v0.1 (pre-launch)** · Date: 2026-09-29
Implements: `md files/02_HTML_CSS_JS_SECURITY_PROMPT.md`

> This document states what was **implemented and tested**. It does not claim the site is "secure" or "GDPR compliant" — deployment configuration and legal review are still required (see §15, §16).

---

## 1. Folder structure

```
website/
├─ index.html                          DE home (/)
├─ dienstleistungen/index.html         DE services hub
│  ├─ co2-zu-faserlaser-retrofit/
│  └─ laserquellen-reparatur/
├─ referenzen/ · unternehmen/ · kontakt/
├─ impressum/ · datenschutz/ · cookie-richtlinie/
├─ en/                                 EN mirror with localized slugs
│  ├─ services/ (co2-to-fiber-laser-retrofit/, laser-source-repair/)
│  ├─ references/ · company/ · contact/
│  └─ legal-notice/ · privacy/ · cookie-policy/
├─ 404.html
├─ assets/  fonts/ · images/ · images/gallery/ · logos/
├─ css/     variables · base · layout · components · utilities · responsive · draft (pre-launch)
├─ js/      main · navigation · animations · tabs · compare · forms · consent · language
├─ data/    consent-config.js
├─ deploy/  nginx.conf.example
├─ tools/   fetch-assets.ps1 · qa.mjs · serve.mjs   (blocked from the web)
├─ .htaccess · robots.txt · sitemap.xml
```

Directory-style URLs (`/kontakt/` → `kontakt/index.html`) give clean, extension-less URLs on any static host.

## 2. HTML pages

21 pages: 10 DE + 10 EN + 404. Each page has: `lang`, unique `<title>` and description, self-canonical, reciprocal `hreflang` (de-DE, en, x-default), Open Graph, skip link, one H1, breadcrumbs (inner pages), JSON-LD where meaningful. Header/footer are repeated static markup (no build step) — see §15.

## 3. CSS architecture

| File | Responsibility |
|------|----------------|
| `variables.css` | Design tokens + `@font-face` |
| `base.css` | Reset, element defaults, focus, skip link, grid `min-width: 0` safety |
| `layout.css` | Container, sections, utility bar, header/nav, footer |
| `components.css` | All components (BEM-style: `.block__element--modifier`) |
| `utilities.css` | Spacing helpers + motion system (`.motion-ok [data-reveal]`) |
| `responsive.css` | Cross-cutting breakpoints, mobile CTA, print |
| `draft.css` | **Pre-launch only:** visualises `data-claim` markers |

No `style=""` attributes anywhere (enforced by `tools/qa.mjs`, required by `style-src 'self'`).

## 4. JavaScript modules

ES modules, loaded once via `<script type="module" src="/js/main.js">` (deferred by default). Each feature is isolated in a try/catch so one failure cannot break the page.

| Module | Purpose |
|--------|---------|
| `main.js` | Swaps `no-js` → `js`, initialises features |
| `navigation.js` | Mobile disclosure menu (aria-expanded, Escape, focus), sticky mobile CTA via IntersectionObserver |
| `tabs.js` | WAI-ARIA tabs (arrows, Home/End, roving tabindex); without JS all panels are visible |
| `animations.js` | Shared IntersectionObserver: reveal, mask, line draw, counter (cancellable) |
| `compare.js` | Before/after slider driven by a native range input |
| `forms.js` | Validation, honeypot, min-fill-time, submit to configured endpoint only |
| `consent.js` | Consent storage, panel UI (createElement/textContent only), gated scripts/embeds |
| `language.js` | Localised UI strings (`de`, `en`) + `t()` |

Forbidden patterns (checked automatically): `eval`, `new Function`, `innerHTML =`, inline handlers, `javascript:` URLs, inline executable scripts.

## 5. Language mechanism

- Path-based locales: `/` = de-DE, `/en/` = en. Localized slugs.
- Switcher = plain `<a hreflang lang>` links to the counterpart page; current language marked `aria-current="true"`.
- JS strings resolved from `document.documentElement.lang`.
- **Add a locale:** create `/fr/…` pages, add `fr` to `STRINGS` in `language.js` and `TEXT` in `consent.js`, add `hreflang="fr"` alternates to every counterpart + `sitemap.xml`.

## 6. Animation system

See design doc §K. Rules: IntersectionObserver only (no scroll handlers), transform/opacity/clip-path only (GPU-friendly), one-shot (observer unobserves), `prefers-reduced-motion` → no motion class, content visible without JS.

## 7. Cookie / consent mechanism

- **Current state: no cookies, no trackers, no third-party requests.** Therefore no banner is shown automatically (asking for consent that is not needed would be misleading).
- Footer "Cookie-Einstellungen" opens the panel and states that no optional services are active.
- `data/consent-config.js` is the single register of optional services. Adding one makes the banner appear automatically for visitors without a stored choice.
- Categories: media, analytics, marketing — never pre-ticked; "Nur notwendige" is a primary button equal to "Alle akzeptieren".
- Gating: `<script type="text/plain" data-consent="analytics" data-src="…">` and `<div data-consent-embed="media" data-src="https://…">`; embeds are only created for origins declared in the config.
- The choice itself is stored in `localStorage` (`le-consent`, versioned) — strictly necessary (§ 25 Abs. 2 Nr. 2 TDDDG). Bumping `version` re-asks everyone.

## 8. Accessibility implementation

Skip link · landmark structure (`header`, `nav` with labels, `main`, `footer`) · one H1 · logical headings · visible focus ring (yellow + ink halo) · labels for all inputs, `aria-describedby` hints and errors, `aria-invalid`, focus to first invalid field, `role="status"` live region · accessible tabs · accessible disclosure menu · language switcher with `hreflang`/`lang` · decorative images `alt=""`, informative images described · soft hyphens in long German headings · touch targets ≥ 44 px · reduced motion · print stylesheet.
WCAG 2.2 AA is the engineering target; BFSG applicability must be assessed separately (see 03 §V).

## 9. SEO metadata structure

Per page: `<title>` ≤ 60 chars pattern *[Intent] | Laser Experts* · description ≤ 160 chars · canonical (absolute, self) · `hreflang` de-DE / en / x-default · OG + Twitter card · `robots noindex` on legal pages (not in sitemap). All verified by `tools/qa.mjs`.

## 10. Structured data

| Page | Types |
|------|-------|
| Home DE | `Organization` (name, url, logo, foundingDate, email, sameAs) + `WebSite` |
| Home EN | `WebSite` (publisher → Organization @id) |
| Service pages | `Service` + `BreadcrumbList` |
| Hub, references | `BreadcrumbList` |
| Company / contact | `AboutPage` / `ContactPage` + `BreadcrumbList` |

Deliberately **not** used: `LocalBusiness` (no verified German location), `AggregateRating`/`Review` (no verifiable reviews), awards, `areaServed` Germany (unverified). Validate with Google Rich Results Test after the domain is live.

## 11. Security header configuration

Implemented in `.htaccess` (Apache/LiteSpeed) and `deploy/nginx.conf.example`, mirrored in `tools/serve.mjs` for local testing:

```
Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none';
  frame-ancestors 'none'; form-action 'self'; img-src 'self' data:; font-src 'self';
  style-src 'self'; script-src 'self'; connect-src 'self'; frame-src 'none';
  manifest-src 'self'; upgrade-insecure-requests
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), geolocation=(), microphone=(), payment=(), usb=() …
Cross-Origin-Opener-Policy: same-origin
X-Frame-Options: DENY
Strict-Transport-Security: (commented out — enable after HTTPS is confirmed on all hosts)
```

Tested: zero CSP violations on home and contact page with the production policy active. JSON-LD blocks are data and are not blocked by `script-src 'self'`.
When the form endpoint is chosen, add **only** its origin to `form-action` and `connect-src`.

## 12. Deployment notes

1. Replace `TARGET-DOMAIN.de` in all HTML, `robots.txt`, `sitemap.xml` (single search & replace).
2. Decide www vs. non-www; adjust the rewrite in `.htaccess`.
3. Configure the form endpoint (`data-endpoint` on both forms) — server-side validation, rate limiting, spam protection, output encoding, EU hosting or documented transfer.
4. Optimise images (WebP/AVIF, max 1920 px; remove the 1 MB master logo and duplicate gallery files from the deploy).
5. Remove `<link rel="stylesheet" href="/css/draft.css">` from all pages once claims are cleared.
6. Do **not** deploy `/tools/` (also blocked via `.htaccess`).
7. Enable HSTS with a short max-age first.
8. Submit `sitemap.xml` in Google Search Console; check hreflang in URL Inspection.

## 13. Testing checklist & results (2026-09-29)

| Test | Method | Result |
|------|--------|--------|
| HTML structure, links, anchors, images, alt, dimensions | `node tools/qa.mjs` | ✅ 0 errors, 0 warnings (21 pages) |
| Unique titles/descriptions, canonical, reciprocal hreflang | `qa.mjs` | ✅ |
| JSON-LD parses | `qa.mjs` | ✅ |
| Sitemap ⇄ indexable pages | `qa.mjs` | ✅ |
| JS syntax / forbidden APIs | `qa.mjs` (`node --check`) | ✅ |
| Horizontal overflow 320–1920 px | iframe sweep, all pages | ✅ (fixed: header on phones, German compounds, select width, sidebar e-mail) |
| CSP violations | `securitypolicyviolation` listener | ✅ none |
| Form: empty / invalid / valid-without-endpoint | scripted | ✅ correct messages, focus, **no fake success**, nothing in URL or storage |
| Mobile menu: open, Escape, focus return | scripted | ✅ |
| Tabs: arrows, Home/End, wrap, roving tabindex | scripted | ✅ |
| Consent panel, storage/cookies on load | scripted | ✅ no cookies, no storage until a choice |
| Reduced motion | code path review | ✅ (not yet tested with OS setting) |
| W3C validator, axe/Lighthouse, real devices, screen reader | — | ⏳ pending |

## 14. Third-party dependencies

**None at runtime.** Fonts (Archivo, Inter, IBM Plex Mono — SIL OFL) were downloaded once from the Fontsource npm packages (pinned 5.1.0) by `tools/fetch-assets.ps1` and are served locally. Dev tooling uses only Node.js built-ins.

## 15. Known limitations

- Header/footer duplicated in every page (no build step). For more than ~30 pages, adopt a small static generator (e.g. Eleventy) and move shared markup into partials.
- Legal pages contain placeholders — **must not go live** in this state.
- Form has no backend yet; it honestly reports "not connected".
- Hero image resolution is low (1024 px).
- German copy not yet reviewed by a native technical speaker.
- Competitor benchmark and keyword volumes not yet researched (see 03).
- Only 2 of 11 service detail pages exist; the hub links to anchors for the rest.

## 16. Production hardening checklist

- [ ] Real domain + HTTPS on all hosts, then HSTS
- [ ] Form endpoint: server-side validation, rate limit, CAPTCHA-free spam protection (honeypot + time + server heuristics), no secrets in frontend
- [ ] CSP updated with the exact form origin only
- [ ] Remove `draft.css`, `/tools/`, master logo, duplicate gallery images from the deploy
- [ ] Image optimisation + correct width/height
- [ ] Legal texts completed and reviewed (Impressum, Datenschutz incl. third-country transfer, Cookie-Richtlinie)
- [ ] Security headers verified on the live host (e.g. securityheaders.com / Mozilla Observatory)
- [ ] Lighthouse / PageSpeed on mobile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (targets, not guarantees)
- [ ] axe / manual keyboard / NVDA test
- [ ] Error monitoring without personal data (optional)


---

## v0.2 update: build step

With 56 pages, shared header/footer markup is now generated instead of copied:

- `content/<locale>/<id>.html` — page body + front matter (id, path, title, description, breadcrumb, service schema, CTA…). Language versions are linked by `id` → reciprocal hreflang is automatic.
- `build/site.mjs` — navigation (mirrors laserxprts.com menus with dropdowns), footer, contact data, UI strings.
- `build/build.mjs` — renders every page + `sitemap.xml` (Node.js built-ins only).
- `build/sync-numbers.mjs` — keeps service numbers/labels consistent.
- Navigation: disclosure buttons with `aria-expanded`; desktop (≥ 1200 px) opens on hover/focus/click, Escape and outside click close; drawer below 1200 px with accordions. Verified: one-row header at 1200–1920 px, no CSP violations.
- QA (2026-09-29): `qa.mjs` 0 errors on 57 pages; no horizontal overflow on 56 pages at 320/375/768/1200/1440/1920 px; all 28 gallery images load.
