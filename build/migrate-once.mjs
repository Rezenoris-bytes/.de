// One-time migration: existing hand-written pages → content/<locale>/<id>.html
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://TARGET-DOMAIN.de";
const map = {
  "/": ["de", "home"], "/en/": ["en", "home"],
  "/dienstleistungen/": ["de", "services"], "/en/services/": ["en", "services"],
  "/dienstleistungen/co2-zu-faserlaser-retrofit/": ["de", "retrofit"], "/en/services/co2-to-fiber-laser-retrofit/": ["en", "retrofit"],
  "/dienstleistungen/laserquellen-reparatur/": ["de", "laser-source"], "/en/services/laser-source-repair/": ["en", "laser-source"],
  "/referenzen/": ["de", "references"], "/en/references/": ["en", "references"],
  "/unternehmen/": ["de", "company"], "/en/company/": ["en", "company"],
  "/kontakt/": ["de", "contact"], "/en/contact/": ["en", "contact"],
  "/impressum/": ["de", "legal-notice"], "/en/legal-notice/": ["en", "legal-notice"],
  "/datenschutz/": ["de", "privacy"], "/en/privacy/": ["en", "privacy"],
  "/cookie-richtlinie/": ["de", "cookie-policy"], "/en/cookie-policy/": ["en", "cookie-policy"],
};

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&shy;/g, "").replace(/<[^>]+>/g, "").trim();

for (const [path, [locale, id]] of Object.entries(map)) {
  const html = readFileSync(join(ROOT, "website", path, "index.html"), "utf8");
  const meta = { id, path };
  meta.title = decode(html.match(/<title>([^<]*)<\/title>/)[1]);
  meta.description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  const og = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1]?.replace(ORIGIN, "");
  if (og && !og.includes("og-default")) meta.ogImage = og;
  const pre = html.match(/<link rel="preload" as="image" href="([^"]+)"/)?.[1];
  if (pre) meta.preload = pre;
  if (/<meta name="robots" content="noindex/.test(html)) meta.noindex = true;

  const mainOpen = html.match(/<main([^>]*)>/);
  const mainClass = mainOpen[1].match(/class="([^"]+)"/)?.[1];
  if (mainClass) meta.mainClass = mainClass;
  let body = html.slice(html.indexOf(mainOpen[0]) + mainOpen[0].length, html.lastIndexOf("</main>"));

  // Visible breadcrumbs → front matter + placeholder
  const bc = body.match(/<nav class="breadcrumbs"[\s\S]*?<\/nav>/);
  if (bc) {
    const items = [...bc[0].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => {
      const a = m[1].match(/<a href="([^"]+)">([\s\S]*?)<\/a>/);
      return a ? [decode(a[2]), a[1]] : [decode(m[1]), path];
    });
    meta.breadcrumb = items.slice(1);
    body = body.replace(bc[0], "<!--breadcrumbs-->");
  }

  // JSON-LD → service / extra schema (breadcrumbs are regenerated)
  const schemas = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(m[1]);
    const nodes = data["@graph"] || [data];
    for (const n of nodes) {
      delete n["@context"];
      if (n["@type"] === "BreadcrumbList") continue;
      if (n["@type"] === "Service") {
        meta.service = { name: n.name, serviceType: n.serviceType, description: n.description };
        continue;
      }
      schemas.push(n);
    }
  }
  if (schemas.length) meta.schema = schemas;

  const cta = html.match(/<div class="mobile-cta" data-mobile-cta>\s*<a class="btn btn--primary" href="([^"]+)">([^<]+)<\/a>/);
  meta.cta = cta ? { label: decode(cta[2]), href: cta[1] } : null;

  // Normalise indentation of the body (was nested 4 spaces inside <main>)
  body = body.replace(/^\n+|\s+$/g, "");

  mkdirSync(join(ROOT, "content", locale), { recursive: true });
  writeFileSync(join(ROOT, "content", locale, `${id}.html`), `<!--\n${JSON.stringify(meta, null, 2)}\n-->\n${body}\n`);
  console.log(`${locale}/${id}.html  ←  ${path}`);
}
