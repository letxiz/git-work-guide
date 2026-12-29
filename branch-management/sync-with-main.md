# Como atualizar minha branch com a main?

Nos comandos desta página, troque `feature/login` pelo nome da sua branch.

## Para que serve?

Enquanto você trabalha na sua branch, outras pessoas podem mudar a `main`. Trazer essas novidades para a sua branch evita surpresas na hora de juntar.

---

## Passo a passo

### 1. Salve o que está fazendo

```bash
git status
```

Se houver mudanças sem commit, faça o commit delas antes.

### 2. Busque as novidades

```bash
git switch feature/login
git fetch origin
```

O `git fetch` só busca. Seus arquivos ainda não mudam.

### 3. Junte com a sua branch

```bash
git merge --no-edit origin/main
```

Se aparecer `Already up to date`, sua branch já estava atualizada. Se aparecer `CONFLICT`, siga [Conflitos de merge](../troubleshooting/merge-conflicts.md).

### 4. Envie, se a branch já está no GitHub

```bash
git push
```

---

## Minha equipe usa rebase

No lugar do passo 3, use `git rebase origin/main`. Antes, leia [como o rebase funciona](rebase.md), porque ele muda commits que já existem.
