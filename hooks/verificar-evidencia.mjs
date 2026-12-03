#!/usr/bin/env node
// Checks that no row of a markdown table with an "Evidencia" (skill A) or "Respaldo…" (skill B)
// column has that cell empty.
//
// Two ways to run it:
//   1. Claude Code PostToolUse hook: receives the hook JSON on stdin and only checks
//      files saved under informes/.
//   2. Manually: `node hooks/verificar-evidencia.mjs <archivo>` checks the given file.
//
// Exit codes: 0 = ok or not applicable, 2 = empty evidence cells found (message on stderr).
// No dependencies; works on Windows, macOS and Linux.

import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

// Skill A uses «Evidencia»; skill B uses «Respaldo [E#] o marca» (or just «Respaldo»).
const isEvidenceHeader = (h) => h === 'evidencia' || h.startsWith('respaldo');
const REPORTS_DIR = 'informes';
const LABEL_HEADERS = ['hallazgo', 'afirmación', 'afirmacion'];

function splitRow(line) {
  let body = line.trim();
  if (body.startsWith('|')) body = body.slice(1);
  if (body.endsWith('|') && !body.endsWith('\\|')) body = body.slice(0, -1);
  return body.split(/(?<!\\)\|/).map((cell) => cell.trim());
}

const isTableLine = (line) => line.trim().startsWith('|');
const isSeparator = (line) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line);
const isEmptyCell = (cell) => cell === undefined || /^[\s\-–—]*$/.test(cell);

export function findEmptyEvidence(markdown) {
  const lines = markdown.split(/\r?\n/);
  const problems = [];
  let tablesWithEvidence = 0;

  for (let i = 0; i < lines.length - 1; i++) {
    if (!isTableLine(lines[i]) || !isSeparator(lines[i + 1])) continue;
    const headers = splitRow(lines[i]).map((h) => h.toLowerCase());
    const col = headers.findIndex(isEvidenceHeader);
    if (col === -1) continue;
    tablesWithEvidence++;
    const labelCol = headers.findIndex((h) => LABEL_HEADERS.includes(h));

    let j = i + 2;
    for (; j < lines.length && isTableLine(lines[j]); j++) {
      const cells = splitRow(lines[j]);
      if (isEmptyCell(cells[col])) {
        const label =
          (labelCol !== -1 && !isEmptyCell(cells[labelCol]) && cells[labelCol]) ||
          cells.find((c, k) => k !== col && !isEmptyCell(c)) ||
          '(fila sin texto)';
        problems.push({ line: j + 1, label });
      }
    }
    i = j - 1;
  }
  return { tablesWithEvidence, problems };
}

function readStdin() {
  try {
    return readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

function isInsideReports(filePath, projectDir) {
  const rel = path.relative(projectDir, path.resolve(projectDir, filePath));
  const first = rel.split(/[\\/]/)[0];
  return !rel.startsWith('..') && first === REPORTS_DIR && /\.md$/i.test(rel);
}

function main() {
  const manualFile = process.argv[2];
  let filePath;
  let projectDir = process.cwd();

  if (manualFile) {
    filePath = path.resolve(manualFile);
  } else {
    // Hook mode: Claude Code sends JSON on stdin.
    let input = {};
    try {
      input = JSON.parse(readStdin() || '{}');
    } catch {
      process.exit(0); // Not our business if the input is not JSON.
    }
    projectDir = process.env.CLAUDE_PROJECT_DIR || input.cwd || projectDir;
    // Claude Code sends tool_input.file_path; some tools that reuse this config send camelCase.
    const target = input?.tool_input?.file_path ?? input?.toolInput?.file_path ?? input?.toolInput?.filePath;
    if (!target || !isInsideReports(target, projectDir)) process.exit(0);
    filePath = path.resolve(projectDir, target);
  }

  if (!existsSync(filePath)) {
    console.error(`No encuentro el archivo: ${filePath}`);
    process.exit(manualFile ? 1 : 0);
  }

  const { tablesWithEvidence, problems } = findEmptyEvidence(readFileSync(filePath, 'utf8'));
  const name = path.relative(projectDir, filePath) || filePath;

  if (problems.length > 0) {
    const list = problems.map((p) => `  - línea ${p.line}: «${p.label}»`).join('\n');
    console.error(
      `Verificación de evidencia: FALLA en ${name}\n` +
        `Estas filas tienen vacía la columna «Evidencia» o «Respaldo»:\n${list}\n` +
        `Completa cada celda con la cita [E#] y el fragmento que respalda el hallazgo, o quita la fila.\n` +
        `Ojo: que la celda tenga texto no prueba que ese texto respalde la conclusión; eso lo revisa una persona.`,
    );
    process.exit(2);
  }

  if (manualFile) {
    const detail =
      tablesWithEvidence > 0
        ? `${tablesWithEvidence} tabla(s) con columna «Evidencia» o «Respaldo», ninguna celda vacía.`
        : 'No hay tablas con columna «Evidencia» o «Respaldo»; no hay nada que comprobar.';
    console.log(`Verificación de evidencia: PASA en ${name}. ${detail}`);
  }
  process.exit(0);
}

main();
