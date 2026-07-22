# Como comparar duas branches?

Para ver as diferenças entre duas branches, use o comando abaixo:

```bash
git diff main...feature/minha-branch
```

Esse comando mostra o que mudou na sua branch em relação à branch principal.

## Exemplo

```bash
git diff main...feature/nova-funcionalidade
```

## Quando usar

- Para revisar o que a sua branch adicionou ou alterou.
- Para conferir se a branch já está pronta para merge.
- Para comparar uma branch com a `main` antes de abrir um pull request.

## Dica

Você também pode usar `git log main..feature/minha-branch` para ver os commits que existem em uma branch e não na outra.
