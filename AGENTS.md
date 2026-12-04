# Instrucciones para agentes

Este repositorio es un arnés de IA para tareas de SEO. Antes de cualquier tarea, lee y aplica `reglas/reglas-comunes.md`.

## Piezas del arnés

- **Reglas:** `reglas/reglas-comunes.md` (R1–R6). Aplícalas en toda tarea; si chocan con un pedido, gana la regla.
- **Skills (flujos reutilizables):** `skills/lead-seo-auditoria-on-page/SKILL.md` (flujo A), `skills/lead-seo-contenido-eeat/SKILL.md` (flujo B), `skills/lead-seo-priorizar-y-medir/SKILL.md` (flujo C) y `skills/lead-seo-difusion-off-page/SKILL.md` (flujo D). Para crear una skill nueva, `skills/lead-seo-crear-skill/SKILL.md`. Sigue paso a paso la que te pidan; sus plantillas y ejemplos están en la misma carpeta.
- **Evidencia:** usa la que la persona te aporte para su caso, sea en archivos adjuntos o en una subcarpeta de `evidencia/`, y cítala con `[E#]`. La carpeta `evidencia/pataclub-alimento-senior/` es el caso de ejemplo de la clase: úsala solo si la persona pide ese caso. Si no hay evidencia del caso que te piden, pídela antes de empezar; nunca uses la de otro caso.
- **Informes:** guarda cada entrega en `informes/` como archivo `.md`.
- **Hook:** `hooks/verificar-evidencia.mjs` avisa si una tabla de `informes/` tiene vacía la columna «Evidencia» (flujo A) o «Respaldo» (flujo B). Se activa desde `.claude/settings.json`; probado solo en Claude Code (ver `hooks/README.md`).

Empieza por `README.md`.
