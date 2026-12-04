---
name: lead-seo-contenido-eeat
description: "Redacta una pieza corta con E-E-A-T, afirmación por afirmación, con evidencia citada [E#] y revisión crítica. Úsala para escribir contenido SEO, respuestas, secciones o guías defendibles."
---

# Contenido E-E-A-T con evidencia (flujo B)

Una skill es un flujo reutilizable: pasos fijos que la IA sigue para una tarea. Este archivo funciona igual si lo adjuntas a un chat o si un agente lo encuentra en la carpeta.

**Antes de empezar, lee y aplica [las reglas comunes](../../reglas/reglas-comunes.md).** En un chat, adjúntalas junto con este archivo.

E-E-A-T: experiencia, pericia (expertise), autoridad y confiabilidad. Aquí lo usamos de forma práctica: que cada afirmación tenga respaldo y que se vea qué falta.

## Cuándo usarlo

Cuando necesitas una pieza corta (respuesta, sección de página, guía) que una persona pueda defender afirmación por afirmación.

## Insumos (lo que aportas tú)

| Insumo | Ejemplo |
|---|---|
| Audiencia | Personas con un perro de 7 años o más |
| Pregunta | «¿Qué debe comprobar una persona para saber si el alimento para perros senior le sirve a su perro?» |
| Objetivo | Ayudar a decidir antes de comprar |
| Hechos | Lo que sabes y puedes mostrar |
| Fuentes | Lista «Evidencia» numerada (`E1`, `E2`…) |

Sirve para cualquier tema: los ejemplos de la tabla son los de la clase.
Si falta un insumo, pídelo antes de empezar y di cuáles necesitas. Sin hechos ni fuentes no hay pieza.

## Pasos

Hay cuatro roles, en este orden: **Estudiante** define la pregunta y aporta evidencia → **IA** prepara el borrador → **Revisor** busca afirmaciones sin respaldo → **Estudiante** toma la decisión editorial.

1. **Borrador (IA).** Escribe una pieza de 150–250 palabras que responda la pregunta para esa audiencia. Cada afirmación lleva `[E#]` o la marca que indiquen las reglas.
2. **Tabla de afirmaciones (IA).** Una fila por afirmación:

   | Afirmación | Respaldo [E#] o marca |
   |---|---|

3. **Revisión crítica (IA en rol de Revisor, una sola vez).** Relee borrador y evidencia. Lista objeciones numeradas: afirmaciones sin respaldo, contradicciones entre fuentes, lo que falta para responder la pregunta, temas que requieren experto. No reescribas la pieza: solo objeta.
4. **Decisión (Estudiante).** Para cada objeción anota «acepto» o «rechazo» y por qué, en una línea. Tú decides qué se publica.

## Entrega

Un archivo Markdown con: insumos · borrador · tabla de afirmaciones · revisión crítica · tus decisiones · evidencia numerada.
Guárdalo en [informes/](../../informes/README.md) con un nombre como `contenido-<tema>-<fecha>.md`.

## Cómo revisar el resultado

- [ ] Elige 3 afirmaciones al azar y abre la evidencia citada: ¿dice eso?
- [ ] ¿Hay alguna afirmación sin `[E#]` ni marca? Es un hecho inventado hasta que se demuestre lo contrario.
- [ ] ¿Aparece experiencia («lo probamos», «nuestros clientes») que nadie aportó?
- [ ] ¿La revisión crítica encontró contradicciones entre secciones de la fuente?
- [ ] ¿Escribiste tu decisión sobre cada objeción?

Plantilla: [plantilla.md](plantilla.md) · Ejemplo: [ejemplo-resuelto.md](ejemplo-resuelto.md)
