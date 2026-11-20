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
3. Crie uma branch apontando para o commit com `git switch -c <branch> <commit>`. Se quiser apenas aplicar o commit à branch atual, avalie `git cherry-pick <commit>`.

---

## Dica

O reflog registra movimentos locais por tempo limitado. Ele pode não conter um commit que nunca existiu neste clone.
