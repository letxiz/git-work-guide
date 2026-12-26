# Undo Merge

## O que é?

A forma de desfazer um merge depende de ele ter sido concluído e enviado para o remoto.

| Situação | Comando |
| --- | --- |
| O merge ainda está em andamento | `git merge --abort` |
| O merge foi concluído, mas não enviado | `git reset --merge ORIG_HEAD` |
| O merge já foi enviado | `git revert -m 1 <commit-do-merge>` |

---

## 1. Merge em andamento

Confirme com `git status` que há um merge em andamento e cancele:

```bash
git merge --abort
```

Se havia alterações não commitadas antes do merge, o Git pode não conseguir restaurá-las completamente.

---

## 2. Merge concluído, mas não enviado

Logo após o merge, `ORIG_HEAD` aponta para onde a branch estava antes dele. Confira:

```bash
git log --oneline -1 ORIG_HEAD
```

Se for o commit esperado, volte para ele:

```bash
git reset --merge ORIG_HEAD
```

Outros comandos, como `reset` e `rebase`, também alteram o `ORIG_HEAD`. Se ele não apontar para o commit certo, encontre-o com [git reflog](../history/git-reflog.md) e use o hash no lugar de `ORIG_HEAD`.

Commits feitos depois do merge também saem da branch.

---

## 3. Merge já enviado

Encontre o commit de merge e crie um commit que desfaz suas alterações:

```bash
git log --oneline --merges -5
git revert -m 1 <commit-do-merge>
git push
```

O `-m 1` mantém o lado do primeiro pai, normalmente a branch que recebeu o merge. Confira os pais com `git show <commit-do-merge>`.

Se o merge foi fast-forward, não existe commit de merge. Nesse caso, reverta os commits com `git revert <commit>`, sem `-m`.

---

## Dica

Depois de reverter um merge, integrar a mesma branch novamente não traz de volta as alterações revertidas. Para recuperá-las, reverta o commit de reversão com `git revert <commit-da-reversao>`.
