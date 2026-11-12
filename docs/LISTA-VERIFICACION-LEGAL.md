# Lista de verificación legal (Privacidad y Términos y condiciones)

> **Esto NO es asesoría legal ni un texto legal.** Es una lista de información que el negocio debe reunir y de obligaciones que un abogado debe verificar antes de publicar los documentos definitivos. Los nombres de normas están citados para orientar la revisión; **verifica su vigencia y aplicabilidad con un profesional** en cada país.

## Estado en el proyecto
- Rutas preparadas: `/politica-de-privacidad/` y `/terminos-y-condiciones/`.
- Muestran «Documento en preparación», llevan `noindex`, no están en el sitemap ni enlazadas en el footer.
- Para publicar: reemplaza el contenido de `src/components/pages/LegalPending.tsx` por el texto definitivo (o crea un componente nuevo), cambia `indexable` a `true` en `legalRoutes()` de `src/routes.tsx`, añádelas al sitemap y enlázalas en el footer (`LEGAL_PAGES` en `src/content/pages.ts`).

## 1. Datos del negocio que hay que aportar (no se inventan)
- [ ] Titular legal: persona natural o razón social, número de identificación tributaria (RUC u otro) y domicilio legal.
- [ ] Correo y canal oficiales para temas de privacidad y legales.
- [ ] ¿Opera como persona natural o como empresa? ¿En qué país tributa?
- [ ] ¿Atiende a **empresas (B2B)**, a **consumidores (B2C)** o a ambos?
- [ ] ¿Tiene presencia, representante o socios en la UE/EE. UU./otros países? (Hoy el sitio solo declara Lima, Perú y servicio remoto).

## 2. Tratamiento de datos: qué hace hoy el sitio (según el código)
- El formulario de contacto **no envía datos a un servidor propio**: abre un chat de WhatsApp con nombre, correo, servicio y mensaje ya escritos; el usuario decide enviarlo (WhatsApp/Meta actúa como proveedor).
- Contacto directo por correo y WhatsApp: los mensajes que recibe el negocio sí son datos personales.
- No hay analítica, publicidad, cookies propias ni de terceros en el código. La fuente Inter ahora es local (ya no se contacta con Google Fonts).
- **Por confirmar:** registros (logs) del hosting, herramientas que use el negocio para gestionar clientes (CRM, correo, facturación), herramientas futuras (analítica, píxeles, chat).

## 3. Información que debe contener la política de privacidad
- [ ] Identidad y contacto del responsable.
- [ ] Qué datos se recogen, para qué (finalidades) y con qué base legal.
- [ ] Con quién se comparten (encargados/proveedores: hosting, WhatsApp/Meta, correo, facturación) y transferencias internacionales.
- [ ] Plazo de conservación.
- [ ] Derechos de las personas y cómo ejercerlos.
- [ ] Cookies y tecnologías similares (si se incorporan).
- [ ] Menores de edad, seguridad y cambios de la política.

## 4. Obligaciones a verificar por jurisdicción
**Perú (el negocio opera desde Lima)**
- Ley N.º 29733 de Protección de Datos Personales y su nuevo Reglamento (D.S. N.º 016-2024-JUS): deberes de información y consentimiento, inscripción de bancos de datos y medidas de seguridad. Verificar vigencia de cada obligación.
- Código de Protección y Defensa del Consumidor (Ley N.º 29571): información al consumidor y, según el caso, Libro de Reclamaciones. Verificar si aplica a servicios digitales B2C.
- Facturación electrónica y tributación (SUNAT) por servicios prestados al exterior.

**Unión Europea / España** (cuando se ofrezcan servicios a personas ubicadas en la UE)
- Reglamento (UE) 2016/679 (RGPD): ámbito territorial extraterritorial (art. 3.2), información al interesado (arts. 13-14), contratos con encargados (art. 28), **transferencias internacionales** de datos desde la UE hacia Perú (arts. 44 y ss.; Perú no tiene decisión de adecuación: puede requerirse cláusulas contractuales tipo) y **representante en la UE** (art. 27) salvo excepciones.
- Directiva ePrivacy (2002/58/CE) y normas nacionales de cookies: relevantes en cuanto se añada analítica/publicidad.
- España: LSSI-CE (Ley 34/2002), información general del prestador (art. 10), y la normativa de consumidores si se vende a particulares. Directiva 2011/83/UE (derecho de desistimiento en contratos a distancia con consumidores).
- IVA / tributación de servicios digitales a consumidores de la UE.

**Estados Unidos y Canadá**
- EE. UU.: leyes estatales de privacidad (p. ej., California CCPA/CPRA) según umbrales; CAN-SPAM si se envían correos comerciales.
- Canadá: PIPEDA y la ley antispam CASL (consentimiento para mensajes comerciales).

**América Latina** (según los países que se atiendan)
- Brasil: LGPD (Ley 13.709/2018). México: Ley Federal de Protección de Datos Personales en Posesión de los Particulares (verificar versión vigente). Colombia: Ley 1581 de 2012. Chile: Ley 19.628 y Ley 21.719 (verificar fecha de entrada en vigor). Argentina: Ley 25.326.

## 5. Decisiones comerciales para los Términos y condiciones
- [ ] Alcance de los servicios y qué NO incluye cada plan.
- [ ] Cotizaciones, **moneda (USD)**, impuestos, forma y calendario de pago, anticipos.
- [ ] Plazos de entrega (hoy el plan Emprende anuncia «Entrega en 7 días»: confirmar si es compromiso).
- [ ] Revisiones y cambios incluidos; criterios de aceptación.
- [ ] Propiedad intelectual y licencias (¿se cede el código/diseño al cliente? ¿cuándo?), material aportado por el cliente, créditos.
- [ ] Hosting, dominio y cuentas: quién es titular y quién paga.
- [ ] Soporte y garantía (hoy «Soporte 30 días» en el plan Negocio), mantenimiento mensual, cancelación y reembolsos.
- [ ] Confidencialidad, límites de responsabilidad.
- [ ] Ley aplicable, jurisdicción y resolución de conflictos (relevante con clientes de varios países).
- [ ] Idioma de los documentos (hoy: español).

## 6. Siguiente paso
Entregar esta lista a un abogado con experiencia en protección de datos y comercio electrónico internacional, y publicar los textos solo cuando estén revisados.
