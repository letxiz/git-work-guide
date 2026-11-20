# Undo Merge

## O que é?

Esse procedimento permite desfazer um merge que foi feito por engano.

---

## Sintaxe

```bash
git merge --abort
```

---

## Exemplo

```bash
git merge --abort
```

Saída:

```text
No output
```

---

## Quando usar?

- Quando um merge foi iniciado, mas ainda não foi concluído.
- Quando você quer cancelar a operação de merge.

---

## Como resolver?

1. Use `git status` para confirmar que o repositório está em estado de merge.
2. Execute `git merge --abort` para cancelar a operação.
3. Verifique se o repositório voltou ao estado anterior.

---

## Dica

Esse comando é útil quando o merge ainda não foi finalizado. Alterações locais anteriores podem dificultar a recuperação; confira o estado com cuidado. Se o merge já foi commitado e compartilhado, avalie `git revert -m 1 <commit-do-merge>` após confirmar qual é o primeiro pai.
