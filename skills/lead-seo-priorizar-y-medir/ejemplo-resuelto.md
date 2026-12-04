# Ejemplo resuelto · Flujo C con el alimento senior de PataClub

> **Ejemplo didáctico, salida de IA sin editar.** Claude Sonnet vía Claude Code 2.1.332, 4 de diciembre de 2026, invocando `/lead-seo-priorizar-y-medir`. Una conversación de dos mensajes; aquí está la entrega final, sin su título. Sitio, producto y la persona «Marta Solís» son ficticios.

**Primer mensaje de la persona:** «Usa los hallazgos de la corrida 2 (las 7 filas) del [ejemplo de auditoría](../lead-seo-auditoria-on-page/ejemplo-resuelto.md) y la [evidencia](../../evidencia/pataclub-alimento-senior/fuentes.md). Del equipo solo sé esto: el contenido de las fichas lo edita Marta Solís y corregir la pregunta frecuente le toma menos de una hora; los cambios de código los hace un proveedor externo y no sé cuánto tardan. Hoy es 4 de diciembre de 2026.»

**Segundo mensaje, tras la propuesta de la IA:** «Subí la advertencia para perros con enfermedades al puesto 2. En las dos frases, la de veterinarios y la de articulaciones, las retiramos. La pregunta frecuente la revisamos el 11 de diciembre de 2026. Lo demás no lo sé todavía.»

Fíjate en que el esfuerzo y el responsable aparecen solo donde la persona los dijo, y en que lo que no respondió vuelve como pregunta al final.

---

## Insumos

- Hallazgos: las 7 filas de la corrida 2 de skills/lead-seo-auditoria-on-page/ejemplo-resuelto.md (E1–E8).
- Lo que sé del equipo: [E10] y [E11].
- Fecha de hoy: 4 de diciembre de 2026.

## Tabla de acciones

El hallazgo del `aggregateRating` pide dos cosas, así que son dos filas: 8 acciones de 7 hallazgos.

| Prioridad | Acción | Impacto | Esfuerzo | Cómo comprobarlo y cuándo | Responsable |
|---|---|---|---|---|---|
| 1 | Corregir la pregunta frecuente «apto para todos los perros mayores» | Alto: contradice «7 años o más» y «hasta 25 kg» [E3][E5] | Menos de una hora [E10] | La respuesta repite 7 años y 25 kg. 11 dic 2026 [E11] | Marta Solís [E10] |
| 2 | Añadir advertencia sobre perros con enfermedades y consulta al veterinario | Alto: riesgo para perros con condiciones de salud [E1]–[E5] | [PENDIENTE] | La ficha muestra la advertencia, revisada por el profesional. Fecha: [PENDIENTE] | [PENDIENTE] [EXPERTO: veterinario] |
| 3 | Retirar la frase «Recomendado por veterinarios» | Alto: autoridad sin fuente ni nombre [E1] | [PENDIENTE] | La frase ya no aparece en la ficha. Fecha: [PENDIENTE] | [PENDIENTE] |
| 4 | Retirar la frase «ayudan a mantener articulaciones sanas» | Medio: promesa de salud sin cantidades ni fuente [E2][E3] | [PENDIENTE] | La frase ya no aparece en la ficha. Fecha: [PENDIENTE] | [PENDIENTE] [EXPERTO: veterinario o nutricionista animal] |
| 5 | Confirmar si existen las 126 reseñas declaradas | Medio: decide si se quita el marcado o se publican reseñas [E7] | [PENDIENTE] | Tienes la respuesta del equipo de la tienda por escrito. Fecha: [PENDIENTE] | [PENDIENTE] |
| 6 | Quitar `aggregateRating` del código de la ficha | Alto: el marcado declara reseñas que la página no muestra [E7][E1]–[E5] | [PENDIENTE] | En «Ver código fuente», buscar `aggregateRating`: ya no aparece. Fecha: [PENDIENTE] | [PENDIENTE] |
| 7 | Confirmar con el fabricante si es alimento completo y balanceado | Medio: la ficha no dice si basta como dieta única [E3] | [PENDIENTE] | Tienes la confirmación del fabricante por escrito. Fecha: [PENDIENTE] | [PENDIENTE] |
| 8 | Añadir guía de transición desde el alimento anterior | Medio: falta una respuesta clave de compra [E4] | [PENDIENTE] | La ficha muestra la guía, revisada por el profesional. Fecha: [PENDIENTE] | [PENDIENTE] [EXPERTO: veterinario] |

**Criterio de prioridad (propuesta):** primero lo que puede dañar a quien compra, luego lo que ya tiene responsable y esfuerzo conocido, y al final lo que depende de terceros o de respuestas pendientes. La persona subió la advertencia sobre perros con enfermedades al puesto 2.

## Revisión crítica

1. **Retirar «Recomendado por veterinarios» o añadir su fuente visible** son dos caminos distintos. (resuelta: se retira la frase.)
2. **Añadir advertencia sobre perros con enfermedades**, **reformular «ayudan a mantener articulaciones sanas»** y **añadir guía de transición** dependen de una revisión veterinaria sin profesional con nombre. (parcialmente resuelta: la frase de articulaciones se retira, así que ya no se reformula. La advertencia y la guía de transición siguen dependiendo del profesional.)
3. **Quitar `aggregateRating` del código de la ficha** y **confirmar si existen las 126 reseñas** se condicionan entre sí. Si las reseñas existen, quizá prefieras publicarlas en lugar de quitar el marcado. (sin resolver.)
4. El impacto de **quitar `aggregateRating`** se apoya en E7 y en que la ficha no muestra reseñas. La política de Google que citaba el ejemplo no está en la evidencia, así que no se usó.
5. La comprobación de **quitar `aggregateRating`** exige abrir el código fuente. ¿Puedes hacerlo tú? (sin resolver.)
6. Marta Solís edita el contenido de las fichas, pero solo se le asignó la pregunta frecuente. ¿Edita también **retirar «Recomendado por veterinarios»**, **retirar «ayudan a mantener articulaciones sanas»**, **añadir advertencia sobre perros con enfermedades** y **añadir guía de transición**, y cuánto le toma cada una? (sin resolver.)
7. Los cambios de código del proveedor externo no tienen esfuerzo conocido, y un proveedor no es un responsable. Falta la persona de contacto para **quitar `aggregateRating` del código de la ficha**. (sin resolver.)
8. Ninguna acción tiene fecha, salvo la de **corregir la pregunta frecuente**. (parcialmente resuelta: 11 de diciembre de 2026 para esa acción; las demás siguen sin fecha.)

## Mis decisiones

- La advertencia sobre perros con enfermedades pasa al puesto 2. El resto del orden queda como se propuso.
- Se retiran las frases «Recomendado por veterinarios» y «ayudan a mantener articulaciones sanas».
- La pregunta frecuente se revisa el 11 de diciembre de 2026.
- Todo lo demás: la persona no lo sabe todavía.

## Evidencia

- E1 a E8: evidencia/pataclub-alimento-senior/fuentes.md, con la misma numeración (ficha visible E1–E5, código HTML E6–E8). Consulta del 3 de diciembre de 2026.
- E9 (Screaming Frog) no se usó.
- E10: dicho por la persona, 4 de diciembre de 2026. «El contenido de las fichas lo edita Marta Solís; corregir la pregunta frecuente le toma menos de una hora; los cambios de código los hace un proveedor externo y no se sabe cuánto tardan.»
- E11: dicho por la persona, 4 de diciembre de 2026. Subió la advertencia sobre perros con enfermedades al puesto 2, retira las frases de veterinarios y de articulaciones, y revisa la pregunta frecuente el 11 de diciembre de 2026.

## Decisiones pendientes para la persona

1. ¿Quién es el veterinario o profesional que revisa las acciones marcadas `[EXPERTO]`? Si más adelante quieres volver a una frase de articulaciones, esa revisión sigue haciendo falta.
2. ¿Se quita `aggregateRating` ya, o se publican primero reseñas reales, si existen?
3. ¿Quién del proveedor externo hace el cambio de código, y quién se lo pide?
4. ¿Quién hace las dos retiradas de frases, y cuánto y para cuándo? ¿Es Marta Solís?
5. ¿Quién da y para cuándo la advertencia sobre perros con enfermedades, la guía de transición y la confirmación del fabricante?
6. ¿Quién confirma si existen las 126 reseñas?
7. ¿Puedes hacer tú la comprobación en el código fuente de la ficha?
