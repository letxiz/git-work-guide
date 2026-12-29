# Git Push

Nos comandos desta página, troque `feature/login` pelo nome da sua branch.

## O que é?

O comando `git push` envia para o GitHub, ou outro remoto, as versões que você salvou no seu computador.

---

## Sintaxe

```bash
git push origin feature/login
```

---

## Primeiro push de uma branch

```bash
git push -u origin feature/login
```

Saída:

```text
To github.com:usuario/projeto.git
 * [new branch]      feature/login -> feature/login
branch 'feature/login' set up to track 'origin/feature/login'.
```

A opção `-u` associa a branch local à remota. Depois disso, basta usar:

```bash
git push
```

---

## Erro comum: branch sem upstream

```text
fatal: The current branch feature/login has no upstream branch.
```

Significa que a branch ainda não está associada a uma branch remota. Execute `git push -u origin feature/login`, usando o nome da sua branch.

---

## Quando usar?

- Para publicar alterações no repositório remoto.
- Depois de criar commits locais.

---

## Dica

Antes de fazer push, confirme a branch ativa com `git status`. Se o envio for recusado, consulte [Push rejeitado](../troubleshooting/rejected-push.md).
