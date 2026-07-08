# Recover Branch

## O que é?

Esse cenário ocorre quando uma branch foi apagada ou ficou sem referência.

---

## Sintaxe

```bash
git reflog
git switch -c <nome-da-branch> <commit>
```

---

## Exemplo

```bash
git reflog
git switch -c feature/recuperada 1a2b3c4
```

Saída:

```text
Switched to a new branch 'feature/recuperada'
```

---

## Quando usar?

- Quando uma branch foi removida por engano.
- Quando você precisa voltar a trabalhar em uma branch antiga.

---

## Como resolver?

1. Localize o commit da branch com `git reflog`.
2. Crie novamente a branch apontando para esse commit.
3. Confirme o resultado com `git status`.

---

## Dica

Sempre confirme o commit exato antes de recriar a branch.
