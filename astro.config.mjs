import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jichangfan.blog',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      xslURL: '/sitemap.xsl',
      filter: (page) =>
        !page.endsWith('/404/') &&
        !page.endsWith('/404.html') &&
        !page.includes('/search'),
      serialize(item) {
        const url = item.url;
        let priority = 0.7;
        let changefreq = 'weekly';

        if (url === 'https://jichangfan.blog/') {
          priority = 1.0;
          changefreq = 'daily';
        } else if (
          url.includes('/brands/') ||
          url.includes('/rankings/') ||
          url.endsWith('-pillar/')
        ) {
          priority = 0.9;
          changefreq = 'weekly';
        } else if (
          url.includes('/guides/') ||
          url.includes('/clients/') ||
          url.includes('/knowledge/') ||
          url.includes('/troubleshooting/') ||
          url.includes('/tutorials/')
        ) {
          priority = 0.8;
          changefreq = 'weekly';
        } else if (
          url.includes('/about/') ||
          url.includes('/terms/') ||
          url.includes('/changelog/')
        ) {
          priority = 0.4;
          changefreq = 'monthly';
        }

        return {
          ...item,
          changefreq,
          priority,
          lastmod: new Date().toISOString(),
        };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
