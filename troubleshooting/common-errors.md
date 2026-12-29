# Erros comuns

Procure abaixo um pedaço da mensagem que apareceu na sua tela. Se não souber por onde começar, digite `git status`: ele mostra onde você está e, muitas vezes, sugere o próximo comando.

## Ao começar

| Mensagem | O que quer dizer | O que fazer |
| --- | --- | --- |
| `not a git repository` | O terminal não está na pasta do projeto. | Entre nela com `cd nome-da-pasta`. Se o projeto é novo, use [git init](../daily-commands/git-init.md). |
| `Author identity unknown` | O Git não sabe quem é você. | Faça a [configuração inicial](../getting-started/git-config.md). |
| `is not a git command` | O comando foi digitado errado. | Confira as letras. O Git costuma sugerir o nome certo. |
| `pathspec ... did not match any files` | O Git não achou esse arquivo. | Confira o nome com `git status`. Se ele tem espaços, use aspas: `git add "meu arquivo.txt"`. |

## Ao salvar

| Mensagem | O que quer dizer | O que fazer |
| --- | --- | --- |
| `nothing to commit, working tree clean` | Não é erro. Tudo já está salvo. | Se você mudou algo, confira se salvou o arquivo no editor. |
| `no changes added to commit` | Você mudou arquivos, mas não escolheu nenhum. | Use [git add](../daily-commands/git-add.md) antes do `git commit`. |
| `LF will be replaced by CRLF` | Não é erro. É a diferença de quebra de linha entre sistemas. | Pode continuar. |
| `index.lock': File exists` | Outro comando do Git está aberto ou foi interrompido. | Feche outros programas que usam o Git e tente de novo. Veja [Erros de permissão](permissions-errors.md). |

## Ao enviar ou receber

| Mensagem | O que quer dizer | O que fazer |
| --- | --- | --- |
| `has no upstream branch` | É o primeiro envio desta branch. | Veja [Primeiro push de uma branch](../daily-commands/git-push.md#primeiro-push-de-uma-branch). |
| `[rejected]` | O GitHub tem versões que você ainda não tem. | Veja [Push rejeitado](rejected-push.md). |
| `Need to specify how to reconcile divergent branches` | Você e o GitHub têm versões diferentes. | Veja [Pull com branches divergentes](../daily-commands/git-pull.md#erro-comum-branches-divergentes). |
| `Authentication failed` ou `Permission denied (publickey)` | O GitHub não reconheceu você. | Veja [Erros de autenticação](authentication-errors.md). |
| `Repository not found` | O endereço está errado ou sua conta não tem acesso. | Veja [Repositório remoto](remote-repository.md). |

## Ao trocar ou juntar branches

| Mensagem | O que quer dizer | O que fazer |
| --- | --- | --- |
| `CONFLICT` | Duas pessoas mudaram o mesmo trecho. | Veja [Conflitos de merge](merge-conflicts.md). |
| `would be overwritten` | Você tem mudanças não salvas que seriam perdidas. | Faça um commit ou guarde com [git stash](../undo-changes/git-stash.md). |
| `HEAD detached` | Você está olhando uma versão antiga, fora de uma branch. | Veja [Detached HEAD](detached-head.md). |
| `invalid reference` | Não existe branch com esse nome aqui. | Veja os nomes com `git branch -a`. |

---

## A tela travou e não consigo digitar

- **Aparece `:` ou `(END)` no fim da tela:** o Git está mostrando um texto longo. Aperte **q** para sair.
- **Abriu um texto estranho, com `~` nas linhas:** é o editor Vim, pedindo uma mensagem. Aperte **Esc**, digite `:wq` e aperte **Enter** para aceitar o texto que já está lá.
- **Aparece só `>`:** faltou fechar as aspas. Aperte **Ctrl + C** e digite o comando de novo.
