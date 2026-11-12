# Informe técnico — Pallayweb (segunda ronda, 12-nov-2026)

## 1. Cambios realizados en esta ronda
**Precios (USD).** Planes: US$ 120 / US$ 250 / US$ 350 («desde»). Sin conversión ni redondeo: valores fijados por el titular. Ver `docs/PRECIOS-USD.md`.

**Mercados y posicionamiento.** El texto de la web ya no se presenta como agencia peruana: «trabajo 100% remoto» y «América Latina, Estados Unidos y Canadá, España y el resto de Europa» (FAQ, metadescripción, JSON-LD `areaServed`, `llms.txt`). Se conserva solo el dato real de contacto (Lima, Perú, en el pie de página, el formulario y el JSON-LD). No hay oficinas, sedes ni representantes inventados.

**Datos comerciales.**
- Eliminadas las promesas «respuesta en menos de 24 horas» (ahora «lo antes posible»; en el Hero, «Atención personalizada»).
- Eliminados los plazos garantizados («7 días hábiles», «2–3 semanas») en FAQ y páginas de servicio. *Excepción pendiente de decisión:* la característica del plan Emprende «Entrega en 7 días» se dejó intacta por la instrucción de no alterar paquetes; confírmala o cámbiala.
- Tecnologías: solo se muestran las respaldadas por el propio proyecto (React, TypeScript, Tailwind CSS, Vite, Framer Motion). Next.js, Node.js, Supabase, Stripe, Vercel, Figma y WordPress pasaron a `TECH_PENDING_CONFIRMATION` (no visibles). Título: «Tecnologías que utilizamos». «Node.js» salió del texto de la página de desarrollo a medida.
- Conservados porque el titular los declaró: correo `contacto@pallayweb.com` (en minúsculas), teléfono/WhatsApp +51 994794751 y «100% remoto». **Por confirmar:** que el correo exista, y las afirmaciones «CMS editable», «A/B testing», «CDN global», «Reportes mensuales» y «Garantía…» (esta última ya se retiró).

**Páginas legales.** `/politica-de-privacidad/` y `/terminos-y-condiciones/` existen con «Documento en preparación» (noindex, fuera del sitemap y del footer). Sin texto legal ficticio. Ver `docs/LISTA-VERIFICACION-LEGAL.md`.

**Accesibilidad (WCAG 2.1 AA).** Solo ajustes de tono, misma paleta:
- Botón azul: `accent-500` → `accent-600` (hover `accent-700`): contraste 3,67 → 5,17.
- Botón naranja del Hero: texto azul → `ink-900` (2,96 → ≈ 9).
- Texto naranja «Solicitar» y su icono: nuevo tono `brandOrange-700` / texto `ink-900` en hover.
- Tecnologías y placeholders: `ink-300` → `ink-400`. Degradado del titular: `sky-500` → `sky-600`.
- Numerales decorativos del proceso con `aria-hidden`; encabezados h3/h4 de la maqueta decorativa convertidos a párrafos (jerarquía h1→h2 correcta); etiqueta del botón de WhatsApp legible.
- Resultado: **0 violaciones axe (WCAG 2.0/2.1 A y AA) en las 10 páginas, escritorio y móvil.**

**Fuente autoalojada.** Inter variable (latín, 47 KB, licencia OFL incluida) en `public/fonts/`: sin peticiones a Google Fonts (privacidad/RGPD y rendimiento), sin dependencias nuevas.

**Imagen principal.** Se conserva la actual; el `alt` ahora la describe como ilustración. Especificaciones para sustituirla: `docs/IMAGEN-PORTADA.md`.

**SEO internacional.** Ver sección 3.

## 2. Resultados de la verificación
| Prueba | Resultado |
|---|---|
| `npm ci` + `npm run build` desde el ZIP limpio | Correcto (typecheck + build + prerender de 10 páginas) |
| HTML real en cada página prerenderizada | Sí: 10 páginas + `404.html`, con contenido en `<div id="root">` y 1 H1 |
| Rutas y navegación | 10/10 responden 200; 404 devuelve 404; 0 enlaces rotos, 0 anclas inexistentes, 0 enlaces `#` vacíos; menú móvil correcto |
| Consola e hidratación | 0 errores/advertencias (build de producción y **React en modo desarrollo**, que sí avisa de desajustes de hidratación) |
| Peticiones externas | Ninguna |
| Formulario | Valida campos obligatorios; genera enlace de WhatsApp correctamente codificado (probado con `&`, `#`, acentos y saltos de línea) en home y `/contacto/`; chips de servicio con `aria-pressed` |
| Móvil (390 px) y escritorio (1280–1440 px) | Sin desbordes horizontales; capturas revisadas |
| Canonical / OG / Twitter | Presentes y coherentes con `https://www.pallayweb.com` en las 8 páginas indexables; las legales y la 404 llevan `noindex` sin canonical |
| Títulos y descripciones | Únicos, ≤ 55 caracteres de título y ≤ 160 de descripción |
| sitemap.xml / robots.txt | 8 URLs `https://www.pallayweb.com/…` (sin legales ni 404); robots permite todo y apunta al sitemap |
| JSON-LD | JSON válido; `@id` únicos y referenciados; sin `aggregateRating`, `review` ni `ratingValue`; FAQ coincide con el contenido visible |
| Precios | US$ 120 / 250 / 350 en la home; «desde US$ 350» en dos páginas; sin «S/.» ni «soles» |
| Paquetes y estructura comercial | Comparados con el ZIP original: nombres, características, descripciones y botones **idénticos**; solo cambian `price` y `period` |
| Rendimiento (laboratorio, localhost, sin throttling) | FCP ≈ 0,17 s, LCP ≈ 0,9 s (escritorio) / 0,1 s (móvil), CLS 0; 6 peticiones; JS 342 KB (109 KB gzip), CSS 38 KB (7 KB gzip), fuente 47 KB, imagen 65 KB. **No sustituye una medición real con Lighthouse/PageSpeed sobre el dominio publicado.** |
| Seguridad de dependencias | `npm audit --omit=dev`: 0 vulnerabilidades |

## 3. SEO internacional: decisiones
- Un solo idioma (`es`) y una sola versión del sitio: **no hay `hreflang`** (no existen versiones lingüísticas o regionales equivalentes) ni páginas por país.
- `og:locale = es_LA`; contenido en español neutro.
- Palabras clave: servicios con intención de contratación (diseño de páginas web, tiendas online, landing pages, desarrollo a medida, SEO, mantenimiento), sin duplicar páginas por geografía.
- Arquitectura: home → 6 servicios + contacto, enlazados desde tarjetas, footer, «servicios relacionados» y migas de pan. Encabezados h1 → h2 → h3 sin saltos.

## 4. Errores o límites que no pude resolver
- **Tipo de cambio:** no accedí a una fuente oficial (SBS/BCRP/SUNAT bloqueadas); por eso se usaron los precios fijados por el titular.
- **Lighthouse/PageSpeed y Core Web Vitals reales:** no medibles desde aquí sobre el dominio real.
- **Redirecciones y HTTPS del hosting:** configuradas en archivos pero no probadas en tu hosting.
- **Dependencias de desarrollo:** `npm audit` (completo) muestra avisos en herramientas de desarrollo (Vite/esbuild, ESLint, glob/minimatch). No llegan al sitio publicado; corregirlos de raíz exige subir Vite a una versión mayor, lo que excede lo autorizado.
- **Archivos sin uso:** `public/imagenes/portada.jpeg` (570 KB) y `crear_pagina_web_portada_11zon.webp` (262 KB) siguen en `public/` y se publican aunque ninguna página los usa; elimínalos si no los necesitas.
- **Portafolio:** sigue oculto; su contenido era de ejemplo.

## 5. Tareas pendientes que requieren intervención externa
| # | Tarea | Dónde / quién |
|---|---|---|
| 1 | Publicar `dist/` y configurar HTTPS, redirección sin www → www y 404 real | Hosting / DNS (`docs/PUBLICACION.md`) |
| 2 | Verificar propiedad de dominio, enviar `sitemap.xml` y solicitar indexación de las 8 páginas | Google Search Console |
| 3 | Confirmar: correo real, «Entrega en 7 días», «Soporte 30 días», «CMS editable», «A/B testing», «CDN global», «Reportes mensuales», US$ 350 del plan Empresa | Titular |
| 4 | Confirmar qué tecnologías de `TECH_PENDING_CONFIRMATION` se ofrecen realmente | Titular |
| 5 | Decidir si se mantiene el compromiso de respuesta (p. ej., 24 h) antes de volver a publicarlo | Titular |
| 6 | Redactar y revisar legalmente Privacidad y Términos; luego activar rutas, sitemap y enlaces del footer | Abogado + titular (`docs/LISTA-VERIFICACION-LEGAL.md`) |
| 7 | Sustituir la imagen de portada por capturas reales de proyectos y regenerar `og-image.jpg` | Titular (`docs/IMAGEN-PORTADA.md`) |
| 8 | Medir Core Web Vitals reales con PageSpeed Insights tras publicar | Titular / hosting |
| 9 | Añadir perfiles sociales reales como `sameAs` en `src/seo/schema.ts` (solo si existen) | Titular |
| 10 | Mostrar testimonios/portafolio solo cuando sean reales y verificables | Titular |
