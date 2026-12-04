---
name: lead-seo-crear-skill
description: "Entrevista a la persona y redacta un SKILL.md nuevo con cinco partes: cuándo usarla, insumos, pasos, entrega y revisión. Úsala para crear una skill o convertir una tarea repetida en flujo."
---

# Crear una skill nueva

Una skill es un flujo reutilizable: pasos fijos que la IA sigue para una tarea. Esta skill sirve para escribir otras. Funciona igual si la adjuntas a un chat o si un agente la encuentra en la carpeta.

**Antes de empezar, lee y aplica [las reglas comunes](../../reglas/reglas-comunes.md).** En un chat, adjúntalas junto con este archivo y con la [plantilla](plantilla.md).

El método completo, explicado para personas, está en [guias/crea-tu-propia-skill.md](../../guias/crea-tu-propia-skill.md).

## Cuándo usarla

Cuando una persona repite una tarea y quiere que la IA la haga siempre igual: mismos insumos, mismos pasos, misma entrega y la misma revisión.

## Insumos (lo que aportas tú)

| Insumo | Ejemplo |
|---|---|
| La tarea, en una frase | «Redactar la meta description de una ficha de producto» |
| Un caso real para probarla | La ficha del alimento senior de PataClub y su evidencia |
| Cómo lo haces hoy (opcional) | Tus notas, un resultado anterior que te gustó |

## Pasos

Roles: **Persona** conoce la tarea y decide → **IA** pregunta, redacta y revisa.

1. **Entrevista (IA).** Haz estas preguntas **de una en una** y espera cada respuesta. No respondas tú por la persona; si no sabe o duda («creo», «más o menos»), anota `[PENDIENTE: …]` y llévalo así al borrador. Si una pregunta tiene dos partes y solo responde una, anota la otra por separado. Si das ejemplos, usa palabras de la vida diaria y no metas en la skill ninguno que la persona no haya elegido.
   1. ¿Qué tarea quieres repetir? Dila en una frase: qué entra y qué sale. Si la respuesta trae más de una tarea, haz ya el paso 2 (Alcance) antes de seguir con la segunda pregunta.
   2. ¿Cuándo la usarías? ¿Con qué palabras la pedirías?
   3. ¿Qué necesitas tener a mano antes de empezar (insumos)?
   4. ¿Qué pasos sigues hoy, en orden? ¿Cuáles hace la IA y cuáles haces tú?
   5. ¿Qué recibes al final (tabla, texto, archivo) y dónde lo guardas?
   6. ¿Cómo sabes que quedó bien? ¿Qué error has visto más de una vez?
2. **Alcance (IA).** Si la persona describe dos tareas que pediría por separado, dilo y pregúntale con cuál sigue. Una skill, una tarea. No dividas partes de un mismo resultado (por ejemplo, el asunto de un correo).
3. **Borrador (IA).** Redacta el `SKILL.md` con la [plantilla](plantilla.md):
   - `name` en minúsculas y con guiones, igual al nombre de la carpeta.
   - `description` con qué hace y cuándo usarla, en 200 caracteres como máximo.
   - Las cinco partes: cuándo usarla, insumos, pasos, entrega y cómo revisar.
   - El enlace a las reglas comunes. No copies las reglas dentro de la skill.
   - Las partes fijas de la plantilla van siempre: la fila «Fuentes», los pasos «Revisión crítica» y «Decisión», la comprobación de que la decisión final quedó en manos de una persona, la sección «Decisiones pendientes para la persona» de la Entrega y el enlace a las reglas. Avísale a la persona que las incluyes y no las cuentes como añadidos.
   - Todo lo demás sale solo de sus respuestas, también los ejemplos de la tabla de insumos. Lo que falte queda como `[PENDIENTE: …]`.
4. **Revisión (IA, una sola vez).** Comprueba el borrador contra la lista de «Cómo revisar el resultado». No lo corrijas por tu cuenta. Muéstrale a la persona, en este orden y con palabras sencillas:
   - Tres líneas que digan qué hará la skill, qué tendrá que aportar ella y qué recibirá.
   - Una lista corta, una línea por punto, de lo **añadido** (no salió de sus respuestas) y lo **deducido** (lo sacaste de una respuesta que no lo dice). Para cada punto pregunta: ¿sí o no?
   - Lo que quedó como `[PENDIENTE: …]`.
   - El borrador completo, al final. La tabla de origen completa no se muestra: ofrécela solo si la persona la pide.
5. **Decisión (Persona).** Acepta o rechaza cada punto. Tú decides el texto final. Si un punto queda sin respuesta, la IA vuelve a preguntarlo: no lo da por aceptado. Si al aplicar tus decisiones la IA cambia algo más, lo lista como añadido y espera tu sí.
6. **Prueba (Persona + IA).** En un chat nuevo, usa la skill con el caso real. Si algo falla, cambia una sola cosa y repite.

## Entrega

1. El contenido completo de `skills/<nombre>/SKILL.md`, en un bloque listo para copiar. Vuelve a mostrarlo entero en este mensaje, aunque no haya cambiado desde la revisión.
2. Dónde guardarlo: pregúntale dónde guarda sus archivos. Si usa GitHub: «Add file» → «Create new file» con el nombre `skills/<nombre>/SKILL.md`. Si no, un archivo de texto llamado `SKILL.md` en la carpeta que elija (por ejemplo, Drive), que adjuntará junto con las reglas. Las reglas comunes se usan tal como están: no las adaptes ni las reescribas para su caso.
3. La sección «Decisiones pendientes para la persona».

## Cómo revisar el resultado

- [ ] ¿El `name` es igual al nombre de la carpeta, en minúsculas y con guiones?
- [ ] ¿La `description` dice qué hace **y** cuándo usarla, en 200 caracteres o menos?
- [ ] ¿Están las cinco partes?
- [ ] ¿Cada paso dice quién lo hace y qué produce? ¿Queda algún «analiza bien»?
- [ ] ¿Pide leer las reglas comunes sin copiarlas?
- [ ] ¿La decisión final es de una persona?
- [ ] Para ti, no para mostrar: arma una tabla con cada paso (incluida su línea «Produce:»), cada comprobación, cada ejemplo de insumo y cada frase de la Entrega. Al lado de cada uno, cita la respuesta de la persona de la que sale, o escribe **añadido** (también si sale de las reglas) o **deducido** (lo sacas de una respuesta que no lo dice). De ahí sale la lista corta del paso 4: no dejes fuera ningún añadido, por pequeño que sea (una regla de formato, un nombre de archivo).
- [ ] ¿La persona dijo sí o no a cada añadido y a cada deducido?
- [ ] ¿Están todos los pasos que la persona nombró, incluidos los que hace ella?
- [ ] ¿La probaste con un caso real?

Plantilla: [plantilla.md](plantilla.md) · Ejemplo: [ejemplo-resuelto.md](ejemplo-resuelto.md)
