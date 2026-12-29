# Palavras do Git

Encontrou uma palavra que não conhece? Procure aqui.

## O básico

| Palavra | O que quer dizer |
| --- | --- |
| **Git** | Programa que guarda as versões do seu projeto no seu computador. |
| **GitHub** | Site que guarda uma cópia do projeto na internet e ajuda a trabalhar em equipe. |
| **Terminal** | Janela em que você digita os comandos. No VS Code, abra em **Terminal → Novo Terminal**. |
| **Repositório** | A pasta do projeto, junto com todas as versões guardadas pelo Git. |
| **Commit** | Uma versão salva do projeto, com uma mensagem que explica o que mudou. |
| **Hash** | O código que identifica um commit, como `a1b2c3d`. |

## Salvar e enviar

| Palavra | O que quer dizer |
| --- | --- |
| **Staging** | Área de preparo: a lista do que vai entrar no próximo commit. |
| **Remoto** | A cópia do projeto que está na internet, como no GitHub. |
| **origin** | O apelido que o Git dá ao remoto quando você clona um projeto. |
| **Push** | Enviar seus commits para o remoto. |
| **Pull** | Receber os commits do remoto e juntar com o seu trabalho. |
| **Fetch** | Receber as informações do remoto, sem mexer nos seus arquivos. |

## Trabalhar em paralelo

| Palavra | O que quer dizer |
| --- | --- |
| **Branch** | Um caminho de trabalho separado. Você testa uma ideia sem mexer no resto. |
| **main** | O nome mais comum da branch principal do projeto. |
| **HEAD** | O ponto do histórico em que você está agora. |
| **Merge** | Juntar o trabalho de uma branch em outra. |
| **Conflito** | Quando o Git não sabe juntar duas mudanças sozinho e pede que você escolha. |
| **Rebase** | Refazer seus commits em cima de outro ponto do histórico. |
| **Pull request** | Pedido, feito no GitHub, para juntar a sua branch ao projeto depois de uma revisão. |
| **Fork** | Uma cópia do projeto de outra pessoa na sua conta do GitHub. |

## Desfazer

| Palavra | O que quer dizer |
| --- | --- |
| **Restore** | Voltar um arquivo para como estava ou tirá-lo do staging. |
| **Revert** | Criar um commit que faz o contrário de outro. |
| **Reset** | Voltar a branch para um commit anterior. |
| **Stash** | Uma gaveta para guardar mudanças sem fazer commit. |
| **Reflog** | O diário do Git: por onde você passou neste computador. |

## Como ler um comando

Nos comandos deste guia, usamos nomes de exemplo. Troque `index.html` pelo nome do seu arquivo, `feature/login` pelo nome da sua branch e `a1b2c3d` pelo código do seu commit. Se o seu arquivo se chama `receita.txt`, digite:

```bash
git add receita.txt
```
