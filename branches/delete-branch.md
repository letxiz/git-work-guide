# Git Branch -d

## O que é?

O comando `git branch -d` exclui uma branch local após ela já ter sido integrada.

---

## Sintaxe

```bash
git branch -d <nome-da-branch>
```

---

## Exemplo

```bash
git branch -d feature/nova-funcionalidade
```

Saída:

```text
Deleted branch feature/nova-funcionalidade (was 1a2b3c4).
```

---

## Quando usar?

- Para remover branches que já não são mais necessárias.
- Depois de concluir e mesclar o trabalho.

---

## Dica

Use `-d` para exclusão segura e `-D` para forçar a remoção.
