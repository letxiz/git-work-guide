import {
  DIARIO,
  MAPA,
  DIA1,
  DIA2,
  ROTA,
  ENDERECO,
  escrever,
  rodar,
  salvar,
  comUmaVersao,
  comMapa,
  comNovidadeNoGitHub,
  comecaCom,
  mudouNaPasta,
  preparou,
  versoesNoRamo,
  temVersoes,
  naMain,
  juntou,
  editar,
  digitar
} from './cenarios'
import { arvoreAtual, repositorioVazio, situacao, temMarcas } from './repositorio'
import type { Fase } from './tiposDaFase'

/** Modo fácil: ensina o básico, com cada comando novo já pronto. */
export const facil: Fase[] = [
  {
    id: 'por-que-git',
    modo: 'facil',
    tipo: 'versoes',
    titulo: 'Para que serve o Git?',
    resumo: 'Troque uma pasta cheia de cópias por um arquivo só, com todas as versões guardadas.',
    profundidade: 5,
    aprendeu: ['O Git guarda versões do mesmo arquivo', 'Cada versão mostra o que mudou'],
    guia: '/guia/getting-started/glossario'
  },
  {
    id: 'ate-o-github',
    modo: 'facil',
    tipo: 'caminho',
    titulo: 'Do seu computador ao GitHub',
    resumo: 'Acompanhe um arquivo desde a sua pasta até a internet.',
    profundidade: 15,
    aprendeu: ['git add escolhe', 'git commit guarda', 'git push envia', 'git pull recebe'],
    guia: '/guia/daily-commands'
  },
  {
    id: 'primeira-versao',
    modo: 'facil',
    tipo: 'terminal',
    titulo: 'Sua primeira versão',
    resumo: 'Abra o terminal e guarde o diário de bordo pela primeira vez.',
    profundidade: 40,
    historia:
      'A descida começou, e você está escrevendo um diário. Se o computador falhar, tudo se perde. Peça ajuda ao Git.',
    aprendeu: ['git init', 'git status', 'git add', 'git commit'],
    guia: '/guia/daily-commands/git-commit',
    inicio: () => repositorioVazio({ [DIARIO]: DIA1 }),
    objetivos: [
      {
        titulo: 'Peça ao Git para cuidar da pasta',
        texto: 'Um projeto só precisa disso uma vez.',
        ensina: 'git init',
        feito: ({ repo }) => repo.iniciado,
        solucao: [digitar('git init')]
      },
      {
        titulo: 'Pergunte o que ele está vendo',
        texto: 'Use este comando sempre que não souber o que fazer.',
        ensina: 'git status',
        feito: comecaCom('git status'),
        solucao: [digitar('git status')]
      },
      {
        titulo: 'Escolha o que vai ser guardado',
        texto: 'Você separa o arquivo antes de salvar a versão.',
        ensina: 'git add diario.txt',
        feito: preparou,
        solucao: [digitar('git add diario.txt')]
      },
      {
        titulo: 'Guarde a versão',
        texto: 'O texto entre aspas é uma etiqueta: diz o que você fez.',
        ensina: 'git commit -m "Começa o diário"',
        feito: temVersoes(1),
        solucao: [digitar('git commit -m "Começa o diário"')]
      },
      {
        titulo: 'Confira se está tudo salvo',
        texto: 'Você já usou esse comando nesta fase. Lembra qual é?',
        dica: 'git status',
        feito: comecaCom('git status'),
        solucao: [digitar('git status')]
      }
    ]
  },
  {
    id: 'salvar-de-novo',
    modo: 'facil',
    tipo: 'terminal',
    titulo: 'Mudou? Salve de novo',
    resumo: 'Escreva no diário, veja o que mudou e guarde uma versão nova.',
    profundidade: 90,
    historia:
      'Segundo dia no mar, e há novidade para contar. A primeira versão continua guardada: agora você cria outra.',
    aprendeu: ['git diff', 'git log --oneline'],
    guia: '/guia/history/git-log',
    inicio: comUmaVersao,
    objetivos: [
      {
        titulo: 'Escreva no diário',
        texto: 'Em Sua pasta, clique em Editar no diario.txt, escreva uma linha e salve o arquivo.',
        feito: mudouNaPasta,
        solucao: [editar(`${DIA1}\n${DIA2}`)]
      },
      {
        titulo: 'Veja o que mudou',
        texto: 'A linha nova aparece com um + na frente.',
        ensina: 'git diff',
        feito: comecaCom('git diff'),
        solucao: [digitar('git diff')]
      },
      {
        titulo: 'Escolha o arquivo',
        texto: 'Igual à fase anterior: separe o diario.txt para salvar.',
        dica: 'git add diario.txt',
        feito: preparou,
        solucao: [digitar('git add diario.txt')]
      },
      {
        titulo: 'Guarde a segunda versão',
        texto: 'Não esqueça a mensagem entre aspas. Escreva a sua.',
        dica: 'git commit -m "Conta o segundo dia"',
        feito: temVersoes(2),
        solucao: [digitar('git commit -m "Conta o segundo dia"')]
      },
      {
        titulo: 'Veja as versões guardadas',
        texto: 'Cada linha é uma versão, com um código e a sua mensagem.',
        ensina: 'git log --oneline',
        feito: comecaCom('git log'),
        solucao: [digitar('git log --oneline')]
      }
    ]
  },
  {
    id: 'novo-caminho',
    modo: 'facil',
    tipo: 'terminal',
    titulo: 'Um caminho separado',
    resumo: 'Explore uma caverna sem mexer na rota principal.',
    profundidade: 200,
    historia:
      'Você achou uma caverna. Pode ser incrível ou não dar em nada. Crie um caminho só para ela. O Git chama isso de branch.',
    aprendeu: ['git switch -c', 'git switch', 'git branch'],
    guia: '/guia/branch-management/create-branch',
    inicio: comMapa,
    objetivos: [
      {
        titulo: 'Crie o caminho “caverna”',
        texto: 'O -c quer dizer criar. Você já entra nele.',
        ensina: 'git switch -c caverna',
        feito: ({ repo }) => repo.atual !== 'main',
        solucao: [digitar('git switch -c caverna')]
      },
      {
        titulo: 'Conte o que viu na caverna',
        texto: 'Edite o diario.txt e salve o arquivo.',
        feito: mudouNaPasta,
        solucao: [editar(`${DIA1}\nNa caverna, tudo brilha.`)]
      },
      {
        titulo: 'Guarde uma versão neste caminho',
        texto: 'São dois comandos: um para escolher e outro para guardar.',
        dica: 'git add diario.txt e depois git commit -m "Explora a caverna"',
        feito: ({ repo }) => repo.atual !== 'main' && versoesNoRamo(repo) >= 3,
        solucao: [digitar('git add .'), digitar('git commit -m "Explora a caverna"')]
      },
      {
        titulo: 'Volte para a rota principal',
        texto: 'Depois olhe o diario.txt: a caverna não aparece, porque ficou no outro caminho.',
        ensina: 'git switch main',
        feito: naMain,
        solucao: [digitar('git switch main')]
      },
      {
        titulo: 'Liste os caminhos',
        texto: 'O * marca onde você está.',
        ensina: 'git branch',
        feito: ({ ultimo, deuCerto }) => deuCerto && ultimo === 'git branch',
        solucao: [digitar('git branch')]
      }
    ]
  },
  {
    id: 'juntar',
    modo: 'facil',
    tipo: 'terminal',
    titulo: 'Junte os caminhos',
    resumo: 'A caverna valeu a pena. Leve a descoberta para a rota principal.',
    profundidade: 400,
    historia:
      'Enquanto você explorava a caverna, o mapa mudou na rota principal. Agora é hora de juntar os dois trabalhos.',
    aprendeu: ['git merge', 'git branch -d'],
    guia: '/guia/branch-management/merge',
    inicio: () => {
      const naCaverna = salvar(
        rodar(comMapa(), 'git switch -c caverna'),
        DIARIO,
        `${DIA1}\nNa caverna, tudo brilha.`,
        'Explora a caverna'
      )
      return rodar(
        salvar(rodar(naCaverna, 'git switch main'), MAPA, `${ROTA}\nCuidado: rochas.`, 'Marca as rochas'),
        'git switch caverna'
      )
    },
    objetivos: [
      {
        titulo: 'Vá para a rota principal',
        texto: 'Quem recebe o trabalho é o caminho em que você está. Por isso, vá primeiro para a main.',
        dica: 'git switch main',
        feito: naMain,
        solucao: [digitar('git switch main')]
      },
      {
        titulo: 'Traga a caverna para cá',
        texto: 'Veja as duas linhas se encontrarem no desenho.',
        ensina: 'git merge caverna',
        feito: juntou,
        solucao: [digitar('git merge caverna')]
      },
      {
        titulo: 'Confira o histórico',
        texto: 'As versões dos dois caminhos aparecem na mesma lista. Lembra do comando?',
        dica: 'git log --oneline',
        feito: comecaCom('git log'),
        solucao: [digitar('git log --oneline')]
      },
      {
        titulo: 'Apague o nome que não usa mais',
        texto: 'O trabalho já está na main. Só o nome “caverna” some.',
        ensina: 'git branch -d caverna',
        feito: ({ repo }) => !('caverna' in repo.ramos),
        solucao: [digitar('git branch -d caverna')]
      }
    ]
  },
  {
    id: 'conflito',
    modo: 'facil',
    tipo: 'terminal',
    titulo: 'Conflito!',
    resumo: 'Dois caminhos mudaram a mesma linha. Quem decide é você.',
    profundidade: 900,
    historia:
      'O diário foi escrito de dois jeitos diferentes, na mesma linha. O Git não sabe qual está certo e vai perguntar. Isso é normal.',
    aprendeu: ['Ler as marcas de um conflito', 'git commit --no-edit'],
    guia: '/guia/troubleshooting/merge-conflicts',
    inicio: () => {
      const naCaverna = salvar(
        rodar(comUmaVersao(), 'git switch -c caverna'),
        DIARIO,
        `${DIA1}\nDia 2: achamos um polvo.`,
        'Fala do polvo'
      )
      return salvar(
        rodar(naCaverna, 'git switch main'),
        DIARIO,
        `${DIA1}\nDia 2: achamos uma lula.`,
        'Fala da lula'
      )
    },
    objetivos: [
      {
        titulo: 'Tente juntar a caverna',
        texto: 'Você está na main. Use o comando da fase anterior. Vai aparecer CONFLICT, e é isso mesmo.',
        dica: 'git merge caverna',
        feito: ({ repo }) => repo.juncao !== undefined,
        solucao: [digitar('git merge caverna')]
      },
      {
        titulo: 'Veja qual arquivo precisa de você',
        texto: 'Procure o nome depois de both modified.',
        ensina: 'git status',
        feito: comecaCom('git status'),
        solucao: [digitar('git status')]
      },
      {
        titulo: 'Escolha como o texto deve ficar',
        texto:
          'Edite o diario.txt. Você pode ficar com um dos lados, com os dois ou escrever outro texto. As marcas precisam sair.',
        feito: ({ repo }) => Object.values(repo.pasta).every((texto) => !temMarcas(texto)),
        solucao: [editar(`${DIA1}\nDia 2: achamos uma lula e um polvo.`)]
      },
      {
        titulo: 'Avise que está resolvido',
        texto: 'É o mesmo comando que você usa para escolher um arquivo.',
        dica: 'git add diario.txt',
        feito: ({ repo }) =>
          repo.juncao !== undefined && Object.values(repo.preparo).every((texto) => !temMarcas(texto)),
        solucao: [digitar('git add diario.txt')]
      },
      {
        titulo: 'Termine a junção',
        texto: 'O Git já tem uma mensagem pronta. O --no-edit aceita essa mensagem.',
        ensina: 'git commit --no-edit',
        feito: ({ repo }) => repo.juncao === undefined && juntou({ repo, ultimo: '', deuCerto: true }),
        solucao: [digitar('git commit --no-edit')]
      }
    ]
  },
  {
    id: 'voltar-atras',
    modo: 'facil',
    tipo: 'terminal',
    titulo: 'Errou? Volte atrás',
    resumo: 'Limpe a bagunça do diário e desfaça uma versão errada.',
    profundidade: 1800,
    historia:
      'O submarino balançou. O diário ficou rabiscado, o mapa foi separado sem querer, e a última versão guardada tem uma rota errada.',
    aprendeu: ['git restore', 'git restore --staged', 'git revert'],
    guia: '/guia/undo-changes',
    inicio: () => {
      const rotaErrada = 'Rota: siga para o norte.'
      const errado = salvar(comMapa(), MAPA, rotaErrada, 'Muda a rota')
      const mapaSeparado = rodar(escrever(errado, MAPA, `${rotaErrada}\n???`), `git add ${MAPA}`)
      return escrever(mapaSeparado, DIARIO, `${DIA1}\nasdfghjkl`)
    },
    objetivos: [
      {
        titulo: 'Tire o rabisco do diário',
        texto:
          'Restaure o diario.txt: ele volta para como estava guardado. Atenção: o que não foi salvo é apagado.',
        ensina: 'git restore diario.txt',
        feito: ({ repo }) => repo.pasta[DIARIO] === arvoreAtual(repo)[DIARIO],
        solucao: [digitar('git restore diario.txt')]
      },
      {
        titulo: 'Tire o mapa da próxima versão',
        texto: 'Isso desfaz o git add. O texto do arquivo não muda.',
        ensina: 'git restore --staged mapa.txt',
        feito: ({ repo }) => situacao(repo).preparados.length === 0,
        solucao: [digitar('git restore --staged mapa.txt')]
      },
      {
        titulo: 'Agora limpe o mapa',
        texto: 'Faça com o mapa.txt o mesmo que fez com o diário.',
        dica: 'git restore mapa.txt',
        feito: ({ repo }) => repo.pasta[MAPA] === arvoreAtual(repo)[MAPA],
        solucao: [digitar('git restore mapa.txt')]
      },
      {
        titulo: 'Desfaça a última versão',
        texto: 'A rota certa é para o sul. HEAD quer dizer “a versão em que estou”.',
        ensina: 'git revert --no-edit HEAD',
        feito: ({ repo }) => arvoreAtual(repo)[MAPA] === ROTA,
        solucao: [digitar('git revert --no-edit HEAD')]
      }
    ]
  },
  {
    id: 'enviar',
    modo: 'facil',
    tipo: 'terminal',
    titulo: 'Envie para o GitHub',
    resumo: 'Mande o diário para a superfície e deixe uma cópia segura.',
    profundidade: 3500,
    historia:
      'Tudo está guardado só no submarino. Se ele não voltar, a história se perde. Envie uma cópia para o GitHub.',
    aprendeu: ['git remote add', 'git push -u', 'git push'],
    guia: '/guia/daily-commands/git-push',
    inicio: comMapa,
    objetivos: [
      {
        titulo: 'Diga onde fica o projeto',
        texto: `Use o git remote add com o apelido origin e o endereço: ${ENDERECO}`,
        ensina: `git remote add origin ${ENDERECO}`,
        feito: ({ repo }) => repo.remoto !== undefined,
        solucao: [digitar(`git remote add origin ${ENDERECO}`)]
      },
      {
        titulo: 'Faça o primeiro envio',
        texto: 'O -u liga o seu caminho ao do GitHub. Só é preciso na primeira vez.',
        ensina: 'git push -u origin main',
        feito: ({ repo }) => repo.ligados.includes('main'),
        solucao: [digitar('git push -u origin main')]
      },
      {
        titulo: 'Conte mais um dia',
        texto: 'Edite o diario.txt e salve o arquivo.',
        feito: mudouNaPasta,
        solucao: [editar(`${DIA1}\n${DIA2}`)]
      },
      {
        titulo: 'Guarde uma versão',
        texto: 'Você já fez isso várias vezes: escolha e guarde.',
        dica: 'git add diario.txt e depois git commit -m "Conta mais um dia"',
        feito: temVersoes(3),
        solucao: [digitar('git add diario.txt'), digitar('git commit -m "Conta mais um dia"')]
      },
      {
        titulo: 'Envie a novidade',
        texto: 'Agora que está ligado, o comando é bem mais curto.',
        dica: 'git push',
        feito: ({ repo }) => repo.noGitHub.main === repo.ramos.main,
        solucao: [digitar('git push')]
      }
    ]
  },
  {
    id: 'resgate',
    modo: 'facil',
    tipo: 'terminal',
    titulo: 'O último resgate',
    resumo: 'Alguém enviou antes de você. Junte os dois trabalhos e chegue ao fundo.',
    profundidade: 10900,
    historia:
      'Você está no ponto mais fundo do mar. Falta enviar a última página, mas alguém da equipe enviou outra antes.',
    aprendeu: ['O que fazer quando o push é recusado', 'git pull --no-rebase'],
    guia: '/guia/troubleshooting/rejected-push',
    inicio: () => {
      const enviado = rodar(comMapa(), `git remote add origin ${ENDERECO}`, 'git push -u origin main')
      const comColega = comNovidadeNoGitHub(
        enviado,
        MAPA,
        `${ROTA}\nBase: logo abaixo.`,
        'Marca a base no mapa'
      )
      return salvar(comColega, DIARIO, `${DIA1}\nÚltimo dia: chegamos ao fundo.`, 'Escreve a última página')
    },
    objetivos: [
      {
        titulo: 'Tente enviar',
        texto: 'O envio vai ser recusado. Leia a mensagem com calma: ela protege o trabalho da outra pessoa.',
        dica: 'git push',
        feito: ({ ultimo }) => ultimo.startsWith('git push'),
        solucao: [digitar('git push')]
      },
      {
        titulo: 'Receba o que falta e junte com o seu',
        texto: 'O --no-rebase diz como juntar. O --no-edit aceita a mensagem pronta.',
        ensina: 'git pull --no-rebase --no-edit',
        feito: juntou,
        solucao: [digitar('git pull --no-rebase --no-edit')]
      },
      {
        titulo: 'Envie de novo',
        texto: 'Agora você tem tudo que está no GitHub, e o envio é aceito.',
        dica: 'git push',
        feito: ({ repo }) => repo.noGitHub.main === repo.ramos.main,
        solucao: [digitar('git push')]
      },
      {
        titulo: 'Veja a expedição completa',
        texto: 'Liste todas as versões, suas e da equipe.',
        dica: 'git log --oneline',
        feito: comecaCom('git log'),
        solucao: [digitar('git log --oneline')]
      }
    ]
  }
]
