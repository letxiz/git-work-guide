# Git Show

Nos comandos desta página, troque `a1b2c3d` pelo código do seu commit.

## O que é?

O comando `git show` mostra os detalhes de uma versão: quem salvou, quando e o que mudou.

---

## Sintaxe

```bash
git show a1b2c3d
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
