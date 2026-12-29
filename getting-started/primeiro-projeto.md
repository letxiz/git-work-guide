# Seu primeiro projeto

Aqui você cria uma pasta, salva duas versões dela e envia tudo para o GitHub. Faça um passo por vez e compare com o que aparece na sua tela.

## Antes de começar

- [Instale o Git](installation.md).
- [Diga ao Git quem é você](git-config.md).
- Crie uma conta gratuita em [github.com](https://github.com).

No Windows, abra o programa **Git Bash**, que vem junto com o Git. No macOS e no Linux, abra o **Terminal**. Digite um comando, aperte **Enter** e espere terminar antes de digitar o próximo.

---

## 1. Crie a pasta do projeto

```bash
mkdir minhas-receitas
cd minhas-receitas
```

O primeiro comando cria a pasta. O segundo entra nela. Nenhum dos dois mostra mensagem quando dá certo.

---

## 2. Peça ao Git para cuidar da pasta

```bash
git init -b main
```

Deve aparecer algo assim:

```text
Initialized empty Git repository in .../minhas-receitas/.git/
```

O `-b main` dá o nome `main` ao caminho principal do projeto.

---

## 3. Crie um arquivo

```bash
echo "3 ovos" > bolo.txt
```

Esse comando cria o arquivo `bolo.txt` com o texto "3 ovos". Agora pergunte ao Git o que ele está vendo:

```bash
git status
```

O nome `bolo.txt` aparece embaixo de `Untracked files`. Quer dizer: "vi um arquivo novo, mas ainda não estou cuidando dele".

---

## 4. Salve a primeira versão

Primeiro escolha o arquivo. Depois salve a versão com uma mensagem:

```bash
git add bolo.txt
git commit -m "Cria a receita do bolo"
```

Deve aparecer algo assim:

```text
[main (root-commit) a1b2c3d] Cria a receita do bolo
 1 file changed, 1 insertion(+)
 create mode 100644 bolo.txt
```

O `a1b2c3d` é o código da versão. O seu será diferente.

> Apareceu um aviso com `LF will be replaced by CRLF`? É normal no Windows. Pode continuar.

---

## 5. Mude o arquivo e salve de novo

```bash
echo "2 xícaras de farinha" >> bolo.txt
git diff
```

O `git diff` mostra o que mudou. A linha nova aparece com um `+` na frente. Se a tela ficar presa, aperte a tecla **q** para sair.

Salve a segunda versão:

```bash
git add bolo.txt
git commit -m "Acrescenta a farinha"
```

Veja as duas versões guardadas:

```bash
git log --oneline
```

```text
d4e5f6a (HEAD -> main) Acrescenta a farinha
a1b2c3d Cria a receita do bolo
```

A mais nova fica em cima. Até aqui, tudo está só no seu computador.

---

## 6. Crie o lugar do projeto no GitHub

1. Entre no GitHub e abra [github.com/new](https://github.com/new).
2. Em **Repository name**, escreva `minhas-receitas`.
3. Escolha **Public**, para todos verem, ou **Private**, para só você ver.
4. Não marque a opção de criar um README. O projeto precisa começar vazio.
5. Clique em **Create repository**.

---

## 7. Envie o projeto

Troque `seu-usuario` pelo seu nome de usuário do GitHub:

```bash
git remote add origin https://github.com/seu-usuario/minhas-receitas.git
git push -u origin main
```

O primeiro comando diz ao Git onde fica o projeto na internet. O segundo envia as versões.

No Windows, na primeira vez, abre uma janela pedindo para entrar no GitHub. Escolha entrar pelo navegador e autorize. No macOS ou no Linux, se o terminal pedir uma senha, a senha da sua conta não funciona: siga [Conectar com chave SSH](ssh.md).

Quando der certo, o final da mensagem fica assim:

```text
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

Atualize a página do GitHub. O `bolo.txt` está lá.

---

## E da próxima vez?

Sempre que mudar alguma coisa, repita só estes três comandos:

```bash
git add bolo.txt
git commit -m "Explica o que mudou"
git push
```

---

## Se algo der errado

| O que apareceu | O que fazer |
| --- | --- |
| `Author identity unknown` | Faça a [configuração inicial](git-config.md) e repita o `git commit`. |
| `not a git repository` | Você está fora da pasta. Digite `cd minhas-receitas`. |
| `remote origin already exists` | O endereço já foi cadastrado. Para trocar, use `git remote set-url origin` seguido do endereço certo. |
| `Repository not found` | Confira o endereço e o nome de usuário com `git remote -v`. |
| `src refspec main does not match any` | Ainda não existe um commit. Volte ao passo 4. |

Outra mensagem? Procure em [Erros comuns](../troubleshooting/common-errors.md).

## Próximo passo

Aprenda a testar uma ideia sem mexer no que já funciona: [crie uma branch](../branch-management/create-branch.md).
