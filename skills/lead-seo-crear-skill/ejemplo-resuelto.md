# Ejemplo resuelto · De una tarea repetida a una skill

Este ejemplo lo armó el curso a mano para mostrar el resultado esperado del método. No es la salida literal de una IA.
La skill sí se probó de punta a punta el 4 de diciembre de 2026, con Claude y una persona simulada (cinco corridas independientes, con tareas distintas; en las dos últimas, la persona y la IA fueron modelos separados): la entrevista, el borrador, la revisión y la prueba funcionaron, y de ahí salieron ajustes a los pasos.

## La entrevista (resumen)

| Pregunta | Respuesta de la persona |
|---|---|
| ¿Qué tarea quieres repetir? | Redactar la meta description de una ficha de producto. Entra la ficha, salen tres opciones. |
| ¿Cuándo la usarías? | Cada vez que publicamos o actualizamos un producto. La pediría como «escribe la meta description de…». |
| ¿Qué necesitas a mano? | El texto visible de la ficha, la meta description actual y a quién le vendemos. |
| ¿Qué pasos sigues hoy? | Leo la ficha, saco dos o tres datos que ayudan a decidir, escribo opciones, cuento caracteres y elijo una. |
| ¿Qué recibes al final? | Una tabla con las opciones y sus caracteres. La guardo en `informes/`. |
| ¿Cómo sabes que quedó bien? | Cada dato está en la ficha. El error que más veo: promesas que la ficha no dice. |

## Alcance

La persona también quería «de paso el title». Son dos tareas: se deja el title para otra skill.

## La skill que resulta

Archivo: `skills/pataclub-meta-description/SKILL.md`

```markdown
---
name: pataclub-meta-description
description: "Propone tres meta descriptions para una ficha de producto, cada dato con su evidencia [E#]. Úsala para escribir o mejorar la meta description de una página."
---

# Meta description con evidencia

**Antes de empezar, lee y aplica [las reglas comunes](../../reglas/reglas-comunes.md).** En un chat, adjúntalas junto con este archivo.

## Cuándo usarla

Cuando publicas o actualizas una ficha de producto y necesitas su meta description. No sirve para el title ni para el texto de la ficha.

## Insumos (lo que aportas tú)

| Insumo | Ejemplo |
|---|---|
| Audiencia | Personas con un perro de 7 años o más |
| Texto visible de la ficha | `texto-visible.md` |
| Meta description actual | La del `<head>` de `pagina.html` |
| Fuentes | Lista «Evidencia» numerada (`E1`, `E2`…) |

Si falta un insumo, pídelo antes de empezar.

## Pasos

1. **Datos que ayudan a decidir (IA).** Lista de tres a cinco datos de la ficha, cada uno con su `[E#]`.
2. **Tres opciones (IA).** Tres meta descriptions distintas, de 140 a 155 caracteres, solo con datos de la lista.
3. **Tabla (IA).** Una fila por opción:

   | Opción | Texto | Caracteres | Datos usados [E#] |
   |---|---|---|---|

4. **Revisión crítica (IA, una sola vez).** Señala promesas que la ficha no dice, datos sin cita y opciones que se pasan de largo. Solo objeta, no reescribe.
5. **Decisión (Persona).** Eliges una opción, o ninguna, y anotas por qué en una línea.

## Entrega

Un archivo Markdown con: insumos · datos · tabla de opciones · revisión crítica · tu decisión · evidencia numerada.
Guárdalo en `informes/` con un nombre como `meta-description-<producto>-<fecha>.md`.
Al final, la sección «Decisiones pendientes para la persona».

## Cómo revisar el resultado

- [ ] Abre la evidencia de cada dato de la opción elegida: ¿dice eso?
- [ ] ¿Alguna opción promete algo que la ficha no dice («el mejor», «recomendado por…»)?
- [ ] Cuenta los caracteres de la opción elegida: ¿coinciden con la tabla?
- [ ] ¿Anotaste tu decisión y el porqué?
```

## Revisión del borrador

| Comprobación | Resultado |
|---|---|
| `name` igual a la carpeta | Sí: `pataclub-meta-description`. |
| `description` dice qué hace y cuándo, en 200 caracteres o menos | Sí. |
| Cinco partes | Sí. |
| Cada paso dice quién lo hace y qué produce | Sí. |
| Enlaza las reglas sin copiarlas | Sí. |
| Decisión final de una persona | Sí, paso 5. |
| Algo que la persona no dijo | El rango «140 a 155 caracteres» lo propuso la IA. |

## Decisiones pendientes para la persona

1. Confirmar el rango de caracteres. Es una convención de trabajo, no una regla de Google: `[PENDIENTE: lo define quien lleva el SEO del sitio]`.
2. Probar la skill con la ficha del alimento senior y guardar el resultado como su ejemplo resuelto.
