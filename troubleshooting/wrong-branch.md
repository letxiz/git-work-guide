# Branch errada

Nos comandos desta página, troque `feature/login` pela branch certa, `main` pela branch errada e `a1b2c3d` pelo código do seu commit.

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
git switch feature/login
```

Se o Git impedir a troca, guarde as alterações e reaplique-as na outra branch:

```bash
git stash push -u
git switch feature/login
git stash pop
```

---

## Já fiz commit, mas não fiz push

Os exemplos abaixo consideram **um commit**, o último da branch errada.

### A branch correta já existe

1. Copie o hash do commit exibido por `git log --oneline -3`.
2. Aplique o commit na branch correta:

```bash
git switch feature/login
git cherry-pick a1b2c3d
```

3. Confirme com `git log --oneline -3` que o commit está lá.
4. Remova-o da branch errada:

```bash
git switch main
git reset --keep HEAD~1
```

### A branch correta ainda não existe

Ainda na branch errada, crie a nova branch no commit atual e volte a branch errada um commit:

```bash
git branch feature/login
git reset --keep HEAD~1
git switch feature/login
```

O `--keep` remove o commit da branch, mas interrompe a operação se ela fosse sobrescrever alterações não commitadas.

---

## Já fiz push

Copie o commit para a branch correta com `git cherry-pick`. Depois, desfaça-o na branch errada sem reescrever o histórico:

```bash
git switch main
git revert a1b2c3d
git push
```

---

## Dica

Se remover o commit errado por engano, consulte [Recuperar commit](recover-commit.md).
