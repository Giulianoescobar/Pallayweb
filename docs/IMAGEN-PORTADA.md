# Imagen de portada: estado actual y cómo sustituirla

## Estado actual (temporal)
- Archivo en uso: `public/imagenes/portada.webp` (1376 × 768 px, 16:9, ≈ 65 KB), generado a partir de `portada.jpeg` (original conservado en `public/imagenes/`).
- Es una imagen ilustrativa (monitor, portátil y tableta en una oficina). **No es una captura de un proyecto real.** Contiene texto distorsionado. Su `alt` ahora la describe como «Ilustración…» para no aparentar un trabajo real.
- `public/og-image.jpg` (1200 × 630) se recortó de la misma imagen y es la que aparece al compartir enlaces.
- `public/imagenes/crear_pagina_web_portada_11zon.webp` no se usa en ninguna página.

## Características recomendadas para la imagen definitiva
| Uso | Archivo | Dimensiones | Formato / peso | Notas |
|---|---|---|---|---|
| Portada del Hero | `public/imagenes/portada.webp` | **1600 × 900 px (16:9)**; mínimo 1200 × 675 | WebP, calidad ≈ 80, **≤ 120 KB**, sRGB | Se muestra a ≈ 570 px de ancho en escritorio; 1600 px cubre pantallas retina. El contenedor recorta con `object-cover`: deja los elementos importantes en el centro. |
| Imagen social (Open Graph / X) | `public/og-image.jpg` | **1200 × 630 px** | JPG, **≤ 300 KB** | Texto grande y legible, con margen de 60 px en los bordes. |

## Contenido
- Usa **capturas auténticas** de proyectos que Pallayweb haya realizado y pueda mostrar con permiso del cliente. No uses imágenes generadas, bancos de imágenes ni capturas de sitios ajenos como si fueran trabajo propio.
- Texto legible a tamaño reducido; sin marcas de terceros sin autorización.

## Cómo sustituirla
1. Guarda la nueva imagen como `public/imagenes/portada.webp` (o cambia la ruta en `src/components/sections/Hero.tsx`).
2. Si cambian las dimensiones, actualiza `width` y `height` de la etiqueta `<img>` en `Hero.tsx` (evita saltos de diseño).
3. Si cambia el nombre, actualiza también `preloadImage` en `src/routes.tsx`.
4. Escribe un `alt` que describa lo que muestra realmente.
5. Genera una nueva `public/og-image.jpg` (1200 × 630).
6. `npm run build` y revisa en el navegador.
