# Crea tu propio arnés · Tu copia, tus reglas

Este repositorio es una **plantilla**: puedes sacar una copia a tu cuenta y hacerla crecer con tus marcas, tus reglas y tus skills (flujos).
Todo se hace desde el navegador. No instalas nada y no escribes código.

```mermaid
flowchart LR
    A["Plantilla del curso"] -->|Use this template| B["Tu repositorio"]
    B --> C["Tu evidencia"]
    B --> D["Tus reglas"]
    B --> E["Tus skills"]
    C & D & E --> F["Tu chat de IA"]
```

## Paso a paso (15 minutos)

1. **Crea tu cuenta gratuita** en [github.com](https://github.com) si aún no tienes una.
2. **Saca tu copia.** En la página de este repositorio, arriba de la lista de archivos, pulsa **«Use this template»** y elige **«Create a new repository»**. Ponle un nombre (por ejemplo `mi-arnes-seo`), elige si será público o privado y confirma. No marques «Include all branches».
   Fuente: [Crear un repositorio a partir de una plantilla](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template) (GitHub Docs, consulta: 3 dic 2026).
3. **Pon tu evidencia.** Entra a la carpeta `evidencia/`, pulsa **«Add file»** → **«Upload files»** y sube lo que tengas de tu página: el texto visible, el HTML guardado, una exportación de Screaming Frog. Anota cada archivo en una lista numerada como la de [fuentes.md](../evidencia/pataclub-alimento-senior/fuentes.md): de ahí salen las citas `[E#]`.
4. **Ajusta una regla.** Abre [reglas/reglas-comunes.md](../reglas/reglas-comunes.md), pulsa el ícono del lápiz, cambia o añade una regla de tu marca (tono, palabras que no usas, quién aprueba) y guarda con **«Commit changes…»**. Escribe en una línea qué cambiaste y por qué.
5. **Crea tu primera skill.** El método completo, con plantilla en blanco y una skill que te entrevista, está en [crea tu propia skill](crea-tu-propia-skill.md). La versión corta: con **«Add file»** → **«Create new file»**, crea `skills/descripcion-de-producto/SKILL.md` y copia dentro una skill existente, por ejemplo [la de contenido](../skills/contenido-eeat/SKILL.md). Cambia la cabecera: `name` igual al nombre de la carpeta (minúsculas y guiones) y `description` con qué hace y cuándo usarla. Mantén las cinco partes: cuándo usarlo, insumos, pasos, entrega y cómo revisar. Los enlaces a `plantilla.md` y `ejemplo-resuelto.md` apuntarán a archivos que aún no existen en tu carpeta: créalos o quita esos enlaces. Con eso ya funciona en cualquier chat. Solo si usas un agente y quieres que la encuentre sin adjuntarla, añade su puntero (opcional) ([integraciones](../integraciones/README.md#skills-dónde-las-encuentra-cada-herramienta)).
6. **Úsalo en tu chat.** Igual que en el [README](../README.md): pega la instrucción y adjunta tus reglas, tu skill y tu evidencia. Si quieres que tu IA lea el repositorio directamente, mira [integraciones](../integraciones/README.md).

## Cómo hacerlo crecer sin perderte

| Hábito | Por qué |
|---|---|
| Cambia **una cosa a la vez** y repite el mismo caso. | Así sabes qué produjo la diferencia ([extender el arnés](extender-el-arnes.md)). |
| Cada cambio, un **commit** con una frase clara. | Es tu historial: puedes ver qué regla cambiaste y volver atrás. |
| Guarda los resultados que valen en `informes/`. | Te sirven de ejemplo y de punto de comparación. |
| Cuando un error se repita, **conviértelo en regla**. | El arnés aprende de tus revisiones, no de la memoria del chat. |
| La decisión final sigue siendo tuya. | El arnés ordena el trabajo; no reemplaza tu criterio ni el de un experto. |

## ¿Plantilla o fork?

- **Plantilla («Use this template»):** una copia limpia e independiente. Es lo recomendado para tu arnés propio. No recibe los cambios futuros del curso.
- **Fork:** una copia que sigue enlazada a este repositorio. Úsalo solo si quieres proponer mejoras al arnés del curso con un *pull request*.

## Si algo no sale

- **No veo «Use this template».** Inicia sesión en GitHub; el botón aparece arriba a la derecha de la lista de archivos.
- **No quiero cuenta todavía.** Usa «Code» → «Download ZIP» y trabaja con la carpeta en tu computadora; pierdes el historial, no el arnés.
