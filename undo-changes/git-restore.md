# Git Restore

Nos comandos desta página, troque `index.html` pelo nome do seu arquivo.

## O que é?

O comando `git restore` volta um arquivo para como estava antes. Cuidado: o que você escreveu nele e ainda não salvou no Git é perdido. Com `--staged`, ele só desfaz o `git add` e mantém o que você escreveu.

---

## Sintaxe

```bash
git restore index.html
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

Use `git restore --staged index.html` quando quiser retirar um arquivo da área de staging sem perder a alteração local.
