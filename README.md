# MicroIDE

> Uma IDE para Arduino enxuta, com a cara do **Arduino IDE**, consumindo muito menos recursos — e mantendo o **IntelliSense de C++**.

<p align="center">
  <strong>Arduino IDE 2.x</strong> → simplificada · tema <strong>TRON RGB</strong> · foco em compilar, enviar e escrever código
</p>

---

## Sobre o projeto

O MicroIDE nasce de uma ideia simples:

> Pegar a interface do **Arduino IDE** e simplificar para consumir menos recursos do computador.

O Arduino IDE 2.x é construído sobre o [Theia](https://theia-ide.org/) + [Electron](https://www.electronjs.org/) e carrega uma quantidade enorme de recursos (workspace completo, plugin host, debugger, múltiplos language packs, etc.) que a maioria dos usuários de Arduino nunca usa no dia a dia.

O MicroIDE parte do código-fonte original do Arduino IDE e vai **removendo, desligando e reestilizando** o que não é essencial, seguindo um visual inspirado em `TRON` (verde/azul/vermelho RGB sobre fundo preto), sem abrir mão do que importa:

- ✍️ Editor com **IntelliSense/highlighting de C++**
- 🧩 Suporte a **sketches `.ino`** e bibliotecas
- ✅ **Verificar/Compilar**
- ⬆️ **Upload para a placa**
- 🖥️ **Monitor Serial**

## Estilo visual

O guia de estilo do projeto é o arquivo [`estilo_ideia.html/editor.html`](./estilo_ideia.html/editor.html):

| Elemento | Cor |
| --- | --- |
| Fundo | `#050505` |
| Verde principal (texto/OK) | `#00ff66` |
| Azul (bordas/info) | `#0055ff` |
| Rosa/vermelho (destaque/alerta) | `#ff0055` |
| Fonte | monoespaçada (`Courier New`/mono) |

O tema do editor do Arduino IDE foi adaptado para essa paleta em
`codigo_fonte_original_ArduinoIDE/arduino-ide/arduino-ide-extension/src/browser/data/dark.color-theme.json`.

## Estrutura do repositório

```
MicroIDE/
├── README.md                         # este arquivo
├── ideia_projeto/
│   └── ideia.md                      # a ideia original do projeto
├── estilo_ideia.html/
│   └── editor.html                   # referência visual (TRON RGB)
├── ferramenta_engenhariaReversa/
│   └── rea/                          # REA — ferramenta de engenharia reversa
└── codigo_fonte_original_ArduinoIDE/
    └── arduino-ide/                  # fork do Arduino IDE 2.x (base do MicroIDE)
```

> `arduino-ide/` e `rea/` são repositórios Git aninhados, fixados no repositório
> principal como *gitlinks*. As modificações do MicroIDE são feitas e versionadas
> dentro de `codigo_fonte_original_ArduinoIDE/arduino-ide/`.

## Como a IDE funciona (por dentro)

O Arduino IDE 2.x delega o trabalho pesado ao [`arduino-cli`](https://github.com/arduino/arduino-cli),
rodando em modo daemon. Em linhas gerais:

```mermaid
flowchart LR
    UI[Frontend Theia/Electron] -->|RPC| BACK[Backend Electron]
    BACK -->|gRPC| CLI[arduino-cli daemon]
    CLI --> CORE[arduino cores / toolchains]
    UI <-->|LSP| CPP[vscode-builtin-cpp / clangd]
```

- **Compilar/Upload** → backend → `arduino-cli`
- **IntelliSense de C++** → language server do plugin C/C++
- **Monitor Serial** → serviço de serial do backend

O MicroIDE reaproveita esse caminho e reduz a superfície do frontend.

## Engenharia reversa com REA

Para entender o que dá para remover sem quebrar o fluxo de compilação/serial,
usamos o [**REA**](./ferramenta_engenhariaReversa/rea/README.md) (`rea-agents`),
que reconstrói estaticamente aplicações JavaScript/Electron e produz *Evidence*.

Exemplo de uso (a partir de um app Electron já empacotado/extraído):

```bash
npx -y rea-agents@latest analyze <caminho-do-app> --format md
```

Os resultados e limitações da análise inicial estão em
[`docs/analise-rea.md`](./docs/analise-rea.md).

## Status

| Etapa | Situação |
| --- | --- |
| Definição da ideia e estilo visual | ✅ concluído |
| Tema TRON RGB aplicado ao editor | ✅ concluído |
| Rebranding (nome/identidade) | ✅ concluído |
| Perfil isolado (`~/.microide`) | ✅ concluído |
| Enxugamento de recursos/plugins | 🚧 em andamento |
| Build reprodutível | ⏳ pendente |
| Testes de compilação/upload com placa real | ⏳ pendente |

O histórico detalhado de cada commit está em [`docs/mudancas.md`](./docs/mudancas.md).

## Roadmap

- [x] Documentar a ideia e o guia de estilo
- [x] Aplicar a paleta TRON ao tema escuro
- [x] Renomear a aplicação para MicroIDE
- [x] Isolar o diretório de configuração em `~/.microide`
- [x] Remover language packs opcionais e o plugin de debug embarcado
- [ ] Remover/desativar outros recursos não essenciais
- [ ] Reduzir conjunto de preferências padrão
- [ ] Gerar build enxuto e medir consumo de memória/CPU
- [ ] Validar IntelliSense de C++ no fluxo simplificado
- [ ] Testar compilar/upload/monitor serial em placas reais

## Desenvolvimento

O MicroIDE herda o processo de build do Arduino IDE 2.x. Consulte
[`codigo_fonte_original_ArduinoIDE/arduino-ide/BUILDING.md`](./codigo_fonte_original_ArduinoIDE/arduino-ide/BUILDING.md)
e `docs/development.md` do upstream.

Requisitos herdados:

- Node.js 18.17+ (faixa suportada: `<21`)
- Yarn
- Dependências do Electron para o sistema operacional

```bash
cd codigo_fonte_original_ArduinoIDE/arduino-ide
yarn install
yarn build
yarn start
```

> Durante o processo de enxugamento, alguns comandos de build/teste podem
> divergir do upstream. O estado atual é experimental.

### Verificação rápida (sem dependências)

```bash
npm run check
# equivalente a: node scripts/check-microide.mjs
```

O script valida o tema TRON, o rebranding, o perfil `~/.microide` e a remoção
dos plugins opcionais — sem precisar instalar Theia/Electron.

## Documentação

- [`docs/estilo.md`](./docs/estilo.md) — paleta, tipografia e estados do tema TRON RGB.
- [`docs/arquitetura-arduino-ide.md`](./docs/arquitetura-arduino-ide.md) — onde cada recurso vive no fork e o que pode ser cortado.
- [`docs/analise-rea.md`](./docs/analise-rea.md) — primeira análise com REA.
- [`docs/mudancas.md`](./docs/mudancas.md) — diário de commits.

## Licença e créditos

- Base: [Arduino IDE 2.x](https://github.com/arduino/arduino-ide) — **AGPL-3.0-or-later**.
  O MicroIDE é uma obra derivada e mantém as obrigações da licença original.
- Ferramenta de análise: [REA](https://github.com/morluto/rea) — **MIT**.
- Arduino® e o logotipo Arduino são marcas registradas da Arduino SA. Este
  projeto não é afiliado nem endossado pela Arduino.

---

<p align="center"><em>// MicroIDE — menos peso, mesmo sketch.</em></p>
