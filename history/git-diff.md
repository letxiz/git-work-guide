# Git Diff

## O que é?

O comando `git diff` mostra, linha por linha, o que mudou nos arquivos. Linhas com `-` saíram, e linhas com `+` entraram.

---

## Sintaxe

```bash
git diff
```

---

## Exemplo

```bash
git diff
```

Saída:

```diff
- old line
+ new line
```

---

## Quando usar?

- Para visualizar mudanças ainda não commitadas.
- Para comparar versões de arquivos.

---

## Dica

Use `git diff --staged` para ver alterações já adicionadas ao índice.
