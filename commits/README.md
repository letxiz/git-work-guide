# Commits

## O que é?

Esta seção reúne boas práticas e conceitos relacionados à criação e ao gerenciamento de commits no Git.

---

## Tópicos principais

- Criar commits pequenos e objetivos.
- Usar mensagens claras e descritivas.
- Separar alterações por contexto.
- Aplicar convenções como `feat`, `fix`, `docs`, `chore` e outros.
- Corrigir commits com `git commit --amend`.
- Reverter commits com `git revert` quando necessário.

---

## Exemplo

| Evite | Prefira | Por quê |
| --- | --- | --- |
| `ajustes` | `fix: corrige cálculo do frete` | Diz o que foi corrigido |
| `atualiza arquivos` | `docs: explica como instalar o projeto` | Mostra o objetivo da mudança |
| `login e correções` | Dois commits: `feat: adiciona login` e `fix: corrige menu no celular` | Separa mudanças sem relação |

---

## Conteúdo

- [Conventional Commits](conventional-commits.md)
- [Corrigir o último commit (amend)](amend.md)

---

## Quando usar?

- Ao registrar alterações de forma organizada.
- Para manter um histórico claro e compreensível.
- Ao revisar ou corrigir commits anteriores.

---

## Dica

Um commit bem escrito ajuda outros desenvolvedores a entender rapidamente o que mudou e por quê.
