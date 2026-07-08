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
2. Troque para a branch correta com `git switch`.
3. Confirme novamente com `git status`.

---

## Dica

Verifique sempre a branch antes de começar a editar arquivos importantes.
