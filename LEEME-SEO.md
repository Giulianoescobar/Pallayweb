# Pallayweb — LEEME-SEO (actualizado 12-nov-2026)

React + TypeScript + Vite + Tailwind. Sin cambio de framework. Prerenderizado estático propio (sin dependencias nuevas).

## Uso
```bash
npm ci
npm run dev        # desarrollo
npm run build      # typecheck + build + prerender → dist/
npm run preview    # prueba local
```
Se publica el contenido de `dist/` (Node ≥ 18).

## Dónde está cada cosa
| Qué | Archivo |
|---|---|
| Dominio canónico (`https://www.pallayweb.com`) | `src/content/site.ts` → `SITE_URL` |
| Precios (USD) | `src/content/plans.ts` |
| Páginas de servicio, contacto, páginas legales, títulos y descripciones | `src/content/pages.ts` |
| Preguntas frecuentes de la home | `src/content/faqs.ts` |
| Datos estructurados JSON-LD | `src/seo/schema.ts` |
| Metadatos por página (canonical, OG, Twitter) | `src/seo/head.ts`, `src/routes.tsx` |
| Prerender / sitemap | `scripts/prerender.mjs`, `src/entry-server.tsx` |
| Tecnologías mostradas / pendientes de confirmar | `src/content/technologies.ts` |
| Testimonios (vacío hasta que existan reales) | `src/content/testimonials.ts` |
| Redirecciones y cabeceras | `netlify.toml`, `vercel.json`, `public/.htaccess` |

## Documentación
- `docs/INFORME-TECNICO.md` — cambios, verificación, límites y tareas pendientes.
- `docs/PRECIOS-USD.md` — tabla PEN → USD.
- `docs/PUBLICACION.md` — instrucciones de publicación y de Search Console.
- `docs/LISTA-VERIFICACION-LEGAL.md` — información y obligaciones por verificar (Privacidad/Términos).
- `docs/IMAGEN-PORTADA.md` — especificaciones para la imagen real de portada.

## Reglas del proyecto
- No inventar información comercial: ni reseñas, testimonios, clientes, oficinas, certificaciones ni garantías.
- Un solo dominio canónico; si cambias entre www y sin www, hazlo en `SITE_URL` **y** en las reglas de redirección.
- `hreflang` solo si existen versiones lingüísticas o regionales reales (hoy no).
- No se prometen posiciones en Google ni resultados en sistemas de IA.
