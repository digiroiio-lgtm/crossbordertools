#!/usr/bin/env node
/**
 * SEO audit: crawls every URL in the sitemap and checks title, description, canonical, hreflang,
 * Open Graph, Twitter and JSON-LD. Usage: node scripts/seo-audit.mjs [baseUrl]  (default http://localhost:3000)
 * Exits 1 when any error is found.
 */
const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const SITE = "https://www.yourgrowthtools.com";
const local = (u) => u.replace(SITE, BASE);

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attr = (tag, name) => { const m = tag.match(new RegExp(`${name}="([^"]*)"`)); return m ? decode(m[1]) : undefined; };
const metas = (html) => [...html.matchAll(/<meta [^>]*>/g)].map((m) => m[0]);
const meta = (html, key) => { const t = metas(html).find((m) => attr(m, "property") === key || attr(m, "name") === key); return t ? attr(t, "content") : undefined; };

async function get(url) {
  for (let i = 0; i < 3; i++) {
    try { const r = await fetch(url, { redirect: "manual" }); return { status: r.status, robots: r.headers.get("x-robots-tag") ?? "", type: r.headers.get("content-type") ?? "", text: r.status === 200 && /html|xml/.test(r.headers.get("content-type") ?? "") ? await r.text() : "" }; }
    catch { await new Promise((r) => setTimeout(r, 500 * (i + 1))); }
  }
  return { status: 0, type: "", text: "" };
}

async function sitemapUrls() {
  const idx = await get(`${BASE}/sitemap.xml`);
  const subs = [...idx.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = new Map();
  for (const s of subs) {
    const x = await get(local(s));
    for (const block of x.text.split("<url>").slice(1)) {
      const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
      const alts = Object.fromEntries([...block.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
      if (loc) urls.set(loc, alts);
    }
  }
  return urls;
}

const errors = []; const warn = [];
const err = (url, msg) => errors.push(`${url.replace(SITE, "") || "/"}: ${msg}`);

const urls = await sitemapUrls();
console.log(`Auditing ${urls.size} URLs on ${BASE}`);
const pages = new Map();
const list = [...urls.keys()];
let i = 0;
await Promise.all(Array.from({ length: 12 }, async () => {
  while (i < list.length) { const u = list[i++]; pages.set(u, await get(local(u))); }
}));

const titles = new Map(), descs = new Map(), ogImages = new Set();
for (const [url, page] of pages) {
  if (page.status !== 200) { err(url, `HTTP ${page.status}`); continue; }
  const h = page.text;
  const lang = h.match(/<html lang="([a-z]+)"/)?.[1];
  const title = decode(h.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const desc = meta(h, "description");
  const canonical = attr([...h.matchAll(/<link rel="canonical"[^>]*>/g)][0]?.[0] ?? "", "href");
  const alts = Object.fromEntries([...h.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));

  if (!title) err(url, "missing <title>"); else { if (title.length > 70) err(url, `title ${title.length} chars: ${title}`); (titles.get(title) ?? titles.set(title, []).get(title)).push(url); }
  if (!desc) err(url, "missing meta description");
  else { if (desc.length > 160 || desc.length < 50) err(url, `description ${desc.length} chars`); (descs.get(desc) ?? descs.set(desc, []).get(desc)).push(url); }
  if (canonical !== url) err(url, `canonical ${canonical ?? "missing"}`);
  if (/noindex/.test(meta(h, "robots") ?? "")) err(url, "noindex page listed in sitemap");
  if (/noindex/i.test(page.robots ?? "")) err(url, "noindex header on sitemap URL");

  // hreflang: page and sitemap must agree, and each alternate must point back.
  const sm = urls.get(url);
  if (JSON.stringify(Object.entries(alts).sort()) !== JSON.stringify(Object.entries(sm).sort())) err(url, `hreflang differs from sitemap: page ${JSON.stringify(alts)} sitemap ${JSON.stringify(sm)}`);
  for (const [l, href] of Object.entries(alts)) {
    if (!urls.has(href)) err(url, `hreflang ${l} → ${href} not in sitemap`);
    else if (l !== "x-default" && urls.get(href)?.[lang] !== url && Object.keys(urls.get(href) ?? {}).length) err(url, `hreflang ${l} not reciprocal`);
  }
  if (alts.en && alts["x-default"] !== alts.en) err(url, "x-default should be the English page");

  // Open Graph / Twitter
  const og = (k) => meta(h, `og:${k}`);
  for (const k of ["title", "description", "url", "site_name", "type", "locale", "image"]) if (!og(k)) err(url, `missing og:${k}`);
  if (og("url") && og("url") !== url) err(url, `og:url ${og("url")} ≠ canonical`);
  if (og("title") && og("title") !== title) err(url, `og:title differs from <title>`);
  if (og("description") && og("description") !== desc) err(url, "og:description differs from meta description");
  if (lang && og("locale") && !og("locale").startsWith(lang)) err(url, `og:locale ${og("locale")} ≠ html lang ${lang}`);
  if (meta(h, "twitter:card") !== "summary_large_image") err(url, `twitter:card ${meta(h, "twitter:card")}`);
  if (og("image")) ogImages.add(og("image"));

  // JSON-LD
  const blocks = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const nodes = [];
  for (const b of blocks) {
    try { const d = JSON.parse(b); for (const x of [d].flat()) nodes.push(...(x["@graph"] ?? [x])); } catch { err(url, "JSON-LD does not parse"); }
  }
  const types = nodes.map((n) => n["@type"]);
  const wp = nodes.find((n) => ["WebPage", "CollectionPage", "AboutPage", "ContactPage", "FAQPage", "ItemPage"].includes(n["@type"]) && n.inLanguage);
  if (!wp) err(url, `no WebPage node with inLanguage (types: ${types.join(",") || "none"})`);
  else if (lang && !wp.inLanguage.startsWith(lang)) err(url, `JSON-LD inLanguage ${wp.inLanguage} ≠ ${lang}`);
  const isHome = url === SITE || url === `${SITE}/de` || url === `${SITE}/es`;
  if (!isHome && !types.includes("BreadcrumbList")) err(url, "no BreadcrumbList");
  if (lang === "de") {
    const json = blocks.join(" ");
    for (const m of json.matchAll(/https:\/\/www\.yourgrowthtools\.com\/tools\/([a-z0-9-]+)/g)) {
      if (urls.has(`${SITE}/de/tools/${m[1]}`)) { err(url, `JSON-LD links EN tool page /tools/${m[1]} instead of /de/tools/${m[1]}`); break; }
    }
  }
}
for (const [t, us] of titles) if (us.length > 1) err(us[0], `duplicate title on ${us.length} pages: "${t}" (${us.slice(1, 3).map((u) => u.replace(SITE, "")).join(", ")})`);
for (const [d, us] of descs) if (us.length > 1) err(us[0], `duplicate description on ${us.length} pages (${us.slice(1, 3).map((u) => u.replace(SITE, "")).join(", ")})`);

// A sample of OG images must render.
for (const img of [...ogImages].slice(0, 5)) {
  const r = await fetch(local(img)).catch(() => null);
  if (!r || r.status !== 200 || !/image\/png/.test(r.headers.get("content-type") ?? "")) err(img, `og:image not a PNG (${r?.status})`);
}

const byKind = {};
for (const e of errors) { const k = e.split(": ").slice(1).join(": ").replace(/\d+ chars.*/, "N chars").replace(/"[^"]*"|\(.*\)|\/[^\s]+/g, "…").slice(0, 60); byKind[k] = (byKind[k] ?? 0) + 1; }
console.log("ERRORS BY KIND:", JSON.stringify(Object.entries(byKind).sort((a, b) => b[1] - a[1]), null, 1));
console.log(`OG images: ${ogImages.size} unique`);
if (process.env.VERBOSE) for (const e of errors) console.log(" -", e);
console.log(errors.length ? `FAIL: ${errors.length} errors on ${pages.size} pages` : `OK: ${pages.size} pages, 0 errors`);
process.exit(errors.length ? 1 : 0);
