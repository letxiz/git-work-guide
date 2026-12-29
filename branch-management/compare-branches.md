# Como comparar duas branches?

Nos comandos desta página, troque `feature/login` pelo nome da sua branch.

## O que mudou nos arquivos?

```bash
git diff main...feature/login
```

São três pontos entre os nomes. O comando mostra o que a sua branch mudou desde que saiu da `main`:

```text
-3 ovos
+4 ovos
```

- `-` é a linha que saiu.
- `+` é a linha que entrou.

Aperte **q** para sair. Se não apareceu nada, a branch não tem commits com mudanças.

## Só quero saber quais arquivos mudaram

```bash
git diff --stat main...feature/login
```

## Quais commits só existem na minha branch?

```bash
git log --oneline main..feature/login
```

Aqui são dois pontos.

---

## Quando usar?

Antes de [juntar a branch](merge.md) ou abrir um [pull request](../collaboration/pull-requests.md), para conferir se só entrou o que devia. Mudanças sem commit não aparecem nessa comparação: veja essas com `git diff`.
