# Git Reset

Nos comandos desta página, troque `a1b2c3d` pelo código do seu commit.

## O que é?

O comando `git reset` volta a branch para uma versão anterior. Dependendo da opção, o que você escreveu é mantido ou apagado, então confira abaixo antes de usar.

---

## Para que serve?

- Remover commits recentes de forma local.
- Retirar arquivos do staging sem perder as alterações.
- Reorganizar o histórico antes de compartilhar o trabalho.

---

## Sintaxe

```bash
git reset --soft a1b2c3d
```

---

## Principais opções

```bash
git reset --soft HEAD~1
```

- Mantém as alterações no staging.

```bash
git reset --mixed HEAD~1
```

- Volta as alterações para a pasta de trabalho, removendo-as do staging.

```bash
git reset --hard HEAD~1
```

- Move a branch e descarta alterações rastreadas no índice e na pasta de trabalho, inclusive alterações não commitadas.

---

## Exemplos práticos de uso

### 1. Desfazer o último commit, mantendo as alterações

```bash
git reset --soft HEAD~1
```

### 2. Desfazer o último commit, mas manter as mudanças no workspace

```bash
git reset --mixed HEAD~1
```

### 3. Descartar o último commit e alterações locais rastreadas

```bash
git reset --hard HEAD~1
```

### 4. Remover um arquivo do staging sem apagar o conteúdo

```bash
git reset HEAD arquivo.txt
```

---

## Quando utilizar?

- Quando você quer corrigir um commit antes de enviá-lo para o repositório remoto.
- Quando precisa ajustar o staging antes de criar um novo commit.
- Quando está trabalhando localmente e ainda não compartilhou as mudanças.

---

## Cuidados e erros comuns

- `git reset --hard` é destrutivo e apaga alterações locais.
- Não use `reset` em commits já enviados para outros desenvolvedores sem combinar com a equipe.
- Em branches compartilhadas, o comando pode alterar o histórico e causar confusão para quem já fez checkout da branch.

---

## Diferença entre `git reset` e `git revert`

- `git reset` altera o histórico local e pode apagar commits.
- `git revert` cria um novo commit que desfaz as mudanças de forma segura.

Exemplo de fluxo profissional:

```bash
git log --oneline -5
```

```bash
git reset --soft HEAD~2
```

Depois você pode reorganizar os commits e criar um novo conjunto de alterações.
