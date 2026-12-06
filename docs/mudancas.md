# Diário de modificações

Registro das mudanças feitas no MicroIDE, em ordem. Cada item corresponde a um
commit direto no repositório correspondente.

## Repositório principal (`MicroIDE/`)

| Commit | Descrição |
| --- | --- |
| `docs: adiciona README do projeto MicroIDE` | README com visão, estrutura, estilo, roadmap e licenças. |
| `docs: registra analise inicial com REA sobre o Arduino IDE` | Primeira execução do REA documentada em `docs/analise-rea.md`. |
| `docs: adiciona diario de modificacoes` | Este arquivo. |
| `docs: atualiza status e roadmap do README` | Status e roadmap. |
| `docs: registra ajuste de frequencia de indices no diario` | Novo item no diário. |
| `test: adiciona verificacao rapida e sem dependencias do MicroIDE` | `scripts/check-microide.mjs`. |
| `chore: adiciona package.json raiz com script de verificacao` | `npm run check`. |
| `docs: documenta a verificacao rapida no README` | Como rodar `npm run check`. |
| `chore: adiciona licenca AGPL-3.0 do upstream` | `LICENSE`. |
| `chore: adiciona gitignore raiz do projeto` | `.gitignore`. |
| `docs: adiciona guia de estilo TRON RGB` | `docs/estilo.md`. |
| `docs: mapeia recursos do Arduino IDE para guiar o enxugamento` | `docs/arquitetura-arduino-ide.md`. |
| `docs: adiciona secao de documentacao ao README` | Links dos docs. |

## Fork do Arduino IDE (`codigo_fonte_original_ArduinoIDE/arduino-ide/`)

| Commit | Descrição |
| --- | --- |
| `feat(theme): aplica paleta TRON RGB ao tema escuro do MicroIDE` | Tema escuro recolorido com `#050505`, `#00ff66`, `#0055ff`, `#ff0055`. |
| `feat(theme): renomeia rotulos dos temas para MicroIDE` | `MicroIDE (Light)` e `MicroIDE TRON (Dark)`. |
| `feat: rebrand Electron app como MicroIDE` | `applicationName`, `productName`, `appId` e descrição. |
| `feat: atualiza nome MicroIDE no processo principal e logs` | `setupFileLog` e configuração de fallback. |
| `perf: remove pacotes de idioma opcionais do bundle` | Remove 18 language packs do `theiaPlugins`. |
| `perf: desativa realces e exclusoes de watcher padrao pesados` | Menos trabalho de destaque e de watcher por padrão. |
| `style: define tipografia monoespaçada TRON como padrao do editor` | `Courier New`/`Consolas`, 14px, altura 21. |
| `perf: remove plugin cortex-debug do bundle enxuto` | Debug embarcado sai do pacote. |
| `feat: isola perfil de configuracao do MicroIDE em ~/.microide` | Não compartilha perfil com o Arduino IDE original. |
| `docs: atualiza referencias ao diretorio de configuracao .microide` | Comentários de `clang-format`/`arduino-cli.yaml`. |
| `docs: documenta o fork MicroIDE e suas mudancas` | `MICROIDE.md` no fork. |
| `perf: atualiza indices de placas e bibliotecas a cada 7 dias` | Menos polling de rede em segundo plano. |
| `docs: registra frequencia de atualizacao de indices no fork` | Atualiza a tabela de mudanças do `MICROIDE.md`. |

## Verificação

As alterações são de configuração/tema/identidade. Ainda **não** houve build
completo neste ambiente (dependências do Theia/Electron não instaladas), então:

- arquivos JSON alterados foram validados com `JSON.parse`;
- typecheck/lint e execução do app ficam pendentes de `yarn install && yarn build`.

Próximo passo: gerar o build e rodar novamente o REA sobre `electron-app/lib` e
`src-gen` para confirmar as fronteiras Electron e medir o ganho real.
