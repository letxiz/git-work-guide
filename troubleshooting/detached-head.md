# Detached Head

## O que é?

O estado de detached head acontece quando o Git aponta para um commit específico, e não para uma branch.

---

## Sintaxe

```bash
git switch <branch>
```

---

## Exemplo

```bash
git switch main
```

Saída:

```text
Switched to branch 'main'
```

---

## Quando usar?

- Quando você acessou um commit diretamente para inspecionar o estado do projeto.
- Quando o repositório ficou em um ponto não associado a uma branch.

---

## Como resolver?

1. Verifique o estado atual com `git status`.
2. Volte para a branch desejada com `git switch`.
3. Se necessário, crie uma nova branch a partir do commit atual.

---

## Dica

Se você quiser preservar o trabalho feito nesse estado, crie uma nova branch antes de sair dele.
