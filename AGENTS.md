# Instrucciones para agentes

Este repositorio es un arnés de IA para tareas de SEO. Antes de cualquier tarea, lee y aplica `reglas/reglas-comunes.md`.

## Piezas del arnés

- **Reglas:** `reglas/reglas-comunes.md` (R1–R6). Aplícalas en toda tarea; si chocan con un pedido, gana la regla.
- **Skills (flujos reutilizables):** `skills/lead-seo-auditoria-on-page/SKILL.md` (flujo A), `skills/lead-seo-contenido-eeat/SKILL.md` (flujo B) y `skills/lead-seo-priorizar-y-medir/SKILL.md` (flujo C). Para crear una skill nueva, `skills/lead-seo-crear-skill/SKILL.md`. Sigue paso a paso la que te pidan; sus plantillas y ejemplos están en la misma carpeta.
- **Evidencia:** `evidencia/`. Usa solo esa evidencia (o la que te aporten) y cítala con `[E#]`.
- **Informes:** guarda cada entrega en `informes/` como archivo `.md`.
- **Hook:** `hooks/verificar-evidencia.mjs` avisa si una tabla de `informes/` tiene vacía la columna «Evidencia» (flujo A) o «Respaldo» (flujo B). Se activa desde `.claude/settings.json`; probado solo en Claude Code (ver `hooks/README.md`).

Empieza por `README.md`.
