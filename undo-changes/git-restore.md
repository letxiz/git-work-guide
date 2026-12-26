# Git Restore

## O que é?

O comando `git restore` restaura arquivos para o estado atual ou para um commit anterior.

---

## Sintaxe

```bash
git restore <arquivo>
```

---

## Exemplo

```bash
git restore README.md
```

Saída:

```text
(nenhuma saída)
```

---

## Quando usar?

- Para descartar alterações locais em arquivos específicos.
- Para remover um arquivo do estágio com `--staged`.

---

## Dica

Use `git restore --staged <arquivo>` quando quiser retirar um arquivo da área de staging sem perder a alteração local.
