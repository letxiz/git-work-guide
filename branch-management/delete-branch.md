# Como apagar uma branch do computador?

Nos comandos desta página, troque `feature/login` pelo nome da sua branch.

## Passo a passo

### 1. Saia da branch

O Git não apaga a branch em que você está:

```bash
git switch main
```

### 2. Apague

```bash
git branch -d feature/login
```

```text
Deleted branch feature/login (was a1b2c3d).
```

Isso apaga só no seu computador. A cópia no GitHub continua lá: veja [como apagar a do GitHub](remote-branches.md).

---

## Apareceu `is not fully merged`

O Git está protegendo você: essa branch tem commits que ainda não foram juntados. Veja quais são:

```bash
git log --oneline main..feature/login
```

- **Quer manter esse trabalho?** [Junte a branch](merge.md) antes de apagar.
- **Já foi juntada pelo GitHub?** Atualize a `main` com `git pull` e tente de novo. Se o aviso continuar, confirme no pull request que tudo entrou.
- **Tem certeza de que não precisa?** O `-D` maiúsculo apaga mesmo assim:

```bash
git branch -D feature/login
```

---

## Apaguei sem querer

Costuma ter volta. Veja [Recuperar branch](../troubleshooting/recover-branch.md).
