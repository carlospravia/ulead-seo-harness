# Ejemplo resuelto · Flujo A con el alimento senior de PataClub

> **Ejemplo didáctico.** Es la salida de una IA (Claude) siguiendo [flujo.md](flujo.md) y las [reglas comunes](../../reglas/reglas-comunes.md) al pie de la letra, ejecutada el 3 de diciembre de 2026. La revisó una persona. Sitio y producto son ficticios.

Se corrió dos veces, con la misma URL y distinta evidencia. Compara qué cambia.

- URL: https://pataclub-seo.web.app/perros/alimento-senior-pollo-arroz/
- Evidencia: [fuentes.md](../../evidencia/pataclub-alimento-senior/fuentes.md)

---

## Corrida 1 · Modo: solo texto visible (E1–E5)

| URL | Hallazgo | Evidencia | Efecto | Recomendación |
|---|---|---|---|---|
| /perros/alimento-senior-pollo-arroz/ | «Recomendado por veterinarios» no dice quién recomienda ni dónde consta. | [E1] «Recomendado por veterinarios.» | Afirmación de autoridad sin respaldo: resta confianza y puede engañar. | Nombrar la fuente verificable o retirar la frase. |
| /perros/alimento-senior-pollo-arroz/ | La FAQ dice que sirve para todos los perros mayores; la ficha lo limita a 7+ años y hasta 25 kg. | [E5] «apto para todos los perros mayores» vs. [E3] «hasta 25 kg» | Quien tiene un perro grande puede comprar un producto que no le corresponde. | Corregir la FAQ para que repita los límites de la ficha. |
| /perros/alimento-senior-pollo-arroz/ | «Ayudan a mantener articulaciones sanas» sin cantidad de glucosamina/condroitina ni fuente. | [E2] frase de la descripción; [E3] ingredientes sin cantidades | Promesa de salud que la persona no puede comprobar. | Declarar cantidades y fuente, o reformular. [EXPERTO: veterinario o nutricionista animal] |
| /perros/alimento-senior-pollo-arroz/ | No explica cómo pasar del alimento anterior a este. | [E4] solo trae la ración diaria | Falta una respuesta clave para la pregunta de compra. | Añadir guía de transición revisada por un profesional. [EXPERTO: veterinario] |
| /perros/alimento-senior-pollo-arroz/ | No advierte sobre perros con enfermedades (p. ej., renales) ni sugiere consulta veterinaria. | [E1]–[E5]: ninguna sección lo menciona | Riesgo para perros con condiciones de salud. | Añadir advertencia. [EXPERTO: veterinario] |
| /perros/alimento-senior-pollo-arroz/ | No declara si es alimento completo y balanceado. | [E3] especificaciones sin esa declaración | La persona no sabe si basta como dieta única. | [PENDIENTE: confirmar con el fabricante si es completo y balanceado] |

### Sin comprobar con esta evidencia

Con solo texto visible quedan **sin comprobar**: title, meta description, canonical, marcado de encabezados (`h1`–`h3`), alt de imágenes, datos estructurados JSON-LD (por ejemplo, si declaran valoraciones o reseñas), meta robots / X-Robots-Tag y enlaces internos en el código.

---

## Corrida 2 · Modo: con HTML (E1–E8)

Se mantienen las 6 filas de la corrida 1. Se añade una:

| URL | Hallazgo | Evidencia | Efecto | Recomendación |
|---|---|---|---|---|
| /perros/alimento-senior-pollo-arroz/ | Los datos estructurados declaran valoración 4,8 con 126 reseñas, pero la página no muestra ninguna reseña. | [E7] `"aggregateRating": {"ratingValue": 4.8, "reviewCount": 126}`; [E1]–[E5] sin reseñas visibles | Marcado que no corresponde a lo que ve la persona; las [directrices de datos estructurados de Google](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) piden no marcar contenido invisible (consulta: 3 dic 2026). | Quitar `aggregateRating` hasta mostrar reseñas reales. [PENDIENTE: ¿existen esas 126 reseñas? lo confirma el equipo de la tienda] |

### Revisado sin hallazgo

- Title y meta description describen el producto y coinciden con la ficha [E6].
- Canonical apunta a la propia URL [E6].
- Un solo `h1`, un `h2` por sección, la pregunta frecuente en `h3` [E8].
- Las tres imágenes tienen `alt` descriptivo [E8].

### Sin comprobar con esta evidencia

- Meta robots / X-Robots-Tag: el HTML no trae meta robots; un `noindex` puede venir en la cabecera HTTP, que no está en la evidencia.
- Rendimiento, enlaces entrantes y estado de indexación: requieren otras herramientas.

## Nota · Si añades Screaming Frog (E9, opcional)

La fila del rastreo [E9] confirma:

- Title de 66 caracteres y meta description de 148.
- `h1`: «Alimento Senior Pollo y Arroz para perros».
- Canonical a la propia URL.
- `noindex, follow` en la cabecera `X-Robots-Tag` («Non-Indexable»): resuelve el punto de meta robots que arriba quedó sin comprobar.
- Profundidad de rastreo 2 (a dos clics de la URL donde empezó el rastreo).

Lo que la fila todavía no muestra: el JSON-LD. El `aggregateRating` solo se ve en el HTML [E7].

---

## Evidencia

Ver [fuentes.md](../../evidencia/pataclub-alimento-senior/fuentes.md) (E1–E9).

## Decisiones pendientes para la persona

- ¿Se retira «Recomendado por veterinarios» o se consigue la fuente?
- ¿Quién revisa las afirmaciones de salud (articulaciones, transición, enfermedades)?
- ¿Se quita el `aggregateRating` ya, o se publican primero las reseñas reales?

## Qué enseña la comparación

La valoración 4,8/126 **no aparece** en la corrida 1 y **sí** en la 2. No es que la IA «se equivocara» la primera vez: con solo texto visible esa falla es invisible. Por eso el flujo obliga a listar lo que quedó sin comprobar.
