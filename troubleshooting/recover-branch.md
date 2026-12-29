# Recuperar branch

Nos comandos desta página, troque `feature/login` pelo nome da sua branch e `a1b2c3d` pelo código do seu commit.

## O que aconteceu?

Você apagou uma branch e quer ela de volta. Na maioria das vezes dá: apagar a branch apaga só o nome, e os commits ainda ficam guardados por um tempo.

---

## Acabei de apagar

Olhe a mensagem que o Git mostrou:

```text
Deleted branch feature/login (was a1b2c3d).
```

O código depois de `was` é o último commit da branch. Crie a branch de novo a partir dele:

```bash
git branch feature/login a1b2c3d
git switch feature/login
```

---

## Não tenho mais a mensagem

O [reflog](../history/git-reflog.md) é o diário do Git: mostra por onde você passou.

```bash
git reflog
```

```text
9f8e7d6 HEAD@{0}: checkout: moving from feature/login to main
a1b2c3d HEAD@{1}: commit: Cria a tela de login
```

Procure o último commit feito na branch e copie o código do começo da linha. Aperte **q** para sair e use os dois comandos da parte anterior.

---

## A branch ainda está no GitHub

Nesse caso é mais simples:

```bash
git fetch origin
git switch feature/login
```

---

## Confira

```bash
git log --oneline -5
```

Seus commits devem aparecer na lista. Mudanças que nunca viraram commit não voltam por esse caminho.
