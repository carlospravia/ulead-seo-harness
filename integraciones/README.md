# Integraciones: Claude, ChatGPT, Gemini, Grok

**Una sola fuente:** las reglas, los flujos y la evidencia son archivos `.md` normales. Funcionan en cualquier chat.

## Ruta común (sirve en todos)

1. Descarga el ZIP del repositorio y descomprímelo (en Windows: clic derecho → «Extraer todo»).
2. Abre el chat de tu preferencia.
3. Pega la instrucción del [README](../README.md#empieza-aquí).
4. Adjunta: `reglas/reglas-comunes.md` + el `flujo.md` que uses + los archivos de `evidencia/`.

Si tu chat no acepta `.md`, cambia la extensión a `.txt` o copia y pega el contenido.

## Por proveedor

Leyenda de «qué probé realmente»: **probado** = lo ejecuté al preparar este repositorio · **no probado** = respaldado solo por la documentación oficial citada.
Todas las consultas a documentación: **3 de diciembre de 2026**. Los planes y nombres cambian seguido: revisa el enlace antes de la clase.

### Claude (Anthropic)

| | App web / escritorio | Claude Code (herramienta de programación) |
|---|---|---|
| Modo | Chat con archivos adjuntos; **Proyectos** con conocimiento e instrucciones; integración con GitHub para traer archivos de un repositorio. | Agente en terminal o en la pestaña Code de la app de escritorio. Lee la carpeta, ejecuta hooks. |
| Requisito de acceso | Proyectos disponibles en todos los planes; en el gratuito, hasta 5 ([Proyectos](https://support.claude.com/en/articles/9517075-what-are-projects)). GitHub en todos los planes; en Team/Enterprise, si la organización lo activó ([GitHub](https://support.claude.com/en/articles/10167454-use-the-github-integration)). | Incluido en Pro, Max y Ultra individuales ([Claude Code con Pro o Max](https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan)). Team/Enterprise: según su guía propia. |
| Qué archivos descubre | Ninguno: adjuntas tú. | `CLAUDE.md` (y `AGENTS.md` solo si no hay `CLAUDE.md`); `CLAUDE.md` puede importar otros archivos con `@ruta` ([Memoria](https://code.claude.com/docs/en/memory)). Hooks en `.claude/settings.json` ([Hooks](https://code.claude.com/docs/en/hooks)). |
| Qué probé realmente | **No probado** en la app. | **Probado** (Claude Code 2.1.332, macOS): flujo B con R4 activa y desactivada, y el hook de [hooks/](../hooks/README.md). |

Archivo de entrada en este repo: [`CLAUDE.md`](../CLAUDE.md), que solo importa las reglas comunes.

### ChatGPT (OpenAI)

| | App web / escritorio | Codex CLI (herramienta de programación) |
|---|---|---|
| Modo | Chat con archivos (acepta `.md` y `.html`, [Subir archivos](https://help.openai.com/en/articles/8555545-file-uploads-faq)); **Proyectos** con archivos e instrucciones ([Proyectos](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)); conector de GitHub de solo lectura, sobre todo para investigación profunda ([GitHub](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt-deep-research)). | Agente en terminal ([repositorio oficial](https://github.com/openai/codex)). También tiene hooks propios ([Hooks de Codex](https://learn.chatgpt.com/docs/hooks)). |
| Requisito de acceso | Proyectos con límite de archivos según plan: 5 (Free), 25 (Go, Plus), 40 (Pro, Business, Enterprise, Edu). El conector de GitHub varía según plan y superficie: revisa el enlace. | Plus, Pro, Business, Edu o Enterprise ([AGENTS.md en Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md)). |
| Qué archivos descubre | Ninguno: adjuntas tú. | `AGENTS.md` desde la raíz del repositorio hasta la carpeta actual, más `~/.codex` ([AGENTS.md en Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md)). |
| Qué probé realmente | **No probado.** | **No probado.** |

Archivo de entrada en este repo: [`AGENTS.md`](../AGENTS.md). El hook de este repo es para Claude Code; Codex usa otro formato (`.codex/hooks.json`) y no está configurado aquí.

### Gemini (Google)

| | App Gemini (web / móvil) | Gemini CLI (herramienta de programación) |
|---|---|---|
| Modo | Chat con archivos (hasta 10 por mensaje, [Subir archivos](https://support.google.com/gemini/answer/14903178)); importar código de GitHub, solo en web ([Importar código](https://support.google.com/gemini/answer/16176929)); Notebooks con archivos e instrucciones ([Notebooks](https://support.google.com/gemini/answer/16972047)). Las Gems se están retirando y se convierten en skills ([aviso](https://support.google.com/gemini/answer/18560919)). | Agente en terminal ([repositorio oficial](https://github.com/google-gemini/gemini-cli)). |
| Requisito de acceso | Cuenta de Google; Google AI Pro/Ultra amplía límites. La importación de GitHub no detalla restricciones por plan (pendiente de comprobar). | Según su README ya **no** hay nivel gratuito ni acceso con planes Google AI: requiere licencia de Code Assist Standard/Enterprise o clave de API de pago. Quien tiene Google AI Pro/Ultra fue movido a otra herramienta (Antigravity CLI). |
| Qué archivos descubre | Ninguno: adjuntas tú. | `GEMINI.md` (global, en la carpeta y sus superiores); se puede configurar para leer `AGENTS.md` con `context.fileName` ([GEMINI.md](https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md)). |
| Qué probé realmente | **No probado.** | **No probado.** |

Archivo de entrada en este repo: [`GEMINI.md`](../GEMINI.md). Si tu plan no da acceso a Gemini CLI, usa la ruta común en la app.

### Grok (xAI)

| | App Grok (web / móvil) | Grok Build (herramienta de programación) |
|---|---|---|
| Modo | Chat con archivos (acepta HTML y Markdown, [FAQ](https://docs.grok.com/grok/faq)); Proyectos para subir archivos ([Proyectos](https://grok.com/project)); conector de GitHub ([Conectores](https://docs.grok.com/grok/connectors)). | Agente en terminal, en beta ([anuncio](https://grok.com/news/grok-build-cli)). |
| Requisito de acceso | Conector de GitHub para todos; en Business/Enterprise lo habilita un administrador. Instrucciones de proyecto y planes de Proyectos: pendiente de comprobar. | SuperGrok o X Premium+ (beta). |
| Qué archivos descubre | Ninguno: adjuntas tú. | `AGENTS.md`, `CLAUDE.md` y `.grok/rules/*.md`, desde la raíz del repositorio hasta la carpeta actual ([Reglas de proyecto](https://docs.grok.com/build/features/project-rules)). |
| Qué probé realmente | **No probado.** | **No probado.** |

Grok Build leería [`AGENTS.md`](../AGENTS.md) y [`CLAUDE.md`](../CLAUDE.md); ambos apuntan a las mismas reglas.

## Por qué los archivos de entrada son tan cortos

`CLAUDE.md`, `AGENTS.md` y `GEMINI.md` solo apuntan a [reglas/reglas-comunes.md](../reglas/reglas-comunes.md). Si copiáramos las reglas en cada uno, tarde o temprano dirían cosas distintas. Una regla, un lugar.
