import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../config/site';

export async function GET(context: APIContext) {
  const [guides, knowledge, clients, tutorials, troubleshooting] = await Promise.all([
    getCollection('guides'),
    getCollection('knowledge'),
    getCollection('clients'),
    getCollection('tutorials'),
    getCollection('troubleshooting'),
  ]);

  const allItems = [
    ...guides.map((i) => ({ ...i.data, link: `/guides/${i.id}/` })),
    ...knowledge.map((i) => ({ ...i.data, link: `/knowledge/${i.id}/` })),
    ...clients.map((i) => ({ ...i.data, link: `/clients/${i.id}/` })),
    ...tutorials.map((i) => ({ ...i.data, link: `/tutorials/${i.id}/` })),
    ...troubleshooting.map((i) => ({ ...i.data, link: `/troubleshooting/${i.id}/` })),
  ].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return rss({
    title: `${SITE.name}｜${SITE.slogan}`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: allItems.map((item) => ({
      title: item.title,
      description: item.description,
      pubDate: new Date(item.updatedAt),
      link: item.link,
    })),
    customData: '<language>zh-cn</language>',
  });
}
