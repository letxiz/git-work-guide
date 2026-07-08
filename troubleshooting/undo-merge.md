# Undo Merge

## O que é?

Esse procedimento permite desfazer um merge que foi feito por engano.

---

## Sintaxe

```bash
git reset --merge
```

---

## Exemplo

```bash
git reset --merge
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
2. Execute `git reset --merge` para cancelar a operação.
3. Verifique se o repositório voltou ao estado anterior.

---

## Dica

Esse comando é útil quando o merge ainda não foi finalizado com commit.
