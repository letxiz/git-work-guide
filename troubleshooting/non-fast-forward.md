# Non Fast-Forward

## O que é?

Uma rejeição non-fast-forward pode ocorrer quando a branch remota tem commits que ainda não estão na branch local. O Git impede o push para evitar que esses commits sejam removidos da referência remota.

---

## Exemplo

```bash
git push origin main
```

Saída:

```text
! [rejected] main -> main (non-fast-forward)
```

---

## Como resolver?

1. Confira a branch atual com `git status` e busque as atualizações com `git fetch origin`.
2. Inspecione as diferenças com `git log --oneline --graph --all`.
3. Integre a branch remota correspondente com `git merge origin/<branch>` ou use `git rebase origin/<branch>`, conforme o fluxo da equipe.
4. Resolva eventuais conflitos e tente novamente o `git push`.

---

## Dica

Uma mensagem dizendo que alterações locais seriam sobrescritas indica outro problema: preserve essas alterações antes de trocar de branch ou integrar mudanças. Consulte [Git Stash](../undo-changes/git-stash.md).
