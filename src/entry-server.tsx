import { renderToString } from 'react-dom/server';
import App from './App';
import { getIndexableRoutes, getPrerenderRoutes, resolveRoute } from './routes';
import { buildHead } from './seo/head';
import { SITE_URL } from './content/site';

export function render(path: string) {
  const route = resolveRoute(path);
  return {
    html: renderToString(<App path={path} />),
    head: buildHead(route.meta),
    status: route.status,
  };
}

export function listPaths(): string[] {
  return getPrerenderRoutes().map((r) => r.path);
}

export function buildSitemap(): string {
  const urls = getIndexableRoutes()
    .map((r) => `  <url>\n    <loc>${SITE_URL}${r.path}</loc>\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
