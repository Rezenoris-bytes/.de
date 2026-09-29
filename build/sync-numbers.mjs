#!/usr/bin/env node
/**
 * Keeps service numbering consistent across pages (run before build when
 * services are added or reordered):  node build/sync-numbers.mjs
 *  - kicker on each service page:  "<num> <section>"
 *  - numbers in every .service-index list, derived from the linked page
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

// id → [number, DE section, EN section]
const SERVICES = {
  "field-service": ["01", "Feldservice", "Field service"],
  retrofit: ["02", "Feldservice", "Field service"],
  "fiber-upgrade": ["03", "Feldservice", "Field service"],
  "cutting-head": ["04", "Feldservice", "Field service"],
  maintenance: ["05", "Feldservice", "Field service"],
  "service-contract": ["06", "Feldservice", "Field service"],
  chiller: ["07", "Feldservice", "Field service"],
  "laser-welding": ["08", "Feldservice", "Field service"],
  "pre-purchase": ["09", "Feldservice", "Field service"],
  "laser-source": ["10", "Laserquellen", "Laser sources"],
  ipg: ["IPG", "Laserquellen", "Laser sources"],
  max: ["MAX", "Laserquellen", "Laser sources"],
  raycus: ["RAY", "Laserquellen", "Laser sources"],
  remanufacturing: ["11", "Remanufacturing", "Remanufacturing"],
  "turbo-blower": ["D1", "Remanufacturing", "Remanufacturing"],
  "vacuum-pump": ["D2", "Remanufacturing", "Remanufacturing"],
  "adaptive-optics": ["D3", "Remanufacturing", "Remanufacturing"],
  "mirror-analysis": ["D4", "Remanufacturing", "Remanufacturing"],
};

const files = [];
for (const loc of ["de", "en"]) {
  for (const f of readdirSync(join(ROOT, "content", loc))) files.push({ loc, path: join(ROOT, "content", loc, f) });
}

// path → id
const pathToId = {};
for (const f of files) {
  const meta = JSON.parse(readFileSync(f.path, "utf8").match(/^\s*<!--([\s\S]*?)-->/)[1]);
  f.meta = meta;
  pathToId[meta.path] = meta.id;
}

for (const f of files) {
  let s = readFileSync(f.path, "utf8");
  const before = s;
  const own = SERVICES[f.meta.id];

  if (own) {
    const section = f.loc === "de" ? own[1] : own[2];
    s = s.replace(
      /(<div class="container page-hero__inner">[\s\S]*?)<p class="kicker"><span class="kicker__index">[^<]*<\/span>[^<]*<\/p>/,
      `$1<p class="kicker"><span class="kicker__index">${own[0]}</span> ${section}</p>`
    );
  }

  s = s.replace(/<li class="service-index__item"([^>]*)>([\s\S]*?)<\/li>/g, (li, attrs, inner) => {
    const href = inner.match(/<h3><a href="([^"#]+)/)?.[1];
    const id = href && pathToId[href];
    if (!id || !SERVICES[id]) return li;
    return `<li class="service-index__item"${attrs}>` + inner.replace(/<span class="service-index__num">[^<]*<\/span>/, `<span class="service-index__num">${SERVICES[id][0]}</span>`) + "</li>";
  });

  if (s !== before) {
    writeFileSync(f.path, s);
    console.log("numbers synced:", f.loc, f.meta.id);
  }
}
