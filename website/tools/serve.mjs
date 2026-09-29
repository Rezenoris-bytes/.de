#!/usr/bin/env node
/**
 * Local development server — no dependencies.
 *   node tools/serve.mjs [port]
 *
 * Serves /website with the SAME security headers as production (.htaccess)
 * so CSP violations surface during development, and with caching disabled.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

// Site root = parent of /tools, regardless of the working directory
const ROOT = normalize(fileURLToPath(new URL("..", import.meta.url))).replace(/[\\/]$/, "");
const PORT = Number(process.argv[2] || 5173);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const SECURITY_HEADERS = {
  "Content-Security-Policy":
    "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'; img-src 'self' data:; font-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; frame-src 'none'; manifest-src 'self'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()",
  "Cache-Control": "no-store",
};
// Note: frame-ancestors is 'self' locally (QA loads pages in iframes); production uses 'none'.

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");

    // Dev-only blank harness for automated QA (loads pages in iframes)
    if (url.pathname === "/__qa") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      return res.end("<!doctype html><title>QA harness</title><body></body>");
    }

    let path = normalize(join(ROOT, decodeURIComponent(url.pathname)));
    if (!path.startsWith(ROOT) || path.includes(`${join(ROOT, "tools")}`)) throw Object.assign(new Error(), { code: 403 });

    let info = await stat(path).catch(() => null);
    if (info?.isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        res.writeHead(301, { Location: url.pathname + "/" + url.search });
        return res.end();
      }
      path = join(path, "index.html");
      info = await stat(path).catch(() => null);
    }
    if (!info) throw Object.assign(new Error(), { code: 404 });

    const body = await readFile(path);
    res.writeHead(200, { "Content-Type": TYPES[extname(path).toLowerCase()] || "application/octet-stream", ...SECURITY_HEADERS });
    res.end(body);
  } catch (error) {
    const code = error.code === 403 ? 403 : 404;
    const page = code === 404 ? await readFile(join(ROOT, "404.html")).catch(() => "Not found") : "Forbidden";
    res.writeHead(code, { "Content-Type": "text/html; charset=utf-8", ...SECURITY_HEADERS });
    res.end(page);
  }
}).listen(PORT, () => console.log(`Laser Experts DE — http://localhost:${PORT}`));
