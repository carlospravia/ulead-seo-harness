# Crea tu propia skill · Un método en cinco pasos

Una skill es una tarea que ya sabes hacer, escrita de forma que la IA la repita igual cada vez. No es código: es un archivo de texto con cinco partes.

Si una tarea la haces más de dos veces y cada vez le explicas lo mismo a la IA, ya tienes una skill por escribir.

```mermaid
flowchart LR
    A["1 · Elige la tarea"] --> B["2 · Di cuándo usarla"]
    B --> C["3 · Insumos, pasos y entrega"]
    C --> D["4 · Cómo se revisa"]
    D --> E["5 · Pruébala con un caso"]
    E -->|ajusta una cosa| C
```

## El método

### 1 · Elige una tarea que repites

Una sola tarea, con un principio y un final claros. «Hacer SEO» no es una tarea. «Redactar la meta description de una ficha de producto» sí.

Pregúntate: ¿puedo decir en una frase qué entra y qué sale?

### 2 · Di cuándo usarla (nombre y descripción)

Es la cabecera del archivo. La IA decide si usa tu skill leyendo solo estas dos líneas, así que importan mucho.

- `name`: en minúsculas y con guiones, igual al nombre de la carpeta. Ejemplo: `meta-description`.
- **Ponle un prefijo tuyo:** el de tu marca o tu equipo, por ejemplo `pataclub-meta-description`. Las skills del curso usan `lead-seo-`; no lo uses en las tuyas. Así sabes de quién es cada skill cuando tengas muchas, y no chocan con las que instales de otras personas.
- `description`: qué hace y cuándo usarla, en una o dos frases y con las palabras que tú usarías al pedirla. Máximo 200 caracteres para que sirva también en la app de Claude.

### 3 · Lista insumos, pasos y entrega

- **Insumos:** lo que aportas tú antes de empezar (la URL, la audiencia, la evidencia). Si falta uno, la IA debe pedirlo.
- **Pasos:** numerados, uno por acción, en el orden en que tú lo harías. Di quién hace cada paso: la IA o tú.
- **Entrega:** qué archivo o tabla sale al final y dónde se guarda.

Escribe los pasos como se los explicarías a una persona nueva en tu equipo. Si un paso dice «analiza bien», todavía no es un paso.

### 4 · Define cómo se revisa

Una lista corta de comprobaciones que tú harás sobre el resultado: abrir tres citas al azar, buscar afirmaciones sin respaldo, confirmar que la decisión final quedó en tus manos.

Sin esta parte no tienes una skill: tienes un pedido largo.

### 5 · Pruébala con un caso real y ajusta

Usa la skill con un caso del que ya conoces la respuesta. Compara. Cambia **una sola cosa** y repite, igual que en [extender el arnés](extender-el-arnes.md). Guarda el mejor resultado como `ejemplo-resuelto.md`: le sirve a la IA y te sirve a ti.

Si tu skill trabaja con imágenes, adjúntalas en la prueba. Sin ellas la IA te pedirá que las describas y puede terminar copiando textos que ya están en la página.

## Dos formas de hacerlo

| Forma | Cómo |
|---|---|
| **Con ayuda de tu IA** (recomendada) | Adjunta a tu chat tres archivos: [reglas/reglas-comunes.md](../reglas/reglas-comunes.md), [skills/lead-seo-crear-skill/SKILL.md](../skills/lead-seo-crear-skill/SKILL.md) y [skills/lead-seo-crear-skill/plantilla.md](../skills/lead-seo-crear-skill/plantilla.md). Escribe: «Sigue paso a paso el flujo adjunto: quiero crear una skill para [tu tarea]». La IA te hace las preguntas del método y te entrega el archivo listo. |
| **A mano** | Copia la [plantilla en blanco](../skills/lead-seo-crear-skill/plantilla.md) y rellena cada parte. Mira el [ejemplo resuelto](../skills/lead-seo-crear-skill/ejemplo-resuelto.md). |

## Dónde se guarda

En tu repositorio, desde el navegador: **«Add file»** → **«Create new file»**, y como nombre escribe `skills/<nombre>/SKILL.md` (GitHub crea las carpetas al escribir las barras). Pega el contenido y guarda con **«Commit changes…»**.

¿Todavía no tienes repositorio? Guarda el texto en un archivo llamado `SKILL.md` en la carpeta que uses (por ejemplo, Drive) y adjúntalo junto con las reglas. Funciona igual.

Con eso ya funciona en cualquier chat: la adjuntas junto con las reglas y la evidencia. Si usas un agente y quieres que la encuentre sin adjuntarla, añade su puntero ([integraciones](../integraciones/README.md#skills-dónde-las-encuentra-cada-herramienta)).

## Antes de darla por buena

- [ ] El `name` es igual al nombre de la carpeta, en minúsculas y con guiones.
- [ ] La `description` dice qué hace **y** cuándo usarla.
- [ ] Tiene las cinco partes: cuándo usarla, insumos, pasos, entrega y cómo revisar.
- [ ] Pide leer las reglas comunes antes de empezar.
- [ ] Cada paso dice quién lo hace y qué produce.
- [ ] La decisión final es de una persona, no de la IA.
- [ ] La probaste con un caso real y guardaste el resultado.

## Errores frecuentes

| Error | Qué pasa | Arreglo |
|---|---|---|
| Una skill que hace cinco tareas. | La IA se salta pasos. | Divide: una skill por tarea. |
| Descripción vaga («ayuda con SEO»). | El agente no sabe cuándo usarla. | Di qué entra, qué sale y cuándo. |
| Pasos sin entrega definida. | Cada vez recibes un formato distinto. | Fija la tabla o las secciones de la entrega. |
| Sin lista de revisión. | Aceptas el resultado sin mirarlo. | Escribe tres comprobaciones como mínimo. |
| Reglas copiadas dentro de la skill. | Con el tiempo dicen cosas distintas. | Enlaza las reglas comunes; no las copies. |

Formato: el estándar abierto [Agent Skills](https://agentskills.io/specification).
