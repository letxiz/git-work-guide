# Git Show

## O que é?

O comando `git show` mostra detalhes de um commit específico, incluindo alterações e mensagem.

---

## Sintaxe

```bash
git show <commit>
```

---

## Exemplo

```bash
git show HEAD
```

Saída:

```text
commit 1a2b3c4
Author: Leticia Alves <leticia@example.com>
Date:   Tue Jul 8 10:00:00 2026 -0300

    Adiciona documentação inicial
```

---

## Quando usar?

- Para inspecionar um commit específico.
- Para revisar o que foi alterado em determinado ponto do histórico.

---

## Dica

`HEAD` representa o commit atual da branch em que você está trabalhando.
