# Site do Git Work Guide

O Git Work Guide é um jogo no navegador: você desce de submarino até o fundo do mar, em três expedições com fases próprias, digitando comandos de Git em um terminal simulado. O site ainda tem ajuda para sair de erros, lista de comandos e busca. Ele lê os arquivos Markdown que estão na raiz deste repositório: um texto corrigido aqui vale nos dois lugares.

**Tecnologias:** Next.js (App Router), React, TypeScript, CSS Modules, Vitest e Playwright.

## Como abrir no seu computador

Com o [Node.js](https://nodejs.org/) 22 ou mais novo e o [pnpm](https://pnpm.io/pt/installation):

```bash
cd site
pnpm install
pnpm dev
```

Depois, abra [localhost:3000](http://localhost:3000).

## Como o código está organizado

| Pasta | O que tem |
| --- | --- |
| `src/app` | As páginas do site |
| `src/components` | As partes da tela, separadas por assunto |
| `src/lib` | As regras: busca e leitura do Markdown |
| `src/lib/jogo` | O jogo: Git simulado, terminal, fases, estrelas e desenho das versões |
| `src/data` | Os comandos e as perguntas de "Algo deu errado?" |
| `testes` | Testes das regras, dos textos e do site no navegador |

## Decisões do projeto

- **Páginas prontas no build:** todo o guia vira HTML antes de publicar, então abre rápido e pode ser encontrado em buscadores.
- **Regras separadas da tela:** cada comando do jogo é uma função que recebe um repositório e devolve outro. Dá para testar sem abrir o navegador.
- **Fases que sempre têm saída:** cada fase guarda uma solução, e os testes jogam todas do começo ao fim, nas regras e no navegador.
- **Três jeitos de jogar:** no fácil, o comando novo aparece pronto. No intermediário, a pessoa monta o comando com peças. No difícil, ela vê só o problema e resolve na ordem que quiser.
- **Progresso sem cadastro:** as estrelas ficam guardadas no navegador da pessoa.
- **Textos conferidos por testes:** um link quebrado ou uma página fora do menu faz o teste falhar.
- **Acessibilidade:** as páginas principais passam pelo axe nos temas claro e escuro, no computador e no celular.

## Como conferir

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm build
pnpm test:e2e
```
