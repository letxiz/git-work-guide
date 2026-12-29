# Push forçado

Nos comandos desta página, troque `feature/login` pelo nome da sua branch.

## O que é?

Um push normal acrescenta versões no GitHub. Um push forçado **troca** o que está lá pelo que está no seu computador. O que só existia no GitHub pode sumir.

---

## Quando faz sentido?

Só quando estas duas coisas são verdade:

- Você mudou commits que já tinha enviado, com [rebase](../branch-management/rebase.md) ou [amend](../commits/amend.md).
- Só você usa essa branch.

O push foi recusado e você não fez nada disso? Não force. Veja [Push rejeitado](rejected-push.md).

---

## Como fazer?

### 1. Confirme em qual branch você está

```bash
git status
```

Não continue se for a `main` ou uma branch que outra pessoa usa.

### 2. Envie com a trava de segurança

```bash
git push --force-with-lease origin feature/login
```

Deu certo se aparecer `(forced update)`:

```text
 + a1b2c3d...d4e5f6a feature/login -> feature/login (forced update)
```

O `--force-with-lease` cancela o envio se alguém tiver mandado algo que o seu Git ainda não viu. O `--force` não confere isso: evite.

### Apareceu `stale info`

A trava funcionou: há algo novo no GitHub. Veja o que é antes de decidir:

```bash
git fetch origin
git log --oneline feature/login..origin/feature/login
```

**Atenção:** depois do `git fetch`, a trava não avisa mais sobre esses commits. Não repita o envio forçado sem conferir essa lista.

---

## Forcei e apaguei algo

O código antigo é o primeiro da linha com `(forced update)`. Crie uma branch nele para recuperar, seguindo [Recuperar commit](recover-commit.md).
