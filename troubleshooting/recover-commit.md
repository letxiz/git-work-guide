# Recover Commit

## O que é?

Esse procedimento ajuda a recuperar um commit que foi perdido ou apagado acidentalmente.

---

## Sintaxe

```bash
git reflog
```

---

## Exemplo

```bash
git reflog
```

Saída:

```text
1a2b3c4 HEAD@{0}: commit: Adiciona documentação inicial
```

---

## Quando usar?

- Quando um commit foi perdido após reset, checkout ou mudança de branch.
- Quando você precisa localizar um ponto anterior do histórico.

---

## Como resolver?

1. Use `git reflog` para encontrar o commit desejado.
2. Veja o identificador do commit.
3. Restaure o commit com `git checkout <commit>` ou `git switch -c <branch> <commit>`.

---

## Dica

O reflog é uma ferramenta importante para recuperar referências locais.
