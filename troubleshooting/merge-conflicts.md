# Merge Conflicts

## O que é?

Os conflitos de merge acontecem quando o Git não consegue combinar automaticamente alterações de dois ramos diferentes.

---

## Sintaxe

```bash
git merge <branch>
```

---

## Exemplo

```bash
git merge feature/nova-funcionalidade
```

Saída:

```text
Auto-merging arquivo.txt
CONFLICT (content): Merge conflict in arquivo.txt
```

---

## Quando usar?

- Quando duas alterações afetam a mesma parte de um arquivo.
- Ao integrar branches com modificações concorrentes.

---

## Como resolver?

1. Abra o arquivo com conflito.
2. Edite as partes marcadas pelo Git.
3. Marque os arquivos como resolvidos com `git add`.
4. Finalize o merge com `git commit`.

---

## Dica

Revise cuidadosamente as marcas de conflito antes de concluir o merge.
