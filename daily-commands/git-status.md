# Git Status

## O que é?

O comando `git status` mostra a situação do projeto: em qual branch você está, o que mudou e o que vai entrar na próxima versão. Ele não altera nada, então use sempre que tiver dúvida.

---

## Sintaxe

```bash
git status
```

---

## Exemplo

```bash
git status
```

Saída:

```text
On branch main

Changes not staged for commit:
  modified: README.md

Untracked files:
  teste.js
```

---

## Quando usar?

- Antes de fazer um commit.
- Para verificar alterações.
- Para identificar conflitos.
- Para conferir arquivos adicionados.

---

## Dica

Execute `git status` com frequência para acompanhar o estado do repositório.
