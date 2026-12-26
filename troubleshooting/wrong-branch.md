# Wrong Branch

## O que é?

Esse problema acontece quando você altera arquivos ou cria um commit na branch errada.

Antes de tudo, veja onde você está e o que já foi commitado:

```bash
git status
git log --oneline -3
```

---

## Ainda não fiz commit

Troque para a branch correta. O Git leva as alterações junto quando isso é seguro:

```bash
git switch <branch-correta>
```

Se o Git impedir a troca, guarde as alterações e reaplique-as na outra branch:

```bash
git stash push -u
git switch <branch-correta>
git stash pop
```

---

## Já fiz commit, mas não fiz push

Os exemplos abaixo consideram **um commit**, o último da branch errada.

### A branch correta já existe

1. Copie o hash do commit exibido por `git log --oneline -3`.
2. Aplique o commit na branch correta:

```bash
git switch <branch-correta>
git cherry-pick <commit>
```

3. Confirme com `git log --oneline -3` que o commit está lá.
4. Remova-o da branch errada:

```bash
git switch <branch-errada>
git reset --keep HEAD~1
```

### A branch correta ainda não existe

Ainda na branch errada, crie a nova branch no commit atual e volte a branch errada um commit:

```bash
git branch <branch-nova>
git reset --keep HEAD~1
git switch <branch-nova>
```

O `--keep` remove o commit da branch, mas interrompe a operação se ela fosse sobrescrever alterações não commitadas.

---

## Já fiz push

Copie o commit para a branch correta com `git cherry-pick`. Depois, desfaça-o na branch errada sem reescrever o histórico:

```bash
git switch <branch-errada>
git revert <commit>
git push
```

---

## Dica

Se remover o commit errado por engano, consulte [Recover Commit](recover-commit.md).
