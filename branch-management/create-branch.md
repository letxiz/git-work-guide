# Como criar uma branch?

Nos comandos desta página, troque `feature/login` pelo nome da sua branch.

## Passo a passo

### 1. Vá para a main e receba as novidades

A branch nova começa igual ao lugar em que você está. Por isso, parta da `main` atualizada:

```bash
git switch main
git pull
```

O projeto ainda não está no GitHub? Pule o `git pull`.

### 2. Crie e entre na branch

```bash
git switch -c feature/login
```

```text
Switched to a new branch 'feature/login'
```

O `-c` quer dizer "criar". A partir daqui, seus commits vão para essa branch, e a `main` não muda.

---

## Já comecei a mexer nos arquivos

Tudo bem. Se ainda não fez commit, use só o comando do passo 2. As mudanças vão junto para a branch nova.

## Apareceu `already exists`

Já existe uma branch com esse nome. Entre nela com `git switch feature/login` ou escolha outro nome.

---

## Dica

Não sabe que nome dar? Veja [como escolher um bom nome](branch-naming.md). Para enviar a branch ao GitHub, veja [o primeiro push de uma branch](../daily-commands/git-push.md#primeiro-push-de-uma-branch).
