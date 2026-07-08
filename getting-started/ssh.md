# SSH

## Assunto

Como conectar ao GitHub usando SSH.

## Conteúdo

Criar chave:

```bash
ssh-keygen -t ed25519 -C "email@email.com"
```

Iniciar agente:

```bash
eval "$(ssh-agent -s)"
```

Adicionar chave:

```bash
ssh-add ~/.ssh/id_ed25519
```

Copiar chave pública:

```bash
cat ~/.ssh/id_ed25519.pub
```

Testar conexão:

```bash
ssh -T git@github.com
```
