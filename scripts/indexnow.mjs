#!/usr/bin/env node
/**
 * IndexNow: tell Bing, Yandex, Seznam, Naver and Yep which pages are new or changed.
 * The key is public by design (served at /ff7c75ba7b25e9af8eb105b76f6f307d.txt).
 *
 *   node scripts/indexnow.mjs              # pages with lastmod in the last 2 days
 *   node scripts/indexnow.mjs --all        # every URL in the sitemaps
 *   node scripts/indexnow.mjs --since 2026-12-20
 *   node scripts/indexnow.mjs https://www.yourgrowthtools.com/tools/stripe
 *   add --dry to only list the URLs
 */
const HOST = "www.yourgrowthtools.com";
const ORIGIN = `https://${HOST}`;
const KEY = "ff7c75ba7b25e9af8eb105b76f6f307d";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const all = args.includes("--all");
const sinceArg = args.includes("--since") ? args[args.indexOf("--since") + 1] : undefined;
const explicit = args.filter((a) => a.startsWith("http"));

const text = async (url) => {
  const r = await fetch(url, { headers: { "user-agent": "YourGrowthTools-IndexNow/1.0" } });
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.text();
};

async function sitemapUrls() {
  const index = await text(`${ORIGIN}/sitemap.xml`);
  const maps = [...index.matchAll(/<sitemap><loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const out = [];
  for (const map of maps) {
    const xml = await text(map);
    for (const m of xml.matchAll(/<url><loc>([^<]+)<\/loc>.*?(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/gs)) out.push({ loc: m[1], lastmod: m[2] });
  }
  return out;
}

let urls = explicit;
if (!urls.length) {
  const entries = await sitemapUrls();
  const since = sinceArg ?? new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
  urls = entries.filter((e) => all || (e.lastmod && e.lastmod.slice(0, 10) >= since)).map((e) => e.loc);
  console.log(`${entries.length} URLs in the sitemaps; ${urls.length} selected${all ? " (all)" : ` (lastmod since ${since})`}`);
}
urls = [...new Set(urls)].filter((u) => u.startsWith(ORIGIN));
if (dry) { urls.forEach((u) => console.log(u)); process.exit(0); }
if (!urls.length) { console.log("Nothing to submit."); process.exit(0); }

for (let i = 0; i < urls.length; i += 10000) {
  const urlList = urls.slice(i, i + 10000);
  const r = await fetch(ENDPOINT, {
    method: "POST", headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
  });
  if (r.status !== 200 && r.status !== 202) { console.error(`IndexNow HTTP ${r.status}: ${await r.text()}`); process.exit(1); }
  console.log(`Submitted ${urlList.length} URLs: HTTP ${r.status}`);
}
