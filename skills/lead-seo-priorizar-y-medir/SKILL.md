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

## Pasos

Roles: **Persona** aporta los hallazgos y lo que sabe del equipo → **IA** propone la tabla y la revisa → **Persona** decide el orden final.

1. **Acciones (IA).** Convierte cada hallazgo en una sola acción concreta que se pueda terminar («quitar `aggregateRating` del JSON-LD»). Produce: una lista de acciones, cada una con el hallazgo y la evidencia `[E#]` de donde sale. No añadas acciones que no salgan de un hallazgo.
2. **Tabla (IA).** Una fila por acción, con estas columnas y en este orden:

   | Acción | Impacto | Esfuerzo | Prioridad | Métrica | Cómo y cuándo medir | Responsable |
   |---|---|---|---|---|---|---|

   - **Impacto**: Alto, Medio o Bajo, con su razón y su `[E#]`. Sin promesas de posicionamiento ni cifras de tráfico.
   - **Esfuerzo**: Alto, Medio o Bajo solo si la persona lo dijo. Si no, `[PENDIENTE: estimación de esfuerzo; quién puede darla]`.
   - **Prioridad**: 1, 2, 3… Es una propuesta. Di en una línea el criterio que usaste.
   - **Métrica**: qué comprobación o número cambia cuando la acción está hecha. Debe poder verificarse («la FAQ y la ficha dicen lo mismo»). No inventes valores de partida.
   - **Cómo y cuándo medir**: herramienta o revisión, fecha de línea base y fecha de revisión. Si la persona no dio fechas, `[PENDIENTE: fecha de revisión; quien coordina]`.
   - **Responsable**: una persona, no un área. Si nadie la nombró, `[PENDIENTE: responsable; quien coordina]`.
   - Celdas cortas: una idea por celda. El detalle de lo que falta va en «Decisiones pendientes para la persona».
   - Si la acción toca salud, nutrición o temas legales, conserva la marca `[EXPERTO: …]` del hallazgo.
3. **Revisión crítica (IA, una sola vez).** Relee la tabla y lista objeciones numeradas: acciones que en realidad son dos, impactos sin evidencia, métricas que no se pueden verificar, prioridades que dependen de algo pendiente. Solo objeta, no reescribas.
4. **Decisión (Persona).** Confirmas o cambias el orden, y anotas responsable y fechas donde los sepas. Tú decides qué se hace primero.

## Entrega

Un archivo Markdown con: insumos · tabla de acciones · criterio de prioridad · revisión crítica · tus decisiones · evidencia numerada.
Guárdalo en [informes/](../../informes/README.md) con un nombre como `prioridades-<pagina>-<fecha>.md`.
Al final, la sección «Decisiones pendientes para la persona».

## Cómo revisar el resultado

- [ ] ¿Cada acción sale de un hallazgo? Abre el `[E#]` de tres filas al azar: ¿dice eso?
- [ ] ¿Algún impacto promete posiciones, tráfico o ventas? Bórralo.
- [ ] ¿Hay esfuerzos, fechas o responsables que tú no diste y que no están marcados como `[PENDIENTE: …]`?
- [ ] ¿Cada métrica se puede comprobar con algo que tienes a mano?
- [ ] ¿El orden final lo decidiste tú?

Plantilla: [plantilla.md](plantilla.md) · Ejemplo: [ejemplo-resuelto.md](ejemplo-resuelto.md)
