# Contribuir com um fork

## O que é?

Um fork é uma cópia de um repositório na sua conta do GitHub. Use para contribuir com projetos nos quais você não tem permissão de escrita.

- `origin`: o seu fork, para onde você envia as alterações.
- `upstream`: o repositório original, de onde você busca as atualizações.

---

## Passo a passo

### 1. Crie e clone o fork

Na página do projeto, clique em **Fork**. Depois, clone a sua cópia:

```bash
git clone https://github.com/seu-usuario/projeto.git
cd projeto
```

### 2. Conecte o repositório original

```bash
git remote add upstream https://github.com/dono-original/projeto.git
git remote -v
```

### 3. Crie uma branch a partir da versão mais recente

```bash
git fetch upstream
git switch -c fix/corrige-link --no-track upstream/main
```

O `--no-track` evita associar a sua branch à `main` do projeto original.

### 4. Envie para o seu fork

Depois de fazer os commits:

```bash
git push -u origin fix/corrige-link
```

### 5. Abra o pull request

No GitHub, confira se o destino é o repositório original e se a origem é a branch do seu fork. O restante do processo está em [Pull Requests](pull-requests.md).

---

## Como atualizar meu fork?

```bash
git switch main
git fetch upstream
git merge --ff-only upstream/main
git push origin main
```

O `--ff-only` interrompe a operação se a sua `main` tiver commits próprios. Para evitar isso, trabalhe sempre em outras branches.

---

## Dica

Antes de começar, leia o `CONTRIBUTING.md` do projeto, se houver, e confira o nome da branch principal. Nem todo projeto usa `main`.
