# Git Revert

## O que é?

O comando `git revert` cria um novo commit que desfaz as alterações introduzidas por outro commit.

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

- Quando você quiser desfazer alterações sem reescrever o histórico.
- Em branches compartilhadas ou ambientes colaborativos.

---

## Dica

`git revert` é mais seguro do que `git reset` quando o histórico já foi compartilhado.
