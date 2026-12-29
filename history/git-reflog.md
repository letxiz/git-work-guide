# Git Reflog

## O que é?

O comando `git reflog` é como um diário: mostra por onde você passou neste computador. Use para achar uma versão que parece ter sumido.

---

## Sintaxe

```bash
git reflog
```

---

## Exemplo

```bash
git reflog
```

Saída:

```text
1a2b3c4 HEAD@{0}: commit: Adiciona documentação inicial
5d6e7f8 HEAD@{1}: reset: moving to HEAD~1
```

---

## Quando usar?

- Para recuperar commits ou referências perdidos por acidente.
- Após resets ou mudanças de branch.

---

## Dica

O reflog é uma ferramenta útil para recuperação de histórico local.
