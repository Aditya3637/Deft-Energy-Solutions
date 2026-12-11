#!/usr/bin/env node
// Tell Bing (and every IndexNow engine: Yandex, Seznam, Naver...) which pages
// changed, so they recrawl now instead of in days. Bing's index also feeds
// ChatGPT search and Copilot answers.
//
//   node scripts/indexnow.mjs              submit every URL in the live sitemap
//   node scripts/indexnow.mjs /guides/x/   submit only these paths
//
// Run it AFTER the Vercel deploy is live (the key file must be reachable).
// The key is public by design: it only proves we own the host.
const HOST = "deftpowersolutions.com";
const KEY = "36198c05fbc34fe1988327139d5341f9";
const BASE = `https://${HOST}`;

async function sitemapUrls() {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const args = process.argv.slice(2);
const urlList = args.length ? args.map((p) => new URL(p, BASE).href) : await sitemapUrls();

const keyCheck = await fetch(`${BASE}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`Key file ${BASE}/${KEY}.txt is not live yet. Deploy first.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${BASE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URL(s)`);
if (res.status >= 300) { console.log(await res.text()); process.exit(1); }
