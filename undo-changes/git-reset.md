# Git Reset

## O que é?

O comando `git reset` move o `HEAD` e o índice para um estado anterior, alterando a história local.

---

## Sintaxe

```bash
git reset <opção> <commit>
```

---

## Exemplo

```bash
git reset --soft HEAD~1
git reset --mixed HEAD~1
git reset --hard HEAD~1
```

Saída:

```text
No output
```

---

## Quando usar?

- Para desfazer commits ou remover alterações do histórico local.
- Em situações em que você quer reescrever o estado do repositório local.

---

## Dica

`--soft` mantém as alterações no índice; `--mixed` as mantém na pasta de trabalho. `--hard` descarta alterações rastreadas no índice e na pasta de trabalho, inclusive alterações que não foram commitadas. Evite reescrever commits compartilhados; nesses casos, considere `git revert`.
