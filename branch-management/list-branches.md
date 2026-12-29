# Como ver todas as branches?

## No seu computador

```bash
git branch
```

```text
  feature/login
* main
```

O `*` marca a branch em que você está.

## No computador e no GitHub

```bash
git fetch
git branch -a
```

```text
  feature/login
* main
  remotes/origin/main
  remotes/origin/feature/cadastro
```

O `git fetch` busca as novidades antes. As linhas com `remotes/origin/` são as branches que estão no GitHub. Para entrar em uma delas, use só o final do nome:

```bash
git switch feature/cadastro
```

---

## A lista ocupou a tela toda

Use as setas para descer e aperte **q** para sair.

## Aparece uma branch que já foi apagada no GitHub

Peça para o Git limpar a lista:

```bash
git fetch --prune
```

Isso não apaga as branches do seu computador.

---

## Dica

`git branch -vv` mostra também o último commit de cada branch e se ela está ligada ao GitHub.
