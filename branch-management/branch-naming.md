# Como escolher um bom nome?

Um bom nome diz, em poucas palavras, o que está sendo feito ali. O começo mostra o tipo de trabalho:

| Começo | Para que serve | Exemplo |
| --- | --- | --- |
| `feature/` | Algo novo | `feature/tela-de-login` |
| `fix/` | Corrigir um erro | `fix/botao-nao-abre` |
| `docs/` | Textos e documentação | `docs/como-instalar` |
| `chore/` | Pequenas tarefas de manutenção | `chore/atualiza-versoes` |

Esses começos são um costume, não uma regra do Git. Se a sua equipe usa outro padrão, siga o dela.

---

## O que evitar

- **Espaços:** o Git não aceita. Use hífen: `tela-de-login`.
- **Acentos:** funcionam, mas podem dar problema em outros computadores. Prefira `botao` a `botão`.
- **Nomes vagos:** `teste`, `ajustes` e `nova` não dizem nada daqui a um mês.

---

## Exemplo

```bash
git switch -c feature/tela-de-login
```

Já criou com o nome errado? Veja [como mudar o nome](rename-branch.md).
