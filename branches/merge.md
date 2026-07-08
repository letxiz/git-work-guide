# Git Merge

## O que é?

O comando `git merge` integra as alterações de uma branch em outra.

---

## Sintaxe

```bash
git merge <nome-da-branch>
```

---

## Exemplo

```bash
git merge feature/nova-funcionalidade
```

Saída:

```text
Updating 1a2b3c4..5d6e7f8
Fast-forward
```

---

## Quando usar?

- Para unir o conteúdo de uma branch na branch atual.
- Ao concluir o trabalho em uma feature branch.

---

## Dica

Se houver alterações conflitantes, o Git vai indicar os arquivos que precisam ser resolvidos.
