# Detached Head

## O que é?

O estado de detached HEAD acontece quando você está em um commit específico, e não em uma branch. Isso é comum ao abrir um commit antigo ou uma tag.

O `git status` mostra algo assim:

```text
HEAD detached at 1a2b3c4
```

Não é um erro. O cuidado é que commits criados nesse estado não pertencem a nenhuma branch e podem se perder.

---

## Como resolver?

### Só estava olhando

Volte para a sua branch:

```bash
git switch main
```

### Fiz alterações ou commits e quero mantê-los

Crie uma branch **antes de sair**:

```bash
git switch -c feature/minha-alteracao
```

A nova branch inclui os commits feitos nesse estado. Alterações ainda não commitadas continuam na pasta de trabalho.

### Já saí e perdi os commits

Encontre o commit e crie uma branch a partir dele:

```bash
git reflog
git switch -c feature/recuperada <commit>
```

---

## Dica

Para visitar um commit antigo de propósito, use `git switch --detach <commit>`.
