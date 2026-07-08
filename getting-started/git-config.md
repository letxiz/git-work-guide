# Git Config

## Assunto

Provavelmente o arquivo mais importante da seção de configuração inicial.

## Conteúdo

```bash
git config --global user.name "Seu Nome"

git config --global user.email "email@email.com"
```

Ver configurações:

```bash
git config --list
```

Editar configurações:

```bash
git config --global --edit
```

Definir branch padrão:

```bash
git config --global init.defaultBranch main
```

Configurar editor:

```bash
git config --global core.editor "code --wait"
```
