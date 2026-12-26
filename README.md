# Git Work Guide

Um guia prático para consultas rápidas sobre comandos e fluxos de trabalho com Git.

O Git Work Guide organiza comandos, exemplos e boas práticas por tema, com o objetivo de facilitar o uso do Git no dia a dia de desenvolvimento.

## Comece aqui

Se você está começando, siga este caminho:

1. Configure o Git: [getting-started/installation.md](getting-started/installation.md), [getting-started/git-config.md](getting-started/git-config.md), [getting-started/ssh.md](getting-started/ssh.md) e [getting-started/gitignore.md](getting-started/gitignore.md).
2. Aprenda os comandos básicos: [daily-commands/git-status.md](daily-commands/git-status.md), [daily-commands/git-add.md](daily-commands/git-add.md), [daily-commands/git-commit.md](daily-commands/git-commit.md) e [daily-commands/git-push.md](daily-commands/git-push.md).
3. Trabalhe com branches e commits: [branch-management/create-branch.md](branch-management/create-branch.md), [branch-management/switch-branch.md](branch-management/switch-branch.md) e [commits/conventional-commits.md](commits/conventional-commits.md).
4. Consulte a seção de solução de problemas quando necessário: [troubleshooting/README.md](troubleshooting/README.md).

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

- [getting-started](getting-started/README.md): instalação, configuração inicial, SSH, .gitignore e aliases.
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

## Público-alvo

Este projeto é destinado a desenvolvedores iniciantes, estudantes, equipes de desenvolvimento e qualquer pessoa que utilize Git no dia a dia.

## Contribuições

Contribuições são bem-vindas. Caso encontre algum erro ou queira adicionar novos exemplos, você pode abrir uma issue ou enviar um pull request.

## Licença

Este projeto está licenciado sob a MIT License. Consulte o arquivo [LICENSE.md](LICENSE.md) para mais informações.
