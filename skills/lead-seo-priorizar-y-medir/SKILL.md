---
name: lead-seo-priorizar-y-medir
description: "Ordena los hallazgos de una auditoría en una tabla de acciones con impacto, esfuerzo, prioridad, métrica y responsable. Úsala para priorizar tareas SEO y definir cómo medir si funcionaron."
---

# Priorizar y medir (flujo C)

**Antes de empezar, lee y aplica [las reglas comunes](../../reglas/reglas-comunes.md).** En un chat, adjúntalas junto con este archivo.

## Cuándo usarla

Cuando ya tienes hallazgos (por ejemplo, de la [skill de auditoría](../lead-seo-auditoria-on-page/SKILL.md)) y necesitas decidir qué hacer primero y cómo saber si funcionó. No sirve para encontrar hallazgos nuevos.

## Insumos (lo que aportas tú)

| Insumo | Ejemplo |
|---|---|
| Tabla de hallazgos y su evidencia `[E#]` | La del informe de auditoría |
| Lo que sabes del equipo (opcional) | «Contenido lo lleva Ana; un cambio de texto le toma una hora» |
| Fecha de hoy | 4 de diciembre de 2026 |

Si faltan los hallazgos o la evidencia, pídelos antes de empezar. Lo que la persona cuente en el chat se cita como una fuente más: «E10: dicho por la persona, <fecha>».

## Pasos

1. **Tabla (IA).** Una fila por acción. Cada acción sale de un hallazgo y se puede terminar; si un hallazgo pide dos cosas, son dos filas.

   | Prioridad | Acción | Impacto | Esfuerzo | Cómo comprobarlo y cuándo | Responsable |
   |---|---|---|---|---|---|

   - **Impacto**: Alto, Medio o Bajo, con su razón y su `[E#]`. Sin promesas de posiciones, tráfico ni ventas.
   - **Esfuerzo, responsable y fecha**: solo lo que la persona escribió para esa acción. Nada deducido ni extendido a otras acciones. Un área o un proveedor no es un responsable. Si falta, `[PENDIENTE]`.
   - **Cómo comprobarlo**: algo que la persona pueda verificar por su cuenta cuando la acción esté hecha.
   - **Celdas**: una idea, 12 palabras como máximo, con palabras sencillas. Las marcas van cortas (`[PENDIENTE]`, `[EXPERTO: veterinario]`) y su detalle va en «Decisiones pendientes para la persona». Las marcas no se quitan nunca.
   - **Prioridad**: es una propuesta. Di tu criterio en una frase, debajo de la tabla.
2. **Revisión crítica (IA, una sola vez).** Lista objeciones numeradas: acciones que son dos, impactos con evidencia débil, comprobaciones que la persona no puede hacer, prioridades que dependen de algo pendiente. Solo objeta. Nombra cada acción por su texto, no por su número. Termina pidiendo tres cosas: orden, responsables y fechas.
3. **Decisión (Persona).** Confirmas o cambias el orden y das los responsables y fechas que sepas.
4. **Entrega (IA).** En cuanto la persona responda, entrega el documento completo sin esperar a que lo pida: la tabla entera con solo los cambios que pidió y la revisión crítica tal cual, con «(resuelta: …)» donde corresponda. Lo que no respondió sigue como `[PENDIENTE]` y lo preguntas otra vez al final.

## Entrega

Un documento con: insumos · tabla de acciones · criterio de prioridad · revisión crítica · tus decisiones · evidencia numerada · «Decisiones pendientes para la persona».
En un chat, entrégalo en un solo bloque para copiar. Con un agente en el repositorio, guárdalo en [informes/](../../informes/README.md).

## Cómo revisar el resultado

- [ ] ¿Cada acción sale de un hallazgo? Abre el `[E#]` de tres filas al azar.
- [ ] ¿Algún impacto promete posiciones, tráfico o ventas? Bórralo.
- [ ] ¿Hay esfuerzos, fechas o responsables que tú no diste para esa acción?
- [ ] ¿Puedes hacer tú cada comprobación?
- [ ] ¿El orden final lo decidiste tú?

Plantilla: [plantilla.md](plantilla.md) · Ejemplo: [ejemplo-resuelto.md](ejemplo-resuelto.md)
