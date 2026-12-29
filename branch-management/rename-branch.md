# Como renomear uma branch?

O comando `git branch -m` renomeia uma branch local.

## Branch local

Para renomear a branch atual:

```bash
git branch -m feature/nome-novo
```

Para renomear outra branch:

```bash
git branch -m feature/nome-antigo feature/nome-novo
```

## Branch que já está no remoto

O Git não renomeia a branch remota diretamente. Envie a branch com o novo nome e apague a antiga:

```bash
git branch -m feature/nome-antigo feature/nome-novo
git push -u origin feature/nome-novo
git push origin --delete feature/nome-antigo
```

Antes de apagar a branch antiga:

- Confirme que a nova aparece no remoto.
- Verifique se há um pull request aberto a partir dela, pois ele será fechado.
- Avise quem também usa a branch.

## Quando usar

- Para ajustar o nome de uma branch conforme o contexto do trabalho.
- Quando o nome atual ficou pouco claro ou desatualizado.

## Dica

Para renomear a branch padrão, como `main`, use as configurações do repositório no GitHub.
