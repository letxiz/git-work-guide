# Branch Workflow

## O que é?

Um fluxo de branches bem definido ajuda a organizar o trabalho em equipe e reduzir conflitos.

---

## Práticas recomendadas

- Crie uma branch por tarefa ou feature.
- Use nomes claros, como `feature/login` ou `fix/auth-bug`.
- Mantenha a branch atualizada com a base principal.
- Integre a branch somente após revisão.

---

## Exemplo

```bash
git switch main
git pull origin main
git switch -c feature/nova-funcionalidade
```

---

## Quando usar?

- Quando várias pessoas trabalham no mesmo projeto.
- Quando é necessário separar entregas por contexto.

---

## Dica

Evite trabalhar diretamente na branch principal quando o projeto já possui fluxo de equipe definido.
