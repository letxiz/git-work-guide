# Como apagar uma branch do GitHub?

Nos comandos desta página, troque `feature/login` pelo nome da sua branch.

## Antes de apagar

- Confirme que o trabalho já foi juntado ou que ninguém precisa mais dele.
- Veja se há um pull request aberto a partir dela, porque ele será fechado.

---

## Pelo terminal

```bash
git push origin --delete feature/login
```

```text
 - [deleted]         feature/login
```

## Pelo site

Depois que um pull request é aceito, a página dele mostra o botão **Delete branch**.

---

## Apareceu `remote ref does not exist`

A branch já tinha sido apagada no GitHub. Atualize a sua lista:

```bash
git fetch --prune
```

## E no meu computador?

A sua cópia continua. Para apagar também, veja [como apagar uma branch do computador](delete-branch.md).
