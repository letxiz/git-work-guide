# Push rejeitado

## O que aconteceu?

O GitHub tem versões que você ainda não tem no seu computador. O Git recusou o envio para não apagar o trabalho que está lá. Nada do que você fez foi perdido.

A mensagem é parecida com esta:

```text
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'https://github.com/usuario/projeto.git'
```

No lugar de `fetch first`, pode aparecer `non-fast-forward`. A solução é a mesma.

---

## Como resolver?

### 1. Veja se está tudo salvo

```bash
git status
```

Se houver mudanças sem commit, faça o commit delas antes de continuar.

### 2. Receba o que está no GitHub e junte com o seu

```bash
git pull --no-rebase --no-edit
```

O `--no-rebase` junta os dois trabalhos em um commit novo. O `--no-edit` aceita a mensagem pronta, sem abrir um editor.

Se aparecer `CONFLICT`, duas pessoas mudaram o mesmo trecho. Siga [Conflitos de merge](merge-conflicts.md) e volte para cá.

Se aparecer `There is no tracking information`, diga de onde receber. Troque `feature/login` pelo nome da sua branch:

```bash
git pull --no-rebase --no-edit origin feature/login
```

### 3. Envie de novo

```bash
git push
```

---

## O que não fazer

Não use `git push --force` para "passar por cima" do erro. Ele pode apagar do GitHub o trabalho de outras pessoas.

Acabou de fazer um [rebase](../branch-management/rebase.md) ou um [amend](../commits/amend.md) de propósito, em uma branch só sua? Esse é outro caso: veja [Push forçado](force-push.md).

---

## A mensagem é outra?

- `protected branch`: a equipe não deixa enviar direto para essa branch. Crie outra e abra um [pull request](../collaboration/pull-requests.md).
- `Permission denied` ou erro `403`: veja [Erros de autenticação](authentication-errors.md).
