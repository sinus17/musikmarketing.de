// Tells Bing and the other IndexNow search engines about new or changed pages. Run after a deploy:
//   node scripts/indexnow.mjs            every page in the live sitemap
//   node scripts/indexnow.mjs /a/ /b/    only these paths
const SITE = 'https://musikmarketing.de';
const KEY = 'f81b064ba2c8c6ff68ff718be3f248ef'; // public on purpose: the same value is served as /<key>.txt
const paths = process.argv.slice(2);
const urlList = paths.length
  ? paths.map((p) => new URL(p, SITE).href)
  : [...(await (await fetch(`${SITE}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'musikmarketing.de', key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(res.status, res.statusText, `${urlList.length} URLs`);
process.exitCode = res.ok ? 0 : 1;
