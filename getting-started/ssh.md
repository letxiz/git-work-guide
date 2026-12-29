# Conectar com chave SSH

## O que é?

A chave SSH é um jeito de o GitHub reconhecer o seu computador sem pedir senha da conta. Ela tem duas partes:

- **pública**, que termina em `.pub`: você cadastra no GitHub.
- **privada**, sem `.pub`: fica só com você. Nunca envie para ninguém.

No Windows, você pode começar sem isso: o Git costuma abrir o navegador para você entrar no GitHub. Use a chave se preferir ou se esse login não funcionar.

No Windows, digite os comandos desta página no **Git Bash**.

---

## 1. Veja se já existe uma chave

```bash
ls ~/.ssh
```

Se aparecer `id_ed25519.pub`, você já tem uma chave. Pule para o passo 3. Se aparecer `No such file or directory`, continue.

## 2. Crie a chave

Troque pelo seu e-mail:

```bash
ssh-keygen -t ed25519 -C "email@email.com"
```

- Quando perguntar onde salvar, aperte **Enter**.
- Se perguntar `Overwrite (y/n)?`, responda `n`. Já existe uma chave, e trocar apagaria a antiga.
- Quando pedir uma `passphrase`, crie uma senha para proteger a chave ou aperte **Enter** para ficar sem. Nada aparece enquanto você digita, e isso é normal.

## 3. Copie a parte pública

```bash
cat ~/.ssh/id_ed25519.pub
```

Copie a linha inteira, que começa com `ssh-ed25519`.

## 4. Cadastre no GitHub

1. Abra [github.com/settings/keys](https://github.com/settings/keys).
2. Clique em **New SSH key**.
3. Dê um nome, como "Meu notebook", e cole a chave.
4. Clique em **Add SSH key**.

## 5. Teste

```bash
ssh -T git@github.com
```

Na primeira vez, ele pergunta se você confia no endereço. Compare o código mostrado com a [lista oficial do GitHub](https://docs.github.com/pt/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints) e digite `yes`. Deu certo se aparecer:

```text
Hi seu-usuario! You've successfully authenticated, but GitHub does not provide shell access.
```

---

## 6. Use a chave no seu projeto

O endereço do projeto precisa ser do tipo SSH. Dentro da pasta do projeto, troque os nomes pelos seus:

```bash
git remote set-url origin git@github.com:seu-usuario/minhas-receitas.git
```

---

## Ele pede a senha da chave toda hora

Isso acontece se você criou uma `passphrase`. Para digitar só uma vez enquanto o Git Bash estiver aberto:

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Deu `Permission denied (publickey)`? Veja [Erros de autenticação](../troubleshooting/authentication-errors.md).
