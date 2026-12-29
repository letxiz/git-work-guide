# Git Blame

Nos comandos desta página, troque `index.html` pelo nome do seu arquivo.

## O que é?

O comando `git blame` mostra quem alterou cada linha de um arquivo por último e em qual versão.

---

## Sintaxe

```bash
git blame index.html
```

---

## Exemplo

```bash
git blame README.md
```

Saída:

```text
^1a2b3c4 (Leticia Alves 2026-07-08 10:00:00 -0300 1) # Git Work Guide
```

---

## Quando usar?

- Para identificar a autoria de alterações específicas.
- Para entender a origem de trechos de código.

---

## Dica

Esse comando é especialmente útil em arquivos compartilhados ou com histórico de mudanças longo.
