import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AIRPORTS } from '../data/airports';
import { SITE } from '../config/site';

const STATIC_PATHS = [
  '/',
  '/about/',
  '/brands/',
  '/budget/',
  '/changelog/',
  '/clients/',
  '/compare/',
  '/contact/',
  '/corrections/',
  '/disclaimer/',
  '/faq/',
  '/guides/',
  '/knowledge/',
  '/methodology/',
  '/packages/',
  '/privacy/',
  '/rankings/',
  '/rankings/annual/',
  '/rankings/beginner/',
  '/rankings/budget/',
  '/rankings/dedicated/',
  '/rankings/high-traffic/',
  '/rankings/monthly/',
  '/rankings/peak-hours/',
  '/rankings/stability/',
  '/rankings/value/',
  '/recommend/',
  '/terms/',
  '/troubleshooting/',
  '/tutorials/',
];

function getPriorityAndFreq(url: string): { priority: string; changefreq: string } {
  if (url === `${SITE.url}/`) {
    return { priority: '1.0', changefreq: 'daily' };
  }
  if (url.includes('/brands/') || url.includes('/rankings/') || url.endsWith('-pillar/')) {
    return { priority: '0.9', changefreq: 'weekly' };
  }
  if (
    url.includes('/guides/') ||
    url.includes('/clients/') ||
    url.includes('/knowledge/') ||
    url.includes('/troubleshooting/') ||
    url.includes('/tutorials/')
  ) {
    return { priority: '0.8', changefreq: 'weekly' };
  }
  if (url.includes('/about/') || url.includes('/terms/') || url.includes('/changelog/')) {
    return { priority: '0.4', changefreq: 'monthly' };
  }
  return { priority: '0.7', changefreq: 'weekly' };
}

export const GET: APIRoute = async () => {
  const [guides, clients, knowledge, troubleshooting, tutorials] = await Promise.all([
    getCollection('guides'),
    getCollection('clients'),
    getCollection('knowledge'),
    getCollection('troubleshooting'),
    getCollection('tutorials'),
  ]);

  const paths = new Set<string>(STATIC_PATHS);

  for (const airport of AIRPORTS) {
    paths.add(`/brands/${airport.slug}/`);
  }
  for (const entry of guides) paths.add(`/guides/${entry.id}/`);
  for (const entry of clients) paths.add(`/clients/${entry.id}/`);
  for (const entry of knowledge) paths.add(`/knowledge/${entry.id}/`);
  for (const entry of troubleshooting) paths.add(`/troubleshooting/${entry.id}/`);
  for (const entry of tutorials) paths.add(`/tutorials/${entry.id}/`);

  const sortedUrls = [...paths]
    .map((p) => `${SITE.url}${p}`)
    .sort((a, b) => a.localeCompare(b));

  const lastmod = new Date().toISOString();

  const urlNodes = sortedUrls
    .map((loc) => {
      const { priority, changefreq } = getPriorityAndFreq(loc);
      return `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="${SITE.url}/sitemap.xsl"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlNodes}</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
