# Git Work Guide

Um guia de Git em português para quem está começando, e também para consultar um comando quando precisar.

O Git é um programa que guarda as versões do seu projeto. Com ele, você pode voltar atrás quando algo dá errado e trabalhar com outras pessoas no mesmo projeto.

## Comece aqui

1. [Instale o Git](getting-started/installation.md).
2. [Diga ao Git quem é você](getting-started/git-config.md).
3. [Faça seu primeiro projeto](getting-started/primeiro-projeto.md), da pasta vazia até o GitHub.

Encontrou uma palavra que não conhece? Veja as [palavras do Git](getting-started/glossario.md). Apareceu um erro? Procure em [erros comuns](troubleshooting/common-errors.md).

## Objetivo

Fornecer uma referência simples, organizada e de fácil consulta para operações comuns com Git, incluindo configuração inicial, branches, commits, histórico, recuperação de alterações e resolução de problemas.

## Estrutura do projeto

```text
git-work-guide/
├── getting-started/
├── daily-commands/
├── branch-management/
├── commits/
├── history/
├── undo-changes/
├── collaboration/
├── troubleshooting/
├── cheatsheet/
├── README.md
└── LICENSE.md
```

## Navegação rápida

- [getting-started](getting-started/README.md): instalação, configuração inicial, primeiro projeto, SSH, .gitignore e aliases.
- [daily-commands](daily-commands/README.md): comandos usados no fluxo diário.
- [branch-management](branch-management/README.md): criação, troca, listagem, sincronização, comparação e remoção de branches.
- [commits](commits/README.md): boas práticas, convenções como feat, fix e docs, e correção com amend.
- [history](history/README.md): log, show, diff, blame e reflog.
- [undo-changes](undo-changes/README.md): restore, reset, revert e stash.
- [collaboration](collaboration/README.md): fluxos de trabalho em equipe e pull requests.
- [troubleshooting](troubleshooting/README.md): soluções para conflitos, branches perdidas e problemas comuns.
- [cheatsheet](cheatsheet/README.md): referência rápida com os principais comandos.

## Fluxo recomendado

1. Verifique o estado do repositório com [daily-commands/git-status.md](daily-commands/git-status.md).
2. Adicione as alterações com [daily-commands/git-add.md](daily-commands/git-add.md).
3. Crie um commit com [daily-commands/git-commit.md](daily-commands/git-commit.md).
4. Envie as alterações com [daily-commands/git-push.md](daily-commands/git-push.md).
5. Se necessário, consulte [troubleshooting/README.md](troubleshooting/README.md).

## Como usar

1. Clone o repositório:

```bash
git clone https://github.com/letxiz/git-work-guide.git
```

2. Entre na pasta com `cd git-work-guide` e acesse o assunto que deseja consultar.
3. Leia os exemplos e aplique os comandos no seu fluxo de trabalho.

## O site

O guia também é um jogo no navegador: você desce de submarino até o fundo do mar, digitando comandos de Git em um terminal simulado. O código fica na pasta [site](site/README.md), que explica como abrir no seu computador.

## Público-alvo

Este projeto é destinado a desenvolvedores iniciantes, estudantes, equipes de desenvolvimento e qualquer pessoa que utilize Git no dia a dia.

## Contribuições

Contribuições são bem-vindas. Caso encontre algum erro ou queira adicionar novos exemplos, você pode abrir uma issue ou enviar um pull request.

## Licença

© 2026 Leticia Alves. Este projeto está licenciado sob a MIT License. Consulte o arquivo [LICENSE.md](LICENSE.md) para mais informações.
