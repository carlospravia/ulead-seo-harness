# Arnés de IA para SEO · Clase 4 «Construyendo Autoridad Digital»

Curso Profesional de SEO · LEAD University.

👋 **Qué es esto y para qué te sirve.** Una carpeta de archivos de texto que le dicen a la IA cómo hacer una tarea de SEO: qué reglas seguir, qué pasos dar y con qué evidencia trabajar.
Los adjuntas a tu chat de siempre y obtienes una auditoría o un borrador que puedes revisar dato por dato, en vez de una respuesta que no sabes de dónde salió.

Un **arnés de IA** es «el conjunto de reglas, pasos, herramientas y verificaciones con el que dirigimos y revisamos una tarea de la IA».

Los pasos viven en **skills (flujos)**. Una skill es un flujo reutilizable: un archivo `SKILL.md` en el formato estándar [Agent Skills](https://agentskills.io/specification), que puedes adjuntar a tu chat o que un agente encuentra solo en la carpeta.

## 🚀 Empieza aquí en 5 minutos

No necesitas instalar nada.

1. **Descarga los archivos.** Botón verde «Code» → «Download ZIP», y descomprímelo. (También puedes abrir y copiar los archivos aquí mismo en GitHub.)
2. **Abre tu IA** en otra pestaña (enlaces en [Abre tu IA](#-abre-tu-ia)).
3. **Copia la instrucción** de abajo, pégala en el chat y completa «Mis insumos».
4. **Adjunta tres cosas:** [reglas/reglas-comunes.md](reglas/reglas-comunes.md) + el `SKILL.md` de la skill que elijas (en la instrucción, es «el flujo adjunto») + los archivos de [evidencia](evidencia/pataclub-alimento-senior/fuentes.md).
5. **Revisa y decide.** Comprueba que cada dato tenga su cita `[E#]` y responde tú las «Decisiones pendientes».

### La instrucción (cópiala tal cual)

```text
Sigue paso a paso el flujo adjunto y respeta todas las reglas adjuntas. Usa solo la evidencia adjunta y cita cada dato con su número [E#]. Si te falta un insumo, pídemelo antes de empezar. No tomes decisiones por mí: al final, déjame las decisiones pendientes.

Mis insumos:
- (completa según el flujo: URL y evidencia para el flujo A; audiencia, pregunta, objetivo, hechos y fuentes para el flujo B)
```

## 🧭 Cómo funciona

```mermaid
flowchart LR
    A["Tú"] --> B["Reglas + skill + evidencia"]
    B --> C["IA"]
    C --> D["Revisión"]
    D --> E["Tú decides"]
```

Tú pones las reglas y la evidencia; la IA trabaja con eso; tú revisas y decides qué se publica.

## 🗺️ Elige tu camino

| Quiero… | Haz esto |
|---|---|
| Solo probar | Sigue [Empieza aquí en 5 minutos](#-empieza-aquí-en-5-minutos) con la [skill de auditoría (flujo A)](skills/lead-seo-auditoria-on-page/SKILL.md) y compara con su [ejemplo resuelto](skills/lead-seo-auditoria-on-page/ejemplo-resuelto.md). |
| Cambiar una regla | Sigue [guias/extender-el-arnes.md](guias/extender-el-arnes.md): desactiva una regla, repite el caso y compara los resultados. |
| Tener mi propio arnés | Sigue [guias/crea-tu-propio-arnes.md](guias/crea-tu-propio-arnes.md): saca tu copia con «Use this template» y cámbiale la evidencia, las reglas y las skills. |
| Crear mi propia skill | Sigue [guias/crea-tu-propia-skill.md](guias/crea-tu-propia-skill.md): un método en cinco pasos, con una plantilla en blanco y una skill que te entrevista y la redacta contigo. |
| Conectar mi IA | Mira [integraciones/README.md](integraciones/README.md): qué archivo lee cada asistente y qué pide cada plan, con enlaces a la documentación oficial. |

## 📂 Las skills

| Skill (flujo) | Para qué | Archivos |
|---|---|---|
| `lead-seo-auditoria-on-page` · flujo A | Revisar una URL y sacar hallazgos con evidencia. | [skill](skills/lead-seo-auditoria-on-page/SKILL.md) · [plantilla](skills/lead-seo-auditoria-on-page/plantilla.md) · [ejemplo](skills/lead-seo-auditoria-on-page/ejemplo-resuelto.md) |
| `lead-seo-contenido-eeat` · flujo B | Escribir una pieza corta con E-E-A-T, defendible afirmación por afirmación. | [skill](skills/lead-seo-contenido-eeat/SKILL.md) · [plantilla](skills/lead-seo-contenido-eeat/plantilla.md) · [ejemplo](skills/lead-seo-contenido-eeat/ejemplo-resuelto.md) |
| `lead-seo-priorizar-y-medir` · flujo C | Ordenar los hallazgos en acciones con prioridad, métrica y responsable. | [skill](skills/lead-seo-priorizar-y-medir/SKILL.md) · [plantilla](skills/lead-seo-priorizar-y-medir/plantilla.md) · [ejemplo](skills/lead-seo-priorizar-y-medir/ejemplo-resuelto.md) |
| `lead-seo-crear-skill` | Convertir una tarea que repites en una skill nueva: la IA te entrevista y redacta el `SKILL.md`. | [skill](skills/lead-seo-crear-skill/SKILL.md) · [plantilla](skills/lead-seo-crear-skill/plantilla.md) · [ejemplo](skills/lead-seo-crear-skill/ejemplo-resuelto.md) |

Todas las skills del curso empiezan con `lead-seo-`, para que las distingas de las que crees o instales después. Cómo pedir una por su nombre y cómo ver cuáles tienes: [integraciones](integraciones/README.md#cómo-pedir-una-skill-por-su-nombre-y-ver-cuáles-tienes).

Pregunta de la clase: «¿Qué debe comprobar una persona para saber si el alimento para perros senior le sirve a su perro?»

## 🌱 Haz tuyo este arnés

Este repositorio es una **plantilla**. Con el botón **«Use this template»** → **«Create a new repository»** obtienes una copia en tu cuenta, lista para que le pongas la evidencia de tu marca, tus reglas y tus skills. Todo desde el navegador, sin programar.

👉 Paso a paso en [guias/crea-tu-propio-arnes.md](guias/crea-tu-propio-arnes.md).

No hace falta dominar GitHub: puedes [pedirle los cambios a tu IA](guias/crea-tu-propio-arnes.md#que-tu-ia-lo-haga-por-ti) y limitarte a revisarlos y aceptarlos.

## 💬 Abre tu IA

- [Claude](https://claude.ai)
- [ChatGPT](https://chatgpt.com)
- [Gemini](https://gemini.google.com)
- [Grok](https://grok.com)

Qué acepta cada uno y qué plan pide: [integraciones/README.md](integraciones/README.md).

## 🎞️ Presentación de la clase

[Presentación: Cómo dirigir una tarea de SEO con un arnés de IA](https://claude.ai/artifact/WodoCRgkGowCWRsa1bhdSS) · diapositivas con diagramas; es el material que vimos en clase.

## ❓ Preguntas frecuentes

**¿Necesito saber programar?**
No. Las reglas, las skills y la evidencia son archivos de texto: los copias, pegas o adjuntas en el chat. Los agentes y el [hook](hooks/README.md) son opcionales.

**¿Necesito cuenta de GitHub?**
Para leer y descargar, solo si el repositorio no es público: según GitHub, «Public repositories are accessible to everyone on the internet» ([Acerca de los repositorios](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories), consulta: 3 dic 2026). Para proponer cambios (ramas, *pull requests*) sí necesitas cuenta; el ejercicio [Hello World](https://docs.github.com/en/get-started/using-github/hello-world) de GitHub te enseña ese flujo.

**¿Qué plan de IA necesito?**
Para la ruta común basta un chat que acepte archivos adjuntos (o copiar y pegar el texto). Los planes cambian seguido; lo que dice hoy la documentación oficial de cada proveedor está citado en [integraciones/README.md](integraciones/README.md). Por ejemplo, los Proyectos de Claude están disponibles también en cuentas gratuitas (máximo cinco), y Claude Code pide un plan Pro, Max o Ultra.

## 🤖 Chat vs agente

Un **chat** responde a lo que pegas. Un **agente** además tiene herramientas (leer archivos, navegar, ejecutar), reglas que lo orientan y skills (flujos) que sigue paso a paso.
Este repositorio funciona con los dos: en un chat adjuntas los archivos; un agente (como Claude Code o Codex) los encuentra solo en la carpeta. Detalles por proveedor en [integraciones](integraciones/README.md).

## 📚 Qué más hay

- [guias/crea-tu-propio-arnes.md](guias/crea-tu-propio-arnes.md): crea tu copia y hazla crecer.
- [guias/crea-tu-propia-skill.md](guias/crea-tu-propia-skill.md): el método para escribir tus propias skills.
- [guias/extender-el-arnes.md](guias/extender-el-arnes.md): cambia una regla, repite el caso y compara.
- [guias/patron-priorizar-y-medir.md](guias/patron-priorizar-y-medir.md): el patrón de la Clase 5, explicado. Su skill es `lead-seo-priorizar-y-medir`.
- [hooks/](hooks/README.md): una comprobación automática (demo).
- [informes/](informes/README.md): dónde guardar tus resultados.

## 🔗 Recursos para seguir aprendiendo sobre arneses de IA

Fuentes oficiales, revisadas el 3 de diciembre de 2026.

- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) (Anthropic) · `EN` — Patrones simples y combinables para construir flujos y agentes con IA.
- [Agent Skills · Specification](https://agentskills.io/specification) · `EN` — El formato abierto de las skills: carpeta con `SKILL.md`, cabecera `name` y `description`, y archivos de apoyo que se cargan solo cuando hacen falta.
- [Hooks reference](https://code.claude.com/docs/en/hooks) (Claude Code) · `EN` — Referencia de los hooks, como el `PostToolUse` que usa este repositorio.
- [How Claude remembers your project](https://code.claude.com/docs/en/memory) (Claude Code) · `EN` — Cómo funciona `CLAUDE.md` y cómo importa otros archivos con `@ruta`.
- [AGENTS.md](https://agents.md/) · `EN` — Un formato abierto y simple para dar instrucciones a los agentes de programación: un «README para agentes».
- [A practical guide to building AI agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) (OpenAI) · `EN` — Guía para diseñar, orquestar y desplegar agentes, con herramientas y salvaguardas (*guardrails*).
- [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) (Google Search Central) · `EN` — Las preguntas de Google para evaluar tu contenido, incluido E-E-A-T y el «quién, cómo y por qué».
- [Google Search's guidance on generative AI content on your website](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) (Google Search Central) · `EN` — Qué dice Google sobre usar IA generativa: exactitud, calidad y relevancia, y el abuso de contenido a escala.

## 📖 Glosario mínimo

| Palabra | Qué significa aquí |
|---|---|
| Repositorio | La carpeta del proyecto en GitHub, con todo su historial. |
| Rama | Una copia de trabajo paralela del repositorio; los cambios se revisan antes de unirse a la principal (`main`). |
| Commit | Un cambio guardado con su descripción, como un «guardar versión». |
| README | El archivo de bienvenida: lo primero que se lee. |
| Flujo | Los pasos que la IA sigue para una tarea, con insumos y entrega definidos. |
| Skill | Un flujo reutilizable en formato estándar: una carpeta con un `SKILL.md` (nombre, descripción y pasos) y sus archivos de apoyo. |
| Arnés | Reglas + flujos + herramientas + verificaciones con que diriges y revisas a la IA. |

Sitio de práctica: https://pataclub-seo.web.app/ (tienda ficticia, no indexada).
