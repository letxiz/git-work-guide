# Stash Conflicts

## O que é?

Os conflitos de stash acontecem quando o Git não consegue reaplicar automaticamente as alterações armazenadas.

---

## Sintaxe

```bash
git stash pop
```

---

## Exemplo

```bash
git stash pop
```

Saída:

```text
CONFLICT (content): Merge conflict in arquivo.txt
```

---

## Quando usar?

- Quando você reaplica alterações de stash e há sobreposição com alterações atuais.
- Quando o repositório já possui mudanças incompatíveis.

---

## Como resolver?

1. Abra os arquivos com conflito.
2. Ajuste manualmente as mudanças.
3. Marque os arquivos com `git add`.
4. Continue o processo com `git stash drop` ou `git commit`.

---

## Dica

Use `git stash list` para verificar os stashes disponíveis antes de reaplicar.
