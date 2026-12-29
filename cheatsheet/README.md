# Lista de comandos

Nos comandos desta página, troque `index.html` pelo nome do seu arquivo, `feature/login` pelo nome da sua branch, `a1b2c3d` pelo código do seu commit e o endereço pelo do seu projeto.

Não conhece uma palavra? Consulte as [palavras do Git](../getting-started/glossario.md).

Referência rápida: encontre o que você quer fazer e copie o comando.

## Começar

| Quero... | Comando |
| --- | --- |
| Iniciar um repositório | `git init` |
| Copiar um repositório remoto | `git clone https://github.com/usuario/projeto.git` |

## Salvar e enviar

| Quero... | Comando |
| --- | --- |
| Ver o que mudou | `git status` |
| Escolher um arquivo para a próxima versão | `git add index.html` |
| Salvar uma versão (commit) | `git commit -m "mensagem"` |
| Corrigir o último commit, ainda não enviado | `git commit --amend` |
| Enviar uma branch pela primeira vez | `git push -u origin feature/login` |
| Enviar novos commits | `git push` |

## Atualizar

| Quero... | Comando |
| --- | --- |
| Ver se há novidades, sem mexer nos meus arquivos | `git fetch` |
| Trazer as novidades e juntar com o meu trabalho | `git pull` |

## Branches

| Quero... | Comando |
| --- | --- |
| Listar as branches locais | `git branch` |
| Trocar de branch | `git switch feature/login` |
| Criar uma branch e entrar nela | `git switch -c feature/login` |
| Juntar outra branch na atual | `git merge feature/login` |
| Refazer meus commits em cima da main | `git rebase main` |
| Apagar uma branch já integrada | `git branch -d feature/login` |

## Investigar

| Quero... | Comando |
| --- | --- |
| Ver o histórico resumido | `git log --oneline --graph` |
| Ver o que mudou e ainda não escolhi com `git add` | `git diff` |
| Conferir o que vai entrar no próximo commit | `git diff --staged` |
| Encontrar commits perdidos | `git reflog` |

## Desfazer

| Quero... | Comando |
| --- | --- |
| Descartar alterações em um arquivo (não dá para recuperar) | `git restore index.html` |
| Desfazer o `git add` de um arquivo | `git restore --staged index.html` |
| Guardar alterações para depois | `git stash` |
| Recuperar as alterações guardadas | `git stash pop` |
| Desfazer o último commit, mantendo as alterações | `git reset --soft HEAD~1` |
| Desfazer um commit já enviado | `git revert a1b2c3d` |
