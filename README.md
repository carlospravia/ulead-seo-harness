# Arnés de IA para SEO · Clase 4 «Construyendo Autoridad Digital»

Curso Profesional de SEO · LEAD University.

👋 **Qué es esto y para qué te sirve.** Una carpeta de archivos de texto que le dicen a la IA cómo hacer una tarea de SEO: qué reglas seguir, qué pasos dar y con qué evidencia trabajar.
Los adjuntas a tu chat de siempre y obtienes una auditoría o un borrador que puedes revisar dato por dato, en vez de una respuesta que no sabes de dónde salió.

Un **arnés de IA** es «el conjunto de reglas, pasos, herramientas y verificaciones con el que dirigimos y revisamos una tarea de la IA».

## 🚀 Empieza aquí en 5 minutos

No necesitas instalar nada.

1. **Descarga los archivos.** Botón verde «Code» → «Download ZIP», y descomprímelo. (También puedes abrir y copiar los archivos aquí mismo en GitHub.)
2. **Abre tu IA** en otra pestaña (enlaces en [Abre tu IA](#-abre-tu-ia)).
3. **Copia la instrucción** de abajo, pégala en el chat y completa «Mis insumos».
4. **Adjunta tres cosas:** [reglas/reglas-comunes.md](reglas/reglas-comunes.md) + el `flujo.md` del flujo que elijas + los archivos de [evidencia](evidencia/pataclub-alimento-senior/fuentes.md).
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
    A["Tú"] --> B["Reglas + flujo + evidencia"]
    B --> C["IA"]
    C --> D["Revisión"]
    D --> E["Tú decides"]
```

Tú pones las reglas y la evidencia; la IA trabaja con eso; tú revisas y decides qué se publica.

## 🗺️ Elige tu camino

| Quiero… | Haz esto |
|---|---|
| Solo probar | Sigue [Empieza aquí en 5 minutos](#-empieza-aquí-en-5-minutos) con el [flujo A](flujos/auditoria-on-page/flujo.md) y compara con su [ejemplo resuelto](flujos/auditoria-on-page/ejemplo-resuelto.md). |
| Cambiar una regla | Sigue [guias/extender-el-arnes.md](guias/extender-el-arnes.md): desactiva una regla, repite el caso y compara los resultados. |
| Tener mi propio arnés | Sigue [guias/crea-tu-propio-arnes.md](guias/crea-tu-propio-arnes.md): saca tu copia con «Use this template» y cámbiale la evidencia, las reglas y los flujos. |
| Conectar mi IA | Mira [integraciones/README.md](integraciones/README.md): qué archivo lee cada asistente y qué pide cada plan, con enlaces a la documentación oficial. |

## 📂 Los dos flujos

| Flujo | Para qué | Archivos |
|---|---|---|
| A · Auditoría on-page | Revisar una URL y sacar hallazgos con evidencia. | [flujo](flujos/auditoria-on-page/flujo.md) · [plantilla](flujos/auditoria-on-page/plantilla.md) · [ejemplo](flujos/auditoria-on-page/ejemplo-resuelto.md) |
| B · Contenido E-E-A-T | Escribir una pieza corta defendible afirmación por afirmación. | [flujo](flujos/contenido-eeat/flujo.md) · [plantilla](flujos/contenido-eeat/plantilla.md) · [ejemplo](flujos/contenido-eeat/ejemplo-resuelto.md) |

Pregunta de la clase: «¿Qué debe comprobar una persona para saber si el alimento para perros senior le sirve a su perro?»

## 🌱 Haz tuyo este arnés

Este repositorio es una **plantilla**. Con el botón **«Use this template»** → **«Create a new repository»** obtienes una copia en tu cuenta, lista para que le pongas la evidencia de tu marca, tus reglas y tus flujos. Todo desde el navegador, sin programar.

👉 Paso a paso en [guias/crea-tu-propio-arnes.md](guias/crea-tu-propio-arnes.md).

## 💬 Abre tu IA

- [Claude](https://claude.ai)
- [ChatGPT](https://chatgpt.com)
- [Gemini](https://gemini.google.com)
- [Grok](https://grok.com)

Qué acepta cada uno y qué plan pide: [integraciones/README.md](integraciones/README.md).

## 🎞️ Presentación de la clase

[Presentación: Cómo dirigir una tarea de SEO con un arnés de IA](https://claude.ai/artifact/WodoCRgkGowCWRsa1bhdSS) · 33 diapositivas con diagramas; es el material que vimos en clase.

## ❓ Preguntas frecuentes

**¿Necesito saber programar?**
No. Las reglas, los flujos y la evidencia son archivos de texto: los copias, pegas o adjuntas en el chat. Los agentes y el [hook](hooks/README.md) son opcionales.

**¿Necesito cuenta de GitHub?**
Para leer y descargar, solo si el repositorio no es público: según GitHub, «Public repositories are accessible to everyone on the internet» ([Acerca de los repositorios](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories), consulta: 3 dic 2026). Para proponer cambios (ramas, *pull requests*) sí necesitas cuenta; el ejercicio [Hello World](https://docs.github.com/en/get-started/using-github/hello-world) de GitHub te enseña ese flujo.

**¿Qué plan de IA necesito?**
Para la ruta común basta un chat que acepte archivos adjuntos (o copiar y pegar el texto). Los planes cambian seguido; lo que dice hoy la documentación oficial de cada proveedor está citado en [integraciones/README.md](integraciones/README.md). Por ejemplo, los Proyectos de Claude están disponibles también en cuentas gratuitas (máximo cinco), y Claude Code pide un plan Pro, Max o Ultra.

## 🤖 Chat vs agente

Un **chat** responde a lo que pegas. Un **agente** además tiene herramientas (leer archivos, navegar, ejecutar), reglas que lo orientan y flujos que sigue paso a paso.
Este repositorio funciona con los dos: en un chat adjuntas los archivos; un agente (como Claude Code o Codex) los encuentra solo en la carpeta. Detalles por proveedor en [integraciones](integraciones/README.md).

## 📚 Qué más hay

- [guias/crea-tu-propio-arnes.md](guias/crea-tu-propio-arnes.md): crea tu copia y hazla crecer.
- [guias/extender-el-arnes.md](guias/extender-el-arnes.md): cambia una regla, repite el caso y compara.
- [guias/patron-priorizar-y-medir.md](guias/patron-priorizar-y-medir.md): patrón para la Clase 5.
- [hooks/](hooks/README.md): una comprobación automática (demo).
- [informes/](informes/README.md): dónde guardar tus resultados.

## 🔗 Recursos para seguir aprendiendo sobre arneses de IA

Fuentes oficiales, revisadas el 3 de diciembre de 2026.

- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) (Anthropic) · `EN` — Patrones simples y combinables para construir flujos y agentes con IA.
- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) (Anthropic) · `EN` — Por qué el contexto es un recurso limitado y cómo elegir qué información darle al agente.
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
| Arnés | Reglas + flujos + herramientas + verificaciones con que diriges y revisas a la IA. |

Sitio de práctica: https://pataclub-seo.web.app/ (tienda ficticia, no indexada).
