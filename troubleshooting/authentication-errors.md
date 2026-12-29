# Erros de autenticação

Nos comandos desta página, troque o endereço pelo do seu projeto.

## O que é?

Esse problema acontece quando o servidor remoto não consegue confirmar sua identidade ou quando sua conta não tem acesso ao repositório.

---

## Comece por aqui

Descubra se o repositório usa HTTPS ou SSH:

```bash
git remote -v
```

- `https://github.com/...`: HTTPS.
- `git@github.com:...`: SSH.

---

## HTTPS: `Authentication failed`

O GitHub não aceita a senha da conta em operações Git por HTTPS. Entre pelo navegador, com um gerenciador de credenciais, ou use um token de acesso pessoal no lugar da senha.

1. Remova a credencial antiga:
   - **Windows:** abra o Gerenciador de Credenciais, entre em Credenciais do Windows e remova `git:https://github.com`.
   - **macOS:** abra o Acesso às Chaves, procure por `github.com` e remova a entrada.
   - **Linux:** depende do gerenciador usado. Confira com `git config --get-all credential.helper`.
2. Execute o `git push` novamente.
3. Faça login no navegador ou informe seu usuário e, no campo de senha, o token.

Se precisar de um token, crie-o no GitHub em **Settings → Developer settings → Personal access tokens**, com acesso ao repositório e permissão de escrita para fazer push.

Nunca coloque o token na URL do remoto nem em arquivos do projeto.

---

## SSH: `Permission denied (publickey)`

1. Teste a conexão:

```bash
ssh -T git@github.com
```

2. Veja se a chave está carregada:

```bash
ssh-add -l
```

3. Se não estiver, carregue ou crie uma chave e cadastre a parte pública no GitHub. Siga o guia de [Chaves SSH](../getting-started/ssh.md).

---

## `Repository not found`

O repositório pode não existir ou sua conta pode não ter acesso a ele. O GitHub mostra a mesma mensagem nos dois casos.

1. Confira a URL com `git remote -v`.
2. Corrija, se necessário, com `git remote set-url origin https://github.com/usuario/projeto.git`.
3. Confirme se você está usando a conta certa e se ela tem acesso ao repositório.

---

## Dica

O `user.name` e o `user.email` do Git identificam o autor dos commits. Alterá-los não resolve erros de autenticação.
