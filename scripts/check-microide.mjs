#!/usr/bin/env node
/**
 * Verificações rápidas do MicroIDE — sem dependências.
 *
 * Valida os pontos que o MicroIDE alterou no fork do Arduino IDE:
 * tema TRON, rebranding, remoção de plugins opcionais e perfil isolado.
 *
 * Uso:
 *   node scripts/check-microide.mjs
 */
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ide = join(root, 'codigo_fonte_original_ArduinoIDE', 'arduino-ide');

let failures = 0;
let checks = 0;

function ok(message) {
  checks += 1;
  console.log(`  ok  ${message}`);
}

function fail(message) {
  checks += 1;
  failures += 1;
  console.error(`FAIL  ${message}`);
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function assert(condition, message) {
  condition ? ok(message) : fail(message);
}

console.log('MicroIDE :: verificações');

// 1. Arquivos base existem.
for (const relative of ['README.md', 'ideia_projeto/ideia.md', 'estilo_ideia.html/editor.html']) {
  assert(existsSync(join(root, relative)), `arquivo base presente: ${relative}`);
}

// 2. Tema escuro usa a paleta TRON.
const themePath = join(ide, 'arduino-ide-extension/src/browser/data/dark.color-theme.json');
const theme = readJson(themePath);
assert(theme.name === 'MicroIDE dark', `nome do tema: ${theme.name}`);
const expectedColors = {
  'editor.background': '#050505',
  'editor.foreground': '#00ff66',
  'focusBorder': '#0055ff',
  'errorForeground': '#ff3333',
};
for (const [key, value] of Object.entries(expectedColors)) {
  assert(theme.colors?.[key]?.toLowerCase() === value, `tema ${key} = ${value}`);
}

// 3. Identidade no app Electron.
const appPkg = readJson(join(ide, 'electron-app/package.json'));
const frontend = appPkg.theia?.frontend?.config ?? {};
assert(frontend.applicationName === 'MicroIDE', 'applicationName = MicroIDE');
assert(appPkg.build?.productName === 'MicroIDE', 'productName = MicroIDE');
assert(appPkg.build?.appId === 'cc.microide.IDE', 'appId = cc.microide.IDE');
assert(appPkg.theia?.backend?.config?.configDirName === '.microide', 'configDirName = .microide');

// 4. Plugins opcionais removidos, essenciais mantidos.
const plugins = Object.keys(appPkg.theiaPlugins ?? {});
assert(!plugins.some((id) => id.startsWith('vscode-language-pack-')), 'sem language packs opcionais');
assert(!plugins.includes('cortex-debug'), 'sem plugin cortex-debug');
for (const required of ['vscode-builtin-cpp', 'vscode-arduino-api', 'vscode-arduino-tools']) {
  assert(plugins.includes(required), `plugin essencial mantido: ${required}`);
}

// 5. Rótulos dos temas.
const theming = readFileSync(join(ide, 'arduino-ide-extension/src/browser/theia/core/theming.ts'), 'utf8');
assert(theming.includes('MicroIDE TRON (Dark)'), 'rótulo do tema escuro = MicroIDE TRON (Dark)');

console.log(`\n${checks - failures}/${checks} verificações passaram.`);
if (failures > 0) {
  console.error(`\n${failures} verificação(ões) falharam.`);
  process.exit(1);
}
