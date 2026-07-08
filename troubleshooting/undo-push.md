# Undo Push

## O que é?

Esse procedimento ajuda a desfazer um push que já foi enviado para o repositório remoto.

---

## Sintaxe

```bash
git revert <commit>
```

---

## Exemplo

```bash
git revert HEAD
```

Saída:

```text
[main 6f7g8h9] Revert "Adiciona documentação inicial"
```

---

## Quando usar?

- Quando um push acidental foi enviado para o remoto.
- Quando você precisa desfazer uma alteração sem reescrever o histórico remoto.

---

## Como resolver?

1. Identifique o commit que precisa ser revertido.
2. Execute `git revert <commit>`.
3. Envie a reversão com `git push`.

---

## Dica

Para ambientes compartilhados, o `git revert` é geralmente mais seguro do que `git reset`.
