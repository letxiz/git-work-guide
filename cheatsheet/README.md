# Cheatsheet

Referência rápida: encontre o que você quer fazer e copie o comando.

## Começar

| Quero... | Comando |
| --- | --- |
| Iniciar um repositório | `git init` |
| Copiar um repositório remoto | `git clone <url>` |

## Salvar e enviar

| Quero... | Comando |
| --- | --- |
| Ver o que mudou | `git status` |
| Preparar um arquivo | `git add <arquivo>` |
| Criar um commit | `git commit -m "mensagem"` |
| Corrigir o último commit, ainda não enviado | `git commit --amend` |
| Enviar uma branch pela primeira vez | `git push -u origin <branch>` |
| Enviar novos commits | `git push` |

## Atualizar

| Quero... | Comando |
| --- | --- |
| Buscar novidades sem integrá-las | `git fetch` |
| Buscar e integrar novidades | `git pull` |

## Branches

| Quero... | Comando |
| --- | --- |
| Listar as branches locais | `git branch` |
| Trocar de branch | `git switch <branch>` |
| Criar uma branch e entrar nela | `git switch -c <branch>` |
| Integrar outra branch na atual | `git merge <branch>` |
| Reaplicar meus commits sobre a main | `git rebase main` |
| Apagar uma branch já integrada | `git branch -d <branch>` |

## Investigar

| Quero... | Comando |
| --- | --- |
| Ver o histórico resumido | `git log --oneline --graph` |
| Ver alterações fora do staging | `git diff` |
| Ver alterações no staging | `git diff --staged` |
| Encontrar commits perdidos | `git reflog` |

## Desfazer

| Quero... | Comando |
| --- | --- |
| Descartar alterações em um arquivo (não dá para recuperar) | `git restore <arquivo>` |
| Tirar um arquivo do staging | `git restore --staged <arquivo>` |
| Guardar alterações para depois | `git stash` |
| Recuperar as alterações guardadas | `git stash pop` |
| Desfazer o último commit, mantendo as alterações | `git reset --soft HEAD~1` |
| Desfazer um commit já enviado | `git revert <commit>` |
