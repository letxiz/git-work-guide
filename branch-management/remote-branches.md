# Como apagar uma branch remota?

Para remover uma branch do repositório remoto, use:

```bash
git push origin --delete <nome-da-branch>
```

## Exemplo

```bash
git push origin --delete feature/antiga
```

## Quando usar

- Para remover branches remotas que já foram integradas ou não são mais necessárias.
- Para limpar o repositório após o fim de uma tarefa.

## Dica

Se a branch local também não for mais necessária, remova-a com `git branch -d <nome-da-branch>`.
