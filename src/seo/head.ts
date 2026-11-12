import { SITE, SITE_URL } from '@/content/site';
import { OG_IMAGE, type JsonLd } from './schema';

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  /** false → noindex y sin canonical (p. ej. 404) */
  indexable: boolean;
  /** Nodos JSON-LD que se agrupan en un único @graph */
  jsonLd: JsonLd[];
  /** Imagen crítica (LCP) a precargar */
  preloadImage?: string;
};

const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** Genera las etiquetas <head> específicas de cada página (se inyectan en el prerender). */
export function buildHead(meta: PageMeta): string {
  const url = `${SITE_URL}${meta.path}`;
  const tags: string[] = [];

  tags.push(`<title>${esc(meta.title)}</title>`);
  tags.push(`<meta name="description" content="${esc(meta.description)}" />`);

  if (meta.indexable) {
    tags.push(`<meta name="robots" content="index, follow, max-image-preview:large" />`);
    tags.push(`<link rel="canonical" href="${url}" />`);
  } else {
    tags.push(`<meta name="robots" content="noindex, follow" />`);
  }

  // Open Graph
  tags.push(`<meta property="og:type" content="website" />`);
  tags.push(`<meta property="og:site_name" content="${esc(SITE.name)}" />`);
  tags.push(`<meta property="og:title" content="${esc(meta.title)}" />`);
  tags.push(`<meta property="og:description" content="${esc(meta.description)}" />`);
  if (meta.indexable) tags.push(`<meta property="og:url" content="${url}" />`);
  tags.push(`<meta property="og:locale" content="es_LA" />`);
  tags.push(`<meta property="og:image" content="${OG_IMAGE}" />`);
  tags.push(`<meta property="og:image:width" content="1200" />`);
  tags.push(`<meta property="og:image:height" content="630" />`);
  tags.push(
    `<meta property="og:image:alt" content="Pallayweb: diseño y desarrollo web profesional" />`,
  );

  // Twitter / X
  tags.push(`<meta name="twitter:card" content="summary_large_image" />`);
  tags.push(`<meta name="twitter:title" content="${esc(meta.title)}" />`);
  tags.push(`<meta name="twitter:description" content="${esc(meta.description)}" />`);
  tags.push(`<meta name="twitter:image" content="${OG_IMAGE}" />`);

  if (meta.preloadImage) {
    tags.push(
      `<link rel="preload" as="image" href="${meta.preloadImage}" type="image/webp" fetchpriority="high" />`,
    );
  }

  if (meta.jsonLd.length > 0) {
    const graph = { '@context': 'https://schema.org', '@graph': meta.jsonLd };
    // "<" escapado para que el JSON nunca pueda cerrar la etiqueta <script>.
    const json = JSON.stringify(graph).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }

  return tags.join('\n    ');
}
