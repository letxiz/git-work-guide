# Git Pull

Nos comandos desta página, troque `feature/login` pelo nome da sua branch.

## O que é?

O comando `git pull` traz as novidades do GitHub, ou de outro remoto, e junta com o seu trabalho.

---

## Sintaxe

```bash
git pull origin feature/login
```

Se a branch já está associada a uma branch remota, basta `git pull`.

---

## Exemplo

```bash
git pull origin main
```

Saída:

```text
Updating 1a2b3c4..5d6e7f8
Fast-forward
```

---

## Erro comum: branches divergentes

```text
fatal: Need to specify how to reconcile divergent branches.
```

Significa que a sua branch e a remota têm commits diferentes, e o Git precisa saber como juntá-los. Escolha uma opção:

| Quero... | Comando |
| --- | --- |
| Juntar os históricos com um commit de merge | `git pull --no-rebase` |
| Reaplicar meus commits sobre os do remoto | `git pull --rebase` |

Esse erro pode não aparecer no seu computador: o Git para Windows, por exemplo, pode já vir configurado para fazer merge. Confira com `git config --show-origin --get pull.rebase`.

Na dúvida, siga o padrão da equipe. O `--no-rebase` não reescreve seus commits. O `--rebase` deixa o histórico linear, mas deve ser evitado se outras pessoas já usam os commits que serão reaplicados.

Para definir uma escolha padrão neste repositório, use **um** destes comandos:

```bash
# merge
git config pull.rebase false

# rebase
git config pull.rebase true
```

Se houver conflitos, consulte [Conflitos de merge](../troubleshooting/merge-conflicts.md). Em um rebase, continue com `git rebase --continue` depois de resolvê-los ou cancele com `git rebase --abort`.

---

## Quando usar?

- Para sincronizar sua branch local com o remoto.
- Antes de continuar o trabalho em uma branch antiga.

---

## Dica

Faça commit ou stash das suas alterações antes do pull. Para ver as novidades antes de integrá-las, use [git fetch](git-fetch.md).
