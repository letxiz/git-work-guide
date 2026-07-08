# Git Pull

## O que é?

O comando `git pull` atualiza a branch local com as alterações mais recentes do repositório remoto.

---

## Sintaxe

```bash
git pull <remoto> <branch>
```

---

## Exemplo

```bash
git pull origin main
```

Saída:

```text
Updating 1a2b3c4..5d6e7f8
Fast-forward
```

---

## Quando usar?

- Para sincronizar sua branch local com o remoto.
- Antes de continuar o trabalho em uma branch antiga.

---

## Dica

Use `git pull` com atenção, pois ele pode gerar conflitos se houver alterações locais não sincronizadas.
