import { existsSync, readFileSync, readdirSync } from "node:fs";
import { strict as assert } from "node:assert";
const root = new URL("../dist/", import.meta.url);
const site = "https://pablobanobenito.com/";
const pages = readdirSync(root, { recursive: true }).filter((file) => file.endsWith("index.html"));
assert(pages.includes("index.html") && pages.includes("es/index.html"));
for (const file of pages) {
  const html = readFileSync(new URL(file, root), "utf8");
  const current = new URL(file.replace(/index.html$/, ""), site);
  const local = file.startsWith("es/");
  const translated = local ? file.slice(3) : "es/" + file;
  assert(pages.includes(translated), "Missing translation for " + file);
  assert(html.includes('<html lang="' + (local ? "es" : "en") + '"'), file);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, file);
  assert(html.includes('rel="canonical" href="' + current.href + '"'), file);
  assert(!html.includes("Auxiliary CV only") && !html.includes("future bridge project"), file);
  for (const [, value] of html.matchAll(/(?:\s(?:href|src|poster)|property="og:image" content)="([^"]+)"/g)) {
    const dest = new URL(value, current);
    if (dest.origin !== current.origin) continue;
    const asset = dest.pathname.slice(1) + (dest.pathname.endsWith("/") ? "index.html" : "");
    assert(existsSync(new URL(asset, root)), file + " -> " + dest.pathname);
    if (dest.hash && dest.pathname === current.pathname)
      assert(html.includes('id="' + dest.hash.slice(1) + '"'), value);
  }
  for (const [video] of html.matchAll(/<video[^>]*>/g)) {
    assert(video.includes("poster=") && video.includes("aria-label=") && video.includes("playsinline"), file);
  }
}
console.log("Validated " + pages.length + " routes, language pairs, local links and media.");
