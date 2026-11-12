/**
 * Prerenderizado estático (SSG) sin dependencias extra.
 *
 * Flujo (ver "build" en package.json):
 *   1. vite build                       → dist/ (cliente)
 *   2. vite build --ssr entry-server    → dist-ssr/ (render en Node)
 *   3. node scripts/prerender.mjs       → escribe dist/<ruta>/index.html con el
 *      contenido ya renderizado, las etiquetas <head> de cada página,
 *      dist/404.html y dist/sitemap.xml.
 */
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, listPaths, buildSitemap } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = await readFile(path.join(dist, 'index.html'), 'utf8');

if (!template.includes('<div id="root"></div>') || !template.includes('<!--seo-head-->')) {
  throw new Error(
    'dist/index.html no contiene los marcadores esperados (<div id="root"></div> y <!--seo-head-->).',
  );
}

function page(urlPath) {
  const { html, head, status } = render(urlPath);
  const out = template
    .replace('<!--seo-head-->', head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  return { out, status };
}

let count = 0;
for (const urlPath of listPaths()) {
  const { out } = page(urlPath);
  const file =
    urlPath === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, urlPath.replace(/^\/|\/$/g, ''), 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, out, 'utf8');
  count += 1;
  console.log(`  ✓ ${urlPath}  →  ${path.relative(root, file)}`);
}

// 404 (el hosting debe servirlo con estado HTTP 404; ver LEEME-SEO.md)
const notFound = page('/pagina-no-encontrada/');
if (notFound.status !== 404) throw new Error('La ruta de prueba 404 no devolvió estado 404.');
await writeFile(path.join(dist, '404.html'), notFound.out, 'utf8');
console.log('  ✓ 404.html');

await writeFile(path.join(dist, 'sitemap.xml'), buildSitemap(), 'utf8');
console.log('  ✓ sitemap.xml');

await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerender completado: ${count} páginas.`);
