import {
  comecaCom,
  comNovidadeNoGitHub,
  digitar,
  ENDERECO,
  escrever,
  rodar,
  salvar,
  versoesNoRamo
} from './cenarios'
import {
  ancestrais,
  arvoreAtual,
  ignorado,
  repositorioVazio,
  situacao,
  type Repositorio
} from './repositorio'
import type { Contexto, Fase } from './tiposDaFase'

const CARDAPIO = 'cardapio.txt'
const PRECOS = 'precos.txt'
const SEGREDO = 'segredo.txt'
const PRATOS = 'Peixe grelhado: 300 reais'
const PRATOS_CERTOS = 'Peixe grelhado: 30 reais'

const novo = (arquivos: Record<string, string> = {}) => rodar(repositorioVazio(arquivos), 'git init')
const comCardapio = () => salvar(novo(), CARDAPIO, PRATOS_CERTOS, 'Cria o cardápio')

const usou =
  (trecho: string) =>
  ({ ultimo, deuCerto }: Contexto) =>
    deuCerto && ultimo.includes(trecho)
const semMudancas = (repo: Repositorio) => {
  const { preparados, alterados } = situacao(repo)
  return !preparados.length && !alterados.length
}

// ---------- cenários que precisam do código de uma versão

const cozinhaDeTestes = () => {
  const testes = rodar(comCardapio(), 'git switch -c testes')
  const comGelatina = salvar(
    testes,
    'gelatina.txt',
    'Gelatina de alga (ficou ruim)',
    'Testa gelatina de alga'
  )
  const comSopa = salvar(comGelatina, 'sopa.txt', 'Sopa de camarão: 25 reais', 'Cria a sopa de camarão')
  const comTorta = salvar(comSopa, 'torta.txt', 'Torta salgada (queimou)', 'Testa torta salgada')
  return rodar(comTorta, 'git switch main')
}
const codigoDe = (repo: Repositorio, mensagem: string) =>
  repo.commits.find((c) => c.mensagem === mensagem)?.hash ?? ''
const SOPA = codigoDe(cozinhaDeTestes(), 'Cria a sopa de camarão')
const GELATINA = codigoDe(cozinhaDeTestes(), 'Testa gelatina de alga')

/** Modo intermediário: situações de trabalho. A pessoa monta o comando com peças. */
export const intermediario: Fase[] = [
  {
    id: 'faltou-um-arquivo',
    modo: 'intermediario',
    tipo: 'terminal',
    titulo: 'Faltou um arquivo',
    resumo: 'Você salvou a versão e esqueceu os preços. Dá para consertar sem criar outra.',
    profundidade: 20,
    historia:
      'O restaurante no recife abre hoje. Você guardou o cardápio, mas o arquivo de preços ficou de fora da versão.',
    aprendeu: ['git commit --amend', 'git commit --amend --no-edit'],
    guia: '/guia/commits/amend',
    inicio: () => escrever(comCardapio(), PRECOS, 'Suco de alga: 12 reais'),
    objetivos: [
      {
        titulo: 'Separe o arquivo esquecido',
        texto: 'É o precos.txt. Ele aparece em Sua pasta, mas o Git ainda não o conhece.',
        pecas: ['commit', 'precos.txt', 'git', 'cardapio.txt', 'add'],
        dica: 'git add precos.txt',
        feito: ({ repo }) => PRECOS in repo.preparo,
        solucao: [digitar('git add precos.txt')]
      },
      {
        titulo: 'Refaça a última versão',
        texto: 'No commit, --amend quer dizer “corrija a última versão”, e --no-edit mantém a mensagem.',
        pecas: ['--no-edit', 'add', 'git', '--amend', 'commit'],
        dica: 'git commit --amend --no-edit',
        feito: (ctx) => usou('--amend')(ctx) && PRECOS in arvoreAtual(ctx.repo),
        solucao: [digitar('git commit --amend --no-edit')]
      },
      {
        titulo: 'Confira o histórico',
        texto: 'Continua existindo uma versão só, agora completa. O --oneline mostra uma por linha.',
        pecas: ['--oneline', 'status', 'log', 'git'],
        dica: 'git log --oneline',
        feito: comecaCom('git log'),
        solucao: [digitar('git log --oneline')]
      }
    ]
  },
  {
    id: 'duas-mudancas',
    modo: 'intermediario',
    tipo: 'terminal',
    titulo: 'Duas mudanças, duas versões',
    resumo: 'Você corrigiu o prato e os preços ao mesmo tempo. Separe cada assunto.',
    profundidade: 40,
    historia:
      'O cardápio e os preços mudaram juntos na sua pasta. São assuntos diferentes: se um der problema, você quer desfazer só ele.',
    aprendeu: ['Uma versão para cada assunto', 'git diff --staged'],
    guia: '/guia/commits',
    inicio: () => {
      const base = salvar(comCardapio(), PRECOS, 'Suco de alga: 12 reais', 'Cria os preços')
      const mudado = escrever(base, CARDAPIO, `${PRATOS_CERTOS}\nAcompanha arroz`)
      return escrever(mudado, PRECOS, 'Suco de alga: 14 reais')
    },
    objetivos: [
      {
        titulo: 'Separe só o cardápio',
        texto: 'O precos.txt fica de fora por enquanto.',
        pecas: ['precos.txt', 'add', 'cardapio.txt', 'commit', 'git'],
        dica: 'git add cardapio.txt',
        feito: ({ repo }) =>
          situacao(repo)
            .preparados.map((m) => m.arquivo)
            .join() === CARDAPIO,
        solucao: [digitar('git add cardapio.txt')]
      },
      {
        titulo: 'Revise o que vai entrar',
        texto: 'O diff mostra as mudanças. Com --staged, mostra só o que já está separado.',
        pecas: ['--staged', 'log', 'git', 'diff'],
        dica: 'git diff --staged',
        feito: usou('git diff --staged'),
        solucao: [digitar('git diff --staged')]
      },
      {
        titulo: 'Guarde a primeira versão',
        texto: 'Só com -m: assim os preços não entram junto.',
        pecas: ['"Inclui o arroz"', '-am', 'commit', '-m', 'git'],
        dica: 'git commit -m "Inclui o arroz"',
        feito: ({ repo }) => versoesNoRamo(repo) === 3 && situacao(repo).alterados.length === 1,
        solucao: [digitar('git commit -m "Inclui o arroz"')]
      },
      {
        titulo: 'Agora guarde os preços',
        texto: 'Só sobrou um arquivo mudado. O -am separa e guarda de uma vez.',
        pecas: ['commit', '"Atualiza o suco"', '--amend', 'git', '-am'],
        dica: 'git commit -am "Atualiza o suco"',
        feito: ({ repo }) => versoesNoRamo(repo) === 4 && semMudancas(repo),
        solucao: [digitar('git commit -am "Atualiza o suco"')]
      }
    ]
  },
  {
    id: 'pedido-urgente',
    modo: 'intermediario',
    tipo: 'terminal',
    titulo: 'Para tudo: pedido urgente',
    resumo: 'O peixe está custando 300 reais. Guarde o que está fazendo e corrija o preço.',
    profundidade: 70,
    historia:
      'Você está no meio das sobremesas, e nada está pronto para salvar. A gerente avisa: o preço do peixe está errado na main.',
    aprendeu: ['git stash', 'git stash pop', 'git commit -am'],
    guia: '/guia/undo-changes/git-stash',
    inicio: () => {
      const base = salvar(novo(), CARDAPIO, PRATOS, 'Cria o cardápio')
      const ramo = rodar(base, 'git switch -c sobremesas')
      const comeco = salvar(ramo, CARDAPIO, `${PRATOS}\nPudim: 15 reais`, 'Coloca o pudim')
      return escrever(comeco, CARDAPIO, `${PRATOS}\nPudim: 15 reais\nBolo de...`)
    },
    objetivos: [
      {
        titulo: 'Guarde o trabalho pela metade',
        texto: 'O stash é uma gaveta: guarda as mudanças que não estão prontas e deixa a pasta limpa.',
        pecas: ['push', 'stash', 'git', 'commit'],
        dica: 'git stash',
        feito: ({ repo }) => !!repo.gaveta?.length,
        solucao: [digitar('git stash')]
      },
      {
        titulo: 'Vá para a main',
        texto: 'É lá que está o preço errado.',
        pecas: ['sobremesas', 'git', 'main', 'switch', 'merge'],
        dica: 'git switch main',
        feito: ({ repo }) => repo.atual === 'main',
        solucao: [digitar('git switch main')]
      },
      {
        titulo: 'Corrija o preço',
        texto: 'Em Sua pasta, edite o cardapio.txt: o peixe custa 30 reais. Salve o arquivo.',
        feito: ({ repo }) => /\b30\b/.test(repo.pasta[CARDAPIO] ?? '') && repo.atual === 'main',
        solucao: [{ arquivo: CARDAPIO, texto: PRATOS_CERTOS }]
      },
      {
        titulo: 'Guarde a correção de uma vez',
        texto: 'O -am junta dois passos: separa os arquivos que o Git já conhece e coloca a mensagem.',
        pecas: ['-am', 'git', '"Corrige o preço do peixe"', 'commit', 'stash'],
        dica: 'git commit -am "Corrige o preço do peixe"',
        feito: ({ repo }) => {
          const id = repo.ramos.main
          return id !== undefined && /\b30\b/.test(repo.commits[id]?.arvore[CARDAPIO] ?? '')
        },
        solucao: [digitar('git commit -am "Corrige o preço do peixe"')]
      },
      {
        titulo: 'Volte para as sobremesas',
        texto: 'O pedido urgente acabou.',
        pecas: ['main', 'switch', 'sobremesas', '-c', 'git'],
        dica: 'git switch sobremesas',
        feito: ({ repo }) => repo.atual === 'sobremesas',
        solucao: [digitar('git switch sobremesas')]
      },
      {
        titulo: 'Abra a gaveta',
        texto: 'O pop tira da gaveta o que você guardou e devolve para a pasta.',
        pecas: ['pop', 'git', 'pull', 'stash'],
        dica: 'git stash pop',
        feito: ({ repo }) => !repo.gaveta?.length && situacao(repo).alterados.length > 0,
        solucao: [digitar('git stash pop')]
      }
    ]
  },
  {
    id: 'cedo-demais',
    modo: 'intermediario',
    tipo: 'terminal',
    titulo: 'Salvei cedo demais',
    resumo: 'A lista de bebidas foi guardada pela metade. Volte um passo sem perder o texto.',
    profundidade: 180,
    historia:
      'Você guardou uma versão chamada “Coloca as bebidas”, mas a lista ainda não estava pronta. Ninguém recebeu essa versão, então dá para desfazer.',
    aprendeu: ['git reset --soft HEAD~1'],
    guia: '/guia/undo-changes/git-reset',
    inicio: () => salvar(comCardapio(), CARDAPIO, `${PRATOS_CERTOS}\nSuco de...`, 'Coloca as bebidas'),
    objetivos: [
      {
        titulo: 'Desfaça só o commit',
        texto: 'O reset volta para outra versão. HEAD~1 é “uma antes desta”, e --soft mantém o seu texto.',
        pecas: ['HEAD~1', '--hard', 'git', '--soft', 'reset'],
        dica: 'git reset --soft HEAD~1',
        feito: ({ repo }) => versoesNoRamo(repo) === 1 && (repo.pasta[CARDAPIO] ?? '').includes('Suco'),
        solucao: [digitar('git reset --soft HEAD~1')]
      },
      {
        titulo: 'Termine a lista',
        texto: 'Edite o cardapio.txt, troque “Suco de...” por uma bebida completa e salve o arquivo.',
        feito: ({ repo }) => !(repo.pasta[CARDAPIO] ?? '').includes('...') && !semMudancas(repo),
        solucao: [{ arquivo: CARDAPIO, texto: `${PRATOS_CERTOS}\nSuco de alga: 12 reais` }]
      },
      {
        titulo: 'Guarde a versão completa',
        texto: 'Separe e guarde de uma vez, com a mensagem.',
        pecas: ['"Coloca as bebidas"', 'reset', '-am', 'commit', 'git'],
        dica: 'git commit -am "Coloca as bebidas"',
        feito: ({ repo }) => versoesNoRamo(repo) === 2 && semMudancas(repo),
        solucao: [digitar('git commit -am "Coloca as bebidas"')]
      }
    ]
  },
  {
    id: 'receita-secreta',
    modo: 'intermediario',
    tipo: 'terminal',
    titulo: 'A receita secreta',
    resumo: 'O Git está acompanhando um arquivo que ninguém deveria ver.',
    profundidade: 420,
    historia:
      'A receita do molho está em segredo.txt e entrou no projeto por engano. Ela precisa ficar só no seu computador.',
    aprendeu: ['Usar o .gitignore', 'git rm --cached'],
    guia: '/guia/getting-started/gitignore',
    inicio: () => {
      const comLista = salvar(
        comCardapio(),
        '.gitignore',
        '# O Git ignora os arquivos escritos aqui',
        'Cria o .gitignore'
      )
      return salvar(comLista, SEGREDO, 'Molho: alga, limão e...', 'Guarda o molho')
    },
    objetivos: [
      {
        titulo: 'Coloque o arquivo na lista',
        texto: 'Edite o .gitignore, escreva segredo.txt em uma linha nova e salve.',
        feito: ({ repo }) => ignorado(repo, SEGREDO),
        solucao: [{ arquivo: '.gitignore', texto: `# O Git ignora os arquivos escritos aqui\n${SEGREDO}` }]
      },
      {
        titulo: 'Pare de acompanhar o segredo',
        texto:
          'A lista não vale para o que o Git já acompanha. O rm tira o arquivo do projeto, e --cached deixa a cópia da sua pasta.',
        pecas: ['--cached', 'restore', 'git', 'segredo.txt', 'rm'],
        dica: 'git rm --cached segredo.txt',
        feito: ({ repo }) => !(SEGREDO in repo.preparo) && SEGREDO in repo.pasta,
        solucao: [digitar('git rm --cached segredo.txt')]
      },
      {
        titulo: 'Separe o .gitignore',
        texto: 'A equipe precisa receber essa lista também.',
        pecas: ['.gitignore', 'rm', 'git', 'segredo.txt', 'add'],
        dica: 'git add .gitignore',
        feito: ({ repo }) => (repo.preparo['.gitignore'] ?? '').includes(SEGREDO),
        solucao: [digitar('git add .gitignore')]
      },
      {
        titulo: 'Guarde a versão',
        texto:
          'As versões antigas ainda têm o arquivo. Se fosse uma senha de verdade, você também teria que trocar a senha.',
        pecas: ['commit', '"Para de guardar o segredo"', 'git', '-m', '--amend'],
        dica: 'git commit -m "Para de guardar o segredo"',
        feito: ({ repo }) => !(SEGREDO in arvoreAtual(repo)) && semMudancas(repo),
        solucao: [digitar('git commit -m "Para de guardar o segredo"')]
      }
    ]
  },
  {
    id: 'so-a-sopa',
    modo: 'intermediario',
    tipo: 'terminal',
    titulo: 'Quero só a sopa',
    resumo: 'A cozinha testou três pratos. Só um ficou bom, e é ele que vai para a main.',
    profundidade: 800,
    historia:
      'Na branch testes há uma gelatina ruim, uma sopa ótima e uma torta queimada. Juntar tudo traria os três pratos. Você quer um.',
    aprendeu: ['git log de outra branch', 'git cherry-pick'],
    guia: '/guia/branch-management',
    inicio: cozinhaDeTestes,
    objetivos: [
      {
        titulo: 'Veja as versões da branch testes',
        texto: 'O log aceita o nome de uma branch. Procure o código da sopa.',
        pecas: ['--oneline', 'main', 'testes', 'git', 'log'],
        dica: 'git log --oneline testes',
        feito: ({ ultimo, deuCerto }) => deuCerto && /^git log\b.*\btestes\b/.test(ultimo),
        solucao: [digitar('git log --oneline testes')]
      },
      {
        titulo: 'Copie só a sopa',
        texto: 'O cherry-pick copia uma versão para onde você está. Ele precisa do código dela.',
        pecas: [GELATINA, 'merge', 'git', SOPA, 'cherry-pick'],
        dica: `git cherry-pick ${SOPA}`,
        feito: ({ repo }) => {
          const main = repo.commits[repo.ramos.main ?? -1]?.arvore ?? {}
          return 'sopa.txt' in main && !('gelatina.txt' in main) && !('torta.txt' in main)
        },
        solucao: [digitar(`git cherry-pick ${SOPA}`)]
      },
      {
        titulo: 'Confira o que entrou',
        texto: 'O show mostra o que mudou na última versão.',
        pecas: ['show', 'git', 'stash'],
        dica: 'git show',
        feito: comecaCom('git show'),
        solucao: [digitar('git show')]
      }
    ]
  },
  {
    id: 'faxina',
    modo: 'intermediario',
    tipo: 'terminal',
    titulo: 'Faxina na cozinha',
    resumo: 'Há branches velhas espalhadas. Uma já foi usada, e a outra deu errado.',
    profundidade: 1100,
    historia:
      'A branch cafe já está dentro da main. A branch peixe-azedo foi um teste ruim, e ninguém quer aquilo de volta.',
    aprendeu: ['git branch -d', 'git branch -D'],
    guia: '/guia/branch-management/delete-branch',
    inicio: () => {
      const cafe = salvar(
        rodar(comCardapio(), 'git switch -c cafe'),
        'cafe.txt',
        'Café: 5 reais',
        'Cria o café'
      )
      const comCafe = rodar(cafe, 'git switch main', 'git merge cafe', 'git switch -c peixe-azedo')
      const azedo = salvar(comCafe, 'azedo.txt', 'Peixe azedo: ninguém gostou', 'Testa peixe azedo')
      return rodar(azedo, 'git switch main')
    },
    objetivos: [
      {
        titulo: 'Liste as branches',
        texto: 'O * mostra em qual você está.',
        pecas: ['switch', 'branch', 'git', 'cafe'],
        dica: 'git branch',
        feito: ({ ultimo, deuCerto }) => deuCerto && ultimo === 'git branch',
        solucao: [digitar('git branch')]
      },
      {
        titulo: 'Apague a branch cafe',
        texto: 'O -d minúsculo é o jeito seguro: só apaga o que já foi juntado.',
        pecas: ['-D', 'cafe', 'branch', '-d', 'git', 'main'],
        dica: 'git branch -d cafe',
        feito: ({ repo }) => !('cafe' in repo.ramos),
        solucao: [digitar('git branch -d cafe')]
      },
      {
        titulo: 'Apague a branch peixe-azedo',
        texto: 'Ela nunca foi juntada, e o -d recusa. O -D maiúsculo quer dizer “apague mesmo assim”.',
        pecas: ['-d', 'peixe-azedo', 'git', '-D', 'branch'],
        dica: 'git branch -D peixe-azedo',
        feito: ({ repo }) => !('peixe-azedo' in repo.ramos),
        solucao: [digitar('git branch -D peixe-azedo')]
      }
    ]
  },
  {
    id: 'branch-errada',
    modo: 'intermediario',
    tipo: 'terminal',
    titulo: 'Fiz na branch errada',
    resumo: 'A promoção foi parar na main. Leve para um caminho só dela.',
    profundidade: 1500,
    historia:
      'Você guardou “Cria a promoção” na main sem perceber. A promoção ainda não foi aprovada, e nada foi enviado ao GitHub.',
    aprendeu: ['git branch', 'git reset --hard HEAD~1'],
    guia: '/guia/troubleshooting/wrong-branch',
    inicio: () => salvar(comCardapio(), 'promocao.txt', 'Leve 2 sopas e pague 1', 'Cria a promoção'),
    objetivos: [
      {
        titulo: 'Crie a branch promocao aqui',
        texto: 'Use branch, sem trocar de lugar. Ela guarda a promoção antes de você mexer na main.',
        pecas: ['promocao', 'switch', 'git', 'main', 'branch'],
        dica: 'git branch promocao',
        feito: ({ repo }) => repo.commits[repo.ramos.promocao ?? -1]?.arvore['promocao.txt'] !== undefined,
        solucao: [digitar('git branch promocao')]
      },
      {
        titulo: 'Volte a main uma versão',
        texto:
          'Desta vez com --hard, que muda também os arquivos. Ele apaga o que não foi salvo, mas a promoção já está na outra branch.',
        pecas: ['--soft', 'reset', 'HEAD~1', '--hard', 'git'],
        dica: 'git reset --hard HEAD~1',
        feito: ({ repo }) =>
          repo.commits[repo.ramos.main ?? -1]?.arvore['promocao.txt'] === undefined && semMudancas(repo),
        solucao: [digitar('git reset --hard HEAD~1')]
      },
      {
        titulo: 'Vá para a promoção',
        texto: 'Confira em Sua pasta: o arquivo está lá.',
        pecas: ['git', 'main', 'promocao', 'switch'],
        dica: 'git switch promocao',
        feito: ({ repo }) => repo.atual === 'promocao' && 'promocao.txt' in repo.pasta,
        solucao: [digitar('git switch promocao')]
      }
    ]
  },
  {
    id: 'agora-nao',
    modo: 'intermediario',
    tipo: 'terminal',
    titulo: 'Conflito na hora errada',
    resumo: 'O restaurante está cheio, e a junção deu conflito. Cancele e deixe para depois.',
    profundidade: 2000,
    historia:
      'Você tentou trazer o cardápio do jantar no meio do almoço. Resolver um conflito com pressa dá errado, e o Git deixa desistir.',
    aprendeu: ['git merge --abort'],
    guia: '/guia/troubleshooting/merge-conflicts',
    inicio: () => {
      const jantar = salvar(
        rodar(comCardapio(), 'git switch -c jantar'),
        CARDAPIO,
        'Peixe grelhado: 45 reais',
        'Preço do jantar'
      )
      return salvar(rodar(jantar, 'git switch main'), CARDAPIO, 'Peixe grelhado: 35 reais', 'Preço do almoço')
    },
    objetivos: [
      {
        titulo: 'Tente juntar o jantar',
        texto: 'Vai aparecer CONFLICT. É esperado: os dois lados mudaram o mesmo preço.',
        pecas: ['jantar', 'switch', 'git', 'main', 'merge'],
        dica: 'git merge jantar',
        feito: ({ repo }) => repo.juncao !== undefined,
        solucao: [digitar('git merge jantar')]
      },
      {
        titulo: 'Desista da junção',
        texto: 'O --abort cancela tudo e deixa a pasta como estava antes.',
        pecas: ['--abort', 'jantar', 'merge', '--hard', 'git'],
        dica: 'git merge --abort',
        feito: (ctx) => usou('--abort')(ctx) && ctx.repo.juncao === undefined,
        solucao: [digitar('git merge --abort')]
      },
      {
        titulo: 'Confira se está tudo em paz',
        texto: 'O preço do almoço voltou, e nada ficou pela metade.',
        pecas: ['stash', 'status', 'git', 'add'],
        dica: 'git status',
        feito: comecaCom('git status'),
        solucao: [digitar('git status')]
      }
    ]
  },
  {
    id: 'entrega',
    modo: 'intermediario',
    tipo: 'terminal',
    titulo: 'Hora de entregar',
    resumo: 'Atualize a sua branch com o trabalho da equipe e envie para revisão.',
    profundidade: 2600,
    historia:
      'A branch horario está pronta. Enquanto você trabalhava, alguém da equipe mudou a main no GitHub. Atualize antes de enviar.',
    aprendeu: ['git fetch', 'git merge origin/main', 'git push -u origin'],
    guia: '/guia/branch-management/sync-with-main',
    inicio: () => {
      const enviado = rodar(comCardapio(), `git remote add origin ${ENDERECO}`, 'git push -u origin main')
      const comNovidade = comNovidadeNoGitHub(
        enviado,
        CARDAPIO,
        `${PRATOS_CERTOS}\nSopa de camarão: 25 reais`,
        'Coloca a sopa'
      )
      return salvar(
        rodar(comNovidade, 'git switch -c horario'),
        'horario.txt',
        'Aberto das 11h às 23h',
        'Cria o horário'
      )
    },
    objetivos: [
      {
        titulo: 'Busque as novidades',
        texto: 'O fetch só pergunta ao GitHub o que mudou. Seus arquivos continuam iguais.',
        pecas: ['fetch', 'push', 'git', 'add'],
        dica: 'git fetch',
        feito: ({ repo }) => repo.rastreados.main === repo.noGitHub.main,
        solucao: [digitar('git fetch')]
      },
      {
        titulo: 'Traga a main do GitHub para a sua branch',
        texto: 'origin/main é a main que está no GitHub. Junte com a sua.',
        pecas: ['horario', 'origin/main', 'git', 'merge', 'switch'],
        dica: 'git merge origin/main',
        feito: ({ repo }) => {
          const minha = repo.ramos.horario
          const equipe = repo.noGitHub.main
          return minha !== undefined && equipe !== undefined && ancestrais(repo, minha).has(equipe)
        },
        solucao: [digitar('git merge origin/main')]
      },
      {
        titulo: 'Envie a sua branch',
        texto: 'É o primeiro envio dela, então precisa do -u, do origin e do nome da branch.',
        pecas: ['origin', 'pull', 'horario', 'git', '-u', 'push', 'main'],
        dica: 'git push -u origin horario',
        feito: ({ repo }) =>
          repo.noGitHub.horario !== undefined && repo.noGitHub.horario === repo.ramos.horario,
        solucao: [digitar('git push -u origin horario')]
      }
    ]
  }
]
