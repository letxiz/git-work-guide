# Como ver todas as branches?

Quando você quer conferir o estado das branches do repositório, use:

```bash
git branch
```

Para ver também as branches remotas, use:

```bash
git branch -a
```

## Exemplo

```bash
git branch -a
```

## Quando usar

- Para descobrir quais branches existem localmente.
- Para ver branches remotas disponíveis no repositório.
- Para confirmar se a branch que você quer usar já existe.

## Dica

O comando `git branch -vv` mostra também o último commit de cada branch e se ela está acompanhando uma branch remota.
