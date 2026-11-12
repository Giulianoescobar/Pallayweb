# Precios: PEN → USD

**Decisión del titular (12-nov-2026):** los precios publicados en soles se reemplazan por valores fijos en dólares estadounidenses. **No se aplicó tipo de cambio ni redondeo**: la conversión automática se descartó por instrucción expresa. (Antes de esa decisión se intentó obtener un tipo de cambio oficial —SBS, BCRP, SUNAT— pero esas páginas no eran accesibles desde el entorno de trabajo; no se usó ningún valor estimado.)

| Plan | Precio original (PEN) | Tipo de cambio | Resultado de conversión | Precio final publicado (USD) | Etiqueta |
|---|---|---|---|---|---|
| Emprende | S/. 399 | No aplica (precio fijado por el titular) | No aplica | **US$ 120** | `USD` |
| Negocio | S/. 799 | No aplica (precio fijado por el titular) | No aplica | **US$ 250** | `USD` |
| Empresa | S/. 1299 («desde») | No aplica (precio fijado por el titular) | No aplica | **US$ 350** | `USD · DESDE` |

- Se conservan nombres de plan, características, estructura y botones; solo cambian `price` y `period` en `src/content/plans.ts`.
- Se añadió bajo los planes: «Precios expresados en dólares estadounidenses (USD).»
- Las páginas de *Desarrollo web a medida* y *Tiendas online* citan ahora «desde US$ 350 (dólares estadounidenses)» en lugar de «S/. 1299».
- No hay precios en euros ni conversión automática.

**Para confirmar:** US$ 350 para el plan Empresa podría quedar por debajo del equivalente en dólares de S/. 1299 (depende del tipo de cambio vigente). Si el cambio no fue intencional, ajústalo en `src/content/plans.ts` y en las dos preguntas frecuentes de `src/content/pages.ts`.
