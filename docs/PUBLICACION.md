# Cómo publicar la versión corregida

> No se publicó nada en tu hosting: todo el trabajo se hizo sobre esta copia del proyecto.

## 1. Preparar y probar en tu computador
```bash
npm ci
npm run build      # typecheck + build + prerender → dist/
npm run preview    # abre http://localhost:4173 y revisa las 8 páginas
```
Requiere Node 18 o superior. Lo que se publica es **el contenido de la carpeta `dist/`**.

## 2. Elegir el hosting (configuración incluida)
**Netlify** (`netlify.toml`): sube el proyecto a un repositorio y conéctalo (comando `npm run build`, carpeta `dist`) o arrastra `dist/` en *Deploys*. En *Domain management* define **www.pallayweb.com como dominio principal** (Netlify redirige el apex y fuerza HTTPS). La regla de `netlify.toml` también redirige `pallayweb.com` → `www`.
**Vercel** (`vercel.json`): importa el repositorio (framework *Vite*; build `npm run build`, salida `dist`). Agrega `www.pallayweb.com` y `pallayweb.com` en *Domains*; `vercel.json` ya redirige el apex a `www` y usa URLs con barra final.
**cPanel / Apache**: sube el **contenido** de `dist/` a `public_html/` (incluido `.htaccess`, que es un archivo oculto: actívalo en el administrador de archivos). El `.htaccess` fuerza HTTPS, redirige sin www → www, añade la barra final a las carpetas y sirve `404.html`. Si usas Cloudflare en modo «Flexible», quita la regla de HTTPS para evitar bucles de redirección.
Otro hosting: replica estas reglas en su panel: (a) HTTPS, (b) `pallayweb.com` → `https://www.pallayweb.com` con 301, (c) `/ruta` → `/ruta/` con 301, (d) servir `404.html` con **estado HTTP 404**.

## 3. DNS
- `www` → CNAME al destino que indique tu hosting.
- Dominio raíz (`pallayweb.com`) → registros A/ALIAS que indique tu hosting, solo para poder redirigir a `www`.

## 4. Verificar después de publicar
```bash
curl -sI http://pallayweb.com/          # 301 → https://www.pallayweb.com/
curl -sI https://pallayweb.com/         # 301 → https://www.pallayweb.com/
curl -sI https://www.pallayweb.com/tiendas-online      # 301 → /tiendas-online/
curl -sI https://www.pallayweb.com/no-existe/          # 404
curl -s  https://www.pallayweb.com/ | grep -c "Páginas web profesionales"   # ≥ 1: el HTML trae el contenido
```
Abre `https://www.pallayweb.com/sitemap.xml` y `/robots.txt`. Prueba la página compartiendo el enlace en WhatsApp o con un depurador de Open Graph.

## 5. Google Search Console
1. Agrega la propiedad **de dominio** `pallayweb.com` (verificación por DNS) o las dos versiones de prefijo de URL; conserva la actual (`www`).
2. *Sitemaps* → envía `https://www.pallayweb.com/sitemap.xml` (reemplaza al antiguo).
3. *Inspección de URL* → «Probar URL publicada» y «Solicitar indexación» para las 8 páginas; comprueba que el HTML renderizado muestra el texto y que el canonical es el esperado.
4. En 1-2 semanas revisa *Páginas* (indexadas / excluidas) y *Experiencia → Core Web Vitals*.
5. Con la prueba de resultados enriquecidos de Google, valida los datos estructurados de la home y de una página de servicio.

## 6. Qué NO hacer
- No cambies el dominio canónico en un solo lugar: usa `SITE_URL` en `src/content/site.ts`, las reglas de redirección y vuelve a compilar.
- No publiques testimonios, reseñas ni calificaciones hasta que sean reales y verificables.
