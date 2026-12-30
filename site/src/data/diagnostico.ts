import type { Passo, Pergunta, Risco, Solucao } from '@/lib/tipos'

// Escrito para quem está começando: a situação vem antes do termo técnico.
const p = (
  titulo: string,
  opcoes: [texto: string, dica: string, vai: string][],
  ajuda?: string
): Pergunta => ({
  tipo: 'pergunta',
  titulo,
  ajuda,
  opcoes: opcoes.map(([texto, dica, vai]) => ({ texto, dica, vai }))
})

type LinhaDeComando = [cmd: string, faz: string]

const r = (
  titulo: string,
  risco: Risco,
  texto: string,
  comandos: LinhaDeComando[],
  link: string
): Solucao => ({
  tipo: 'solucao',
  titulo,
  risco,
  texto,
  comandos: comandos.map(([cmd, faz]) => ({ cmd, faz })),
  link
})

const verStatus =
  'Digite git status no terminal. Se o arquivo aparece em “Changes not staged”, você só editou. Em “Changes to be committed”, já usou git add. Se aparece “Your branch is ahead”, há commits que ainda não foram enviados.'
const verBranches =
  'Digite git branch no terminal. Ele lista as branches do seu computador e marca com * a que você está usando.'

const ver: LinhaDeComando = ['git log --oneline -5', 'Mostra os últimos 5 commits, com o código de cada um.']
const enviar: LinhaDeComando = ['git push', 'Envia o resultado para o GitHub.']
const status: LinhaDeComando = ['git status', 'Mostra quais arquivos estão com conflito.']

export const passos: Record<string, Passo> = {
  inicio: p('O que aconteceu?', [
    [
      'Quero voltar atrás em algo que fiz',
      'Mudei um arquivo ou salvei uma versão e me arrependi',
      'desfazer'
    ],
    [
      'Trabalhei no lugar errado',
      'Era para estar em outra branch, a linha de trabalho separada do projeto',
      'errada'
    ],
    ['O Git deu erro ao enviar ou receber', 'Apareceu uma mensagem depois de git push ou git pull', 'push'],
    ['O Git diz que há um conflito', 'Apareceu a palavra CONFLICT no terminal', 'conflito'],
    ['Meu trabalho sumiu', 'Não encontro uma versão salva ou uma branch', 'perdi']
  ]),

  desfazer: p(
    'Até onde você tinha chegado?',
    [
      ['Só mudei o arquivo', 'Ainda não usei nenhum comando do Git', 'r-restore'],
      ['Já usei git add', 'O arquivo está separado para ser salvo', 'r-staged'],
      ['Já usei git commit', 'Salvei uma versão, mas ela só existe no meu computador', 'commit-local'],
      ['Já usei git push', 'A versão já está no GitHub', 'r-revert'],
      ['Juntei duas branches', 'Usei git merge e quero desfazer', 'merge']
    ],
    verStatus
  ),
  'commit-local': p('O que você quer fazer com a última versão salva?', [
    ['Só corrigir', 'Escrevi a mensagem errada ou esqueci um arquivo', 'r-amend'],
    ['Desfazer, sem perder o que escrevi', 'Quero arrumar os arquivos e salvar de novo', 'r-soft']
  ]),
  merge: p(
    'A junção das branches terminou?',
    [
      ['Não, parou no meio', 'O Git pediu para resolver conflitos', 'r-abort'],
      ['Sim, mas ainda não enviei', 'Está só no meu computador', 'r-orig'],
      ['Sim, e já enviei para o GitHub', 'Já usei git push', 'r-revert-merge']
    ],
    'Digite git status. Se aparecer “You have unmerged paths” ou “still merging”, a junção ainda não terminou.'
  ),
  errada: p(
    'Você já salvou o trabalho com git commit?',
    [
      ['Não', 'Só mudei os arquivos', 'r-switch'],
      ['Sim, mas não enviei', 'Está só no meu computador', 'errada-commit'],
      ['Sim, e já enviei para o GitHub', 'Já usei git push', 'r-errada-push']
    ],
    verStatus
  ),
  'errada-commit': p(
    'A branch certa já existe?',
    [
      ['Sim', 'Ela já foi criada antes', 'r-cherry'],
      ['Não', 'Ainda preciso criar', 'r-branch-nova']
    ],
    verBranches
  ),
  push: p('Qual destas frases aparece na mensagem?', [
    ['has no upstream branch', 'O GitHub ainda não conhece a sua branch', 'r-upstream'],
    ['rejected', 'Há novidades no GitHub que você ainda não tem', 'r-rejeitado'],
    ['divergent branches', 'Você e o GitHub têm versões diferentes', 'r-rejeitado'],
    ['Authentication failed ou Permission denied', 'O GitHub não reconheceu você', 'r-auth']
  ]),
  conflito: p(
    'Qual comando você usou antes do conflito?',
    [
      ['git merge ou git pull', 'Estava juntando versões', 'r-conf-merge'],
      ['git rebase', 'Estava reaplicando meus commits sobre outra branch', 'r-conf-rebase'],
      ['git stash pop', 'Estava recuperando mudanças guardadas', 'r-conf-stash']
    ],
    'Digite git status. Ele diz se há um merge ou um rebase em andamento.'
  ),
  perdi: p('O que você não encontra?', [
    ['Uma versão que salvei', 'Fiz git commit, mas ele não aparece mais', 'r-commit'],
    ['Uma branch', 'Ela foi apagada', 'r-branch'],
    [
      'Nada sumiu, mas aparece “HEAD detached”',
      'O Git está em uma versão antiga, fora de qualquer branch',
      'r-detached'
    ]
  ]),

  'r-restore': r(
    'Volte o arquivo para como estava',
    'perigo',
    'O que você escreveu no arquivo e ainda não salvou no Git será perdido. Na dúvida, faça uma cópia do arquivo antes.',
    [['git restore <arquivo>', 'Descarta as mudanças desse arquivo.']],
    '/guia/undo-changes/git-restore'
  ),
  'r-staged': r(
    'Tire o arquivo da próxima versão',
    'seguro',
    'Isso só desfaz o git add. O que você escreveu continua no arquivo.',
    [['git restore --staged <arquivo>', 'Tira o arquivo da lista do próximo commit.']],
    '/guia/undo-changes/git-restore'
  ),
  'r-amend': r(
    'Corrija a última versão salva',
    'atencao',
    'Faça isso só se ainda não enviou para o GitHub.',
    [
      ['git add <arquivo>', 'Inclui o arquivo esquecido. Se só quer mudar a mensagem, pule este passo.'],
      ['git commit --amend -m "nova mensagem"', 'Troca o último commit por um corrigido.']
    ],
    '/guia/commits/amend'
  ),
  'r-soft': r(
    'Desfaça o último commit',
    'atencao',
    'Seus arquivos continuam como estão. Só a versão salva é desfeita.',
    [['git reset --soft HEAD~1', 'Volta um commit. HEAD~1 quer dizer “um antes do atual”.']],
    '/guia/undo-changes/git-reset'
  ),
  'r-revert': r(
    'Crie uma versão que desfaz a outra',
    'seguro',
    'Como outras pessoas já podem ter recebido a versão, não a apague. Crie uma nova que faz o contrário.',
    [ver, ['git revert --no-edit <commit>', 'Cria um commit que desfaz o que você escolheu.'], enviar],
    '/guia/undo-changes/git-revert'
  ),
  'r-abort': r(
    'Cancele a junção',
    'atencao',
    'Tudo volta a ser como antes do git merge. Se você já resolveu algum conflito, essa parte será perdida.',
    [['git merge --abort', 'Cancela a junção que está no meio.']],
    '/guia/troubleshooting/undo-merge'
  ),
  'r-orig': r(
    'Volte para antes da junção',
    'atencao',
    'ORIG_HEAD é como o Git chama o ponto em que você estava antes. Confira se é o ponto certo antes de voltar.',
    [
      ['git log --oneline -1 ORIG_HEAD', 'Mostra para qual versão você vai voltar.'],
      ['git reset --merge ORIG_HEAD', 'Volta para ela. Só execute se a versão acima for a certa.']
    ],
    '/guia/troubleshooting/undo-merge'
  ),
  'r-revert-merge': r(
    'Crie uma versão que desfaz a junção',
    'seguro',
    'O histórico continua igual para quem já recebeu a junção.',
    [
      ['git log --oneline --merges -5', 'Mostra as últimas junções, com o código de cada uma.'],
      ['git revert --no-edit -m 1 <commit-do-merge>', 'Desfaz a junção e mantém a branch que a recebeu.'],
      enviar
    ],
    '/guia/troubleshooting/undo-merge'
  ),
  'r-switch': r(
    'Leve suas mudanças para a branch certa',
    'seguro',
    'Pense em guardar tudo em uma gaveta, ir para outra sala e abrir a gaveta lá.',
    [
      ['git stash push -u', 'Guarda suas mudanças.'],
      ['git switch <branch-correta>', 'Vai para a branch certa.'],
      ['git stash pop', 'Traz as mudanças de volta.']
    ],
    '/guia/troubleshooting/wrong-branch'
  ),
  'r-cherry': r(
    'Copie o commit para a branch certa',
    'atencao',
    'Estes passos servem para um único commit, o último que você fez.',
    [
      ['git log --oneline -3', 'Mostra os últimos commits. Copie o código do seu.'],
      ['git switch <branch-correta>', 'Vai para a branch certa.'],
      ['git cherry-pick <commit>', 'Copia o commit para ela. Se der erro, pare aqui.'],
      ['git switch <branch-errada>', 'Volta para a branch errada.'],
      ['git reset --keep HEAD~1', 'Tira o commit dela.']
    ],
    '/guia/troubleshooting/wrong-branch'
  ),
  'r-branch-nova': r(
    'Crie a branch certa com o seu commit',
    'atencao',
    'Comece na branch errada. Estes passos servem para um único commit, o último que você fez.',
    [
      ['git branch <branch-nova>', 'Cria a nova branch, já com o seu commit.'],
      ['git reset --keep HEAD~1', 'Tira o commit da branch errada.'],
      ['git switch <branch-nova>', 'Vai para a nova branch.']
    ],
    '/guia/troubleshooting/wrong-branch'
  ),
  'r-errada-push': r(
    'Copie o commit e desfaça na branch errada',
    'seguro',
    'O commit já está no GitHub, então ele não será apagado. Você vai criar outro que o desfaz.',
    [
      ['git log --oneline -3', 'Mostra os últimos commits. Copie o código do seu.'],
      ['git switch <branch-correta>', 'Vai para a branch certa.'],
      ['git cherry-pick <commit>', 'Copia o commit para ela. Se der erro, pare aqui.'],
      ['git switch <branch-errada>', 'Volta para a branch errada.'],
      ['git revert --no-edit <commit>', 'Cria um commit que desfaz o seu.'],
      ['git push', 'Envia a correção da branch errada.']
    ],
    '/guia/troubleshooting/wrong-branch'
  ),
  'r-upstream': r(
    'Apresente a sua branch ao GitHub',
    'seguro',
    'Isso só é preciso no primeiro envio de cada branch. Depois, basta usar git push.',
    [['git push -u origin <branch>', 'Envia a branch e liga a do seu computador à do GitHub.']],
    '/guia/daily-commands/git-push'
  ),
  'r-rejeitado': r(
    'Receba as novidades e envie de novo',
    'seguro',
    'Alguém enviou mudanças antes de você. O Git quer que você as receba primeiro, para não passar por cima.',
    [
      [
        'git pull --no-rebase --no-edit',
        'Recebe as novidades e junta com o seu trabalho. Se aparecer CONFLICT, resolva antes de enviar.'
      ],
      enviar
    ],
    '/guia/daily-commands/git-pull'
  ),
  'r-auth': r(
    'Descubra como você se conecta ao GitHub',
    'seguro',
    'O endereço mostra o tipo de conexão. Se começar com https, você precisa de login pelo navegador ou de um token. Se começar com git@, precisa de uma chave SSH.',
    [['git remote -v', 'Mostra o endereço do projeto no GitHub.']],
    '/guia/troubleshooting/authentication-errors'
  ),
  'r-conf-merge': r(
    'Escolha o que fica no arquivo',
    'seguro',
    'Duas versões mudaram o mesmo trecho, e o Git quer que você decida. Abra o arquivo, deixe o texto como deve ficar e apague as linhas com <<<<<<<, ======= e >>>>>>>.',
    [
      status,
      ['git add <arquivo>', 'Depois de arrumar o arquivo, avisa que ele está resolvido.'],
      ['git commit --no-edit', 'Termina a junção.']
    ],
    '/guia/troubleshooting/merge-conflicts'
  ),
  'r-conf-rebase': r(
    'Escolha o que fica e continue',
    'atencao',
    'Abra o arquivo, deixe o texto como deve ficar e apague as linhas com <<<<<<<, ======= e >>>>>>>. Pode acontecer mais de uma vez. Para desistir, use git rebase --abort.',
    [
      status,
      ['git add <arquivo>', 'Depois de arrumar o arquivo, avisa que ele está resolvido.'],
      ['git rebase --continue', 'Segue para o próximo commit. Se abrir um editor, salve e feche.']
    ],
    '/guia/troubleshooting/merge-conflicts'
  ),
  'r-conf-stash': r(
    'Escolha o que fica no arquivo',
    'seguro',
    'Abra o arquivo, deixe o texto como deve ficar e apague as linhas com <<<<<<<, ======= e >>>>>>>. O Git ainda mantém uma cópia do que você guardou.',
    [
      status,
      ['git add <arquivo>', 'Depois de arrumar o arquivo, avisa que ele está resolvido.'],
      ['git stash list', 'Mostra as mudanças que continuam guardadas.']
    ],
    '/guia/troubleshooting/stash-conflicts'
  ),
  'r-commit': r(
    'Procure no diário do Git',
    'seguro',
    'O Git anota por onde você passou neste computador. Dá para achar a versão ali e voltar a ela.',
    [
      ['git reflog', 'Mostra esse diário. Copie o código da versão que você procura.'],
      ['git switch -c recuperada <commit>', 'Cria uma branch chamada “recuperada” com ela.']
    ],
    '/guia/troubleshooting/recover-commit'
  ),
  'r-branch': r(
    'Recrie a branch',
    'seguro',
    'Apagar a branch não apaga os commits na hora. O Git anota por onde você passou, e dá para achar o último commit dela.',
    [
      ['git reflog', 'Mostra essas anotações. Copie o código do último commit da branch.'],
      ['git switch -c <branch> <commit>', 'Cria a branch de novo a partir dele.']
    ],
    '/guia/troubleshooting/recover-branch'
  ),
  'r-detached': r(
    'Crie uma branch para não perder nada',
    'seguro',
    'Se você só estava olhando uma versão antiga e não mudou nada, basta usar git switch main para voltar.',
    [['git switch -c <branch-nova>', 'Cria uma branch com o que você fez aqui.']],
    '/guia/troubleshooting/detached-head'
  )
}

export function buscarPasso(id: string): Passo {
  const passo = passos[id]
  if (!passo) throw new Error(`Passo desconhecido: ${id}`)
  return passo
}
