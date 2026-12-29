# Conflitos de stash

## O que aconteceu?

Você guardou mudanças com `git stash` e, ao trazer de volta, o Git encontrou outra mudança no mesmo trecho. Ele pede que você escolha.

```text
CONFLICT (content): Merge conflict in bolo.txt
The stash entry is kept in case you need it again.
```

A segunda linha é uma boa notícia: suas mudanças continuam guardadas.

---

## Como resolver?

### 1. Abra o arquivo

O trecho em dúvida fica entre marcas:

```text
<<<<<<< Updated upstream
4 ovos
=======
3 ovos grandes
>>>>>>> Stashed changes
```

- Em cima: o que está na branch agora.
- Embaixo: o que você tinha guardado.

### 2. Escolha como deve ficar

Deixe só o texto certo e apague as três linhas de marcas:

```text
4 ovos grandes
```

### 3. Avise o Git que resolveu

Troque `bolo.txt` pelo nome do seu arquivo:

```bash
git add bolo.txt
git status
```

### 4. Limpe a gaveta

Depois de um conflito, o Git não apaga o que estava guardado. Quando tiver certeza de que recuperou tudo, veja a lista e apague o item certo:

```bash
git stash list
git stash drop "stash@{0}"
```

O `stash@{0}` é o mais recente. Confira o número antes, porque apagar não pede confirmação.

---

## O Git nem tentou trazer

Se aparecer `would be overwritten by merge`, você tem mudanças sem commit no mesmo arquivo. Faça o commit delas e rode `git stash pop` de novo. Nada foi perdido.
