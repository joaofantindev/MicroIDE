# Mapa do Arduino IDE 2.x (para o enxugamento do MicroIDE)

Mapa de onde cada recurso essencial vive no fork, para orientar cortes com
segurança. Base: `codigo_fonte_original_ArduinoIDE/arduino-ide/`.

## Visão em camadas

```
Renderer (browser/)  ── Theia + React/Monaco + contribuições Arduino
        │  RPC (JSON-RPC/Theia)
        ▼
Backend (node/)      ── serviços do IDE + daemon gRPC
        │  gRPC
        ▼
arduino-cli daemon   ── compila, faz upload, lista placas/bibliotecas, serial
```

## Recurso → arquivos

| Recurso | Frontend | Backend | Observação |
| --- | --- | --- | --- |
| Verificar/compilar | `src/browser/contributions/verify-sketch.ts` | `src/node/core-service-impl.ts` | chama `compile` no CLI |
| Upload | `src/browser/contributions/upload-sketch.ts` | `src/node/core-service-impl.ts` | chama `upload` no CLI |
| Erros de compilação | `src/browser/contributions/compiler-errors.ts` | — | mapeia saída para marcadores |
| Seleção de placa | `src/browser/contributions/board-selection.ts`, `src/browser/boards/` | `src/node/boards-service-impl.ts`, `src/node/board-discovery.ts` | FQBN + portas |
| Biblioteca | `src/browser/library/` | `src/node/library-service-impl.ts` | install/list/search |
| Sketches | `src/browser/create/`, `src/browser/widgets/sketchbook/` | `src/node/sketches-service-impl.ts` | cria/abre/valida `.ino` |
| Monitor serial | `src/browser/serial/monitor/` | `src/node/monitor-manager.ts`, `monitor-service.ts` | websocket + plugin host |
| Plotter serial | `src/browser/serial/plotter/` | `src/node/plotter/` | opcional |
| IntelliSense C++ | `src/browser/theia/monaco/`, `theia/editor/` | — | Monaco + plugin `vscode-builtin-cpp` |
| Integração Arduino no editor | — | — | plugins `vscode-arduino-api` / `vscode-arduino-tools` |
| Daemon/CLI | — | `src/node/arduino-daemon-impl.ts`, `src/node/arduino-core-service-client.ts`, `src/node/cli-protocol/` | gRPC para o `arduino-cli` |
| Config do CLI | — | `src/node/cli-config.ts` | usa `configDirName` (`~/.microide`) |
| Processo principal | — | `electron-app/arduino-ide-electron-main.js`, `src/electron-main/theia/electron-main-application.ts` | janela, single instance |

## O que NÃO cortar (essencial)

- `core-service` (compilar/upload) e o daemon gRPC.
- `boards-service` + FQBN/porta.
- `sketches-service`.
- Monitor serial (se o produto promete monitor).
- Plugins `vscode-builtin-cpp`, `vscode-arduino-api`, `vscode-arduino-tools`.
- Monaco/Theia editor.

## O que pode sair (opcional / pesado)

| Item | Onde | Impacto |
| --- | --- | --- |
| Language packs | `electron-app/package.json` → `theiaPlugins` | ✅ já removidos |
| `cortex-debug` | `electron-app/package.json` → `theiaPlugins` | ✅ já removido |
| Debugger Theia | `@theia/debug` + `src/browser/theia/debug/` | ⚠️ remoção exige refatorar imports |
| Cloud sketchbook | `src/browser/widgets/cloud-sketchbook/` | ⚠️ rede/auth; remover bindings |
| Plotter | `src/browser/serial/plotter/` | ⚠️ baixo risco, mas valida? |
| Terminal Theia | `@theia/terminal` | ⚠️ usado por “output”? validar |
| Atualização do IDE | `src/browser/ide-updater/` | ⚠️ remover junto com menu/updater |

## Regras para os próximos cortes

1. Um recurso por commit, com o comando de build/teste usado descrito na mensagem.
2. Nunca remover `core-service`/`sketches-service` sem substituir o caminho.
3. Validar sempre: abrir sketch → verificar → upload → monitor serial → IntelliSense.
4. Medir memória/CPU antes/depois (processo Electron + filhos).
