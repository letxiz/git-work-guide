# Non Fast-Forward

## O que é?

Esse erro acontece quando o Git não consegue fazer um pull ou merge automaticamente porque a história foi alterada.

---

## Sintaxe

```bash
git pull
```

---

## Exemplo

```bash
git pull origin main
```

Saída:

```text
error: Your local changes to the following files would be overwritten by merge.
```

---

## Quando usar?

- Quando há divergência entre a branch local e a remota.
- Ao realizar `git pull` em uma branch que teve histórico alterado.

---

## Como resolver?

1. Salve ou descarte alterações locais com `git stash` ou `git restore`.
2. Atualize o repositório com `git pull` novamente.
3. Resolva conflitos, se houver.

---

## Dica

Em muitos casos, `git pull --rebase` pode ser uma alternativa mais limpa.
