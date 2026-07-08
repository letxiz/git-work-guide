# Remote Repository

## O que é?

Esta página ajuda a resolver problemas relacionados a repositórios remotos, como conexão, autenticação e sincronização.

---

## Sintaxe

```bash
git remote -v
```

---

## Exemplo

```bash
git remote -v
```

Saída:

```text
origin  https://github.com/usuario/projeto.git (fetch)
origin  https://github.com/usuario/projeto.git (push)
```

---

## Quando usar?

- Quando você precisa verificar os remotos configurados.
- Quando há problemas de push, pull ou clone.
- Quando o repositório remoto foi alterado.

---

## Como resolver?

1. Confira os remotos configurados com `git remote -v`.
2. Verifique se a URL está correta.
3. Se necessário, adicione ou troque o remoto com `git remote add` ou `git remote set-url`.
4. Teste novamente o fluxo com `git fetch` ou `git pull`.

---

## Dica

Manter o remoto configurado corretamente evita diversos problemas de sincronização.
