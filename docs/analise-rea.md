# Análise com REA — ponto de partida

Este documento registra a **primeira execução da ferramenta de engenharia reversa
(REA)** sobre a base do Arduino IDE, usada para orientar o enxugamento do MicroIDE.

## Ferramenta

- **REA** (`rea-agents`) — `ferramenta_engenhariaReversa/rea`
- Comando executado:

  ```bash
  npx -y rea-agents@latest analyze \
    "codigo_fonte_original_ArduinoIDE/arduino-ide/electron-app" \
    --format md --token-limit 6000
  ```

- Saída bruta preservada em [`rea-electron-app.raw.md`](./rea-electron-app.raw.md).

## O que foi analisado

O diretório `electron-app/` do Arduino IDE 2.x — contém o processo principal do
Electron, scripts de build/empacotamento e configurações de webpack.

| Métrica | Valor |
| --- | --- |
| Arquivos relevantes | 14 |
| Arquivos JavaScript analisados | 12 |
| Nós de AST visitados | 3.567 |
| Achados (`findings`) | 114 |
| Falhas de parse | 0 |
| Bytes de texto lidos | 48.973 |

Identidade do artefato (SHA-256 do diretório):
`3728d66af9f80b3d65339836e2d0aa7c1d02578173d83dedd6557e755e6c7e64`

## Achados relevantes

- O código do processo principal (`arduino-ide-electron-main.js`) e do backend
  (`arduino-ide-backend-main.js`) é JavaScript simples e foi reconstruído
  estaticamente sem execução.
- A análise de fronteiras Electron retornou **0** janelas de browser, **0**
  preload entrypoints e **0** canais IPC literais — porque o diretório analisado
  contém apenas os *scripts-fonte* de build, e não o bundle final (`lib/`,
  `src-gen/`), que ainda não foi gerado neste checkout.
- Nenhum ASAR aninhado foi encontrado (o app não está empacotado aqui).

## Limitações explícitas (do próprio REA)

- JavaScript e HTML são tratados como texto inerte; o bootstrap de bundle não é
  executado.
- A cobertura do grafo é parcial; fatos indisponíveis são marcados como
  desconhecidos, nunca como ausência.
- Fingerprints de função são candidatos estáticos e não provam equivalência
  comportamental.
- Caminhos e relações estáticas podem ficar não resolvidos quando as expressões
  são dinâmicas.

## Próximos passos sugeridos pela análise

1. **Gerar um build** (`yarn build`) para produzir `electron-app/lib` e
   `src-gen`, e então rodar o REA sobre o bundle real para mapear:
   - janelas Electron e `webPreferences` efetivas;
   - canais IPC entre renderer e main;
   - registro do protocolo `arduino-ide://`;
   - carregamento de plugins/language packs.
2. Com esse mapa, decidir o que **remover** do frontend sem quebrar:
   compilar/upload (via `arduino-cli`), serial monitor e IntelliSense de C++.
3. Medir memória/CPU antes e depois de cada corte para comprovar o ganho.

> Observação: o objetivo do MicroIDE não é reimplementar o Arduino IDE, e sim
> reduzir a superfície do que já existe, mantendo o fluxo essencial de trabalho
> com sketches.
