# Desfazer push

Nos comandos desta página, troque `a1b2c3d` pelo código do seu commit.

## O que aconteceu?

Você enviou para o GitHub um commit que não deveria. O caminho seguro é o `git revert`: ele cria um commit novo que faz o contrário do errado. O histórico continua lá e ninguém da equipe é atrapalhado.

---

## Enviei uma senha ou um dado secreto

**Troque a senha ou cancele a chave agora**, no serviço de onde ela veio. O `git revert` não esconde nada: o valor continua visível no histórico, e alguém já pode ter copiado.

---

## Como resolver?

### 1. Ache o commit

```bash
git log --oneline -5
```

Copie o código que aparece no começo da linha.

### 2. Desfaça

```bash
git revert --no-edit a1b2c3d
```

```text
[main d4e5f6a] Revert "Muda a cor do botão"
```

Se aparecer `CONFLICT`, outra mudança mexeu no mesmo trecho. Para desistir, use `git revert --abort`.

### 3. Envie

```bash
git push
```

---

## São vários commits

Desfaça um por vez, do mais novo para o mais antigo.

## Era um merge

O comando é um pouco diferente. Veja [Desfazer merge](undo-merge.md).
