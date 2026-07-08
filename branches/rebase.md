# Git Rebase

## O que é?

O comando `git rebase` reaplica commits de uma branch sobre outra, reorganizando a linha do tempo.

---

## Sintaxe

```bash
git rebase <nome-da-branch>
```

---

## Exemplo

```bash
git rebase main
```

Saída:

```text
Successfully rebased and updated refs/heads/feature/nova-funcionalidade.
```

---

## Quando usar?

- Para manter um histórico mais linear antes de realizar um merge.
- Quando a branch precisa ser atualizada com a base principal.

---

## Dica

Use rebase com cuidado em branches compartilhadas, pois ele reescreve o histórico.
