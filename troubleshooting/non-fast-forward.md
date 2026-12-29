# Non-fast-forward

## O que quer dizer?

Essa mensagem aparece quando o GitHub e o seu computador seguiram caminhos diferentes: cada um tem versões que o outro não tem.

```text
GitHub:            A — B — C
seu computador:    A — B — D
```

Se o Git aceitasse o seu envio, a versão `C` sumiria do GitHub. Por isso ele recusa:

```text
 ! [rejected]        main -> main (non-fast-forward)
```

---

## Como resolver?

Receba a versão que falta, junte com a sua e envie de novo:

```bash
git pull --no-rebase --no-edit
git push
```

O passo a passo completo, com o que fazer se der conflito, está em [Push rejeitado](rejected-push.md).

---

## Quero ver a diferença antes de juntar

```bash
git fetch origin
git log --oneline --graph --all
```

O primeiro comando busca as novidades sem mexer nos seus arquivos. O segundo desenha os dois caminhos. Aperte **q** para sair.
