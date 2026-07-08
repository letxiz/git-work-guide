# Authentication Errors

## O que é?

Esse tipo de problema acontece quando o Git não consegue autenticar no repositório remoto.

---

## Sintaxe

```bash
git push origin main
```

---

## Exemplo

```bash
git push origin main
```

Saída:

```text
remote: Repository not found.
fatal: Authentication failed
```

---

## Quando usar?

- Quando o push ou pull falha por autenticação.
- Quando as credenciais do GitHub, GitLab ou Bitbucket estão incorretas.
- Quando o token ou senha expirou.

---

## Como resolver?

1. Verifique se o usuário e o repositório estão corretos.
2. Atualize as credenciais armazenadas pelo Git.
3. Se estiver usando SSH, confirme se a chave está cadastrada corretamente.
4. Tente novamente o comando de push ou pull.

---

## Dica

Em muitos casos, trocar as credenciais ou atualizar o token resolve o problema rapidamente.
