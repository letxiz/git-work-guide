# Git Stash

## O que é?

O comando `git stash` guarda suas mudanças em uma "gaveta" e deixa a pasta limpa. É útil quando você precisa trocar de branch, mas ainda não quer salvar uma versão.

---

## Sintaxe

```bash
git stash
```

---

## Exemplo

```bash
git stash
git stash pop
```

Saída:

```text
Saved working directory and index state WIP on main: 1a2b3c4 Adiciona documentação inicial
```

---

## Quando usar?

- Para salvar alterações temporárias e limpar o ambiente de trabalho.
- Ao precisar trocar de branch rapidamente.

---

## Dica

Use `git stash pop` para reaplicar as alterações mais recentes depois. Por padrão, arquivos não rastreados não são incluídos; use `git stash push -u` para incluí-los. Arquivos ignorados continuam de fora.
