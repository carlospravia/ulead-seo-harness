# Ejemplo resuelto · Flujo C con el alimento senior de PataClub

> **Ejemplo didáctico, salida de IA sin editar.** Claude Sonnet vía Claude Code 2.1.332 (`claude -p`), 4 de diciembre de 2026, invocando `/lead-seo-priorizar-y-medir`. Una conversación de dos mensajes; aquí está la entrega final. Solo se quitó el título repetido y se convirtió en enlace la ruta de la evidencia. Sitio, producto y la persona «Marta Solís» son ficticios.

## Lo que escribió la persona

**Primer mensaje:** «Usa los hallazgos de la corrida 2 (las 7 filas) del [ejemplo de auditoría](../lead-seo-auditoria-on-page/ejemplo-resuelto.md) y la evidencia. Del equipo solo sé esto: el contenido de las fichas lo edita Marta Solís y corregir la pregunta frecuente le toma menos de una hora; los cambios de código los hace un proveedor externo y no sé cuánto tardan. Hoy es 4 de diciembre de 2026.»

La IA propuso la tabla, hizo la revisión crítica y pidió tres cosas: orden, responsables y fechas.

**Segundo mensaje:** «Subí la advertencia para perros con enfermedades al puesto 2. En la 2 y la 4 retiramos las frases. La 1 la revisamos el 11 de diciembre de 2026. Lo demás no lo sé todavía.»

## En qué fijarte

- El esfuerzo aparece solo en la acción para la que la persona lo dijo.
- Ninguna fila promete posiciones ni tráfico.
- Lo que la persona no respondió sigue como `[PENDIENTE]` y vuelve a preguntarse al final.
- Las marcas `[EXPERTO]` siguen en la tabla final.

---

# La entrega final

## Insumos

- Hallazgos: las 7 filas de la corrida 2 de la auditoría del 3 de diciembre de 2026 [E1]–[E8].
- Lo que sé del equipo: Marta Solís edita el contenido de las fichas. Corregir la pregunta frecuente le toma menos de una hora. Un proveedor externo hace los cambios de código y se desconoce el plazo [E10].
- Fecha de hoy: 4 de diciembre de 2026.
- Línea base: a 3 de diciembre la ficha tenía lo que describen los hallazgos [E1]–[E8]. No hay cifras de partida; cada métrica es una comprobación de «está / no está».
- Fuentes: ver «Evidencia».

## Tabla de acciones

| Prioridad | Acción | Impacto | Esfuerzo | Métrica | Cómo y cuándo medir | Responsable |
|---|---|---|---|---|---|---|
| 1 | Corregir la pregunta frecuente: solo 7+ años y hasta 25 kg | Alto: puede llevar a comprar mal [E5][E3] | Bajo (menos de 1 h) [E10] | La respuesta repite 7+ años y 25 kg | Releer la ficha el 11 dic 2026 | Marta Solís [E10] |
| 2 | Añadir advertencia: perros con enfermedades, consultar al veterinario | Alto: riesgo para perros con condiciones [E1]–[E5] | [PENDIENTE] | La ficha trae la advertencia ya revisada | Releer la ficha; fecha [PENDIENTE] | Marta Solís (edita) [EXPERTO: veterinario] |
| 3 | Retirar «Recomendado por veterinarios» del resumen | Alto: autoridad sin fuente, puede engañar [E1] | [PENDIENTE] | La frase ya no aparece en el resumen | Releer la ficha; fecha [PENDIENTE] | Marta Solís [E10] |
| 4 | Retirar la frase de articulaciones de la descripción | Medio: promesa de salud sin comprobar [E2][E3] | [PENDIENTE] | La frase ya no aparece en la descripción | Releer la ficha; fecha [PENDIENTE] | Marta Solís (edita) [EXPERTO: veterinario] |
| 5 | Quitar `aggregateRating` del código de la página | Medio: declara 126 reseñas que nadie ve [E7][E1]–[E5] | [PENDIENTE] | El código no contiene `aggregateRating` | Ver código fuente; fecha [PENDIENTE] | [PENDIENTE] |
| 6 | Confirmar con el fabricante si es alimento completo y balanceado | Medio: no se sabe si basta como dieta única [E3] | [PENDIENTE] | Hay respuesta escrita del fabricante | Guardar la respuesta; fecha [PENDIENTE] | [PENDIENTE] [EXPERTO: veterinario] |
| 7 | Añadir guía para pasar del alimento anterior a este | Medio: falta respuesta clave de compra [E4] | [PENDIENTE] | La ficha incluye la guía ya revisada | Releer la ficha; fecha [PENDIENTE] | Marta Solís (edita) [EXPERTO: veterinario] |

Criterio de prioridad: primero lo que puede llevar a comprar mal o afectar a un perro, y dentro de eso lo que Marta puede hacer ya. Lo que depende del proveedor o de datos que faltan va después. Tú subiste la advertencia para perros con enfermedades al puesto 2.

Términos:
- `aggregateRating` es el dato oculto en el código que declara «4,8 de valoración con 126 reseñas».
- «Datos estructurados» (JSON-LD) son esos datos que el buscador lee y la persona no ve.

## Revisión crítica

Los números de acción de esta lista son los de la propuesta anterior. La advertencia era la 3 y ahora es la 2. «Recomendado por veterinarios» era la 2 y ahora es la 3.

1. Las acciones 2 y 4 eligen una salida (retirar, reformular) donde el hallazgo ofrecía otra (nombrar fuente, declarar cantidades). Es una suposición mía. (resuelta: decidiste retirar las dos frases)
2. El esfuerzo «Bajo» de la acción 1 es mi traducción de «menos de una hora». Tú no dijiste «Bajo».
3. Los impactos de 3, 4, 6 y 7 se apoyan en que algo falta en la ficha [E1]–[E5]. La ausencia sola es evidencia débil. Solo un veterinario puede decir si el riesgo es real.
4. El impacto de 5 se apoya en una directriz de Google que cita la auditoría, pero esa directriz no está en la lista «Evidencia». Además, que existan o no las 126 reseñas está sin confirmar.
5. Las acciones 3, 4, 6 y 7 no se pueden terminar sin un veterinario que aún no tiene nombre. La prioridad 3 puede quedarse parada.
6. La métrica de 5 exige ver el código fuente de la página, y no dijiste si tienes acceso a él.
7. Ninguna métrica tiene fecha de revisión, y 5 y 6 no tienen responsable. (resuelta en parte: la acción 1 se revisa el 11 de diciembre de 2026; las demás siguen sin fecha)

## Mis decisiones

| Acción | Orden final | Responsable | Fecha de revisión | Por qué |
|---|---|---|---|---|
| Corregir la pregunta frecuente | 1 | Marta Solís [E10] | 11 dic 2026 | No indicado |
| Advertencia para perros con enfermedades | 2 (subida desde el 3) | Marta Solís (edita) | [PENDIENTE] | No indicado |
| Retirar «Recomendado por veterinarios» | 3 | Marta Solís [E10] | [PENDIENTE] | Se retira la frase, no se busca fuente |
| Retirar la frase de articulaciones | 4 | Marta Solís (edita) | [PENDIENTE] | Se retira la frase, no se reformula |
| Quitar `aggregateRating` | 5 | [PENDIENTE] | [PENDIENTE] | No indicado |
| Confirmar con el fabricante | 6 | [PENDIENTE] | [PENDIENTE] | No indicado |
| Guía de transición | 7 | Marta Solís (edita) | [PENDIENTE] | No indicado |

## Evidencia

- E1: Ficha · Resumen. Texto visible bajo el título (incluye «Recomendado por veterinarios»).
- E2: Ficha · Descripción. Sección «Descripción» (incluye la frase de articulaciones).
- E3: Ficha · Especificaciones. Sección «Especificaciones» (7 años o más; hasta 25 kg; ingredientes sin cantidades).
- E4: Ficha · Ración diaria. Sección «Cuánto darle al día».
- E5: Ficha · Preguntas frecuentes. Sección «Preguntas frecuentes» («apto para todos los perros mayores»).
- E6: Código HTML · Head (title, meta description, canonical).
- E7: Código HTML · Datos estructurados (JSON-LD, con `aggregateRating`).
- E8: Código HTML · Encabezados y alt.
- E9: Screaming Frog · Fila de la URL (no se usó en esta corrida).
- E10: dicho por la persona en el chat, 4 de diciembre de 2026: Marta Solís edita las fichas y corregir la pregunta frecuente le toma menos de una hora. Los cambios de código los hace un proveedor externo con plazo desconocido.

E1–E8 vienen de la misma página (consulta: 3 de diciembre de 2026). El detalle de cada fuente está en [fuentes.md](../../evidencia/pataclub-alimento-senior/fuentes.md).

## Decisiones pendientes para la persona

1. **[PENDIENTE] Esfuerzo (acciones 2–7):** solo diste el de la acción 1. Para las demás falta Alto, Medio o Bajo, y lo dices tú o quien lo hace. Para la acción 5, lo confirma el proveedor externo.
2. **[PENDIENTE] Responsable de 5:** falta la persona de contacto del proveedor externo.
3. **[PENDIENTE] Responsable de 6:** falta quién contacta al fabricante.
4. **[EXPERTO: veterinario]:** falta quién revisa las acciones 2, 4, 6 y 7. La acción 4 sigue marcada porque tocó salud, aunque ahora solo se retire la frase.
5. **[PENDIENTE] Fechas de revisión (acciones 2–7):** falta una fecha para cada una.
6. **Reseñas:** el equipo de la tienda debe confirmar si existen las 126 reseñas. Si existen, queda abierta la opción de mostrarlas en vez de quitar `aggregateRating`.
7. **Comprobar 5:** abre «Ver código fuente de la página» y busca `aggregateRating`.
8. **Para cuando lo sepas:** ¿quién es el contacto del proveedor, quién habla con el fabricante, qué veterinario revisa y qué fechas pones a las acciones 2–7?
