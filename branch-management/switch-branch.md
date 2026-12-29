# Como trocar de branch?

Nos comandos desta página, troque `feature/login` pelo nome da sua branch.

## Passo a passo

### 1. Veja onde você está

```bash
git branch
```

```text
  feature/login
* main
```

O `*` marca a branch atual.

### 2. Troque

```bash
git switch feature/login
```

```text
Switched to branch 'feature/login'
```

Os arquivos da pasta mudam para ficar como estão nessa branch. Se um arquivo sumiu, ele não foi apagado: está na outra branch e volta quando você voltar.

---

## Apareceu `would be overwritten by checkout`

Você tem mudanças que ainda não salvou, e a troca passaria por cima delas. Faça um commit ou guarde por um tempo:

```bash
git stash push -u
git switch feature/login
```

Quando voltar para a branch de antes, traga tudo de volta com `git stash pop`.

## Apareceu `invalid reference`

Não existe branch com esse nome aqui. Se ela foi criada por outra pessoa, busque as novidades com `git fetch` e tente de novo. Se quer criar uma, use `git switch -c feature/login`.

---

## Dica

`git switch -` volta para a branch em que você estava antes.
