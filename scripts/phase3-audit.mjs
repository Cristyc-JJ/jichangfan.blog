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
console.log('=== 1. MDX 内容文章字数检查（中文字符数） ===');
const mdxFiles = walkFiles(contentDir, (f) => f.endsWith('.mdx') || f.endsWith('.md'));
let mdxBelow1500 = 0;
for (const file of mdxFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const body = raw.replace(/^---[\s\S]*?---/, '').trim();
  const zhCount = countChineseChars(body);
  const rel = path.relative(contentDir, file).replace(/\\/g, '/');
  const ok = zhCount >= 1500;
  if (!ok) mdxBelow1500++;
  console.log(`  ${ok ? 'PASS' : 'FAIL'} [${zhCount} 字] ${rel}`);
}

// 2. Check all built HTML pages in dist/
console.log('\n=== 2. 全站构建页面 SEO / 链接 / 图片 / Schema 检查 ===');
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

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relPath = '/' + path.relative(distDir, file).replace(/\\/g, '/').replace(/index\.html$/, '');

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

  // Brand detail page word count check (excluding header/footer)
  if (relPath.startsWith('/brands/') && relPath !== '/brands/') {
    brandPagesCount++;
    const mainMatch = html.match(/<main[\s\S]*?>([\s\S]*?)<\/main>/i);
    const mainText = mainMatch ? stripHtml(mainMatch[1]) : stripHtml(html);
    const zhCount = countChineseChars(mainText);
    const ok = zhCount >= 1500;
    if (ok) brandPagesPass1500++;
    console.log(`  BRAND ${ok ? 'PASS' : 'FAIL'} [${zhCount} 字] ${relPath}`);
  }

  // FAQ page word count check
  if (relPath === '/faq/') {
    const mainMatch = html.match(/<main[\s\S]*?>([\s\S]*?)<\/main>/i);
    const zhCount = countChineseChars(mainMatch ? stripHtml(mainMatch[1]) : '');
    console.log(`  FAQ CENTER [${zhCount} 字] ${relPath}`);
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

const dupTitles = [...titles.entries()].filter(([, pages]) => pages.length > 1);
console.log(`\n=== 汇总统计 ===`);
console.log(`  HTML 页面总数: ${htmlFiles.length}`);
console.log(`  MDX 文章总数: ${mdxFiles.length} (达标 >=1500字: ${mdxFiles.length - mdxBelow1500}, 未达标: ${mdxBelow1500})`);
console.log(`  品牌详情页总数: ${brandPagesCount} (达标 >=1500字: ${brandPagesPass1500})`);
console.log(`  重复 Title 数: ${dupTitles.length}`);
console.log(`  缺少 Description 页数: ${missingDesc}`);
console.log(`  缺少 Canonical 页数: ${missingCanonical}`);
console.log(`  H1 异常页数: ${missingH1}`);
console.log(`  失效站内链接数: ${brokenLinks.length}`);
if (brokenLinks.length > 0) console.log('  Broken links:', brokenLinks.slice(0, 10));
console.log(`  失效图片数: ${brokenImages.length}`);
console.log(`  JSON-LD 解析错误数: ${schemaErrors.length}`);
console.log(`  sitemap-index.xml 存在: ${fs.existsSync(path.join(distDir, 'sitemap-index.xml'))}`);
console.log(`  robots.txt 存在: ${fs.existsSync(path.join(distDir, 'robots.txt'))}`);
console.log(`  pagefind/pagefind.js 存在: ${fs.existsSync(path.join(distDir, 'pagefind', 'pagefind.js'))}`);
