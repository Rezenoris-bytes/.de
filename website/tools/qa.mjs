#!/usr/bin/env node
/**
 * Static QA for the Laser Experts Germany site — no dependencies.
 * Run from /website:   node tools/qa.mjs
 *
 * Checks: internal links + #anchors, images (alt, width/height, file exists),
 * one <h1>, heading order, unique title/description, canonical = own URL,
 * reciprocal hreflang, duplicate IDs, inline handlers / style attributes /
 * javascript: URLs, JSON-LD validity, sitemap ⇄ indexable pages, JS syntax.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const ORIGIN = "https://TARGET-DOMAIN.de";
const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

function walk(dir, ext, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, ext, out);
    else if (p.endsWith(ext)) out.push(p);
  }
  return out;
}

const toUrlPath = (file) => {
  const rel = "/" + relative(ROOT, file).split(sep).join("/");
  return rel.endsWith("/index.html") ? rel.slice(0, -"index.html".length) : rel;
};

function resolveTarget(urlPath) {
  const clean = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  const p = join(ROOT, clean);
  if (clean.endsWith("/")) return existsSync(join(p, "index.html")) ? join(p, "index.html") : null;
  if (existsSync(p) && statSync(p).isFile()) return p;
  return null;
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, "i"));
  return m ? m[1] : null;
};

const pages = walk(ROOT, ".html").filter((f) => !f.includes(`${sep}tools${sep}`));
const info = new Map();

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  info.set(file, {
    html,
    ids: new Set(ids),
    urlPath: toUrlPath(file),
    noindex: /<meta name="robots" content="[^"]*noindex/i.test(html),
  });
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) err(toUrlPath(file), `duplicate id(s): ${[...new Set(dup)].join(", ")}`);
}

const titles = new Map();
const descriptions = new Map();

for (const [file, page] of info) {
  const { html, urlPath } = page;
  const name = urlPath;

  // Language
  if (!/<html lang="(de|en)"/.test(html)) err(name, "missing or unexpected <html lang>");

  // Title + description
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title) err(name, "missing <title>");
  else {
    if (titles.has(title)) err(name, `duplicate title with ${titles.get(title)}`);
    titles.set(title, name);
    if (title.length > 70) warn(name, `title is ${title.length} chars`);
  }
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!desc && !name.endsWith("404.html")) err(name, "missing meta description");
  if (desc) {
    if (descriptions.has(desc)) err(name, `duplicate description with ${descriptions.get(desc)}`);
    descriptions.set(desc, name);
    if (desc.length > 170) warn(name, `description is ${desc.length} chars`);
  }

  // Canonical must be this page
  if (!name.endsWith("404.html")) {
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (!canonical) err(name, "missing canonical");
    else if (canonical !== ORIGIN + urlPath) err(name, `canonical ${canonical} ≠ ${ORIGIN + urlPath}`);

    // hreflang: must include self and be reciprocal
    const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
    if (!alternates.some(([, , href]) => href === ORIGIN + urlPath)) err(name, "hreflang set does not include the page itself");
    for (const [, lang, href] of alternates) {
      if (lang === "x-default") continue;
      const target = resolveTarget(href.replace(ORIGIN, ""));
      if (!target) { err(name, `hreflang ${lang} → missing page ${href}`); continue; }
      const back = info.get(target)?.html || "";
      if (!back.includes(`href="${ORIGIN + urlPath}"`)) err(name, `hreflang ${lang} → ${href} does not link back`);
    }
  }

  // Headings
  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) err(name, `${h1s.length} <h1> elements`);
  let last = 0;
  for (const m of html.matchAll(/<h([1-6])[\s>]/g)) {
    const level = Number(m[1]);
    if (last && level > last + 1) warn(name, `heading jumps from h${last} to h${level}`);
    last = level;
  }

  // Security hygiene
  if (/\son[a-z]+\s*=\s*"/i.test(html.replace(/<script[\s\S]*?<\/script>/g, ""))) err(name, "inline event handler found");
  if (/\sstyle="/i.test(html)) err(name, "style attribute found (blocked by CSP style-src 'self')");
  if (/href="javascript:/i.test(html)) err(name, "javascript: URL found");
  if (/<script(?![^>]*type="(module|application\/ld\+json|text\/plain)")[^>]*>[^<]+<\/script>/i.test(html)) err(name, "inline executable script found");

  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { err(name, `invalid JSON-LD: ${e.message}`); }
  }

  // Images
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    const src = attr(tag, "src");
    if (attr(tag, "alt") === null) err(name, `img without alt: ${src}`);
    if (!attr(tag, "width") || !attr(tag, "height")) err(name, `img without width/height: ${src}`);
    if (src?.startsWith("/") && !resolveTarget(src)) err(name, `missing image ${src}`);
  }

  // Links + anchors
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    if (url.startsWith("#")) {
      if (url.length > 1 && !page.ids.has(url.slice(1))) err(name, `broken in-page anchor ${url}`);
      continue;
    }
    if (!url.startsWith("/")) { warn(name, `relative URL ${url}`); continue; }
    const target = resolveTarget(url);
    if (!target) { err(name, `broken link ${url}`); continue; }
    const hash = url.split("#")[1];
    if (hash && target.endsWith(".html") && !info.get(target)?.ids.has(hash)) err(name, `broken anchor ${url}`);
  }
}

// Sitemap ⇄ indexable pages
const sitemap = readFileSync(join(ROOT, "sitemap.xml"), "utf8");
const locs = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
for (const loc of locs) {
  const target = resolveTarget(loc.replace(ORIGIN, ""));
  if (!target) err("sitemap.xml", `URL without page: ${loc}`);
  else if (info.get(target)?.noindex) err("sitemap.xml", `noindex page listed: ${loc}`);
}
for (const [, page] of info) {
  if (page.noindex || page.urlPath.endsWith("404.html")) continue;
  if (!locs.has(ORIGIN + page.urlPath)) err("sitemap.xml", `indexable page missing: ${page.urlPath}`);
}

// JavaScript syntax
for (const js of [...walk(join(ROOT, "js"), ".js"), ...walk(join(ROOT, "data"), ".js")]) {
  try {
    execFileSync(process.execPath, ["--check", js], { stdio: "pipe" });
  } catch (e) {
    err(relative(ROOT, js), `syntax error: ${e.stderr?.toString().split("\n").slice(0, 4).join(" ")}`);
  }
  const src = readFileSync(js, "utf8");
  if (/\beval\s*\(|new Function\s*\(|\.innerHTML\s*=/.test(src)) err(relative(ROOT, js), "eval / new Function / innerHTML assignment");
}

console.log(`Checked ${info.size} pages.`);
warnings.forEach((w) => console.log(`  warn  ${w}`));
errors.forEach((e) => console.log(`  ERROR ${e}`));
console.log(errors.length ? `\n${errors.length} error(s), ${warnings.length} warning(s)` : `\nOK — 0 errors, ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
