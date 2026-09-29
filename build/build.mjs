#!/usr/bin/env node
/**
 * Static site generator — Node.js built-ins only.
 *
 *   node build/build.mjs
 *
 * Reads   content/<locale>/*.html   (front matter JSON in a leading <!-- --> block)
 * Writes  website/<path>/index.html  +  website/sitemap.xml
 *
 * Front matter keys:
 *   id            shared id linking language versions (hreflang)
 *   path          URL path, e.g. "/dienstleistungen/feldservice/"
 *   title         <title> (unique, ≤ 60 chars)
 *   description   meta description (≤ 160 chars)
 *   ogImage       optional, site-relative image path
 *   preload       optional LCP image to preload
 *   noindex       optional boolean (legal pages)
 *   breadcrumb    optional [[label, path], …] excluding home; last = current page
 *   service       optional { name, serviceType, description } → Service JSON-LD
 *   schema        optional extra JSON-LD object(s)
 *   cta           optional { label, href } for the sticky mobile button; null = none
 *   mainClass     optional class on <main>
 *
 * In the body, <!--breadcrumbs--> is replaced with the visible breadcrumb nav.
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ORIGIN, LOCALES, DEFAULT_LOCALE, EMAIL, PHONE } from "./site.mjs";
import { renderCaseCarousel } from "./case-studies.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = join(ROOT, "content");
const OUT = join(ROOT, "website");
const DEFAULT_OG = "/assets/images/case-amada-fo-3015-retrofit.jpg";

const esc = (s) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const text = (s) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, "&amp;").replace(/</g, "&lt;");

const ARROW = '<svg class="btn__arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const CHEVRON = '<svg class="nav-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const EXTERNAL = '<svg class="nav-external" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5h5v5M9.5 2.5 3 9" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';

/* --- Load content ---------------------------------------------------------- */

function parse(file) {
  const raw = readFileSync(file, "utf8");
  const m = raw.match(/^\s*<!--([\s\S]*?)-->\s*/);
  if (!m) throw new Error(`${file}: missing front matter`);
  let meta;
  try {
    meta = JSON.parse(m[1]);
  } catch (e) {
    throw new Error(`${file}: invalid front matter JSON — ${e.message}`);
  }
  for (const key of ["id", "path", "title", "description"]) {
    if (!meta[key]) throw new Error(`${file}: front matter "${key}" missing`);
  }
  return { ...meta, body: raw.slice(m[0].length).trim(), file };
}

const pages = [];
for (const locale of Object.keys(LOCALES)) {
  const dir = join(CONTENT, locale);
  for (const name of readdirSync(dir).filter((n) => n.endsWith(".html")).sort()) {
    pages.push({ ...parse(join(dir, name)), locale });
  }
}

// Group language versions by id
const byId = new Map();
for (const p of pages) {
  if (!byId.has(p.id)) byId.set(p.id, {});
  const group = byId.get(p.id);
  if (group[p.locale]) throw new Error(`duplicate id "${p.id}" for locale ${p.locale}`);
  group[p.locale] = p;
}
const paths = new Set();
for (const p of pages) {
  if (paths.has(p.path)) throw new Error(`duplicate path ${p.path}`);
  paths.add(p.path);
}

/* --- Partials ------------------------------------------------------------- */

const isActive = (href, current) => href === current;
const matches = (href, current) => !href.startsWith("http") && (current === href || (href !== "/" && current.startsWith(href)));
const ROW_ARROW = '<svg class="subnav__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const EXTERNAL_ARROW = '<svg class="subnav__arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3h8v8M13 3 3 13" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

// Icons for dropdown rows with a description (site.mjs: item.icon)
const navIcon = (d) => `<span class="subnav__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;
const NAV_ICONS = {
  engineer: navIcon('<path d="M6 10a6 6 0 0 1 12 0"/><path d="M4 10h16"/><path d="M8 10a4 4 0 0 0 8 0"/><path d="M5 21a7 7 0 0 1 9.5-6.5"/><path d="m17 15 1.5 1.5a2 2 0 0 0 2.5 2.5L22.5 20.5 20 23l-1.5-1.5a2 2 0 0 0-2.5-2.5L15 18z"/>'),
  wrench: navIcon('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>'),
  laser: navIcon('<circle cx="12" cy="12" r="1.5"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6M4.9 4.9l4.2 4.2M14.9 14.9l4.2 4.2M4.9 19.1l4.2-4.2M14.9 9.1l4.2-4.2"/>'),
  gear: navIcon('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  box: navIcon('<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>'),
  chat: navIcon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>'),
};

const sectionActive = (item, current) =>
  (item.activePrefix && current.startsWith(item.activePrefix)) ||
  item.items?.some((i) => !i.all && matches(i.href, current)) ||
  item.groups?.some((g) => g.items.some((i) => matches(i.href, current)));
// Footer links (e.g. "Kontakt aufnehmen") deliberately do not mark a section active.

const subLink = (sub, current, extraClass = "") => {
  const cur = isActive(sub.href, current) ? ' aria-current="page"' : "";
  const ext = sub.external ? ' rel="noopener"' : "";
  return `<a class="subnav__link${extraClass}" href="${sub.href}"${ext}${cur}>${text(sub.label)}${sub.external ? EXTERNAL : ""}</a>`;
};

function renderNav(L, current) {
  const items = L.nav
    .map((item) => {
      if (item.mega) {
        const active = sectionActive(item, current);
        const groups = item.groups
          .map(
            (g, gi) => `<div class="mega__group">
                <p class="mega__title" id="mega-${item.id}-${gi}">${text(g.title)}</p>
                <ul class="subnav__list" role="list" aria-labelledby="mega-${item.id}-${gi}">
                  ${g.items.map((sub) => `<li>${subLink(sub, current)}</li>`).join("\n                  ")}
                </ul>
              </div>`
          )
          .join("\n              ");
        const footer = item.footer
          .map((sub) => `<li>${subLink(sub, current, " subnav__link--all")}</li>`)
          .join("\n                ");
        return `<li class="primary-nav__item has-sub has-mega${active ? " is-active" : ""}">
            <button class="primary-nav__link primary-nav__toggle" type="button" aria-expanded="false" aria-controls="sub-${item.id}" data-subnav-toggle>${text(item.label)}${CHEVRON}</button>
            <div class="subnav subnav--mega" id="sub-${item.id}">
              <div class="mega__groups">
              ${groups}
              </div>
              <ul class="mega__footer" role="list">
                ${footer}
              </ul>
            </div>
          </li>`;
      }
      if (item.items) {
        const active = sectionActive(item, current);
        // Rows with a description render as a two-column card (icon, title + arrow, text)
        const rich = item.items.every((sub) => sub.desc);
        const links = item.items
          .map((sub) => {
            const cur = isActive(sub.href, current) ? ' aria-current="page"' : "";
            const ext = sub.external ? ' rel="noopener"' : "";
            const icon = sub.external ? EXTERNAL_ARROW : ROW_ARROW;
            if (rich) {
              // Sub-pages of this service as small links under the row (site.mjs: children)
              const kids = sub.children?.length
                ? `<ul class="subnav__children" role="list">${sub.children
                    .map((c) => `<li><a href="${c.href}"${isActive(c.href, current) ? ' aria-current="page"' : ""}>${text(c.label)}</a></li>`)
                    .join("")}</ul>`
                : "";
              return `<li${kids ? ' class="has-children"' : ""}><a class="subnav__link subnav__link--rich" href="${sub.href}"${ext}${cur}>${NAV_ICONS[sub.icon] || ""}<span class="subnav__text"><span class="subnav__title"><span>${text(sub.label)}</span>${icon}</span><span class="subnav__desc">${text(sub.desc)}</span></span></a>${kids}</li>`;
            }
            return `<li><a class="subnav__link" href="${sub.href}"${ext}${cur}><span>${text(sub.label)}</span>${icon}</a></li>`;
          })
          .join("\n                ");
        const footer = item.footer
          ? `\n              <a class="subnav__footer" href="${item.footer.href}"${isActive(item.footer.href, current) ? ' aria-current="page"' : ""}>${text(item.footer.label)}${ROW_ARROW}</a>`
          : "";
        return `<li class="primary-nav__item has-sub${rich ? " has-rich" : ""}${active ? " is-active" : ""}">
            <button class="primary-nav__link primary-nav__toggle" type="button" aria-expanded="false" aria-controls="sub-${item.id}" data-subnav-toggle>${text(item.label)}${CHEVRON}</button>
            <div class="subnav${rich ? " subnav--rich" : ""}" id="sub-${item.id}">
              <ul class="subnav__list" role="list">
                ${links}
              </ul>${footer}
            </div>
          </li>`;
      }
      const ext = item.external ? ` rel="noopener"` : "";
      const cur = isActive(item.href, current) ? ' aria-current="page"' : "";
      return `<li class="primary-nav__item"><a class="primary-nav__link" href="${item.href}"${ext}${cur}>${text(item.label)}${item.external ? EXTERNAL : ""}</a></li>`;
    })
    .join("\n          ");

  return `<nav class="primary-nav" id="main-nav" aria-label="${esc(L.mainNav)}">
        <ul class="primary-nav__list" role="list">
          ${items}
        </ul>
        <a class="btn btn--primary primary-nav__cta" href="${L.cta.href}">${text(L.cta.label)}</a>
      </nav>`;
}

function renderLangSwitch(page, L) {
  const group = byId.get(page.id);
  const links = Object.entries(LOCALES)
    .map(([code, cfg]) => {
      const target = group[code]?.path || (code === DEFAULT_LOCALE ? "/" : `/${code}/`);
      const cur = code === page.locale ? ' aria-current="true"' : "";
      const name = code === "de" ? "Deutsch" : "English";
      return `<li><a href="${target}" hreflang="${code}" lang="${code}"${cur}><abbr title="${name}">${code.toUpperCase()}</abbr></a></li>`;
    })
    .join("\n          ");
  return `<ul class="lang-switch" role="list" aria-label="${esc(L.chooseLang)}">
          ${links}
        </ul>`;
}

function renderBreadcrumbs(page, L) {
  if (!page.breadcrumb) return "";
  const homePath = page.locale === DEFAULT_LOCALE ? "/" : `/${page.locale}/`;
  const crumbs = [[L.home, homePath], ...page.breadcrumb];
  const items = crumbs
    .map(([label, href], i) =>
      i === crumbs.length - 1
        ? `<li><span aria-current="page">${text(label)}</span></li>`
        : `<li><a href="${href}">${text(label)}</a></li>`
    )
    .join("\n            ");
  return `<nav class="breadcrumbs" aria-label="${esc(L.breadcrumbLabel)}">
          <ol>
            ${items}
          </ol>
        </nav>`;
}

function renderSchema(page, L) {
  const graph = [];
  if (page.service) {
    graph.push({
      "@type": "Service",
      name: page.service.name,
      serviceType: page.service.serviceType,
      description: page.service.description,
      provider: { "@id": `${ORIGIN}/#organization` },
      url: ORIGIN + page.path,
      inLanguage: L.hreflang,
    });
  }
  if (page.breadcrumb) {
    const homePath = page.locale === DEFAULT_LOCALE ? "/" : `/${page.locale}/`;
    const crumbs = [[L.home, homePath], ...page.breadcrumb];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: ORIGIN + href })),
    });
  }
  const extra = page.schema ? (Array.isArray(page.schema) ? page.schema : [page.schema]) : [];
  graph.push(...extra);
  if (!graph.length) return "";
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/</g, "\\u003c");
  return `\n  <script type="application/ld+json">\n${json}\n  </script>`;
}

function renderFooter(L) {
  const cols = L.footer.columns
    .map(
      (col, i) => `<nav aria-labelledby="footer-col-${i}">
          <p class="site-footer__title" id="footer-col-${i}">${text(col.title)}</p>
          <ul class="site-footer__list" role="list">
            ${col.links.map(([label, href]) => `<li><a href="${href}"${href.startsWith("http") ? ' rel="noopener"' : ""}>${text(label)}</a></li>`).join("\n            ")}
          </ul>
        </nav>`
    )
    .join("\n        ");

  return `<footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div class="site-footer__brand">
          <img src="/assets/logos/laser-experts-logo.png" alt="Laser Experts" width="200" height="200" loading="lazy">
          <p>${text(L.footer.about)}</p>
          <ul class="site-footer__list site-footer__contact" role="list">
            <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
            <li><a href="${PHONE.href}">${PHONE.label}</a></li>
            <li><a href="https://www.linkedin.com/company/laserexpertsindia-com/" rel="noopener">LinkedIn</a> · <a href="https://www.youtube.com/@laserexperts-servicefirst1778" rel="noopener">YouTube</a></li>
          </ul>
        </div>
        ${cols}
      </div>
      <div class="site-footer__legal">
        <p>© 2026 Laser Experts</p>
        <ul role="list">
          ${L.footer.legal.map(([label, href]) => `<li><a href="${href}">${text(label)}</a></li>`).join("\n          ")}
          <li><button class="link-button" type="button" data-consent-open>${text(L.footer.cookieSettings)}</button></li>
        </ul>
      </div>
    </div>
  </footer>`;
}

/* --- Page template -------------------------------------------------------- */

function renderPage(page) {
  const L = LOCALES[page.locale];
  const group = byId.get(page.id);
  const canonical = ORIGIN + page.path;
  const alternates = Object.entries(group)
    .map(([code, p]) => `<link rel="alternate" hreflang="${LOCALES[code].hreflang}" href="${ORIGIN + p.path}">`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${ORIGIN + (group[DEFAULT_LOCALE] || page).path}">`)
    .join("\n  ");
  const og = page.ogImage || DEFAULT_OG;
  const cta = page.cta === null ? null : page.cta || { label: L.cta.label, href: L.cta.href };
  const body = page.body
    .replace("<!--breadcrumbs-->", renderBreadcrumbs(page, L))
    .replace("<!--case-carousel-->", () => renderCaseCarousel(page.locale));

  return `<!doctype html>
<html lang="${L.htmlLang}" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${text(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">${page.noindex ? '\n  <meta name="robots" content="noindex, follow">' : ""}
  <link rel="canonical" href="${canonical}">
  ${alternates}

  <meta property="og:type" content="website">
  <meta property="og:locale" content="${L.ogLocale}">
  <meta property="og:site_name" content="Laser Experts">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ORIGIN + og}">
  <meta name="twitter:card" content="summary_large_image">

  <meta name="theme-color" content="#0e0f11">
  <link rel="icon" href="/assets/logos/favicon.ico" sizes="any">
${page.preload ? `\n  <link rel="preload" as="image" href="${page.preload}" fetchpriority="high">` : ""}
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/archivo-latin-wght-normal.woff2" crossorigin>

  <link rel="stylesheet" href="/css/variables.css">
  <link rel="stylesheet" href="/css/base.css">
  <link rel="stylesheet" href="/css/layout.css">
  <link rel="stylesheet" href="/css/components.css">
  <link rel="stylesheet" href="/css/utilities.css">
  <link rel="stylesheet" href="/css/responsive.css">
  <!-- PRE-LAUNCH: remove draft.css before go-live -->
  <link rel="stylesheet" href="/css/draft.css">

  <script type="module" src="/js/main.js"></script>${renderSchema(page, L)}
</head>
<body>
  <!-- Generated by build/build.mjs from ${page.file.slice(ROOT.length + 1).replace(/\\/g, "/")} — edit the content file, not this file. -->
  <a class="skip-link" href="#main">${text(L.skip)}</a>

  <div class="utility-bar">
    <div class="container utility-bar__inner">
      <p class="utility-bar__note"><span data-claim="C15">${text(L.utility.note)}</span></p>
      <ul class="utility-bar__links" role="list">
        <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
        ${L.utility.links.map((l) => `<li><a href="${l.href}">${text(l.label)}</a></li>`).join("\n        ")}
      </ul>
      ${renderLangSwitch(page, L)}
    </div>
  </div>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${page.locale === DEFAULT_LOCALE ? "/" : `/${page.locale}/`}" aria-label="${esc(L.homeLabel)}">
        <img src="/assets/logos/laser-experts-logo.png" alt="" width="200" height="200"><span class="brand__name">Laser Experts</span>
      </a>

      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav" data-nav-toggle>
        <span class="nav-toggle__bars" aria-hidden="true"></span>
        <span data-nav-label>${text(L.menu)}</span>
      </button>

      ${renderNav(L, page.path)}

      <div class="header-actions">
        ${renderLangSwitch(page, L)}
        <a class="btn btn--primary btn--sm" href="${L.cta.href}">${text(L.cta.label)}</a>
      </div>
    </div>
  </header>

  <main id="main"${page.mainClass ? ` class="${page.mainClass}"` : ""}>
${body}
  </main>
${cta ? `\n  <div class="mobile-cta" data-mobile-cta>\n    <a class="btn btn--primary" href="${cta.href}">${text(cta.label)}</a>\n  </div>\n` : ""}
  ${renderFooter(L)}
</body>
</html>
`;
}

/* --- Write ---------------------------------------------------------------- */

for (const page of pages) {
  const dir = join(OUT, page.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), renderPage(page));
}

// Sitemap: canonical, indexable URLs with reciprocal hreflang
const entries = pages
  .filter((p) => !p.noindex)
  .map((p) => {
    const group = byId.get(p.id);
    const alts = Object.entries(group)
      .filter(([, g]) => !g.noindex)
      .map(([code, g]) => `    <xhtml:link rel="alternate" hreflang="${LOCALES[code].hreflang}" href="${ORIGIN + g.path}"/>`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN + (group[DEFAULT_LOCALE] || p).path}"/>`)
      .join("\n");
    return `  <url>\n    <loc>${ORIGIN + p.path}</loc>\n${alts}\n  </url>`;
  });

writeFileSync(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<!-- Generated by build/build.mjs — canonical, indexable URLs only. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`
);

console.log(`Built ${pages.length} pages (${Object.keys(LOCALES).map((l) => `${l}: ${pages.filter((p) => p.locale === l).length}`).join(", ")}) + sitemap.xml`);
