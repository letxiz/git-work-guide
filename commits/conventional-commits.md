# Conventional Commits

## O que é?

As convenções de commits ajudam a deixar o histórico do Git mais legível, padronizado e fácil de entender.

---

## Estrutura comum

```text
<tipo>(<escopo>): <descrição>
```

Exemplo:

```bash
git commit -m "feat(auth): adiciona login com Google"
```

---

## Tipos mais usados

- `feat`: nova funcionalidade.
- `fix`: correção de bug.
- `docs`: alterações na documentação.
- `style`: formatação, sem mudança de lógica.
- `refactor`: refatoração de código.
- `test`: inclusão ou ajuste de testes.
- `chore`: tarefas de manutenção ou configuração.
- `perf`: melhoria de performance.

---

## Exemplos

```bash
git commit -m "feat: adiciona busca por produtos"
git commit -m "fix: corrige erro de autenticação"
git commit -m "docs: atualiza README com exemplos"
git commit -m "chore: atualiza dependências"
```

---

## Quando usar?

- Para padronizar mensagens de commit em projetos.
- Para facilitar a leitura do histórico.
- Para gerar changelogs e identificar mudanças rapidamente.

---

## Dica

Use mensagens curtas, objetivas e consistentes com o padrão adotado pela equipe.
