# Como reorganizar commits com rebase?

**Está começando?** Use o [merge](merge.md). Ele resolve a mesma necessidade com menos risco. Volte aqui quando a sua equipe pedir rebase.

## O que é?

O `git rebase` refaz os seus commits em cima da versão mais nova de outra branch. O histórico fica em uma linha só, como se você tivesse começado hoje.

```text
antes:    A — B — C        main
               \
                D          sua branch

depois:   A — B — C        main
                   \
                    D'     sua branch
```

O `D'` tem as mesmas mudanças do `D`, mas é um commit novo, com outro código. Por isso, **não use rebase em uma branch que outras pessoas também usam**.

---

## Passo a passo

Com tudo salvo em commits, e na sua branch:

```bash
git fetch origin
git rebase origin/main
```

```text
Successfully rebased and updated refs/heads/feature/login.
```

---

## Apareceu `CONFLICT`

1. Abra o arquivo e escolha como deve ficar, como em [Conflitos de merge](../troubleshooting/merge-conflicts.md).
2. Marque como resolvido e continue. Troque `index.html` pelo nome do seu arquivo:

```bash
git add index.html
git rebase --continue
```

Pode acontecer mais de uma vez, porque o Git refaz um commit por vez. Para desistir e voltar para antes:

```bash
git rebase --abort
```

---

## O push foi recusado depois

É esperado se a branch já estava no GitHub, porque os commits mudaram de código. Se só você usa a branch, veja [Push forçado](../troubleshooting/force-push.md).
