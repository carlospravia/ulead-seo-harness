# Integraciones: Claude, ChatGPT, Gemini, Grok

**Si solo adjuntas archivos en un chat, no necesitas esta página:** sigue el [README](../README.md#-empieza-aquí-en-5-minutos). Esto es material de consulta para cuando quieras instalar las skills o conectar tu IA al repositorio.

Un **chat** responde a lo que pegas. Un **agente** además lee la carpeta y encuentra solo las reglas y las skills. El repositorio funciona con los dos.

**Qué está probado.** Solo Claude Code (versión 2.1.332, en macOS): encontró las skills, ejecutó `/lead-seo-priorizar-y-medir` y con él se hicieron los cambios de este repositorio. Todo lo demás sale de la documentación oficial enlazada, consultada el 3 y 4 de diciembre de 2026, y no se probó. Los planes cambian: abre la fuente antes de darlo por cierto.

## Skills: dónde las encuentra cada herramienta

Las skills están en la carpeta [skills/](../skills/). Para que un agente las descubra solo, el repositorio trae **punteros** en carpetas ocultas (`.claude/`, `.agents/`, `.grok/`): archivos mínimos que dicen «lee y sigue `skills/<nombre>/SKILL.md`».

| Herramienta | Cómo llega a la skill | Fuente |
|---|---|---|
| Claude Code | La busca en `.claude/skills/`. | [Skills](https://code.claude.com/docs/en/skills) |
| Claude (app) | Subes la carpeta de la skill en un ZIP, en Customize → Skills. Las reglas se adjuntan aparte. | [Crear skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) |
| Codex | La busca en `.agents/skills/`. | [Build skills](https://learn.chatgpt.com/docs/build-skills) |
| ChatGPT (app) | La subes desde Plugins → Skills. | [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) |
| Gemini CLI | La busca en `.agents/skills/`. | [Agent Skills](https://geminicli.com/docs/cli/skills/) |
| Gemini (app) | La subes en Customize → Skills. | [Skills en Gemini](https://support.google.com/gemini/answer/17094296) |
| Grok Build | La busca en `.agents/skills/` y `.claude/skills/` (ventana de agentes) o en `.grok/skills/` (terminal). | [Skills](https://docs.grok.com/build/agents-window/skills) · [Skills y plugins](https://docs.grok.com/build/features/skills-plugins-marketplaces) |

Formato: el estándar abierto [Agent Skills](https://agentskills.io/specification).

## Cómo pedir una skill por su nombre y ver cuáles tienes

Dos frases que puedes escribir en cualquier IA:

- **Para usar una:** «Usa la skill `lead-seo-contenido-eeat` para…»
- **Para ver cuáles hay:** «¿Qué skills tienes disponibles en esta sesión?»

Pedirla por su nombre solo funciona si la skill está **instalada** en esa herramienta. Si adjuntas archivos en un chat, no hay nada instalado: escribe «Sigue paso a paso el flujo adjunto».

| Herramienta | Pedirla por su nombre | Ver las que tienes | Fuente |
|---|---|---|---|
| Claude (app) | La nombras en el pedido. | Customize → Skills | [Usar skills](https://support.claude.com/en/articles/12512180-using-skills-in-claude) |
| Claude Code | `/nombre-de-la-skill` | Escribe `/` o `/skills` | [Skills](https://code.claude.com/docs/en/skills) |
| ChatGPT (app) | [PENDIENTE: la ayuda oficial no lo documenta] | Plugins → Skills → «Installed» | [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) |
| Codex | `$nombre-de-la-skill` | `/skills` | [Build skills](https://learn.chatgpt.com/docs/build-skills) |
| Gemini (app) | Escribe `/` y elígela. | Customize → Skills | [Skills en Gemini](https://support.google.com/gemini/answer/17094296) |
| Grok Build | `/nombre-de-la-skill` | `/skills` | [Skills y plugins](https://docs.grok.com/build/features/skills-plugins-marketplaces) |
| Grok (app) | [PENDIENTE: no documentado] | [PENDIENTE: no documentado] | [Grok Skills](https://grok.com/news/grok-skills) |

Planes, según esas páginas: en Claude, todos, con la ejecución de código activada; en ChatGPT, solo Business, Enterprise, Healthcare y Edu; Gemini y Grok no nombran planes.

### Skills de otras personas

Hay colecciones públicas, como [marketingskills](https://github.com/coreyhaines31/marketingskills) (en inglés). Sirven de referencia, pero no siguen las reglas R1–R6: no citan evidencia ni marcan lo pendiente.

- **Ábrela y léela antes de instalarla.** Una skill son instrucciones que tu IA va a obedecer.
- **Si trae programas o pide claves, no la instales sin ayuda técnica.**

## ¿Qué IA puede escribir en tu GitHub?

El chat de las cuatro IA solo lee tu repositorio. Para guardar cambios cada una tiene un agente aparte: tú pides, el agente prepara el cambio y tú lo aceptas ([guía](../guias/crea-tu-propio-arnes.md#que-tu-ia-lo-haga-por-ti)).

| IA | Agente que escribe | Plan | Fuente |
|---|---|---|---|
| Claude | Claude Code en la nube (claude.ai/code o la app de escritorio) | Pro, Max, Ultra o Team | [Inicio rápido](https://code.claude.com/docs/en/web-quickstart) · [planes](https://code.claude.com/docs/en/claude-code-on-the-web) |
| ChatGPT | Codex en la nube | No incluido en Free ni Go | [Codex en la nube](https://learn.chatgpt.com/docs/cloud) · [planes](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) |
| Gemini | Jules; el pull request lo abres tú | Nivel base de 15 tareas diarias | [Jules](https://jules.google/docs/) · [límites](https://jules.google/docs/usage-limits/) |
| Grok | Agentes en la nube de Grok Build | De pago. [PENDIENTE: si sirve con una cuenta personal de GitHub] | [GitHub en Grok Build](https://docs.grok.com/build/agents-window/integrations/github) · [planes](https://docs.grok.com/build/agents-window/help/ai-features/cloud-agents) |

Que el chat solo lee lo dicen [Claude](https://support.claude.com/en/articles/10167454-using-the-github-integration), [ChatGPT](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt), [Gemini](https://support.google.com/gemini/answer/16176929) y [Grok](https://grok.com/news/grok-connectors).

- **Tu copia la creas tú:** ninguna documenta crear un repositorio desde una plantilla.
- **El permiso se da en la página de GitHub**, nunca pegando una contraseña o una clave en el chat.

## Archivos de entrada (solo para agentes)

| Agente | Archivo que lee al abrir la carpeta | Fuente |
|---|---|---|
| Claude Code | [`CLAUDE.md`](../CLAUDE.md) | [Memoria](https://code.claude.com/docs/en/memory) |
| Codex | [`AGENTS.md`](../AGENTS.md) | [AGENTS.md en Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) |
| Gemini CLI y Antigravity CLI | [`GEMINI.md`](../GEMINI.md) | [GEMINI.md](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md) · [migración](https://antigravity.google/docs/cli/gcli-migration) |
| Grok Build | `AGENTS.md` y `CLAUDE.md` | [Reglas de proyecto](https://docs.grok.com/build/features/project-rules) |

Los tres archivos apuntan a las mismas reglas: una regla, un lugar. El [hook](../hooks/README.md) solo está configurado para Claude Code.
