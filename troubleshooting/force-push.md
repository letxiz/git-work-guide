# Force Push

## O que é?

Um push forçado pode substituir o histórico de uma branch remota e remover commits da referência compartilhada.

---

## Sintaxe

```bash
git push --force-with-lease origin <branch>
```

---

## Exemplo

```bash
git push --force-with-lease origin feature/minha-branch
```

Saída:

```text
To github.com:usuario/projeto.git
 + 1a2b3c4...5d6e7f8 feature/minha-branch -> feature/minha-branch (forced update)
```

---

## Quando usar?

- Quando você precisa sobrescrever o remoto após um rebase ou reset.
- Em branches pessoais ou de uso controlado.

---

## Como resolver?

1. Certifique-se de que a alteração é realmente desejada.
2. Confira os commits remotos e combine a alteração com quem usa a branch.
3. Execute `git push --force-with-lease origin <branch>` com cuidado.
4. Confirme o estado do remoto.

---

## Dica

`--force-with-lease` reduz o risco de sobrescrever alterações inesperadas, mas ainda reescreve o histórico remoto. Evite pushes forçados em branches compartilhadas.
