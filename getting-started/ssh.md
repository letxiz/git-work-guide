# SSH

Como conectar ao GitHub usando SSH.

## Conteúdo

Verifique se você já possui uma chave em `~/.ssh` antes de criar outra. Ao criar uma chave, escolha outro nome se não quiser substituir uma chave existente.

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

Cadastre o conteúdo da chave **pública** (`id_ed25519.pub`) na sua conta do GitHub. Não compartilhe a chave privada (`id_ed25519`).

Testar conexão:

```bash
ssh -T git@github.com
```
