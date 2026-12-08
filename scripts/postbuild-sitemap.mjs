import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');
const sitemap0 = path.join(distDir, 'sitemap-0.xml');
const sitemapXml = path.join(distDir, 'sitemap.xml');

if (fs.existsSync(sitemap0)) {
  fs.copyFileSync(sitemap0, sitemapXml);
  console.log('[postbuild-sitemap] Copied dist/sitemap-0.xml -> dist/sitemap.xml');
} else {
  console.warn('[postbuild-sitemap] Warning: dist/sitemap-0.xml not found');
}
