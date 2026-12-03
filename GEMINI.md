# Instrucciones para Gemini CLI

Este repositorio es un arnés de IA para tareas de SEO. Antes de cualquier tarea, lee y aplica `reglas/reglas-comunes.md`.

## Piezas del arnés

- **Reglas:** `reglas/reglas-comunes.md` (R1–R6). Aplícalas en toda tarea; si chocan con un pedido, gana la regla.
- **Skills (flujos reutilizables):** `skills/auditoria-on-page/SKILL.md` (flujo A) y `skills/contenido-eeat/SKILL.md` (flujo B). Sigue paso a paso la que te pidan; sus plantillas y ejemplos están en la misma carpeta.
- **Evidencia:** `evidencia/`. Usa solo esa evidencia (o la que te aporten) y cítala con `[E#]`.
- **Informes:** guarda cada entrega en `informes/` como archivo `.md`.
- **Hook (solo Claude Code):** `hooks/verificar-evidencia.mjs` avisa si una tabla de `informes/` tiene la columna «Evidencia» vacía (ver `hooks/README.md`).

Empieza por `README.md`.
