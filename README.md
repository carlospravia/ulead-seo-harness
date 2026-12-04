# Arnés de IA para SEO · Clase 4 «Construyendo Autoridad Digital»

Curso Profesional de SEO · LEAD University.

👋 Una carpeta de archivos de texto que le dicen a la IA cómo hacer una tarea de SEO: qué reglas seguir, qué pasos dar y con qué evidencia trabajar. Los adjuntas a tu chat de siempre y obtienes un resultado que puedes revisar dato por dato.

Un **arnés de IA** es «el conjunto de reglas, pasos, herramientas y verificaciones con el que dirigimos y revisamos una tarea de la IA». Los pasos viven en **skills**: archivos `SKILL.md` que la IA sigue de principio a fin.

```mermaid
flowchart LR
    A["Tú"] --> B["Reglas + skill + evidencia"]
    B --> C["IA"]
    C --> D["Revisión"]
    D --> E["Tú decides"]
```

## 🚀 Empieza aquí en 5 minutos

No necesitas instalar nada ni saber programar.

1. **Descarga los archivos.** Botón verde «Code» → «Download ZIP», y descomprímelo.
2. **Abre tu IA:** [Claude](https://claude.ai), [ChatGPT](https://chatgpt.com), [Gemini](https://gemini.google.com) o [Grok](https://grok.com).
3. **Copia la instrucción** de abajo, pégala en el chat y completa «Mis insumos».
4. **Adjunta tres cosas:** [las reglas](reglas/reglas-comunes.md), el `SKILL.md` de la skill que elijas y los archivos de [evidencia](evidencia/pataclub-alimento-senior/fuentes.md).
5. **Revisa y decide.** Comprueba que cada dato tenga su cita `[E#]` y responde tú las «Decisiones pendientes».

### La instrucción (cópiala tal cual)

```text
Sigue paso a paso el flujo adjunto y respeta todas las reglas adjuntas. Usa solo la evidencia adjunta y cita cada dato con su número [E#]. Si te falta un insumo, pídemelo antes de empezar. No tomes decisiones por mí: al final, déjame las decisiones pendientes.

Mis insumos:
- (los que pide la skill en su sección «Insumos»)
```

Si tu chat no acepta archivos `.md`, cámbiales la extensión a `.txt` o copia y pega el contenido.

## 📂 Las skills

| Skill | Para qué | Archivos |
|---|---|---|
| `lead-seo-auditoria-on-page` · flujo A | Revisar una página y sacar hallazgos con evidencia. | [skill](skills/lead-seo-auditoria-on-page/SKILL.md) · [plantilla](skills/lead-seo-auditoria-on-page/plantilla.md) · [ejemplo](skills/lead-seo-auditoria-on-page/ejemplo-resuelto.md) |
| `lead-seo-contenido-eeat` · flujo B | Escribir una pieza corta, defendible afirmación por afirmación. | [skill](skills/lead-seo-contenido-eeat/SKILL.md) · [plantilla](skills/lead-seo-contenido-eeat/plantilla.md) · [ejemplo](skills/lead-seo-contenido-eeat/ejemplo-resuelto.md) |
| `lead-seo-priorizar-y-medir` · flujo C | Ordenar los hallazgos en acciones con prioridad y responsable. | [skill](skills/lead-seo-priorizar-y-medir/SKILL.md) · [plantilla](skills/lead-seo-priorizar-y-medir/plantilla.md) · [ejemplo](skills/lead-seo-priorizar-y-medir/ejemplo-resuelto.md) |
| `lead-seo-difusion-off-page` · flujo D | Decidir a quién ofrecerle una pieza para que la mencione o la enlace. | [skill](skills/lead-seo-difusion-off-page/SKILL.md) · [plantilla](skills/lead-seo-difusion-off-page/plantilla.md) · [ejemplo](skills/lead-seo-difusion-off-page/ejemplo-resuelto.md) |
| `lead-seo-crear-skill` | Convertir una tarea que repites en una skill nueva. | [skill](skills/lead-seo-crear-skill/SKILL.md) · [plantilla](skills/lead-seo-crear-skill/plantilla.md) · [ejemplo](skills/lead-seo-crear-skill/ejemplo-resuelto.md) |

Las skills del curso empiezan con `lead-seo-`. Las tuyas llevan el prefijo de tu marca.

Pregunta de la clase: «¿Qué debe comprobar una persona para saber si el alimento para perros senior le sirve a su perro?»

## 🗺️ Cuando quieras ir más lejos

| Quiero… | Sigue |
|---|---|
| Cambiar una regla y ver qué pasa | [guias/extender-el-arnes.md](guias/extender-el-arnes.md) |
| Tener mi propio arnés | [guias/crea-tu-propio-arnes.md](guias/crea-tu-propio-arnes.md) |
| Crear mi propia skill | [guias/crea-tu-propia-skill.md](guias/crea-tu-propia-skill.md) |
| Conectar mi IA al repositorio o instalar las skills | [integraciones/README.md](integraciones/README.md) |

Material de consulta: [la presentación de la clase](https://claude.ai/artifact/WodoCRgkGowCWRsa1bhdSS) · [informes/](informes/README.md), donde guardas tus resultados · [hooks/](hooks/README.md), una comprobación automática opcional.

Sitio de práctica: https://pataclub-seo.web.app/ (tienda ficticia, no indexada).

## ❓ Preguntas frecuentes

**¿Necesito cuenta de GitHub?**
Para leer y descargar, no. Para tener tu propia copia, sí; es gratuita.

**¿Qué plan de IA necesito?**
Basta un chat que acepte archivos adjuntos, o copiar y pegar el texto.

<details>
<summary>Glosario y recursos</summary>

| Palabra | Qué significa aquí |
|---|---|
| Arnés | Reglas + skills + evidencia + verificaciones con que diriges y revisas a la IA. |
| Skill | Los pasos de una tarea, escritos en un `SKILL.md` para que la IA los repita igual. |
| Evidencia | Los archivos que la IA puede citar, numerados `E1`, `E2`… |
| Repositorio | La carpeta del proyecto en GitHub, con su historial. |

- [Agent Skills · Specification](https://agentskills.io/specification) · `EN` — El formato abierto de las skills.
- [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) (Google) · `EN` — E-E-A-T y el «quién, cómo y por qué».
- [Guidance on generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) (Google) · `EN` — Qué dice Google sobre usar IA generativa.
- [Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) (Anthropic) · `EN` — Patrones simples para flujos y agentes.

</details>
