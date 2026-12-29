# Repositório remoto

Nos comandos desta página, troque o endereço pelo do seu projeto.

## O que é?

O remoto é a cópia do projeto que está na internet. O Git guarda o endereço dela com um apelido, quase sempre `origin`.

Veja qual está cadastrado:

```bash
git remote -v
```

```text
origin  https://github.com/usuario/projeto.git (fetch)
origin  https://github.com/usuario/projeto.git (push)
```

As duas linhas são normais: uma é para receber e a outra é para enviar.

---

## Não apareceu nada

O projeto ainda não está ligado ao GitHub. A mensagem de erro costuma ser `'origin' does not appear to be a git repository`. Cadastre o endereço:

```bash
git remote add origin https://github.com/usuario/projeto.git
```

No GitHub, você encontra o endereço no botão **Code** da página do projeto.

---

## O endereço está errado

Isso causa `Repository not found`. Também acontece `remote origin already exists` se você tentar cadastrar outra vez. Troque o endereço:

```bash
git remote set-url origin https://github.com/usuario/projeto.git
```

---

## Confira

```bash
git fetch origin
```

Se terminar sem erro, a ligação está certa. Se o endereço está correto e ainda aparece `Repository not found`, sua conta pode não ter acesso: veja [Erros de autenticação](authentication-errors.md).
