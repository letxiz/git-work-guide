# Recuperar commit

Nos comandos desta página, troque `a1b2c3d` pelo código do seu commit e `feature/recuperada` pelo nome que quiser.

## O que aconteceu?

Um commit sumiu da lista, normalmente depois de um `git reset`, um rebase ou uma troca de branch. Ele costuma continuar guardado no seu computador por algumas semanas.

Não apague a pasta do projeto e não clone de novo: os commits que não foram enviados só existem aí.

---

## 1. Encontre o commit

```bash
git reflog
```

```text
9f8e7d6 HEAD@{0}: reset: moving to HEAD~1
a1b2c3d HEAD@{1}: commit: Cria a tela de login
```

Cada linha é um lugar por onde você passou. Procure pela mensagem do seu commit, copie o código do começo da linha e aperte **q** para sair.

## 2. Confira se é ele

```bash
git show a1b2c3d
```

A tela mostra a mensagem e o que mudou. Aperte **q** para sair.

## 3. Traga de volta

**O jeito mais seguro** é criar uma branch nele. Nada do que você tem agora muda:

```bash
git branch feature/recuperada a1b2c3d
git log --oneline -5 feature/recuperada
```

**Para copiar só esse commit** para a branch em que você está:

```bash
git cherry-pick a1b2c3d
```

---

## Não apareceu no reflog?

- O reflog só conhece o que aconteceu neste computador. Se o commit foi feito em outro, procure lá.
- Mudanças que nunca viraram commit não aparecem. Se você usou o stash, procure com `git stash list`.
