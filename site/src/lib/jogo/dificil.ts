import { comNovidadeNoGitHub, digitar, ENDERECO, escrever, rodar, salvar } from './cenarios'
import { ancestrais, estaLimpo, repositorioVazio, type Arvore, type Repositorio } from './repositorio'
import type { Contexto, Fase } from './tiposDaFase'

const novo = () => rodar(repositorioVazio(), 'git init')

const arvoreDe = (pontas: Record<string, number>, repo: Repositorio, ramo: string): Arvore =>
  repo.commits[pontas[ramo] ?? -1]?.arvore ?? {}
const local = ({ repo }: Contexto, ramo = 'main') => arvoreDe(repo.ramos, repo, ramo)
const noGitHub = ({ repo }: Contexto, ramo = 'main') => arvoreDe(repo.noGitHub, repo, ramo)
const codigoDe = (repo: Repositorio, mensagem: string) =>
  repo.commits.find((c) => c.mensagem === mensagem)?.hash ?? ''

const temNoHistorico = (repo: Repositorio, ramo: string, mensagem: string) => {
  const ponta = repo.ramos[ramo]
  return (
    ponta !== undefined && [...ancestrais(repo, ponta)].some((id) => repo.commits[id]?.mensagem === mensagem)
  )
}

const MOTOR = 'Potência: 80%'
const CALIBRADO = `${MOTOR}\nCalibragem: 7, 4, 9`

const motorPerdido = () => {
  const comMotor = salvar(novo(), 'motor.txt', MOTOR, 'Descreve o motor')
  const calibrado = salvar(comMotor, 'motor.txt', CALIBRADO, 'Calibra o motor')
  const voltou = rodar(calibrado, 'git reset --hard HEAD~1')
  return salvar(voltou, 'painel.txt', 'Luz verde: tudo bem', 'Explica o painel')
}

const oxigenioCaindo = () => {
  let repo = salvar(novo(), 'oxigenio.txt', 'Nível: 100%', 'Liga o oxigênio')
  repo = salvar(repo, 'luzes.txt', 'Corredor: aceso', 'Acende o corredor')
  repo = salvar(repo, 'oxigenio.txt', 'Nível: 10%', 'Arruma a escrita')
  repo = salvar(repo, 'comida.txt', 'Estoque: 40 dias', 'Conta o estoque')
  return salvar(repo, 'luzes.txt', 'Corredor: aceso\nCozinha: acesa', 'Acende a cozinha')
}

const PLANO = 'Plano: a definir'
const NORTE = 'Norte: consertar a antena'
const SUL = 'Sul: fechar o vazamento'
const doisPlanos = () => {
  const base = salvar(novo(), 'plano.txt', PLANO, 'Abre o plano')
  const norte = salvar(rodar(base, 'git switch -c norte'), 'plano.txt', NORTE, 'Plano do norte')
  const sul = salvar(rodar(norte, 'git switch main', 'git switch -c sul'), 'plano.txt', SUL, 'Plano do sul')
  return rodar(sul, 'git switch main')
}

const MEU_ALERTA = 'Setor 3: porta travada'
const ALERTA_DA_COLEGA = 'Setor 5: água no chão'
const NOTA = 'Ligar para a superfície às 18h'
const semSinal = () => {
  const base = salvar(
    salvar(novo(), 'alerta.txt', 'Nenhum alerta', 'Cria os alertas'),
    'notas.txt',
    'Notas do turno',
    'Abre as notas'
  )
  const enviado = rodar(base, `git remote add origin ${ENDERECO}`, 'git push -u origin main')
  const comColega = comNovidadeNoGitHub(enviado, 'alerta.txt', ALERTA_DA_COLEGA, 'Avisa sobre a água')
  const meu = salvar(comColega, 'alerta.txt', MEU_ALERTA, 'Avisa sobre a porta')
  return escrever(meu, 'notas.txt', `Notas do turno\n${NOTA}`)
}

const CONSERTO = 'Trocar o fusível 12'
const blecaute = () => {
  const base = salvar(novo(), 'energia.txt', 'Gerador: desligado', 'Registra o gerador')
  const enviado = rodar(base, `git remote add origin ${ENDERECO}`, 'git push -u origin main')
  const errado = escrever(escrever(enviado, 'senha.txt', 'coral-4471'), 'conserto.txt', CONSERTO)
  return rodar(errado, 'git add .', 'git commit -m "Escreve o conserto"')
}

const VALVULA = 'Válvula: fechada'
const RECADO = 'Turno da noite: tudo calmo'
const gavetaEsquecida = () => {
  const base = salvar(
    salvar(novo(), 'valvula.txt', 'Válvula: aberta', 'Registra a válvula'),
    'turno.txt',
    'Diário do turno',
    'Abre o turno'
  )
  const guardado = rodar(escrever(rodar(base, 'git branch reator'), 'valvula.txt', VALVULA), 'git stash')
  return escrever(guardado, 'turno.txt', `Diário do turno\n${RECADO}`)
}

const juncaoErrada = () => {
  const base = salvar(novo(), 'casco.txt', 'Casco: inteiro', 'Registra o casco')
  const teste = salvar(rodar(base, 'git switch -c teste'), 'laser.txt', 'Laser sem trava', 'Testa o laser')
  const conserto = salvar(
    rodar(teste, 'git switch main', 'git switch -c conserto'),
    'bomba.txt',
    'Bomba: ligada',
    'Liga a bomba'
  )
  const main = salvar(rodar(conserto, 'git switch main'), 'luzes.txt', 'Luzes: acesas', 'Acende as luzes')
  return rodar(main, 'git merge teste')
}

const versaoIntrusa = () => {
  let repo = salvar(novo(), 'sensor.txt', 'Sensor: ligado', 'Liga o sensor')
  repo = salvar(repo, 'camera.txt', 'Câmera: ligada', 'Liga a câmera')
  repo = salvar(repo, 'sirene.txt', 'Sirene tocando sem parar', 'Testa a sirene')
  return salvar(repo, 'porta.txt', 'Porta: trancada', 'Tranca a porta')
}

const radarApagado = () => {
  const ramo = rodar(salvar(novo(), 'base.txt', 'Base 1', 'Registra a base'), 'git switch -c radar')
  const parte = salvar(ramo, 'radar.txt', 'Alcance: 2 km', 'Monta o radar')
  const pronto = salvar(parte, 'radar.txt', 'Alcance: 2 km\nAntena: norte', 'Aponta a antena')
  return rodar(pronto, 'git switch main', 'git branch -D radar')
}

const MEU_CASCO = 'Lado esquerdo: soldado'
const CASCO_DA_COLEGA = 'Lado direito: soldado'
const cascoAtrasado = () => {
  const base = salvar(novo(), 'casco.txt', 'Casco: com rachaduras', 'Registra as rachaduras')
  const enviado = rodar(base, `git remote add origin ${ENDERECO}`, 'git push -u origin main')
  const comColega = comNovidadeNoGitHub(enviado, 'casco.txt', CASCO_DA_COLEGA, 'Solda o lado direito')
  return salvar(rodar(comColega, 'git switch -c casco'), 'casco.txt', MEU_CASCO, 'Solda o lado esquerdo')
}

/** Modo difícil: a pessoa vê só o problema e o que precisa ficar certo, sem ordem. */
export const dificil: Fase[] = [
  {
    id: 'calibragem-perdida',
    modo: 'dificil',
    tipo: 'terminal',
    livre: true,
    titulo: 'A calibragem sumiu',
    resumo: 'Alguém usou git reset --hard, e os números do motor desapareceram.',
    profundidade: 600,
    historia:
      'A versão “Calibra o motor” não aparece mais no histórico nem no desenho. Depois do acidente, a equipe ainda guardou outra versão. Será que os números se perderam?',
    aprendeu: ['git reflog', 'git cherry-pick'],
    guia: '/guia/troubleshooting/recover-commit',
    inicio: motorPerdido,
    objetivos: [
      {
        titulo: 'A main tem a calibragem do motor',
        texto: 'Os números precisam estar no motor.txt e guardados em uma versão.',
        dica: 'O Git anota todos os lugares por onde você passou, até os que sumiram do histórico. Quem mostra é o git reflog.',
        feito: (ctx) => (local(ctx)['motor.txt'] ?? '').includes('Calibragem: 7, 4, 9'),
        solucao: [
          digitar('git reflog'),
          digitar(`git cherry-pick ${codigoDe(motorPerdido(), 'Calibra o motor')}`)
        ]
      },
      {
        titulo: 'A main ainda tem o painel',
        texto: 'A versão que a equipe guardou depois não pode se perder.',
        dica: 'Voltar com reset levaria o painel embora. Existe um comando que copia uma versão só: git cherry-pick, com o código dela.',
        feito: (ctx) => 'painel.txt' in local(ctx),
        solucao: []
      }
    ]
  },
  {
    id: 'gaveta-esquecida',
    modo: 'dificil',
    tipo: 'terminal',
    livre: true,
    titulo: 'O que ficou na gaveta',
    resumo: 'Alguém guardou o conserto da válvula com git stash e foi dormir.',
    profundidade: 1200,
    historia:
      'O conserto da válvula está na gaveta do Git e devia estar na branch reator. Só que o recado do turno, em turno.txt, ainda não foi salvo na main.',
    aprendeu: ['Limpar a pasta antes de abrir a gaveta', 'git stash pop em outra branch'],
    guia: '/guia/undo-changes/git-stash',
    inicio: gavetaEsquecida,
    objetivos: [
      {
        titulo: 'A branch reator tem a válvula fechada',
        texto: 'Guardada em uma versão, no valvula.txt.',
        dica: 'Vá para a reator com a pasta limpa, use git stash pop e guarde a mudança com git commit -am.',
        feito: (ctx) => (local(ctx, 'reator')['valvula.txt'] ?? '').includes(VALVULA),
        solucao: [
          digitar('git commit -am "Anota o turno"'),
          digitar('git switch reator'),
          digitar('git stash pop'),
          digitar('git commit -am "Fecha a válvula"')
        ]
      },
      {
        titulo: 'A main tem o recado do turno',
        texto: 'Guardado em uma versão, no turno.txt.',
        dica: 'Você já está na main, e o recado já está na pasta. Falta guardar com git commit -am e uma mensagem.',
        feito: (ctx) => (local(ctx)['turno.txt'] ?? '').includes(RECADO),
        solucao: []
      },
      {
        titulo: 'A main continua com a válvula aberta',
        texto: 'O conserto ainda não foi testado, então fica só na reator.',
        dica: 'Se a válvula fechada foi guardada na main, clique em Recomeçar.',
        feito: (ctx) => !(local(ctx)['valvula.txt'] ?? '').includes(VALVULA),
        solucao: []
      }
    ]
  },
  {
    id: 'oxigenio',
    modo: 'dificil',
    tipo: 'terminal',
    livre: true,
    titulo: 'Quem mexeu no oxigênio?',
    resumo: 'O nível caiu de 100% para 10%, e nenhuma mensagem fala disso.',
    profundidade: 1800,
    historia:
      'O oxigenio.txt mudou em alguma das cinco versões, com uma mensagem que não ajuda. Encontre a culpada e desfaça só ela.',
    aprendeu: ['git show', 'git revert de uma versão antiga'],
    guia: '/guia/undo-changes/git-revert',
    inicio: oxigenioCaindo,
    objetivos: [
      {
        titulo: 'O oxigênio voltou para 100% na main',
        texto: 'O valor precisa estar guardado em uma versão.',
        dica: 'Pegue os códigos com git log --oneline e olhe cada versão com git show e o código. Quando achar a culpada, use git revert com o código dela.',
        feito: (ctx) => (local(ctx)['oxigenio.txt'] ?? '').includes('100%'),
        solucao: [
          digitar('git log --oneline'),
          digitar('git show HEAD~2'),
          digitar(`git revert --no-edit ${codigoDe(oxigenioCaindo(), 'Arruma a escrita')}`)
        ]
      },
      {
        titulo: 'O trabalho da equipe continua na main',
        texto: 'A comida e a luz da cozinha vieram depois e estão certas.',
        dica: 'Não volte com reset: ele tira tudo que veio depois. O revert desfaz uma versão só.',
        feito: (ctx) => 'comida.txt' in local(ctx) && (local(ctx)['luzes.txt'] ?? '').includes('Cozinha'),
        solucao: []
      }
    ]
  },
  {
    id: 'juncao-errada',
    modo: 'dificil',
    tipo: 'terminal',
    livre: true,
    titulo: 'Juntaram a branch errada',
    resumo: 'O laser sem trava entrou na main no lugar do conserto da bomba.',
    profundidade: 2600,
    historia:
      'Era para juntar a branch conserto, mas alguém juntou a branch teste. Nada foi enviado ao GitHub, então dá para voltar atrás.',
    aprendeu: ['Desfazer uma junção', 'git reset --hard HEAD~1'],
    guia: '/guia/troubleshooting/undo-merge',
    inicio: juncaoErrada,
    objetivos: [
      {
        titulo: 'A main tem a bomba ligada',
        texto: 'Ela está na branch conserto.',
        dica: 'Primeiro desfaça a junção errada. Depois use git merge conserto.',
        feito: (ctx) => 'bomba.txt' in local(ctx),
        solucao: [digitar('git reset --hard HEAD~1'), digitar('git merge conserto')]
      },
      {
        titulo: 'O laser saiu da main',
        texto: 'Nem o arquivo, nem a versão “Testa o laser” no histórico dela.',
        dica: 'A junção foi a última versão da main. O git reset --hard HEAD~1 volta para antes dela.',
        feito: ({ repo }) => !temNoHistorico(repo, 'main', 'Testa o laser'),
        solucao: []
      },
      {
        titulo: 'A main ainda tem as luzes',
        texto: 'Elas foram acesas antes da junção.',
        dica: 'Se você voltou versões demais, veja o caminho com git reflog e volte para o ponto certo.',
        feito: (ctx) => 'luzes.txt' in local(ctx),
        solucao: []
      },
      {
        titulo: 'A branch teste continua existindo',
        texto: 'A equipe do laser ainda vai usar.',
        dica: 'Não apague a branch teste. Só a main precisa mudar.',
        feito: ({ repo }) => temNoHistorico(repo, 'teste', 'Testa o laser'),
        solucao: []
      }
    ]
  },
  {
    id: 'dois-planos',
    modo: 'dificil',
    tipo: 'terminal',
    livre: true,
    titulo: 'Dois planos, uma saída',
    resumo: 'As equipes norte e sul escreveram o plano na mesma linha.',
    profundidade: 3400,
    historia:
      'A estação precisa de um plano só. As branches norte e sul mudaram o mesmo arquivo, e as duas estão certas.',
    aprendeu: ['Juntar duas branches seguidas', 'Resolver um conflito escrevendo'],
    guia: '/guia/troubleshooting/merge-conflicts',
    inicio: doisPlanos,
    objetivos: [
      {
        titulo: 'As duas branches estão na main',
        texto: 'As versões do norte e do sul precisam fazer parte dela.',
        dica: 'Junte uma de cada vez, com git merge e o nome da branch. A segunda vai dar conflito.',
        feito: ({ repo }) => {
          const main = ancestrais(repo, repo.ramos.main ?? 0)
          const pontas = ['Plano do norte', 'Plano do sul'].map((m) =>
            repo.commits.find((c) => c.mensagem === m)
          )
          return pontas.every((c) => c && main.has(c.id))
        },
        solucao: [
          digitar('git merge norte'),
          digitar('git merge sul'),
          { arquivo: 'plano.txt', texto: `${NORTE}\n${SUL}` },
          digitar('git add plano.txt'),
          digitar('git commit --no-edit')
        ]
      },
      {
        titulo: 'O plano.txt tem as duas tarefas',
        texto: 'Consertar a antena e fechar o vazamento, em uma versão guardada.',
        dica: 'Edite o plano.txt, apague as três linhas de marcas e deixe os dois textos. Depois use git add e git commit --no-edit.',
        feito: (ctx) => [NORTE, SUL].every((linha) => (local(ctx)['plano.txt'] ?? '').includes(linha)),
        solucao: []
      }
    ]
  },
  {
    id: 'versao-intrusa',
    modo: 'dificil',
    tipo: 'terminal',
    livre: true,
    titulo: 'A sirene não para',
    resumo: 'Uma versão de teste entrou no meio do histórico da main.',
    profundidade: 4600,
    historia:
      'A versão “Testa a sirene” devia estar em uma branch chamada sirene. Ela ficou no meio da main, com uma versão boa depois. Nada foi enviado ainda.',
    aprendeu: ['Tirar uma versão do meio do histórico', 'Combinar branch, reset e cherry-pick'],
    guia: '/guia/troubleshooting/wrong-branch',
    inicio: versaoIntrusa,
    objetivos: [
      {
        titulo: 'A branch sirene tem o teste',
        texto: 'A versão “Testa a sirene” precisa estar no histórico dela.',
        dica: 'Crie a branch sirene antes de mexer na main. Ela segura todas as versões que existem agora.',
        feito: ({ repo }) => temNoHistorico(repo, 'sirene', 'Testa a sirene'),
        solucao: [
          digitar('git branch sirene'),
          digitar('git reset --hard HEAD~2'),
          digitar('git cherry-pick sirene')
        ]
      },
      {
        titulo: 'O teste saiu do histórico da main',
        texto: 'Desfazer com uma versão nova não basta: ele não pode aparecer no log.',
        dica: 'Volte a main para antes do teste, com git reset --hard HEAD~2.',
        feito: ({ repo }) => !temNoHistorico(repo, 'main', 'Testa a sirene'),
        solucao: []
      },
      {
        titulo: 'A main tem a câmera e a porta',
        texto: 'Uma veio antes do teste, e a outra veio depois.',
        dica: 'A porta sai junto quando você volta duas versões. Traga só ela com git cherry-pick e o código da versão.',
        feito: (ctx) => 'camera.txt' in local(ctx) && 'porta.txt' in local(ctx),
        solucao: []
      }
    ]
  },
  {
    id: 'sem-sinal',
    modo: 'dificil',
    tipo: 'terminal',
    livre: true,
    titulo: 'O alerta não chega',
    resumo: 'O GitHub recusa o envio, e você ainda tem uma anotação pela metade.',
    profundidade: 6200,
    historia:
      'Você precisa enviar o alerta da porta, mas alguém da equipe enviou outro antes. E há uma anotação em notas.txt que não está pronta para virar versão.',
    aprendeu: ['git stash antes do pull', 'Conflito vindo do GitHub'],
    guia: '/guia/troubleshooting/rejected-push',
    inicio: semSinal,
    objetivos: [
      {
        titulo: 'O GitHub tem os dois alertas',
        texto: 'O da porta travada e o da água no chão, no alerta.txt.',
        dica: 'Receba com git pull --no-rebase --no-edit, resolva o conflito deixando os dois alertas e só então envie.',
        feito: (ctx) =>
          [MEU_ALERTA, ALERTA_DA_COLEGA].every((linha) =>
            (noGitHub(ctx)['alerta.txt'] ?? '').includes(linha)
          ),
        solucao: [
          digitar('git stash'),
          digitar('git pull --no-rebase --no-edit'),
          { arquivo: 'alerta.txt', texto: `${MEU_ALERTA}\n${ALERTA_DA_COLEGA}` },
          digitar('git add alerta.txt'),
          digitar('git commit --no-edit'),
          digitar('git push'),
          digitar('git stash pop')
        ]
      },
      {
        titulo: 'A sua anotação continua na pasta',
        texto: 'O notas.txt precisa ter o lembrete das 18h.',
        dica: 'O git stash guarda o que não está pronto, e o git stash pop devolve depois.',
        feito: ({ repo }) => (repo.pasta['notas.txt'] ?? '').includes(NOTA),
        solucao: []
      },
      {
        titulo: 'A anotação não foi para o GitHub',
        texto: 'Ela é só sua, por enquanto.',
        dica: 'Não use git add no notas.txt. Se já usou, clique em Recomeçar.',
        feito: (ctx) => !(noGitHub(ctx)['notas.txt'] ?? '').includes(NOTA),
        solucao: []
      }
    ]
  },
  {
    id: 'radar-apagado',
    modo: 'dificil',
    tipo: 'terminal',
    livre: true,
    titulo: 'Apagaram o radar',
    resumo: 'A branch radar foi apagada à força, com duas versões que ninguém juntou.',
    profundidade: 7600,
    historia:
      'Alguém usou git branch -D radar na faxina. O radar.txt não está em lugar nenhum, e a estação está navegando às cegas.',
    aprendeu: ['Recuperar uma branch apagada', 'git branch com um código'],
    guia: '/guia/troubleshooting/recover-branch',
    inicio: radarApagado,
    objetivos: [
      {
        titulo: 'A branch radar existe de novo, completa',
        texto: 'Com as duas versões: “Monta o radar” e “Aponta a antena”.',
        dica: 'Ache o código de “Aponta a antena” com git reflog. O git branch aceita um nome e um código: git branch radar e o código.',
        feito: ({ repo }) =>
          ['Monta o radar', 'Aponta a antena'].every((m) => temNoHistorico(repo, 'radar', m)),
        solucao: [
          digitar('git reflog'),
          digitar(`git branch radar ${codigoDe(radarApagado(), 'Aponta a antena')}`)
        ]
      },
      {
        titulo: 'A main continua sem o radar',
        texto: 'Ele ainda não foi revisado.',
        dica: 'Use git branch, que não mexe na main. Se o radar já entrou nela, clique em Recomeçar.',
        feito: (ctx) => !('radar.txt' in local(ctx)),
        solucao: []
      }
    ]
  },
  {
    id: 'casco-atrasado',
    modo: 'dificil',
    tipo: 'terminal',
    livre: true,
    titulo: 'O casco pela metade',
    resumo: 'Você soldou um lado, e a colega soldou o outro. O GitHub precisa dos dois.',
    profundidade: 9000,
    historia:
      'O seu conserto está na branch casco. Enquanto isso, a main do GitHub recebeu o conserto da colega, no mesmo arquivo. A revisão só aceita a sua branch se ela estiver atualizada.',
    aprendeu: ['Atualizar uma branch com a main', 'Resolver o conflito antes de enviar'],
    guia: '/guia/branch-management/sync-with-main',
    inicio: cascoAtrasado,
    objetivos: [
      {
        titulo: 'A branch casco está no GitHub com os dois lados',
        texto: 'O esquerdo e o direito, no casco.txt.',
        dica: 'Na branch casco, junte a main atualizada, resolva o conflito com os dois textos e use git push -u origin casco.',
        feito: (ctx) =>
          [MEU_CASCO, CASCO_DA_COLEGA].every((linha) =>
            (noGitHub(ctx, 'casco')['casco.txt'] ?? '').includes(linha)
          ),
        solucao: [
          digitar('git switch main'),
          digitar('git pull'),
          digitar('git switch casco'),
          digitar('git merge main'),
          { arquivo: 'casco.txt', texto: `${MEU_CASCO}\n${CASCO_DA_COLEGA}` },
          digitar('git add casco.txt'),
          digitar('git commit --no-edit'),
          digitar('git push -u origin casco')
        ]
      },
      {
        titulo: 'A branch casco inclui a versão da colega',
        texto: 'Copiar o texto à mão não vale: “Solda o lado direito” precisa estar no histórico.',
        dica: 'É a junção que traz o histórico. Use git merge, com main ou origin/main.',
        feito: ({ repo }) => temNoHistorico(repo, 'casco', 'Solda o lado direito'),
        solucao: []
      },
      {
        titulo: 'A sua main está igual à do GitHub',
        texto: 'Atualizada com o conserto da colega, e sem o seu.',
        dica: 'Vá para a main e use git pull.',
        feito: ({ repo }) => repo.ramos.main === repo.noGitHub.main,
        solucao: []
      }
    ]
  },
  {
    id: 'blecaute',
    modo: 'dificil',
    tipo: 'terminal',
    livre: true,
    titulo: 'Blecaute no fundo do mar',
    resumo: 'O conserto está na branch errada, junto com uma senha. A estação depende de você.',
    profundidade: 10900,
    historia:
      'A última versão da main tem o conserto do gerador, mas devia estar em uma branch chamada reparo. Pior: o arquivo senha.txt foi junto. Nada foi enviado ainda.',
    aprendeu: ['Mover uma versão de branch', 'Tirar um arquivo antes de enviar'],
    guia: '/guia/troubleshooting/wrong-branch',
    inicio: blecaute,
    objetivos: [
      {
        titulo: 'A branch reparo está no GitHub com o conserto',
        texto: 'A equipe vai procurar o conserto.txt lá.',
        dica: 'Crie a branch reparo enquanto a versão ainda está aqui. O envio é o último passo: git push -u origin reparo',
        feito: (ctx) => (noGitHub(ctx, 'reparo')['conserto.txt'] ?? '').includes(CONSERTO),
        solucao: [
          digitar('git branch reparo'),
          digitar('git reset --hard HEAD~1'),
          digitar('git switch reparo'),
          digitar('git rm --cached senha.txt'),
          digitar('git commit --amend --no-edit'),
          digitar('git push -u origin reparo')
        ]
      },
      {
        titulo: 'A sua main está igual à do GitHub',
        texto: 'O conserto não pode ficar nela.',
        dica: 'Na main, git reset --hard HEAD~1 volta uma versão. Só faça isso depois de criar a branch reparo.',
        feito: ({ repo }) => repo.ramos.main === repo.noGitHub.main,
        solucao: []
      },
      {
        titulo: 'A senha nunca chegou ao GitHub',
        texto: 'Nem em uma versão antiga: quem olha o histórico encontra.',
        dica: 'Na branch reparo, tire o arquivo com git rm --cached e refaça a versão com git commit --amend --no-edit.',
        feito: ({ repo }) =>
          Object.values(repo.noGitHub).every((ponta) =>
            [...ancestrais(repo, ponta)].every((id) => !('senha.txt' in (repo.commits[id]?.arvore ?? {})))
          ),
        solucao: []
      },
      {
        titulo: 'Tudo que importa está guardado',
        texto: 'Nenhuma mudança pela metade no fim.',
        dica: 'Use git status para ver se ficou alguma coisa para trás.',
        feito: ({ repo }) => estaLimpo(repo) && !repo.gaveta?.length,
        solucao: []
      }
    ]
  }
]
