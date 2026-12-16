import type { Plugin } from 'vite';
import { homePageMeta, projectPagesMeta, type PageMeta } from '../src/pageMeta';

const SITE_URL = 'https://robertbrada.github.io/portfolio/';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('"', '&quot;');
}

function fillPageMeta(html: string, page: PageMeta): string {
  return html
    .replaceAll('{{pageTitle}}', () => escapeHtml(page.title))
    .replaceAll('{{pageDescription}}', () => escapeHtml(page.description))
    .replaceAll('{{pagePath}}', page.path);
}

function createSitemap(pages: PageMeta[]): string {
  const urls = pages.map(
    ({ path }) => `  <url><loc>${SITE_URL}${path}</loc></url>`
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

/**
 * Gives every project page its own HTML file, so search engines and link
 * previews get the right title and text. Without it GitHub Pages returns a 404.
 */
export function staticPages(): Plugin {
  return {
    name: 'static-pages',
    enforce: 'post',
    transformIndexHtml(html, { server }) {
      return server ? fillPageMeta(html, homePageMeta) : html;
    },
    generateBundle(_options, bundle) {
      const indexHtml = bundle['index.html'];
      if (indexHtml?.type !== 'asset') {
        this.error('index.html is missing from the build.');
      }

      const template = indexHtml.source.toString();
      indexHtml.source = fillPageMeta(template, homePageMeta);

      for (const page of projectPagesMeta) {
        this.emitFile({
          type: 'asset',
          fileName: `${page.path}.html`,
          source: fillPageMeta(template, page),
        });
      }

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: createSitemap([homePageMeta, ...projectPagesMeta]),
      });
    },
  };
}
