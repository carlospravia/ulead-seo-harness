# Patrón · Priorizar y medir (para la Clase 5)

Cuando ya tienes hallazgos (por ejemplo, de la skill de auditoría, flujo A), este patrón te ayuda a decidir qué hacer primero y cómo saber si funcionó.
Usa las mismas [reglas comunes](../reglas/reglas-comunes.md): cada acción remite a evidencia, lo que falta se marca y **la persona decide**.

> Este patrón ya es una skill: [lead-seo-priorizar-y-medir](../skills/lead-seo-priorizar-y-medir/SKILL.md) (flujo C), con su plantilla y un ejemplo resuelto. Esta guía explica la tabla.

## Insumos

- La tabla de hallazgos (con su evidencia `[E#]`).
- Lo que sabes del equipo: quién puede hacer qué y en cuánto tiempo.

## La tabla

| Acción | Impacto | Esfuerzo | Prioridad | Métrica | Cómo y cuándo medir | Responsable |
|---|---|---|---|---|---|---|
|  | Alto / Medio / Bajo + por qué [E#] | Alto / Medio / Bajo | 1, 2, 3… |  |  |  |

Cómo llenarla:

- **Acción**: una sola cosa concreta que se pueda terminar («quitar `aggregateRating` del JSON-LD»).
- **Impacto**: con su razón y su evidencia. Sin promesas de posicionamiento.
- **Esfuerzo**: si no lo sabes, `[PENDIENTE: estimación de esfuerzo; equipo de desarrollo]`.
- **Prioridad**: la propone la IA; la confirma la persona.
- **Métrica**: qué número o comprobación cambia (p. ej., «la prueba de resultados enriquecidos ya no muestra valoraciones sin reseñas visibles»).
- **Cómo y cuándo medir**: herramienta, fecha de línea base y fecha de revisión.
- **Responsable**: una persona, no un área. Si no hay, `[PENDIENTE: responsable; quien coordina]`.

## Ejemplo corto (PataClub, alimento senior)

> **Ejemplo didáctico.** Las prioridades y responsables son ilustrativos; en tu caso los decide tu equipo.

| Acción | Impacto | Esfuerzo | Prioridad | Métrica | Cómo y cuándo medir | Responsable |
|---|---|---|---|---|---|---|
| Corregir la FAQ para que repita los límites (7+ años, hasta 25 kg) | Alto: hoy contradice la ficha [E5] vs. [E3] | Bajo | 1 | La FAQ y la ficha dicen lo mismo | Revisión manual de la página el día de la publicación | [PENDIENTE: responsable de contenido] |
| Quitar `aggregateRating` hasta mostrar reseñas reales | Alto: marcado sin contenido visible [E7] | Bajo | 2 | El JSON-LD ya no declara valoración | Ver el código fuente tras publicar | [PENDIENTE: responsable técnico] |
| Respaldar o retirar «Recomendado por veterinarios» | Medio: autoridad sin respaldo [E1] | Medio | 3 | La frase tiene fuente visible o desaparece | Revisión manual | [PENDIENTE: responsable de contenido] |

## Decisiones pendientes para la persona

Termina siempre con la lista de lo que la IA no puede decidir: orden final, responsables, fechas.
