# Arnés de IA para SEO · Clase 4 «Construyendo Autoridad Digital»

Curso Profesional de SEO · LEAD University.
Un **arnés de IA** es «el conjunto de reglas, pasos, herramientas y verificaciones con el que dirigimos y revisamos una tarea de la IA».
Aquí el arnés son archivos de texto: los adjuntas a tu chat y la IA trabaja con tus reglas, no con las suyas.

## Empieza aquí

1. **Descarga el ZIP** (botón verde «Code» → «Download ZIP») y descomprímelo. O simplemente abre los archivos aquí en GitHub.
2. **Abre tu chat** de IA: Claude, ChatGPT, Gemini o Grok.
3. **Pega la instrucción** de abajo y completa «Mis insumos».
4. **Adjunta** tres cosas: [reglas/reglas-comunes.md](reglas/reglas-comunes.md) + el `flujo.md` que vas a usar + los archivos de [evidencia](evidencia/pataclub-alimento-senior/fuentes.md).

### La instrucción (cópiala tal cual)

```text
Sigue paso a paso el flujo adjunto y respeta todas las reglas adjuntas. Usa solo la evidencia adjunta y cita cada dato con su número [E#]. Si te falta un insumo, pídemelo antes de empezar. No tomes decisiones por mí: al final, déjame las decisiones pendientes.

Mis insumos:
- (completa según el flujo: URL y evidencia para el flujo A; audiencia, pregunta, objetivo, hechos y fuentes para el flujo B)
```

## Los dos flujos

| Flujo | Para qué | Archivos |
|---|---|---|
| A · Auditoría on-page | Revisar una URL y sacar hallazgos con evidencia. | [flujo](flujos/auditoria-on-page/flujo.md) · [plantilla](flujos/auditoria-on-page/plantilla.md) · [ejemplo](flujos/auditoria-on-page/ejemplo-resuelto.md) |
| B · Contenido E-E-A-T | Escribir una pieza corta defendible afirmación por afirmación. | [flujo](flujos/contenido-eeat/flujo.md) · [plantilla](flujos/contenido-eeat/plantilla.md) · [ejemplo](flujos/contenido-eeat/ejemplo-resuelto.md) |

Pregunta de la clase: «¿Qué debe comprobar una persona para saber si el alimento para perros senior le sirve a su perro?»

## Chat vs agente

Un **chat** responde a lo que pegas. Un **agente** además tiene herramientas (leer archivos, navegar, ejecutar), reglas que lo orientan y flujos que sigue paso a paso.
Este repositorio funciona con los dos: en un chat adjuntas los archivos; un agente (como Claude Code o Codex) los encuentra solo en la carpeta. Detalles por proveedor en [integraciones](integraciones/README.md).

## Qué más hay

- [guias/extender-el-arnes.md](guias/extender-el-arnes.md): cambia una regla, repite el caso y compara.
- [guias/patron-priorizar-y-medir.md](guias/patron-priorizar-y-medir.md): patrón para la Clase 5.
- [hooks/](hooks/README.md): una comprobación automática (demo).
- [informes/](informes/README.md): dónde guardar tus resultados.

## Glosario mínimo

| Palabra | Qué significa aquí |
|---|---|
| Repositorio | La carpeta del proyecto en GitHub, con todo su historial. |
| Rama | Una copia de trabajo paralela del repositorio; los cambios se revisan antes de unirse a la principal (`main`). |
| Commit | Un cambio guardado con su descripción, como un «guardar versión». |
| README | El archivo de bienvenida: lo primero que se lee. |
| Flujo | Los pasos que la IA sigue para una tarea, con insumos y entrega definidos. |
| Arnés | Reglas + flujos + herramientas + verificaciones con que diriges y revisas a la IA. |

Sitio de práctica: https://pataclub-seo.web.app/ (tienda ficticia, no indexada).
