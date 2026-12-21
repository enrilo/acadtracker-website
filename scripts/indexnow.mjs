// Tells IndexNow search engines (Bing, and through it ChatGPT search and
// Copilot, plus Yandex, Seznam, Naver) that the site's pages have changed,
// so they recrawl now instead of whenever they next get to it.
//
// Run AFTER a production deploy has finished:   npm run indexnow
// Preview without sending anything:             npm run indexnow -- --dry-run
//
// It reads the live sitemap and submits every URL in it. The key below is
// public by design: IndexNow checks it against public/<key>.txt on the site.
// Submit only when content has changed; don't run it on a schedule.

const SITE = "https://www.acadtracker.com";
const KEY = "2833ac1a1101cb85567cbcefea4b6ded";
const dryRun = process.argv.includes("--dry-run");

const sitemap = await fetch(`${SITE}/sitemap.xml`).then((res) => {
  if (!res.ok) throw new Error(`Could not load the sitemap: HTTP ${res.status}`);
  return res.text();
});
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
if (urlList.length === 0) throw new Error("The sitemap has no URLs.");

const keyCheck = await fetch(`${SITE}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  const message = `The key file ${SITE}/${KEY}.txt is not live yet. Deploy first, then run this again.`;
  if (!dryRun) throw new Error(message);
  console.warn(`Warning: ${message}`);
}

const body = { host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList };
console.log(`${dryRun ? "Would submit" : "Submitting"} ${urlList.length} URLs:\n  ${urlList.join("\n  ")}`);
if (dryRun) process.exit(0);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});
// 200 = accepted, 202 = accepted (key check pending). Anything else is an error.
if (res.status === 200 || res.status === 202) {
  console.log(`Done: IndexNow accepted the URLs (HTTP ${res.status}).`);
} else {
  console.error(`IndexNow rejected the request: HTTP ${res.status} ${await res.text()}`);
  process.exit(1);
}
