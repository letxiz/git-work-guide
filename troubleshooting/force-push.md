# Force Push

## O que é?

O comando `git push --force` sobrescreve o histórico remoto com a versão local.

---

## Sintaxe

```bash
git push --force
```

---

## Exemplo

```bash
git push --force origin main
```

Saída:

```text
To github.com:usuario/projeto.git
 + 1a2b3c4...5d6e7f8 main -> main (forced update)
```

---

## Quando usar?

- Quando você precisa sobrescrever o remoto após um rebase ou reset.
- Em branches pessoais ou de uso controlado.

---

## Como resolver?

1. Certifique-se de que a alteração é realmente desejada.
2. Execute `git push --force` com cuidado.
3. Confirme o estado do remoto.

---

## Dica

Use `--force-with-lease` para reduzir o risco de sobrescrever alterações de outra pessoa.
