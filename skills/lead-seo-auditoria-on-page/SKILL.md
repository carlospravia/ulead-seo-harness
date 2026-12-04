---
name: lead-seo-auditoria-on-page
description: "Audita una página (URL) con evidencia citada [E#]: contenido, title, meta description, canonical, encabezados y JSON-LD. Úsala para una auditoría SEO on-page o revisar una ficha de producto."
---

# Auditoría on-page con evidencia (flujo A)

Una skill es un flujo reutilizable: pasos fijos que la IA sigue para una tarea. Este archivo funciona igual si lo adjuntas a un chat o si un agente lo encuentra en la carpeta.

**Antes de empezar, lee y aplica [las reglas comunes](../../reglas/reglas-comunes.md).** En un chat, adjúntalas junto con este archivo.

## Cuándo usarlo

Cuando quieres revisar una página concreta (una URL) y obtener una lista corta de hallazgos que puedas defender con evidencia.

## Insumos (lo que aportas tú)

1. La URL de la página.
2. La evidencia disponible, una o varias de estas:
   - Texto visible (copiado de la página).
   - HTML guardado (código fuente de la página).
   - Captura de pantalla.
   - Opcional: filas exportadas de Screaming Frog (CSV) — solo reales, nunca inventadas. Ejemplo: [screaming-frog-internal-html.csv](../../evidencia/pataclub-alimento-senior/screaming-frog-internal-html.csv) ([E9]).
3. Una lista «Evidencia» numerada (`E1`, `E2`…) que diga qué es cada archivo o fragmento.

Sirve para cualquier página: la de PataClub es solo el ejemplo de la clase.
Si falta un insumo, pídelo antes de empezar y di cuáles necesitas. Si solo recibes la URL y no puedes abrirla, pide el texto visible o el HTML guardado: no audites de memoria.

## Pasos (lo que hace la IA)

1. **Declara el modo.** Di qué evidencia recibiste: «solo texto visible», «con HTML», «con Screaming Frog».
2. **Revisa** lo que esa evidencia permite revisar: contenido, coherencia entre secciones, afirmaciones sin respaldo, datos de producto; y, si hay HTML: title, meta description, canonical, encabezados, alt de imágenes, datos estructurados (JSON-LD), meta robots.
3. **Escribe la tabla de hallazgos** con estas columnas, en este orden:

   | URL | Hallazgo | Evidencia | Efecto | Recomendación |
   |---|---|---|---|---|

   - **Evidencia** nunca va vacía: cita `[E#]` y, si puedes, el fragmento exacto.
   - **Efecto**: qué pasa si no se corrige (para la persona usuaria, para buscadores o para la confianza). Sin promesas de posicionamiento.
   - Máximo 8 filas. Prioriza.
4. **Lista lo que quedó sin comprobar.** Si solo recibiste texto visible, escribe explícitamente que quedan sin comprobar: title, meta description, canonical, marcado de encabezados (`h1`–`h3`), alt de imágenes, datos estructurados JSON-LD, meta robots / X-Robots-Tag, enlaces internos en el código.
5. **Cierra** con «Decisiones pendientes para la persona» (R6).

## Entrega

Un informe corto en Markdown con: modo · tabla de hallazgos · sin comprobar · evidencia numerada · decisiones pendientes.
Guárdalo en [informes/](../../informes/README.md) con un nombre como `auditoria-<pagina>-<fecha>.md`.

## Cómo revisar el resultado (tú, antes de usarlo)

- [ ] ¿Cada fila tiene algo en «Evidencia»?
- [ ] Abre la evidencia citada: ¿el fragmento dice realmente lo que la fila afirma? (Que la celda tenga texto no basta.)
- [ ] ¿Algún hallazgo habla de algo que la evidencia no permite ver? (Ej.: opinar del JSON-LD cuando solo diste texto visible.) Si es así, muévelo a «sin comprobar».
- [ ] ¿Hay promesas de posicionamiento o cifras inventadas? Bórralas.
- [ ] Decide tú qué recomendaciones aplicas y en qué orden.

Plantilla: [plantilla.md](plantilla.md) · Ejemplo: [ejemplo-resuelto.md](ejemplo-resuelto.md)
