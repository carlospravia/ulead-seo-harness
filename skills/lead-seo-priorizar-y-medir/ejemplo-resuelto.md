# Ejemplo resuelto · Flujo C con el alimento senior de PataClub

> **Ejemplo didáctico, salida de IA sin editar.** Claude Sonnet vía Claude Code 2.1.332 (`claude -p`), 4 de diciembre de 2026, invocando `/lead-seo-priorizar-y-medir`. Una sola corrida; solo se convirtieron en enlaces las dos rutas de los insumos. Sitio, producto y la persona «Marta Solís» son ficticios.

El pedido fue: «Usa los hallazgos de la corrida 2 (las 7 filas) del ejemplo de auditoría y la evidencia. Del equipo solo sé esto: el contenido de las fichas lo edita Marta Solís y un cambio de texto le toma menos de una hora; los cambios de código los hace un proveedor externo y no sé cuánto tardan. Hoy es 4 de diciembre de 2026.»

Fíjate en tres cosas: el esfuerzo solo aparece donde la persona lo dijo, ninguna fila promete posiciones y las fechas que nadie dio quedaron como `[PENDIENTE: …]`. Las celdas salieron largas: después de esta corrida se añadió a la skill la regla de celdas cortas, que no se volvió a probar.

---

Informe en la respuesta, sin archivos guardados. Fecha: 4 de diciembre de 2026. Sigue el flujo C (`skills/lead-seo-priorizar-y-medir/SKILL.md`) y las reglas R1–R6.

## 1. Insumos

- **Hallazgos:** las 7 filas de la corrida 2 de [el ejemplo de auditoría](../lead-seo-auditoria-on-page/ejemplo-resuelto.md).
- **Evidencia:** [fuentes.md](../../evidencia/pataclub-alimento-senior/fuentes.md), E1–E8, consultada el 3 dic 2026. La corrida 2 no usa E9.
- **Equipo (lo único que dijiste):**
  - Marta Solís edita el contenido de las fichas.
  - Un cambio de texto le toma menos de una hora.
  - Los cambios de código los hace un proveedor externo, y no se sabe cuánto tardan.
- **Fecha de hoy:** 4 dic 2026. La evidencia refleja la página al 3 dic 2026.

## 2. Tabla de acciones

El esfuerzo «Bajo» solo se asignó a las ediciones de texto que Marta hace en menos de una hora. El resto queda `[PENDIENTE]`, porque no lo dijiste. Toda fila marcada `[EXPERTO]` conserva la marca de la auditoría.

| # | Acción (hallazgo) | Impacto | Esfuerzo | Prioridad | Métrica | Cómo y cuándo medir | Responsable |
|---|---|---|---|---|---|---|---|
| A | Corregir la FAQ «¿Sirve para cualquier perro mayor?» para que repita los límites de la ficha: 7+ años y hasta 25 kg. | **Alto.** La FAQ dice «apto para todos los perros mayores» [E5] y la ficha limita a «hasta 25 kg» [E3]. Quien tiene un perro grande puede comprar lo que no le corresponde. | **Bajo** (texto; Marta, menos de 1 h) | **1** | La FAQ y la ficha dicen lo mismo sobre edad y peso. | Revisión manual de la ficha publicada. Línea base: texto de [E5] y [E3] al 3 dic 2026. `[PENDIENTE: fecha de revisión; quien coordina]` | Marta Solís |
| B | Retirar «Recomendado por veterinarios» del resumen. Si luego se consigue una fuente verificable, se puede volver a poner con ella. | **Alto.** Afirmación de autoridad sin respaldo en la evidencia [E1]; no hay fuente externa ni veterinario con nombre. | **Bajo** (texto; Marta, menos de 1 h) | **2** | La frase ya no aparece en la ficha, o aparece con su fuente visible. | Revisión manual del resumen. Línea base: [E1] al 3 dic 2026. `[PENDIENTE: fecha de revisión; quien coordina]` | Marta Solís |
| C | Quitar `aggregateRating` (4,8 / 126 reseñas) del JSON-LD hasta que existan reseñas reales visibles en la página. | **Medio.** El marcado declara reseñas que la página no muestra [E7]; no hay reseñas visibles [E1]–[E5]. Es un riesgo de incumplir las directrices de datos estructurados de Google, citadas en la auditoría. | `[PENDIENTE: estimación de esfuerzo; quién puede darla]` (código; proveedor externo) | **3** | El JSON-LD de la página ya no contiene `aggregateRating`. | Ver el código fuente de la página (como [E7]). Línea base: [E7] al 3 dic 2026. `[PENDIENTE: fecha de revisión; quien coordina]` | `[PENDIENTE: responsable; quien coordina]` (el proveedor aporta la persona). `[PENDIENTE: ¿existen esas 126 reseñas?; lo confirma el equipo de la tienda]` |
| D | Añadir una advertencia para perros con enfermedades (p. ej., renales) y sugerir consulta veterinaria. | **Alto.** Ninguna sección lo menciona [E1]–[E5]; riesgo para perros con condiciones de salud. | **Bajo** solo para escribir y publicar el texto (Marta). `[PENDIENTE: tiempo de la revisión experta; quién puede darlo]` | **4** | La ficha incluye la advertencia, y consta quién la revisó. | Revisión manual de la ficha. Línea base: ausencia en [E1]–[E5] al 3 dic 2026. `[PENDIENTE: fecha de revisión; quien coordina]` | Marta Solís (edición). `[EXPERTO: revisar el texto de la advertencia; veterinario]`. `[PENDIENTE: nombre del veterinario; quien coordina]` |
| E | Reformular o respaldar la frase «ayudan a mantener articulaciones sanas»: declarar cantidades y fuente de glucosamina/condroitina, o quitar la promesa. | **Medio.** Promesa de salud sin cantidades ni fuente [E2]; los ingredientes no traen cantidades [E3]. | **Bajo** solo para la edición (Marta). `[PENDIENTE: tiempo de la revisión experta y de obtener las cantidades; quién puede darlo]` | **5** | La frase en la ficha coincide con lo que respalda una fuente citada, o ya no está. | Revisión manual de la descripción. Línea base: [E2] y [E3] al 3 dic 2026. `[PENDIENTE: fecha de revisión; quien coordina]` | Marta Solís (edición). `[EXPERTO: revisar la afirmación y las cantidades; veterinario o nutricionista animal]`. `[PENDIENTE: nombre del experto; quien coordina]` |
| F | Declarar si el alimento es completo y balanceado, una vez confirmado por el fabricante. | **Medio.** La persona no sabe si basta como dieta única; las especificaciones no lo declaran [E3]. | `[PENDIENTE: estimación de esfuerzo; quién puede darla]` (depende de la respuesta del fabricante) | **6** | Las especificaciones de la ficha incluyen la declaración, respaldada por una confirmación del fabricante. | Revisión manual de la ficha. Línea base: ausencia en [E3] al 3 dic 2026. `[PENDIENTE: fecha de revisión; quien coordina]` | `[PENDIENTE: responsable de contactar al fabricante; quien coordina]`. Marta Solís puede editar el texto cuando haya respuesta. `[PENDIENTE: confirmar con el fabricante si es completo y balanceado]` |
| G | Añadir una guía de transición desde el alimento anterior. | **Medio.** La ficha solo trae la ración diaria [E4]; falta una respuesta clave para la compra. | **Bajo** solo para la edición (Marta). `[PENDIENTE: tiempo de la revisión experta; quién puede darlo]` | **7** | La ficha incluye la guía y consta quién la revisó. | Revisión manual de la ficha. Línea base: [E4] al 3 dic 2026. `[PENDIENTE: fecha de revisión; quien coordina]` | Marta Solís (edición). `[EXPERTO: revisar la guía de transición; veterinario]`. `[PENDIENTE: nombre del veterinario; quien coordina]` |

## 3. Criterio de prioridad (propuesta)

Primero lo que corrige un riesgo ya visible para quien compra y no depende de nadie más. Esas son A y B, que además caben en menos de una hora de Marta. Después va lo que depende de un tercero, como el proveedor de código, el experto o el fabricante. Dentro de eso, el riesgo de salud (D) va antes que las mejoras de información (E, F, G). Los impactos son mi juicio sobre la evidencia, no una medición.

## 4. Revisión crítica (una sola vez, solo objeciones)

1. **B** son dos opciones: retirar la frase o conseguir la fuente. La tabla toma «retirar». Si se prefiere conseguir la fuente, el esfuerzo deja de ser Bajo y pasa a `[PENDIENTE]`.
2. **D, E y G** en realidad son dos pasos cada una: revisión experta y edición. El «Bajo» cubre solo la edición, así que el esfuerzo real de estas filas es desconocido.
3. **E** mezcla dos caminos: conseguir cantidades con fuente, o quitar la promesa. Cuál aplica depende de datos que la evidencia no tiene.
4. **C** depende de dos pendientes: si las 126 reseñas existen y cuánto tarda el proveedor. Si existen, la acción pasaría de «quitar» a «mostrar», y la prioridad 3 podría cambiar.
5. **F** tiene prioridad 6 sin saber cuándo responderá el fabricante; podría subir o bajar según eso.
6. Las prioridades 4 a 7 dependen de un experto aún sin nombre. Sin ese nombre no se puede fijar una fecha.
7. Los impactos «Alto» de A, B y D se apoyan en la ausencia de respaldo en la evidencia. No hay evidencia de daño real ni de cuántas personas lo ven.
8. Las métricas de D, E y G («consta quién la revisó») se pueden comprobar solo si alguien registra el nombre del revisor. Hoy nadie lo registra.
9. Ninguna fila tiene fecha de revisión, porque no diste fechas.
10. La corrida 2 no incluye E9. El rastreo opcional mostró `noindex, follow` en `X-Robots-Tag` (ver «Nota · Si añades Screaming Frog» en `ejemplo-resuelto.md`). No es uno de los 7 hallazgos, así que no hay acción para él. Si E9 es real, la página no se indexaría y las demás acciones perderían parte de su sentido.

## 5. Tus decisiones

Todavía no hay decisiones tomadas. La tabla es una propuesta.

## Evidencia

Fuente: `evidencia/pataclub-alimento-senior/fuentes.md`. Solo aparecen las citadas aquí.

- **[E1] Ficha · Resumen:** «Recomendado por veterinarios», precio, stock, SKU.
- **[E2] Ficha · Descripción:** glucosamina, condroitina, aceite de pescado.
- **[E3] Ficha · Especificaciones:** 7 años o más, hasta 25 kg, ingredientes sin cantidades.
- **[E4] Ficha · Ración diaria:** tabla de peso a gramos.
- **[E5] Ficha · Preguntas frecuentes:** «Sí, es apto para todos los perros mayores».
- **[E7] Código HTML · Datos estructurados:** `aggregateRating` 4,8 con 126 reseñas.

No hay fuente externa, reseñas visibles ni cantidades de glucosamina o condroitina.

## Decisiones pendientes para la persona

- ¿Confirmas el orden propuesto (A a G) o lo cambias?
- En B: ¿se retira la frase o se busca la fuente?
- ¿Quién coordina y quién es el veterinario o nutricionista que revisa D, E y G?
- ¿Cuáles son las fechas de revisión de cada acción, que no se dieron?
- En C: ¿existen las 126 reseñas? ¿Quién del proveedor hace el cambio y cuánto tarda?
- En F: ¿quién contacta al fabricante?
- ¿Se verifica el `noindex` de E9 antes de invertir en el resto?
