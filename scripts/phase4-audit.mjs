import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const contentDir = path.join(rootDir, 'src', 'content');

function walkFiles(dir, extFilter) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, extFilter));
    } else if (!extFilter || extFilter(full)) {
      results.push(full);
    }
  }
  return results;
}

function countChineseChars(text) {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// 1. Check MDX articles word counts
console.log('=== 1. MDX 内容文章字数检查（纯中文字符数 >= 1500） ===');
const mdxFiles = walkFiles(contentDir, (f) => f.endsWith('.mdx') || f.endsWith('.md'));
let mdxBelow1500 = 0;
const mdxFailedList = [];
const categoryCounts = new Map();

for (const file of mdxFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const body = raw.replace(/^---[\s\S]*?---/, '').trim();
  const zhCount = countChineseChars(body);
  const rel = path.relative(contentDir, file).replace(/\\/g, '/');
  const cat = rel.split('/')[0] || 'unknown';
  categoryCounts.set(cat, (categoryCounts.get(cat) || 0) + 1);
  const ok = zhCount >= 1500;
  if (!ok) {
    mdxBelow1500++;
    mdxFailedList.push({ rel, zhCount });
    console.log(`  FAIL [${zhCount} 字] ${rel}`);
  }
}
console.log(`  各分类 MDX 数量:`, Object.fromEntries(categoryCounts));
console.log(`  MDX 检查结果: ${mdxFiles.length - mdxBelow1500}/${mdxFiles.length} 达标 (>=1500字)`);

// 2. Check all built HTML pages in dist/
console.log('\n=== 2. 全站构建页面 SEO / Robots / 链接 / 图片 / Schema 检查 ===');
const htmlFiles = walkFiles(distDir, (f) => f.endsWith('.html'));
const titles = new Map();
const brokenLinks = [];
const brokenImages = [];
const schemaErrors = [];
let missingH1 = 0;
let missingDesc = 0;
let missingCanonical = 0;
let brandPagesCount = 0;
let brandPagesPass1500 = 0;
let robotsIndexCount = 0;
let robotsNoindexPublic = [];
let fourOhFourIsNoindex = false;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relPath = '/' + path.relative(distDir, file).replace(/\\/g, '/').replace(/index\.html$/, '');

  // Robots meta tag
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
  const robotsContent = robotsMatch ? robotsMatch[1].toLowerCase() : '';
  if (relPath === '/404.html') {
    fourOhFourIsNoindex = robotsContent.includes('noindex');
    if (!fourOhFourIsNoindex) {
      console.log(`  404 ROBOTS ISSUE: ${robotsContent || 'missing'}`);
    }
  } else {
    if (robotsContent.includes('index') && !robotsContent.includes('noindex')) {
      robotsIndexCount++;
    } else {
      robotsNoindexPublic.push({ relPath, robotsContent });
      console.log(`  PUBLIC ROBOTS ISSUE: ${relPath} -> ${robotsContent || 'missing'}`);
    }
  }

  // Title
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (title) {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(relPath);
  }

  // Meta description
  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) {
    missingDesc++;
    console.log(`  MISSING DESC: ${relPath}`);
  }

  // Canonical
  if (!/<link\s+rel="canonical"\s+href="https:\/\/jichangfan\.blog[^"]*"/i.test(html)) {
    missingCanonical++;
    console.log(`  MISSING CANONICAL: ${relPath}`);
  }

  // H1
  const h1Matches = html.match(/<h1[\s>]/gi);
  if (!h1Matches || h1Matches.length !== 1) {
    missingH1++;
    console.log(`  H1 ISSUE (${h1Matches ? h1Matches.length : 0}): ${relPath}`);
  }

  // Brand detail page word count check
  if (relPath.startsWith('/brands/') && relPath !== '/brands/') {
    brandPagesCount++;
    const mainMatch = html.match(/<main[\s\S]*?>([\s\S]*?)<\/main>/i);
    const mainText = mainMatch ? stripHtml(mainMatch[1]) : stripHtml(html);
    const zhCount = countChineseChars(mainText);
    const ok = zhCount >= 1500;
    if (ok) brandPagesPass1500++;
    else console.log(`  BRAND FAIL [${zhCount} 字] ${relPath}`);
  }

  // Internal links check
  const hrefRegex = /href="(\/[^"#?]*)/gi;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const target = m[1];
    if (target.startsWith('/_astro/') || target.startsWith('/pagefind/')) continue;
    const candidateFile = path.join(distDir, target);
    const candidateIndex = path.join(distDir, target, 'index.html');
    if (!fs.existsSync(candidateFile) && !fs.existsSync(candidateIndex)) {
      brokenLinks.push({ from: relPath, to: target });
    }
  }

  // Local image check
  const imgRegex = /<img[^>]+src="(\/[^"]+)"/gi;
  while ((m = imgRegex.exec(html)) !== null) {
    const src = m[1];
    if (!fs.existsSync(path.join(distDir, src))) {
      brokenImages.push({ from: relPath, src });
    }
  }

  // JSON-LD validity
  const ldRegex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  while ((m = ldRegex.exec(html)) !== null) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      schemaErrors.push({ page: relPath, error: e.message });
    }
  }
}

// 3. Check robots.txt & sitemap
console.log('\n=== 3. Robots.txt 与 Sitemap 开放抓取检查 ===');
const robotsTxtPath = path.join(distDir, 'robots.txt');
const robotsTxt = fs.existsSync(robotsTxtPath) ? fs.readFileSync(robotsTxtPath, 'utf8') : '';
const robotsAllowsRoot = /Allow:\s*\//i.test(robotsTxt) && !/Disallow:\s*\/\s*$/im.test(robotsTxt);
const robotsHasSitemap = /Sitemap:\s*https:\/\/jichangfan\.blog\/sitemap-index\.xml/i.test(robotsTxt);

const sitemapIndexExists = fs.existsSync(path.join(distDir, 'sitemap-index.xml'));
const sitemapXmlExists = fs.existsSync(path.join(distDir, 'sitemap.xml'));
const sitemapXmlContent = sitemapXmlExists ? fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8') : '';
const sitemapXmlUrlCount = (sitemapXmlContent.match(/<loc>[^<]+<\/loc>/g) || []).length;
const sitemapFiles = walkFiles(distDir, (f) => /sitemap-\d+\.xml$/.test(f));
let sitemapUrlCount = 0;
let sitemapHas404 = false;
let sitemapHasSearch = false;
for (const sf of sitemapFiles) {
  const xml = fs.readFileSync(sf, 'utf8');
  const locs = xml.match(/<loc>[^<]+<\/loc>/g) || [];
  sitemapUrlCount += locs.length;
  if (locs.some((l) => l.includes('/404'))) sitemapHas404 = true;
  if (locs.some((l) => l.includes('/search'))) sitemapHasSearch = true;
}

// 4. Check seo-matrix.ts targetUrls resolve in dist/
console.log('\n=== 4. SEO 关键词矩阵 (seo-matrix.ts) 目标路由可达性检查 ===');
const matrixPath = path.join(rootDir, 'src', 'data', 'seo-matrix.ts');
const matrixRaw = fs.readFileSync(matrixPath, 'utf8');
const targetUrls = [...matrixRaw.matchAll(/targetUrl:\s*'([^']+)'/g)].map((m) => m[1]);
const brokenMatrixUrls = [];
for (const url of new Set(targetUrls)) {
  const candidateFile = path.join(distDir, url);
  const candidateIndex = path.join(distDir, url, 'index.html');
  if (!fs.existsSync(candidateFile) && !fs.existsSync(candidateIndex)) {
    brokenMatrixUrls.push(url);
  }
}

const dupTitles = [...titles.entries()].filter(([, pages]) => pages.length > 1);
const totalIndependentArticles = mdxFiles.length + brandPagesCount;

console.log('\n=== 汇总统计 ===');
console.log(`  独立文章总数 (MDX ${mdxFiles.length} + 品牌评测 ${brandPagesCount}): ${totalIndependentArticles} (目标 >= 100)`);
console.log(`  HTML 页面总数: ${htmlFiles.length}`);
console.log(`  MDX 达标 (>=1500纯中文): ${mdxFiles.length - mdxBelow1500}/${mdxFiles.length}`);
console.log(`  品牌详情页达标 (>=1500纯中文): ${brandPagesPass1500}/${brandPagesCount}`);
console.log(`  公开页面 robots=index,follow: ${robotsIndexCount}, 异常公开页: ${robotsNoindexPublic.length}`);
console.log(`  404.html robots=noindex: ${fourOhFourIsNoindex}`);
console.log(`  robots.txt Allow:/ 且含 Sitemap: ${robotsAllowsRoot && robotsHasSitemap}`);
console.log(`  sitemap-index.xml 存在: ${sitemapIndexExists}, 收录 URL 数: ${sitemapUrlCount}, 含/404: ${sitemapHas404}, 含/search: ${sitemapHasSearch}`);
console.log(`  sitemap.xml 存在: ${sitemapXmlExists}, 收录 URL 数: ${sitemapXmlUrlCount}`);
console.log(`  SEO 矩阵关键词映射条数: ${targetUrls.length}, 不可达目标路由数: ${brokenMatrixUrls.length}`);
if (brokenMatrixUrls.length > 0) console.log('  Broken matrix URLs:', brokenMatrixUrls);
console.log(`  重复 Title 数: ${dupTitles.length}`);
if (dupTitles.length > 0) console.log('  Duplicate titles:', dupTitles.slice(0, 5));
console.log(`  缺少 Description 页数: ${missingDesc}`);
console.log(`  缺少 Canonical 页数: ${missingCanonical}`);
console.log(`  H1 异常页数: ${missingH1}`);
console.log(`  失效站内链接数: ${brokenLinks.length}`);
if (brokenLinks.length > 0) console.log('  Broken links:', brokenLinks.slice(0, 10));
console.log(`  失效图片数: ${brokenImages.length}`);
console.log(`  JSON-LD 解析错误数: ${schemaErrors.length}`);
console.log(`  pagefind/pagefind.js 存在: ${fs.existsSync(path.join(distDir, 'pagefind', 'pagefind.js'))}`);

const hasErrors =
  totalIndependentArticles < 100 ||
  mdxBelow1500 > 0 ||
  brandPagesPass1500 < brandPagesCount ||
  robotsNoindexPublic.length > 0 ||
  !fourOhFourIsNoindex ||
  !robotsAllowsRoot ||
  !robotsHasSitemap ||
  !sitemapIndexExists ||
  !sitemapXmlExists ||
  sitemapXmlUrlCount !== sitemapUrlCount ||
  sitemapHas404 ||
  brokenMatrixUrls.length > 0 ||
  dupTitles.length > 0 ||
  missingDesc > 0 ||
  missingCanonical > 0 ||
  missingH1 > 0 ||
  brokenLinks.length > 0 ||
  brokenImages.length > 0 ||
  schemaErrors.length > 0 ||
  !fs.existsSync(path.join(distDir, 'pagefind', 'pagefind.js'));

if (hasErrors) {
  console.error('\n[PHASE 4 AUDIT FAILED]');
  process.exit(1);
}
console.log('\n[PHASE 4 AUDIT PASSED]');
