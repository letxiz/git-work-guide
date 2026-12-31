import type { Comando, Risco } from '@/lib/tipos'

type Linha = [quero: string, faz: string, comando: string, risco: Risco, link: string, termos: string]

const lista: Record<string, Linha[]> = {
  'Salvar e enviar': [
    [
      'Ver o que mudou',
      'Mostra os arquivos que você alterou e em que passo cada um está.',
      'git status',
      'seguro',
      '/guia/daily-commands/git-status',
      'estado situação'
    ],
    [
      'Escolher o que vou salvar',
      'Coloca o arquivo na próxima versão, mas ainda não salva.',
      'git add <arquivo>',
      'seguro',
      '/guia/daily-commands/git-add',
      'adicionar preparar staging'
    ],
    [
      'Salvar uma versão',
      'Guarda no seu computador o que você escolheu com git add.',
      'git commit -m "mensagem"',
      'seguro',
      '/guia/daily-commands/git-commit',
      'criar gravar guardar'
    ],
    [
      'Enviar para o GitHub pela primeira vez',
      'Use no primeiro envio de cada branch.',
      'git push -u origin <branch>',
      'seguro',
      '/guia/daily-commands/git-push',
      'subir publicar upstream'
    ],
    [
      'Enviar as novas versões',
      'Manda para o GitHub os commits que só existem no seu computador.',
      'git push',
      'seguro',
      '/guia/daily-commands/git-push',
      'subir publicar'
    ]
  ],
  'Começar um projeto': [
    [
      'Usar o Git em uma pasta minha',
      'Faz o Git começar a acompanhar a pasta em que você está.',
      'git init',
      'seguro',
      '/guia/daily-commands/git-init',
      'iniciar criar repositório novo'
    ],
    [
      'Baixar um projeto do GitHub',
      'Copia o projeto inteiro para o seu computador.',
      'git clone <url>',
      'seguro',
      '/guia/daily-commands/git-clone',
      'clonar copiar repositório'
    ]
  ],
  'Receber novidades': [
    [
      'Trazer as mudanças do GitHub',
      'Baixa o que há de novo e junta com o seu trabalho.',
      'git pull',
      'seguro',
      '/guia/daily-commands/git-pull',
      'atualizar baixar puxar'
    ],
    [
      'Só ver se há novidades',
      'Baixa as informações, mas não mexe nos seus arquivos.',
      'git fetch',
      'seguro',
      '/guia/daily-commands/git-fetch',
      'atualizar buscar'
    ]
  ],
  Branches: [
    [
      'Ver em qual branch estou',
      'Lista as branches do seu computador. A atual tem um *.',
      'git branch',
      'seguro',
      '/guia/branch-management/list-branches',
      'listar'
    ],
    [
      'Criar uma branch',
      'Cria um caminho de trabalho separado e já entra nele.',
      'git switch -c <branch>',
      'seguro',
      '/guia/branch-management/create-branch',
      'nova checkout'
    ],
    [
      'Ir para outra branch',
      'Troca os arquivos da pasta pelos da outra branch.',
      'git switch <branch>',
      'seguro',
      '/guia/branch-management/switch-branch',
      'trocar mudar checkout'
    ],
    [
      'Juntar outra branch na minha',
      'Traz para a branch atual o trabalho feito na outra.',
      'git merge <branch>',
      'seguro',
      '/guia/branch-management/merge',
      'unir mesclar integrar'
    ],
    [
      'Apagar uma branch que já terminou',
      'O Git avisa se ela ainda tiver trabalho que não foi juntado.',
      'git branch -d <branch>',
      'seguro',
      '/guia/branch-management/delete-branch',
      'excluir remover deletar'
    ],
    [
      'Colocar meus commits depois dos da main',
      'Refaz os seus commits em cima da main. Evite se outra pessoa usa a mesma branch.',
      'git rebase main',
      'atencao',
      '/guia/branch-management/rebase',
      'reaplicar atualizar linear'
    ]
  ],
  'Consultar o histórico': [
    [
      'Ver as versões salvas',
      'Mostra um commit por linha, com o código e a mensagem.',
      'git log --oneline --graph',
      'seguro',
      '/guia/history/git-log',
      'commits lista'
    ],
    [
      'Ver o que escrevi e ainda não escolhi',
      'Mostra linha por linha o que mudou desde o último git add.',
      'git diff',
      'seguro',
      '/guia/history/git-diff',
      'diferença comparar alterações'
    ],
    [
      'Conferir o que vou salvar',
      'Mostra o que vai entrar no próximo commit.',
      'git diff --staged',
      'seguro',
      '/guia/history/git-diff',
      'diferença comparar staging'
    ],
    [
      'Descobrir quem mudou cada linha',
      'Mostra o autor e o commit de cada linha do arquivo.',
      'git blame <arquivo>',
      'seguro',
      '/guia/history/git-blame',
      'autor culpa'
    ],
    [
      'Achar uma versão que sumiu',
      'Mostra por onde você passou neste computador.',
      'git reflog',
      'seguro',
      '/guia/history/git-reflog',
      'perdido recuperar commit'
    ]
  ],
  Desfazer: [
    [
      'Desfazer o git add',
      'O arquivo sai da próxima versão. O que você escreveu continua nele.',
      'git restore --staged <arquivo>',
      'seguro',
      '/guia/undo-changes/git-restore',
      'tirar remover staging'
    ],
    [
      'Tirar um arquivo do Git',
      'O Git para de acompanhar o arquivo, mas ele continua no seu computador.',
      'git rm --cached <arquivo>',
      'atencao',
      '/guia/getting-started/gitignore',
      'apagar ignorar senha rastrear'
    ],
    [
      'Guardar minhas mudanças para depois',
      'Tira as mudanças da frente sem criar uma versão. Arquivos novos ficam de fora.',
      'git stash',
      'seguro',
      '/guia/undo-changes/git-stash',
      'esconder gaveta temporário'
    ],
    [
      'Pegar de volta o que guardei',
      'Traz as mudanças guardadas para a pasta.',
      'git stash pop',
      'seguro',
      '/guia/undo-changes/git-stash',
      'recuperar gaveta'
    ],
    [
      'Corrigir a última versão',
      'Troca o último commit por um corrigido. Use só antes de enviar.',
      'git commit --amend',
      'atencao',
      '/guia/commits/amend',
      'mensagem errada esqueci arquivo'
    ],
    [
      'Desfazer o último commit',
      'A versão é desfeita, mas o que você escreveu continua. Use só antes de enviar.',
      'git reset --soft HEAD~1',
      'atencao',
      '/guia/undo-changes/git-reset',
      'voltar atrás versão'
    ],
    [
      'Desfazer algo que já enviei',
      'Cria uma nova versão que faz o contrário da antiga.',
      'git revert <commit>',
      'seguro',
      '/guia/undo-changes/git-revert',
      'reverter push voltar atrás'
    ],
    [
      'Jogar fora o que mudei em um arquivo',
      'O que você escreveu e não salvou no Git é perdido.',
      'git restore <arquivo>',
      'perigo',
      '/guia/undo-changes/git-restore',
      'descartar alterações voltar atrás'
    ],
    [
      'Jogar fora o último commit e as mudanças',
      'Apaga também o que você escreveu e ainda não salvou no Git.',
      'git reset --hard HEAD~1',
      'perigo',
      '/guia/undo-changes/git-reset',
      'descartar apagar voltar atrás'
    ]
  ]
}

export const comandos: Comando[] = Object.entries(lista).flatMap(([grupo, itens]) =>
  itens.map(([quero, faz, comando, risco, link, termos]) => ({
    grupo,
    quero,
    faz,
    comando,
    risco,
    link,
    termos
  }))
)
