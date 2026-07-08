# Rejected Push

## O que é?

Esse erro acontece quando o push é rejeitado pelo remoto, geralmente por divergência de histórico.

---

## Sintaxe

```bash
git push origin main
```

---

## Exemplo

```bash
git push origin main
```

Saída:

```text
To github.com:usuario/projeto.git
 ! [rejected]        main -> main (non-fast-forward)
```

---

## Quando usar?

- Quando o remote contém commits que a sua branch local ainda não possui.
- Quando houve alterações simultâneas no repositório remoto.

---

## Como resolver?

1. Atualize a branch local com `git pull` ou `git fetch`.
2. Resolva conflitos, se houver.
3. Envie novamente com `git push`.

---

## Dica

Em alguns casos, `git pull --rebase` pode ajudar a manter um histórico mais limpo.
