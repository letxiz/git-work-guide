# Desfazer alterações

Escolha o comando de acordo com o que você precisa desfazer.

| Quero... | Comando | Detalhes |
| --- | --- | --- |
| Descartar alterações em um arquivo (não dá para recuperar) | `git restore <arquivo>` | [Git Restore](git-restore.md) |
| Tirar um arquivo do staging | `git restore --staged <arquivo>` | [Git Restore](git-restore.md) |
| Guardar alterações para depois | `git stash` | [Git Stash](git-stash.md) |
| Corrigir o último commit, ainda não enviado | `git commit --amend` | [Amend](../commits/amend.md) |
| Desfazer o último commit, mantendo as alterações | `git reset --soft HEAD~1` | [Git Reset](git-reset.md) |
| Desfazer um commit já enviado | `git revert <commit>` | [Git Revert](git-revert.md) |
| Cancelar ou desfazer um merge | Depende da situação | [Undo Merge](../troubleshooting/undo-merge.md) |
