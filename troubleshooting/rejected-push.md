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

1. Confirme a branch atual com `git status`.
2. Busque as atualizações com `git fetch origin` e inspecione o histórico remoto.
3. Integre a branch remota correspondente com `git merge origin/<branch>` ou, seguindo o fluxo da equipe, use `git rebase origin/<branch>`.
4. Resolva conflitos, se houver, e envie novamente com `git push`.

`git fetch` apenas busca as atualizações; ele não integra os commits à branch local. Outras causas de rejeição, como permissões ou proteção de branch, exigem verificar a mensagem do servidor.

---

## Dica

Em alguns casos, `git pull --rebase` pode ajudar a manter um histórico mais limpo.
