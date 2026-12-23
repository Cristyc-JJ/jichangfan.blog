import fs from 'node:fs';
import path from 'node:path';

const HOST = 'jichangfan.blog';
const KEY = '9b0aa634894043e1b71c73eaef58c7f9';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function readUrlsFromSitemap() {
  const sitemapPath = path.resolve(process.cwd(), 'dist', 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    throw new Error(`Sitemap not found at ${sitemapPath}. Run "npm run build" first.`);
  }
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  return [...new Set(matches)];
}

async function main() {
  const cliUrls = process.argv.slice(2).filter((arg) => arg.startsWith('https://'));
  const urlList = cliUrls.length > 0 ? cliUrls : readUrlsFromSitemap();

  if (urlList.length === 0) {
    throw new Error('No URLs found to submit.');
  }

  console.log(`Submitting ${urlList.length} URL(s) to IndexNow (${ENDPOINT})...`);
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const body = await res.text();
  console.log(`HTTP ${res.status} ${res.statusText}`);
  if (body) console.log(body);

  if (!res.ok) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
