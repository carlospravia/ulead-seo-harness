# Plantilla · SKILL.md en blanco

Copia lo que está dentro del bloque en un archivo nuevo llamado `skills/<nombre>/SKILL.md` y cambia lo que está entre corchetes.
Empieza a copiar en las tres rayas (`---`), que forman parte del archivo: no las borres. Las líneas con tres comillas invertidas que rodean el bloque no se copian.

```markdown
---
name: [nombre-en-minusculas-con-guiones]
description: "[Qué hace, en una frase]. Úsala para [cuándo usarla, con las palabras con que la pedirías]."
---

# [Título de la skill]

**Antes de empezar, lee y aplica [las reglas comunes](../../reglas/reglas-comunes.md).** En un chat, adjúntalas junto con este archivo.

## Cuándo usarla

[Una o dos frases: en qué situación sirve y en cuál no.]

## Insumos (lo que aportas tú)

| Insumo | Ejemplo |
|---|---|
| [Insumo 1] | [Ejemplo] |
| [Insumo 2] | [Ejemplo] |
| Fuentes | Lo que la IA debe citar (por ejemplo, el artículo o la ficha). La IA numera cada parte como `E1`, `E2`… |

Si falta un insumo, pídelo antes de empezar.

## Pasos

1. **[Nombre del paso] (IA).** [Qué hace y qué produce.]
2. **[Nombre del paso] (IA).** [Qué hace y qué produce.]
3. **Revisión crítica (IA, una sola vez).** [Qué debe buscar. Solo objeta, no reescribe.]
4. **Decisión (Persona).** [Qué decides tú y cómo lo anotas.]

## Entrega

[Qué archivo, tabla o secciones salen al final.]
[Dónde se guarda: por ejemplo, `informes/[tarea]-<tema>-<fecha>.md`. Si la persona lo pega directo en otro lugar, dilo aquí.]
Al final, la sección «Decisiones pendientes para la persona».

## Cómo revisar el resultado

- [ ] [Comprobación 1: algo que puedes verificar abriendo la evidencia.]
- [ ] [Comprobación 2: el error que ya viste más de una vez.]
- [ ] [Comprobación 3: la decisión final quedó en manos de una persona.]
```

## Recordatorios

- `name` igual al nombre de la carpeta. Si la carpeta es `skills/meta-description/`, el `name` es `meta-description`.
- `description` en 200 caracteres o menos.
- Una skill, una tarea.
- Método completo: [guias/crea-tu-propia-skill.md](../../guias/crea-tu-propia-skill.md).
