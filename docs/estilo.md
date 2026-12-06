# Guia de estilo — TRON RGB

Extraído de [`estilo_ideia.html/editor.html`](../estilo_ideia.html/editor.html) e
aplicado ao MicroIDE.

## Paleta

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg-base` | `#050505` | Fundo principal do editor |
| `--bg-panel` | `#07070a` | Terminal, título, abas |
| `--bg-sidebar` | `#0a0a0a` | Barra lateral |
| `--bg-active` | `#0a1410` | Item ativo/selecionado |
| `--green` | `#00ff66` | Texto principal, sucesso, OK |
| `--green-dim` | `#00aa44` | Texto secundário |
| `--blue` | `#0055ff` | Bordas, info, números de linha |
| `--blue-dim` | `#003399` | Grade/whitespace |
| `--cyan` | `#00aaff` | Info, strings, funções |
| `--pink` | `#ff0055` | Destaque, erro de destaque, cursor |
| `--red` | `#ff3333` | Alertas/erros |
| `--gray` | `#888888` | Mensagens de sistema |

## Tipografia

- Família: `'Courier New', 'Consolas', monospace`
- Editor: `14px`, altura de linha `21px`
- UI: `11–13px`, `letter-spacing` em títulos de seção

## Estrutura visual

```
┌──────────────────────────────────────────┐
│ header: logo + RUN_                       │  ← borda inferior verde
├───────────┬──────────────────────────────┤
│ sidebar   │ editor (linhas + código)      │
│ FILES     │                               │
│           ├──────────────────────────────┤
│           │ terminal / output             │
└───────────┴──────────────────────────────┘
```

- Bordas estruturais: `1px solid var(--blue)`.
- Header com `box-shadow` verde suave (`0 0 15px rgba(0,255,102,.3)`).
- Logo com detalhe RGB em rosa (`--pink`).

## Estados

| Estado | Tratamento |
| --- | --- |
| Hover em botão | fundo `--pink`, texto branco, glow rosa |
| Arquivo ativo | fundo `--bg-active`, borda esquerda `3px solid --green` |
| Arquivo com erro | texto `--red` |
| Mensagens de log | `system` cinza, `success` verde, `info` ciano, `alert` vermelho |
| Cursor | bloco piscando (`blink`) |

## Regras de uso

1. Prefira monoespaçado em toda a UI (identidade de terminal).
2. Use **verde** como cor de leitura principal; **azul** para estrutura; **rosa/vermelho** apenas para destaque e erro.
3. Glow (`text-shadow`/`box-shadow`) com moderação: só em foco, hover e status.
4. Contraste mínimo: o verde `#00ff66` sobre `#050505` passa AA para texto normal.

## Onde está aplicado

- Tema do editor: `codigo_fonte_original_ArduinoIDE/arduino-ide/arduino-ide-extension/src/browser/data/dark.color-theme.json`
- Tipografia padrão: `codigo_fonte_original_ArduinoIDE/arduino-ide/electron-app/package.json` (`preferences`)
