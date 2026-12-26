# Git Add

## O que é?

O comando `git add` prepara alterações para o próximo commit, movendo-as para a área de staging.

---

## Sintaxe

```bash
git add <arquivo>
```

Ou para adicionar tudo:

```bash
git add .
```

---

## Exemplo

```bash
git add README.md
git add .
```

Saída:

```text
(nenhuma saída)
```

---

## Quando usar?

- Quando você quiser selecionar arquivos para incluir em um commit.
- Antes de executar `git commit`.

---

## Dica

Revise as alterações com `git status` antes de adicionar arquivos.
