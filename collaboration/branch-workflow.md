# Como a equipe trabalha com branches

Nos comandos desta página, troque `feature/login` pelo nome da sua branch e `index.html` pelo nome do seu arquivo.

## A ideia

A `main` guarda a versão que funciona. Ninguém mexe direto nela: cada tarefa ganha uma branch e só entra na `main` depois que alguém revisa.

---

## Do começo ao fim

### 1. Comece da versão mais nova

```bash
git switch main
git pull
git switch -c feature/login
```

### 2. Trabalhe e salve

Repita quantas vezes precisar:

```bash
git add index.html
git commit -m "Cria a tela de login"
```

### 3. Envie para o GitHub

Na primeira vez:

```bash
git push -u origin feature/login
```

Depois, só `git push`. Envie no fim do dia mesmo sem terminar: assim existe uma cópia fora do seu computador.

### 4. Peça para juntar

Abra um [pull request](pull-requests.md) e espere a revisão. Se pedirem mudanças, faça na mesma branch e envie de novo.

### 5. Recomece

Depois que o pull request for aceito:

```bash
git switch main
git pull
git branch -d feature/login
```

Se aparecer `is not fully merged`, veja [como apagar uma branch](../branch-management/delete-branch.md).

---

## Fiz o trabalho direto na main

Acontece. Se ainda não enviou, dá para levar o commit para outra branch: veja [Branch errada](../troubleshooting/wrong-branch.md).
