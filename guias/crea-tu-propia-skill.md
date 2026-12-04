# Crea tu propia skill · Un método en cinco pasos

Una skill es una tarea que ya sabes hacer, escrita para que la IA la repita igual cada vez. No es código: es un archivo de texto con cinco partes.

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

1. **Elige una tarea que repites.** Una sola, con principio y final claros. «Hacer SEO» no es una tarea; «redactar la meta description de una ficha» sí.
2. **Di cuándo usarla.** Es la cabecera del archivo: un nombre con tu prefijo (por ejemplo `pataclub-meta-description`) y una descripción de qué hace y cuándo usarla, con las palabras con que la pedirías.
3. **Lista insumos, pasos y entrega.** Qué aportas tú, qué hace cada quien en cada paso y qué sale al final. Si un paso dice «analiza bien», todavía no es un paso.
4. **Define cómo se revisa.** Tres comprobaciones que harás tú sobre el resultado. Sin esta parte no tienes una skill: tienes un pedido largo.
5. **Pruébala con un caso real.** Usa uno del que ya conoces la respuesta. Cambia una sola cosa y repite. Guarda el mejor resultado como ejemplo.

## Dos formas de hacerlo

| Forma | Cómo |
|---|---|
| **Con ayuda de tu IA** (recomendada) | Adjunta a tu chat [las reglas](../reglas/reglas-comunes.md), [la skill que te entrevista](../skills/lead-seo-crear-skill/SKILL.md) y [su plantilla](../skills/lead-seo-crear-skill/plantilla.md). Escribe: «Sigue paso a paso el flujo adjunto: quiero crear una skill para [tu tarea]». |
| **A mano** | Copia la [plantilla en blanco](../skills/lead-seo-crear-skill/plantilla.md) y rellena cada parte. Mira el [ejemplo resuelto](../skills/lead-seo-crear-skill/ejemplo-resuelto.md). |

## Dónde se guarda

- **En tu repositorio:** como `skills/<nombre>/SKILL.md`. Puedes pedírselo a tu IA ([cómo](crea-tu-propio-arnes.md#que-tu-ia-lo-haga-por-ti)).
- **Sin repositorio:** en un archivo `SKILL.md` dentro de la carpeta que uses, por ejemplo en Drive.

En los dos casos la usas igual: la adjuntas al chat junto con las reglas y la evidencia.

## Errores frecuentes

| Error | Arreglo |
|---|---|
| Una skill que hace cinco tareas. | Divide: una skill por tarea. |
| Descripción vaga («ayuda con SEO»). | Di qué entra, qué sale y cuándo se usa. |
| Reglas copiadas dentro de la skill. | Enlaza las reglas comunes; no las copies. |
