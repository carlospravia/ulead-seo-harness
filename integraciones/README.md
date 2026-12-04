# Integraciones: Claude, ChatGPT, Gemini, Grok

**Si solo adjuntas archivos en un chat, no necesitas leer esta página:** sigue el [README](../README.md#-empieza-aquí-en-5-minutos). Esto es material de consulta para cuando quieras conectar tu IA al repositorio o instalar las skills.

Un **chat** responde a lo que pegas. Un **agente** además tiene herramientas (leer archivos, navegar, ejecutar) y encuentra solo las reglas y las skills en la carpeta. El repositorio funciona con los dos.

## Ruta común (sirve en todos)

La del [README](../README.md#-empieza-aquí-en-5-minutos): descargar el ZIP, pegar la instrucción y adjuntar reglas, skill y evidencia.

Si tu chat no acepta `.md`, cambia la extensión a `.txt` o copia y pega el contenido.

## Skills: dónde las encuentra cada herramienta

Las skills reales están en la carpeta visible [skills/](../skills/). Para que un agente las descubra solo, el repositorio trae **punteros**: un `SKILL.md` mínimo con el mismo `name` y `description` y una sola instrucción, «lee y sigue `skills/<name>/SKILL.md`». No hay contenido duplicado ni enlaces simbólicos, así que sobreviven a un ZIP en Windows. Las carpetas que empiezan con punto quedan ocultas en Finder (macOS) y son fáciles de pasar por alto; por eso el contenido real no está ahí.

Solo hay puntero donde la documentación oficial nombra la carpeta. Consulta de todas las fuentes: **3 de diciembre de 2026**.

| Producto | Dónde busca skills en un proyecto (documentación oficial) | Puntero en este repo | Fuente | ¿Probado? |
|---|---|---|---|---|
| Claude Code | `.claude/skills/<skill-name>/SKILL.md`, en la carpeta donde lo abres y en las superiores hasta la raíz del repositorio. | `.claude/skills/` | [Skills](https://code.claude.com/docs/en/skills) | **Probado** (Claude Code 2.1.332, `claude -p --setting-sources project`): listó las dos skills que había entonces, con su descripción; al invocar `/lead-seo-contenido-eeat`, lo primero que hace es leer `skills/lead-seo-contenido-eeat/SKILL.md` y sigue la skill. |
| Claude (app web / escritorio) | No busca en carpetas: subes la carpeta de la skill en un ZIP. «Ensure the folder name matches your skill's name»; `description` de 200 caracteres como máximo. | Ninguno. Puedes comprimir `skills/<name>/`; las reglas quedan fuera del ZIP, así que adjúntalas en el chat. | [Crear skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) · [Usar skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude) | **No probado.** |
| Codex | «Codex scans `.agents/skills` in every directory from your current working directory up to the repository root». | `.agents/skills/` | [Build skills](https://learn.chatgpt.com/docs/build-skills) | **No probado.** |
| ChatGPT (app) | No busca en carpetas: creas la skill en el chat o en el editor, o «Upload from your computer». | Ninguno. | [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | **No probado.** |
| Gemini CLI | «Located in `.gemini/skills/` or the `.agents/skills/` alias». Ojo con el plan: ver la tarjeta de Gemini abajo. | `.agents/skills/` | [Agent Skills](https://geminicli.com/docs/cli/skills/) | **No probado.** |
| Grok Build · Agents Window | `.agents/skills/` y `.cursor/skills/`; además «also loads skills from Claude and Codex directories», incluido `.claude/skills/`. | `.agents/skills/` y `.claude/skills/` (podría listar cada skill dos veces; no comprobado). | [Skills](https://docs.grok.com/build/agents-window/skills) | **No probado.** |
| Grok Build · terminal | «`./.grok/skills/` (walked up to the repo root)». | `.grok/skills/` | [Skills, plugins y marketplaces](https://docs.grok.com/build/features/skills-plugins-marketplaces) | **No probado.** |

Formato de las skills: el estándar abierto [Agent Skills](https://agentskills.io/specification). `name` en minúsculas con guiones e igual al nombre de la carpeta; `description` dice qué hace la skill y cuándo usarla.

## ¿Qué IA puede escribir en tu GitHub?

El chat de las cuatro IA lee tu repositorio, pero no guarda cambios en él. Para eso cada una tiene un agente aparte. Tú pides el cambio, el agente lo prepara y tú lo revisas y lo aceptas ([guía](../guias/crea-tu-propio-arnes.md#que-tu-ia-lo-haga-por-ti)).

Consulta de documentación: **4 de diciembre de 2026**. Las citas son literales.

| IA | En el chat | Quién escribe en tu GitHub | Cómo le das permiso | Plan | ¿Probado? |
|---|---|---|---|---|---|
| Claude | Solo lee: «We do not retrieve commit history, PRs, or other metadata» ([GitHub en el chat](https://support.claude.com/en/articles/10167454-using-the-github-integration)). | Claude Code en la nube (claude.ai/code o la app de escritorio): «pushes its branch to GitHub» y botón «Create PR» ([inicio rápido](https://code.claude.com/docs/en/web-quickstart)). | «claude.ai/code sends you to GitHub's authorization page»; para repositorios privados, la app de Claude en GitHub. | «available on Pro, Max, Ultra, and Team plans» ([Claude Code en la web](https://code.claude.com/docs/en/claude-code-on-the-web)). | Nube: **no probado**. Claude Code de escritorio en la computadora (pide Git y `gh`): **probado**; con él se hicieron las ramas y los cambios de este repositorio. |
| ChatGPT | Solo lee: «only lets you read from your repositories» ([GitHub en ChatGPT](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt)). | Codex en la nube, desde la web o la app de escritorio: «commit or open a pull request when you're ready» ([Codex en la nube](https://learn.chatgpt.com/docs/cloud)). | «Connect GitHub if prompted» ([entornos](https://learn.chatgpt.com/docs/environments/cloud-environments.md)). La página no detalla los permisos (pendiente de comprobar). | Codex en la nube: «It is not included with Free or Go» ([Codex con tu plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)). | **No probado.** |
| Gemini | Solo lee: entre lo que no puede hacer figura «Write to a code repository» ([importar código](https://support.google.com/gemini/answer/16176929)). | Jules, el agente web de Google: «click Create branch to push the changes». El pull request lo abres tú desde GitHub ([tareas](https://jules.google/docs/running-tasks/)). | «Click Connect to GitHub account» y «Choose all or specific repos» ([Jules](https://jules.google/docs/)). | Nivel base de 15 tareas diarias; la página no indica precio ([límites](https://jules.google/docs/usage-limits/)). | **No probado.** |
| Grok | Conector para buscar y resumir: «Connect your repositories, issues, and pull requests». La página no dice que escriba ([conectores](https://grok.com/news/grok-connectors)). | Agentes en la nube de Grok Build: «Create PRs and leave review comments» ([GitHub en Grok Build](https://docs.grok.com/build/agents-window/integrations/github)). | «Connect» junto a GitHub y «Selected repositories». La página pide permisos de administrador: no queda claro si sirve con una cuenta personal (pendiente de comprobar). | «available on eligible paid plans» ([agentes en la nube](https://docs.grok.com/build/agents-window/help/ai-features/cloud-agents)). | **No probado.** |

Lo que ninguna documenta: crear un repositorio nuevo desde una plantilla. Ese clic lo haces tú ([GitHub Docs](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)). Claude lo dice de forma expresa: «Cloud sessions work with existing GitHub repositories».

El permiso siempre se da en la página de GitHub, nunca pegando una contraseña o una clave en el chat.

## Cómo pedir una skill por su nombre y ver cuáles tienes

Dos frases que puedes escribir en cualquier IA:

- **Para usar una:** «Usa la skill `lead-seo-contenido-eeat` para…»
- **Para ver cuáles hay:** «¿Qué skills tienes disponibles en esta sesión?»

Pedirla por su nombre solo funciona si la skill está **instalada** en esa herramienta. Si trabajas adjuntando archivos en un chat, no hay nada instalado: adjunta la skill y las reglas y escribe «Sigue paso a paso el flujo adjunto».

Lo que dice la documentación oficial de cada herramienta (consulta: 4 de diciembre de 2026):

| Producto | Pedirla por su nombre | Ver las que tienes | Fuente | ¿Probado? |
|---|---|---|---|---|
| Claude (app web / escritorio) | La nombras en el pedido. Ejemplo oficial: «Use my brand guidelines skill to create a presentation». No hay comando con barra. | **Customize** → **Skills**: «All your skills are listed in Customize > Skills». | [Usar skills](https://support.claude.com/en/articles/12512180-using-skills-in-claude) | **No probado.** |
| Claude Code | `/nombre-de-la-skill` al inicio del mensaje: «you can invoke one directly with `/skill-name`». | Escribe `/` para ver el menú, o `/skills`. | [Skills](https://code.claude.com/docs/en/skills) | **Probado** (Claude Code 2.1.332): `/lead-seo-priorizar-y-medir` ejecutó la skill. `/skills` no se probó. |
| ChatGPT (app) | [PENDIENTE: la ayuda oficial no documenta cómo pedirla por nombre; solo dice que ChatGPT la usa cuando le sirve] | Barra lateral → **Plugins** → pestaña **Skills** → sección «Installed». | [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | **No probado.** |
| Codex | `$nombre-de-la-skill`: «run `/skills` or type `$` to mention a skill». | `/skills`. | [Build skills](https://learn.chatgpt.com/docs/build-skills) | **No probado.** |
| Gemini (app) | Escribe `/` y elige la skill: «`/` (or `@`, if you have the updated shortcut)». | **Customize** → **Skills**. | [Skills en Gemini](https://support.google.com/gemini/answer/17094296) | **No probado.** |
| Grok Build | `/nombre-de-la-skill`: «User-invocable skills also appear as slash commands». | `/skills` abre el gestor de extensiones, donde están las skills junto con plugins y hooks. | [Skills, plugins y marketplaces](https://docs.grok.com/build/features/skills-plugins-marketplaces) | **No probado.** |
| Grok (app) | [PENDIENTE: no documentado en la página oficial consultada] | [PENDIENTE: no documentado] | [Grok Skills](https://grok.com/news/grok-skills) | **No probado.** |

Planes, según las mismas páginas: Claude, «Free, Pro, Max, Ultra, Team, and Enterprise» (con ejecución de código activada); ChatGPT, solo Business, Enterprise, Healthcare y Edu; Gemini pide tener 18 años o más y no nombra planes; Grok app no indica planes. Los planes cambian: abre la fuente antes de darlo por cierto.

### Skills de otras personas

Hay colecciones públicas de skills de SEO y marketing, como [marketingskills](https://github.com/coreyhaines31/marketingskills) (licencia MIT, en inglés). Sirven como referencia, pero no siguen las reglas R1–R6 de este arnés: no citan evidencia ni marcan lo pendiente.

Antes de instalar una skill ajena:

- **Ábrela y léela.** Una skill son instrucciones que tu IA va a obedecer.
- **Si trae programas (scripts) o pide claves, no la instales sin ayuda técnica.**
- **Fíjate en el nombre.** Muchas se llaman `seo-audit` o parecido; por eso las del curso llevan `lead-seo-` y las tuyas, tu propio prefijo.

## Por proveedor

Leyenda de «qué probé realmente»: **probado** = lo ejecuté al preparar este repositorio · **no probado** = respaldado solo por la documentación oficial citada.
Todas las consultas a documentación: **3 de diciembre de 2026**. Los planes y nombres cambian seguido: revisa el enlace antes de la clase.

### Claude (Anthropic)

| | App web / escritorio | Claude Code (herramienta de programación) |
|---|---|---|
| Modo | Chat con archivos adjuntos; **Proyectos** con conocimiento e instrucciones; integración con GitHub para traer archivos de un repositorio. | Agente en terminal o en la pestaña Code de la app de escritorio. Lee la carpeta, ejecuta hooks. |
| Requisito de acceso | Proyectos: «available to all users, including those with free Claude accounts»; en el gratuito, máximo cinco ([Proyectos](https://support.claude.com/en/articles/9517075-what-are-projects)). GitHub: la página no precisa planes (pendiente de comprobar); sí dice que, si el botón dice «Request», un administrador de la organización de GitHub debe aprobarlo ([GitHub](https://support.claude.com/en/articles/10167454-use-the-github-integration)). | «With Pro, Max, and Ultra plans, you now have access to» Claude Code ([Claude Code con Pro, Max o Ultra](https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan)). Team/Enterprise: tienen una guía aparte (no revisada). |
| Qué archivos descubre | Ninguno: adjuntas tú. | `CLAUDE.md` (y `AGENTS.md` solo si no hay `CLAUDE.md`); `CLAUDE.md` puede importar otros archivos con `@ruta` ([Memoria](https://code.claude.com/docs/en/memory)). Hooks en `.claude/settings.json` ([Hooks](https://code.claude.com/docs/en/hooks)). |
| Qué probé realmente | **No probado** en la app. | **Probado** (Claude Code 2.1.332, macOS): flujo B con R4 activa y desactivada, y el hook de [hooks/](../hooks/README.md). |

Archivo de entrada en este repo: [`CLAUDE.md`](../CLAUDE.md), que solo importa `AGENTS.md` y las reglas comunes.

### ChatGPT (OpenAI)

| | App web / escritorio | Codex CLI (herramienta de programación) |
|---|---|---|
| Modo | Chat con archivos (acepta `.md` y `.html`, [Subir archivos](https://help.openai.com/en/articles/8555545-file-uploads-faq)); **Proyectos** con archivos e instrucciones ([Proyectos](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)); conector de GitHub de solo lectura, sobre todo para investigación profunda ([GitHub](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt-deep-research)). | Agente en terminal ([repositorio oficial](https://github.com/openai/codex)). También tiene hooks propios ([Hooks de Codex](https://learn.chatgpt.com/docs/hooks)). |
| Requisito de acceso | Límite de archivos por proyecto según plan: «Free users: up to 5 files», 25 en Plus y Go, 40 en Pro y en Business, Enterprise y Edu ([Proyectos](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)). Conector de GitHub: «availability can vary by plan, workspace, and product surface»; no precisa planes (pendiente de comprobar). | «Codex is included across ChatGPT plans, including Free and Go» ([Codex con tu plan de ChatGPT](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)). Codex en la nube no: «It is not included with Free or Go» (misma página). Los límites de uso varían por plan. |
| Qué archivos descubre | Ninguno: adjuntas tú. | `AGENTS.md` desde la raíz del repositorio hasta la carpeta actual, más `~/.codex` ([AGENTS.md en Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md)). |
| Qué probé realmente | **No probado.** | **No probado.** |

Archivo de entrada en este repo: [`AGENTS.md`](../AGENTS.md). El hook de este repo es para Claude Code; Codex usa otro formato (`.codex/hooks.json`) y no está configurado aquí.

### Gemini (Google)

| | App Gemini (web / móvil) | Gemini CLI (herramienta de programación) |
|---|---|---|
| Modo | Chat con archivos (hasta 10 por mensaje, [Subir archivos](https://support.google.com/gemini/answer/14903178)); importar código de GitHub, solo en web ([Importar código](https://support.google.com/gemini/answer/16176929)); Notebooks con archivos e instrucciones ([Notebooks](https://support.google.com/gemini/answer/16972047)). Las Gems se están retirando y se convierten en skills ([aviso](https://support.google.com/gemini/answer/18560919)). | Agente en terminal ([repositorio oficial](https://github.com/google-gemini/gemini-cli)). |
| Requisito de acceso | Cuenta de Google. Para más archivos o más duración de adjuntos, la página sugiere un plan Google AI: «Upgrade to Google AI Pro or Google AI Ultra» ([Subir archivos](https://support.google.com/gemini/answer/14903178)). Importar desde GitHub: la página no precisa planes personales (pendiente de comprobar); con cuenta de trabajo o estudio exige una edición de Workspace que lo permita. | Su README dice «No free tier or Google AI plans»: es para licencias de Gemini Code Assist Standard/Enterprise (y claves de API o Vertex de pago heredadas). El acceso gratuito y el de Google AI Pro/Ultra pasó a Antigravity CLI ([README](https://github.com/google-gemini/gemini-cli)). |
| Qué archivos descubre | Ninguno: adjuntas tú. | `GEMINI.md` (global, en la carpeta y sus superiores); se puede configurar para leer `AGENTS.md` con `context.fileName` ([GEMINI.md](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md)). |
| Qué probé realmente | **No probado.** | **No probado.** |

Archivo de entrada en este repo: [`GEMINI.md`](../GEMINI.md). Solo importa `AGENTS.md` y las reglas. Según la documentación de Gemini CLI, las cuentas gratuitas y de Google One pasaron a Antigravity CLI, que también lee `GEMINI.md`, `AGENTS.md` y `.agents/skills/` ([migración](https://antigravity.google/docs/cli/gcli-migration), consulta: 3 dic 2026; no probado). Si no tienes acceso a ninguna, usa la ruta común en la app.

### Grok (xAI)

| | App Grok (web / móvil) | Grok Build (herramienta de programación) |
|---|---|---|
| Modo | Chat con archivos (acepta HTML y Markdown, [FAQ](https://docs.grok.com/grok/faq)); la misma FAQ menciona Proyectos en grok.com, sin detallar qué incluyen; conector de GitHub en el catálogo de [Conectores](https://docs.grok.com/grok/connectors). | Agente en terminal, en beta ([anuncio](https://grok.com/news/grok-build-cli)). |
| Requisito de acceso | Conectores: «available to all Grok users»; en Business y Enterprise, un administrador debe habilitarlos primero ([Conectores](https://docs.grok.com/grok/connectors)). Proyectos (qué incluyen y en qué planes): pendiente de comprobar. | «Available now to all SuperGrok and X Premium Plus subscribers» (beta, [anuncio](https://grok.com/news/grok-build-cli)). |
| Qué archivos descubre | Ninguno: adjuntas tú. | `AGENTS.md`, `CLAUDE.md` y `.grok/rules/*.md`, desde la raíz del repositorio hasta la carpeta actual ([Reglas de proyecto](https://docs.grok.com/build/features/project-rules)). |
| Qué probé realmente | **No probado.** | **No probado.** |

Grok Build leería [`AGENTS.md`](../AGENTS.md) y [`CLAUDE.md`](../CLAUDE.md); ambos apuntan a las mismas reglas.

## Por qué los archivos de entrada son tan cortos

`AGENTS.md` lista las piezas del arnés; `CLAUDE.md` y `GEMINI.md` solo lo importan junto con [reglas/reglas-comunes.md](../reglas/reglas-comunes.md) (`@AGENTS.md`, `@reglas/reglas-comunes.md`). Si copiáramos el texto en cada uno, tarde o temprano dirían cosas distintas. Una regla, un lugar. Codex no tiene importación documentada: ahí las reglas llegan porque `AGENTS.md` y cada skill piden leerlas.
