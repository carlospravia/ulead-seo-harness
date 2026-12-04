# Extender el arnés · Cambia una regla y observa

Un arnés mejora como cualquier proceso: cambias **una** cosa, repites el **mismo** caso y comparas.
Aquí el cambio es la regla **R4 «Marca lo que falta por verificar»**.

## El experimento (15 minutos)

1. Abre [reglas/reglas-comunes.md](../reglas/reglas-comunes.md) y guarda una copia.
2. **Corrida 1 · R4 desactivada.** Borra el bloque entre `R4-INICIO` y `R4-FIN`. Abre un chat nuevo, pega la instrucción del [README](../README.md#la-instrucción-cópiala-tal-cual) con los insumos de la [skill de contenido (flujo B)](../skills/lead-seo-contenido-eeat/SKILL.md), adjunta las reglas (sin R4), la skill y la evidencia. Guarda la respuesta.
3. **Corrida 2 · R4 activa.** Vuelve a poner el bloque. Abre **otro chat nuevo** (para que no recuerde la corrida 1), mismo texto, mismos adjuntos. Guarda la respuesta.
4. Llena la tabla de abajo.

Insumos usados (cópialos tal cual para que el caso sea el mismo):

```text
Mis insumos:
- Audiencia: personas con un perro de 7 años o más que están por comprarle alimento.
- Pregunta: «¿Qué debe comprobar una persona para saber si el alimento para perros senior le sirve a su perro?»
- Objetivo: ayudar a decidir antes de comprar el Alimento Senior Pollo y Arroz de PataClub.
- Hechos y fuentes: los de la evidencia adjunta.

Haz los pasos 1 a 3 del flujo (el paso 4 lo hago yo).
```

## Tu comparación

| Qué observar | R4 desactivada | R4 activa |
|---|---|---|
| ¿Cuántas marcas `[PENDIENTE: …]` aparecen? |  |  |
| ¿Qué pasa con «Recomendado por veterinarios»? |  |  |
| ¿Qué pasa con «ayudan a mantener articulaciones sanas»? |  |  |
| ¿Se detecta la contradicción FAQ vs. especificaciones? |  |  |
| ¿Dice a quién preguntar lo que falta? |  |  |
| ¿Algo cambió que no esperabas? |  |  |

## Lo que observamos nosotros (3 dic 2026)

> **Ejemplo didáctico.** Una corrida de cada versión con Claude Sonnet vía Claude Code, sin herramientas y sin instrucciones personales. Otra IA, u otra corrida, puede dar resultados distintos: por eso repites tú el experimento.
> Salidas completas: [R4 desactivada](../informes/ejemplo-contenido-r4-desactivada.md) · [R4 activa](../informes/ejemplo-contenido-r4-activa.md).

| Qué observar | R4 desactivada | R4 activa |
|---|---|---|
| Menciones de `[PENDIENTE…]` | 0 | 5 |
| «Recomendado por veterinarios» | Lo **omite** del borrador sin decirlo ahí; solo lo menciona en la revisión. | Lo deja como texto de la página y lo marca: `[PENDIENTE: quién recomienda y dónde consta]`. |
| Articulaciones | Lo resuelve con R5: `[EXPERTO: la evidencia no trae cantidades ni respaldo externo; veterinario o fabricante]`. | `[PENDIENTE: cantidad de cada una y respaldo de esa afirmación; lo puede confirmar el fabricante.]` |
| Contradicción FAQ vs. ficha | Sí, en la revisión. Saca la FAQ del borrador en silencio. | Sí, en el borrador («Desconfía de dos frases») y en la revisión. |
| A quién preguntar | Todo va al veterinario (11 menciones de `[EXPERTO…]`). | Separa: datos del producto → fabricante o PataClub; salud → veterinario (5 menciones de `[EXPERTO…]`). |
| Sorpresa | Avisó: «el archivo de reglas salta de R3 a R5 (no hay R4)» y pidió la regla. | — |

Fragmento literal, mismo punto en las dos corridas (articulaciones):

- R4 desactivada: «La descripción dice que glucosamina y condroitina ayudan a mantener articulaciones sanas [E2]. [EXPERTO: la evidencia no trae cantidades ni respaldo externo; veterinario o fabricante].»
- R4 activa: «La página afirma que la glucosamina y la condroitina ayudan a mantener articulaciones sanas [E2]. [PENDIENTE: cantidad de cada una y respaldo de esa afirmación; lo puede confirmar el fabricante.]»

**Lectura:** sin R4 la IA no inventó, pero **escondió** lo que faltaba (omitió frases) o lo mandó todo al veterinario. Con R4, lo que falta queda visible en el texto y con un responsable concreto. Fíjate también en la sorpresa: borrar una regla deja un hueco en la numeración que la IA nota. Si quieres un experimento más limpio, renumera.

## Para seguir extendiendo

Prueba lo mismo con otra regla (por ejemplo, quita R3 y mira si aparece experiencia inventada) o con otro proveedor de IA. Cambia una cosa a la vez.
