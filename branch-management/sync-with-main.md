# Como atualizar minha branch com a main?

Esse é um dos cenários mais comuns antes de abrir um pull request ou continuar o trabalho.

## Passo a passo

```bash
git fetch origin
git switch <nome-da-branch>
git merge origin/main
```

Se você preferir rebase:

```bash
git fetch origin
git switch <nome-da-branch>
git rebase origin/main
```

## Quando usar

- Para trazer as mudanças mais recentes da branch principal para a sua branch.
- Para evitar conflitos antes de integrar o trabalho.

## Dica

Use `merge` quando a branch já estiver compartilhada com outras pessoas. Use `rebase` quando você quer um histórico mais linear e a branch ainda não foi compartilhada.
