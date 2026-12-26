# Corrigir o último commit (amend)

## O que é?

O comando `git commit --amend` substitui o último commit por uma versão corrigida. Use para ajustar a mensagem ou incluir um arquivo esquecido.

---

## Corrigir a mensagem

```bash
git commit --amend -m "fix: corrige validação do login"
```

Arquivos que já estiverem no staging também entram no commit. Confira antes com `git status`.

---

## Incluir um arquivo esquecido

```bash
git add arquivo-esquecido.txt
git commit --amend --no-edit
```

A opção `--no-edit` mantém a mensagem atual.

---

## Cuidados

- O amend cria um novo commit, com outro hash. Prefira usá-lo antes do `git push`.
- Se o commit já foi enviado para uma branch só sua, será necessário um [push forçado](../troubleshooting/force-push.md).
- Em branches compartilhadas, crie um novo commit com a correção.

---

## Dica

Para voltar à versão anterior ao amend, localize o commit com [git reflog](../history/git-reflog.md).
