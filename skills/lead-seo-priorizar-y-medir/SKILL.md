---
name: lead-seo-priorizar-y-medir
description: "Ordena los hallazgos de una auditoría en una tabla de acciones con impacto, esfuerzo, prioridad, métrica y responsable. Úsala para priorizar tareas SEO y definir cómo medir si funcionaron."
---

# Priorizar y medir (flujo C)

Una skill es un flujo reutilizable: pasos fijos que la IA sigue para una tarea. Este archivo funciona igual si lo adjuntas a un chat o si un agente lo encuentra en la carpeta.

**Antes de empezar, lee y aplica [las reglas comunes](../../reglas/reglas-comunes.md).** En un chat, adjúntalas junto con este archivo.

## Cuándo usarla

Cuando ya tienes hallazgos (por ejemplo, de la [skill de auditoría](../lead-seo-auditoria-on-page/SKILL.md), flujo A) y necesitas decidir qué hacer primero y cómo saber si funcionó. No sirve para encontrar hallazgos nuevos: eso es la auditoría.

## Insumos (lo que aportas tú)

| Insumo | Ejemplo |
|---|---|
| Tabla de hallazgos, con su evidencia `[E#]` | La tabla del informe de auditoría del alimento senior |
| Fuentes | La misma lista «Evidencia» numerada (`E1`, `E2`…) de la auditoría |
| Lo que sabes del equipo (opcional) | «Contenido lo lleva Ana; los cambios de código tardan dos semanas» |
| Fecha de hoy | Para la línea base y la fecha de revisión |

Si falta la tabla de hallazgos o la lista de evidencia, pídelas antes de empezar. Si falta lo del equipo, sigue y marca lo que no sepas.
Lo que la persona cuente en el chat (quién hace qué, un reclamo) entra en «Evidencia» como una fuente nueva: «E10: dicho por la persona en el chat, <fecha>».

## Pasos

Roles: **Persona** aporta los hallazgos y lo que sabe del equipo → **IA** propone la tabla y la revisa → **Persona** decide el orden final → **IA** entrega.

1. **Acciones (IA).** Convierte cada hallazgo en una sola acción concreta que se pueda terminar («quitar `aggregateRating` del JSON-LD»). Si un hallazgo pide dos cosas, son dos acciones. Produce: una lista de acciones, cada una con el hallazgo y la evidencia `[E#]` de donde sale. No añadas acciones que no salgan de un hallazgo.
2. **Tabla (IA).** Una fila por acción, con estas columnas y en este orden:

   | Prioridad | Acción | Impacto | Esfuerzo | Métrica | Cómo y cuándo medir | Responsable |
   |---|---|---|---|---|---|---|

   - **Prioridad**: 1, 2, 3… Es una propuesta. Di el criterio que usaste en una sola frase, debajo de la tabla.
   - **Acción**: con palabras sencillas. Si necesitas un término técnico (canonical, `h1`), explícalo en media línea debajo de la tabla.
   - **Impacto**: Alto, Medio o Bajo, con su razón y su `[E#]`. Sin promesas de posicionamiento ni cifras de tráfico.
   - **Esfuerzo**: Alto, Medio o Bajo solo si la persona lo dijo **para esa acción**. No lo extiendas a acciones parecidas ni lo deduzcas («es fácil», «es rápido»). Si no, `[PENDIENTE]`.
   - **Métrica**: qué comprobación o número cambia cuando la acción está hecha. Debe poder verificarse con lo que la persona tiene a mano; si hace falta mirar el código o una herramienta que no mencionó, di cómo en una línea en «Decisiones pendientes para la persona». No inventes valores de partida.
   - **Cómo y cuándo medir**: la comprobación y la fecha de revisión, nada más. La línea base va una sola vez, en «Insumos». Si la persona no dio fecha, `[PENDIENTE]`.
   - **Responsable**: una persona con nombre, y solo nombres que la persona escribió en la conversación (no el de su cuenta ni otro que deduzcas). «La agencia», «el equipo web» o «tú o la agencia» no valen: escribe `[PENDIENTE]` y anota en «Decisiones pendientes» que falta la persona de contacto de ese proveedor o área.
   - **Celdas cortas**: una idea por celda y, como mucho, 12 palabras. Dentro de la tabla las marcas van abreviadas: `[PENDIENTE]`, `[EXPERTO: veterinario]`. El detalle de cada marca (qué falta y quién puede darlo) va en «Decisiones pendientes para la persona».
   - Si la acción toca salud, nutrición o temas legales, lleva `[EXPERTO: …]`, aunque el hallazgo no lo traiga.
   - Si la persona pide una versión más corta, quita columnas o texto, nunca marcas: `[EXPERTO]` y `[PENDIENTE]` se quedan.
3. **Revisión crítica (IA, una sola vez).** Relee la tabla y lista objeciones numeradas: acciones que en realidad son dos, impactos sin evidencia o con evidencia débil, métricas que no se pueden verificar, prioridades que dependen de algo pendiente. Solo objeta, no reescribas. Nombra cada acción por su texto corto, no por un número: el orden puede cambiar. Termina tu mensaje pidiendo la decisión del paso 4 en tres preguntas cortas: orden, responsables y fechas.
4. **Decisión (Persona).** Confirmas o cambias el orden, y anotas responsable y fechas donde los sepas. Tú decides qué se hace primero.
5. **Entrega (IA).** En cuanto la persona responda al paso 4, entrega el documento completo de «Entrega», aunque no lo pida y antes de ofrecer cualquier otra ayuda. Repite la tabla entera con sus cambios aplicados; no remitas a mensajes anteriores ni cambies nada que ella no haya pedido. Copia la revisión crítica tal cual; si una decisión resolvió una objeción, añade «(resuelta: …)» al lado. Lo que dejó sin responder queda como `[PENDIENTE]` y lo preguntas otra vez, en una línea, al final de «Decisiones pendientes para la persona».

## Entrega

Un documento en Markdown con: insumos (con la línea base) · tabla de acciones · criterio de prioridad · revisión crítica · tus decisiones · evidencia numerada.
Si trabajas con un agente en el repositorio, guárdalo en [informes/](../../informes/README.md) con un nombre como `prioridades-<pagina>-<fecha>.md`. Si trabajas en un chat y no puedes guardar archivos, entrega el documento completo en un solo bloque para copiar y no menciones carpetas.
Al final, la sección «Decisiones pendientes para la persona».

## Cómo revisar el resultado

- [ ] ¿Cada acción sale de un hallazgo? Abre el `[E#]` de tres filas al azar: ¿dice eso?
- [ ] ¿Algún impacto promete posiciones, tráfico o ventas? Bórralo.
- [ ] ¿Hay esfuerzos, fechas o responsables que tú no diste y que no están marcados como `[PENDIENTE]`? Mira sobre todo los esfuerzos: ¿lo dijiste para esa acción?
- [ ] ¿Recibiste la tabla completa al final, con tus cambios y con todas las marcas `[EXPERTO]`?
- [ ] ¿Cada métrica se puede comprobar con algo que tienes a mano?
- [ ] ¿El orden final lo decidiste tú?

Plantilla: [plantilla.md](plantilla.md) · Ejemplo: [ejemplo-resuelto.md](ejemplo-resuelto.md)
