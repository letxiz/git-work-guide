# Como criar uma branch?

Use este comando para criar uma nova branch a partir do estado atual do repositório:

```bash
git branch <nome-da-branch>
```

Se você quiser criar e trocar para a branch em um único passo:

```bash
git switch -c <nome-da-branch>
```

## Exemplo

```bash
git switch -c feature/nova-funcionalidade
```

## Quando usar

- Para iniciar uma nova tarefa sem mexer na branch principal.
- Para organizar o trabalho por funcionalidade ou correção.

## Dica

Escolha um nome claro e consistente, como `feature/` ou `fix/`.
