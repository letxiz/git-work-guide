# Pull Requests

Nos comandos desta página, troque `index.html` pelo nome do seu arquivo.

## O que é?

Um pull request (PR) é um pedido para integrar as alterações de uma branch em outra. Ele permite revisar e discutir o código antes do merge.

---

## Passo a passo

### 1. Crie uma branch atualizada

```bash
git switch main
git pull origin main
git switch -c feature/login
```

### 2. Faça as alterações e o commit

```bash
git add index.html
git commit -m "feat(auth): adiciona login com Google"
```

### 3. Envie a branch

```bash
git push -u origin feature/login
```

### 4. Abra o PR no GitHub

1. Na página do repositório, clique em **Compare & pull request**. Se o botão não aparecer, abra **Pull requests → New pull request**.
2. Em **base**, escolha a branch que vai receber as alterações, como `main`.
3. Em **compare**, escolha a sua branch.
4. Preencha o título e a descrição e confira os arquivos alterados.
5. Clique em **Create pull request**. Se ainda não estiver pronto para revisão, crie um **draft**.

### 5. Responda à revisão

Faça as correções na mesma branch. O PR é atualizado a cada push:

```bash
git add index.html
git commit -m "fix(auth): trata login cancelado"
git push
```

### 6. Atualize a branch, se necessário

Se a `main` avançou ou o PR tem conflitos:

```bash
git fetch origin
git merge origin/main
git push
```

Consulte [Conflitos de merge](../troubleshooting/merge-conflicts.md) se houver conflitos.

### 7. Limpe depois do merge

```bash
git switch main
git pull origin main
git branch -d feature/login
```

Se o PR foi integrado com **squash** ou **rebase**, o Git pode dizer que a branch não foi integrada. Confirme no GitHub que o merge foi concluído e que não há commits novos na branch antes de usar `git branch -D feature/login`.

---

## Exemplo de descrição

```text
Título: feat(auth): adiciona login com Google

O que mudou
- Adiciona o botão "Entrar com Google"
- Trata o cancelamento do login

Por quê
- Reduz as etapas do cadastro

Como testar
1. Abra a página de login
2. Clique em "Entrar com Google"
3. Confirme que você volta para a página inicial
```

---

## Boas práticas

- Trate de um único assunto por PR.
- Revise suas próprias alterações antes de pedir revisão.
- Explique o motivo da mudança e como testá-la.
- Resolva os comentários antes do merge.

---

## Dica

Não tem permissão para enviar branches ao repositório? Veja [como contribuir com um fork](forks.md).
