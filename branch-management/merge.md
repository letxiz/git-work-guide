# Como juntar branches com merge?

Nos comandos desta página, troque `feature/login` pelo nome da sua branch.

## O que é?

O `git merge` traz o trabalho de outra branch para a branch **em que você está**. A outra continua igual.

---

## Passo a passo

### 1. Salve o que está fazendo

```bash
git status
```

Se houver mudanças sem commit, faça o commit delas antes.

### 2. Vá para a branch que vai receber

Para levar o seu trabalho para a `main`:

```bash
git switch main
git pull
```

O projeto ainda não está no GitHub? Pule o `git pull`.

### 3. Junte

```bash
git merge --no-edit feature/login
```

O `--no-edit` aceita a mensagem pronta, sem abrir um editor. Quando dá certo, aparece `Fast-forward` ou `Merge made by the 'ort' strategy`, com a lista dos arquivos que mudaram.

### 4. Envie

```bash
git push
```

---

## Se algo der errado

- **`CONFLICT`:** as duas branches mudaram o mesmo trecho. Siga [Conflitos de merge](../troubleshooting/merge-conflicts.md). Para desistir e voltar para antes, use `git merge --abort`.
- **`Already up to date`:** não é erro. Não havia nada novo para juntar. Confira se você está na branch certa.
- **Juntei e me arrependi:** veja [Desfazer merge](../troubleshooting/undo-merge.md).

---

## Dica

Em equipe, normalmente quem faz essa junção é o GitHub, por um [pull request](../collaboration/pull-requests.md).
