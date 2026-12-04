# Hook de evidencia (demo)

Un **hook** es un evento que dispara una comprobación automática. Aquí: cada vez que se guarda un informe, se revisa que la columna «Evidencia» (o «Respaldo», en la skill de contenido) no tenga celdas vacías.

## Qué lo dispara

- Herramienta: Claude Code (terminal o app de escritorio, pestaña Code). Configurado en [`.claude/settings.json`](../.claude/settings.json).
- Evento: `PostToolUse`, es decir, justo **después** de que la IA escribe o edita un archivo (`Write|Edit`).
- Alcance: solo archivos `.md` dentro de [informes/](../informes/README.md). Todo lo demás se ignora. Ojo: si copias una plantilla vacía a `informes/`, el hook avisará hasta que llenes sus filas; es lo esperado.
- Requisito: tener [Node.js](https://nodejs.org) instalado. Sin Node, Claude Code registra un error que no bloquea y la comprobación no ocurre.
- Otras herramientas: la documentación de Grok Build dice que también lee los hooks de `.claude/settings.json` ([Hooks](https://docs.grok.com/build/features/hooks), consulta: 3 dic 2026). No lo probamos.
- Documentación oficial: [Hooks reference](https://code.claude.com/docs/en/hooks) (consulta: 3 dic 2026).

## Qué comprueba

[`verificar-evidencia.mjs`](verificar-evidencia.mjs) busca tablas Markdown con una columna llamada «Evidencia» (flujo A) o que empiece por «Respaldo» (flujo B) y falla si alguna fila tiene esa celda vacía (o solo con guiones).
Si falla, devuelve el código 2 y un mensaje en español. En `PostToolUse` el archivo ya se guardó: el hook **no lo bloquea**, le devuelve el mensaje a Claude para que corrija.

## Qué NO comprueba

**Que el campo tenga texto ≠ que el texto respalde la conclusión.**
El hook no lee la evidencia ni sabe si `[E1]` dice lo que la fila afirma. Eso lo hace una persona (o el paso de revisión de la skill).

## Cómo hacer la demo

Sin abrir Claude Code, con Node instalado:

```bash
node hooks/verificar-evidencia.mjs hooks/casos/informe-pasa.md
```

```bash
node hooks/verificar-evidencia.mjs hooks/casos/informe-falla.md
```

Resultado real (3 dic 2026, macOS, Node 24):

```text
Verificación de evidencia: PASA en hooks/casos/informe-pasa.md. 1 tabla(s) con columna «Evidencia» o «Respaldo», ninguna celda vacía.
```

```text
Verificación de evidencia: FALLA en hooks/casos/informe-falla.md
Estas filas tienen vacía la columna «Evidencia» o «Respaldo»:
  - línea 8: «El alimento mejora la movilidad en dos semanas.»
Completa cada celda con la cita [E#] y el fragmento que respalda el hallazgo, o quita la fila.
Ojo: que la celda tenga texto no prueba que ese texto respalde la conclusión; eso lo revisa una persona.
```

Con Claude Code, dentro de esta carpeta: pídele «Copia hooks/casos/informe-falla.md a informes/prueba-hook.md». Al guardarlo, el hook se dispara y Claude recibe el aviso. En modo interactivo, Claude Code te pedirá confiar en la carpeta antes de activar los hooks del proyecto.

Lo que pasó cuando lo probamos (3 dic 2026, Claude Code 2.1.332 en modo no interactivo `claude -p`): Claude escribió el archivo y recibió esto, que luego citó y usó para proponer correcciones:

```text
PostToolUse:Write hook blocking error from command: "node "${CLAUDE_PROJECT_DIR}/hooks/verificar-evidencia.mjs"": [...]: Verificación de evidencia: FALLA en informes/prueba-hook.md
Estas filas tienen vacía la columna «Evidencia» o «Respaldo»:
  - línea 8: «El alimento mejora la movilidad en dos semanas.»
```

Pendiente de probar: Windows y la app de escritorio.

## Sin Claude Code: la misma comprobación a mano

Antes de dar por bueno un informe, revisa:

- [ ] Ubica la tabla de hallazgos (columnas URL | Hallazgo | Evidencia | Efecto | Recomendación).
- [ ] Recorre la columna «Evidencia» fila por fila: ¿alguna celda vacía o con solo «-»?
- [ ] Si hay una vacía: pide a la IA la cita `[E#]` o borra la fila.
- [ ] Y lo que el hook no hace: abre 2 o 3 citas y confirma que el fragmento dice lo que la fila afirma.
