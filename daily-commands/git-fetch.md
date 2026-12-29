# Git Fetch

## O que é?

O comando `git fetch` verifica se há novidades no GitHub, ou em outro remoto, e baixa as informações. Seus arquivos não mudam: para juntar as novidades ao seu trabalho, use `git pull`.

---

## Sintaxe

```bash
git fetch origin
```

---

## Exemplo

```bash
git fetch origin
```

Saída:

```text
From github.com:usuario/projeto
   1a2b3c4..5d6e7f8  main       -> origin/main
```

---

## Quando usar?

- Para verificar se há novidades no remoto.
- Antes de integrar alterações com `git pull`.

---

## Dica

Use `git fetch` quando você quer inspecionar mudanças sem alterar o estado atual da branch.
