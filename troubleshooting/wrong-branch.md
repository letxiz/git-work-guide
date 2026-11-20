# Wrong Branch

## O que é?

Esse problema acontece quando você executa um comando na branch errada.

---

## Sintaxe

```bash
git switch <branch>
```

---

## Exemplo

```bash
git switch main
```

Saída:

```text
Switched to branch 'main'
```

---

## Quando usar?

- Quando você percebeu que o trabalho está sendo feito na branch incorreta.
- Antes de fazer commits ou merges.

---

## Como resolver?

1. Verifique a branch atual com `git status`.
2. Se as alterações ainda não foram commitadas, tente trocar com `git switch <branch>`. O Git pode levar as alterações junto ou impedir a troca para protegê-las; nesse caso, considere `git stash push -u` antes de trocar e reaplique com `git stash pop`.
3. Se já criou um commit, identifique-o com `git log --oneline`, troque para a branch correta e use `git cherry-pick <commit>`. Isso copia o commit; confira o histórico antes de removê-lo da branch original.
4. Confirme o resultado com `git status` e `git log --oneline`.

---

## Dica

Verifique sempre a branch antes de começar a editar arquivos importantes.
