# Git Add

Nos comandos desta página, troque `index.html` pelo nome do seu arquivo.

## O que é?

O comando `git add` escolhe o que vai entrar na próxima versão. Pense em colocar arquivos em uma caixa antes de fechá-la. O Git chama essa caixa de **staging**.

---

## Sintaxe

```bash
git add index.html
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
