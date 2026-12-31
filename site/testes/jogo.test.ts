import { describe, expect, it } from 'vitest'
import { desenhar } from '@/lib/jogo/desenho'
import { fases, fasesDoModo, type FaseDeTerminal, type Passo } from '@/lib/jogo/fases'
import { lerModo, modos } from '@/lib/jogo/modos'
import { comecar, contarEstrelas, jogar, terminou, type Partida } from '@/lib/jogo/partida'
import { conquistas, lerProgresso, proximaFase, registrar } from '@/lib/jogo/progresso'
import {
  arvoreAtual,
  commitsConhecidos,
  repositorioVazio,
  resolverConflito,
  situacao,
  temMarcas,
  type Repositorio
} from '@/lib/jogo/repositorio'
import { executar, separar } from '@/lib/jogo/terminal'
import { paginas } from '@/lib/navegacao'

const deTerminal = fases.filter((f): f is FaseDeTerminal => f.tipo === 'terminal')
const aplicar = (fase: FaseDeTerminal, partida: Partida, passo: Passo) =>
  jogar(
    fase,
    partida,
    'comando' in passo
      ? { tipo: 'comando', texto: passo.comando }
      : { tipo: 'arquivo', nome: passo.arquivo, texto: passo.texto }
  )

describe.each(deTerminal.map((f) => [f.id, f] as const))('fase %s', (_, fase) => {
  it('dá para terminar com a solução guardada', () => {
    let partida = comecar(fase)
    expect(terminou(fase, partida)).toBe(false)
    fase.objetivos.forEach((objetivo, i) => {
      if (!fase.livre) expect(partida.feitos.length, `antes de "${objetivo.titulo}"`).toBe(i)
      for (const passo of objetivo.solucao) {
        partida = aplicar(fase, partida, passo)
        const deuErro = partida.linhas.some((l) => l.tipo === 'erro' && /^Não achei|treino/.test(l.texto))
        expect(deuErro, JSON.stringify(passo)).toBe(false)
      }
      if (!fase.livre) expect(partida.feitos.length, `depois de "${objetivo.titulo}"`).toBe(i + 1)
    })
    expect(terminou(fase, partida)).toBe(true)
  })

  it('segue o jeito de jogar do modo', () => {
    for (const o of fase.objetivos) {
      const comandos = o.solucao.flatMap((p) => ('comando' in p ? [p.comando] : []))
      if (fase.modo === 'facil') {
        expect(o.pecas).toBeUndefined()
        if (comandos.length) expect(o.ensina ?? o.dica, o.titulo).toBeTruthy()
        if (o.ensina) expect(comandos).toEqual([o.ensina])
      }
      if (fase.modo === 'intermediario') {
        expect(o.ensina).toBeUndefined()
        if (!comandos.length) continue
        expect(comandos).toEqual([o.dica])
        // As peças formam o comando, há pelo menos uma sobrando e elas não vêm na ordem certa.
        const certas = comandos[0]!.match(/"[^"]*"|\S+/g)!
        expect(o.pecas).toEqual(expect.arrayContaining(certas))
        expect(new Set(o.pecas).size).toBe(o.pecas!.length)
        expect(o.pecas!.length).toBeGreaterThan(certas.length)
        expect(o.pecas!.join(' ')).not.toContain(comandos[0])
      }
      if (fase.modo === 'dificil') {
        expect(fase.livre).toBe(true)
        expect(o.ensina ?? o.pecas).toBeUndefined()
        expect(o.dica, o.titulo).toBeTruthy()
      }
    }
  })

  it('aponta para uma página do guia que existe', () => {
    expect(paginas.map((p) => p.href)).toContain(fase.guia)
  })
})

function rodar(repo: Repositorio, ...comandos: string[]) {
  return comandos.reduce((r, c) => {
    const resposta = executar(r, c)
    expect(resposta.ok, `${c}: ${resposta.explicacao}`).toBe(true)
    return resposta.repo
  }, repo)
}
const escrever = (repo: Repositorio, texto: string, arquivo = 'a.txt') => ({
  ...repo,
  pasta: { ...repo.pasta, [arquivo]: texto }
})
const base = () =>
  rodar(repositorioVazio({ 'a.txt': 'um' }), 'git init', 'git add .', 'git commit -m "primeira"')

describe('git em miniatura', () => {
  it('não altera o repositório recebido', () => {
    const repo = base()
    const copia = structuredClone(repo)
    executar(escrever(repo, 'dois'), 'git commit -am "x"')
    executar(repo, 'git switch -c nova')
    expect(repo).toEqual(copia)
  })

  it('explica em português o que deu errado e não muda nada', () => {
    for (const cmd of [
      'git comit',
      'commit',
      'git add nada.txt',
      'git switch nada',
      'git push',
      'git commit -m "sem fechar',
      'git revert zzzz',
      'git constructor',
      'dir'
    ]) {
      const repo = base()
      const r = executar(repo, cmd)
      expect(r.ok, cmd).toBe(false)
      expect(r.explicacao, cmd).toBeTruthy()
      expect(r.repo).toEqual(repo)
    }
  })

  it('exige git add e mensagem antes do commit', () => {
    const mudado = escrever(base(), 'dois')
    expect(executar(mudado, 'git commit -m "x"').ok).toBe(false)
    expect(executar(rodar(mudado, 'git add a.txt'), 'git commit').ok).toBe(false)
  })

  it('não troca de caminho se isso fosse apagar uma mudança', () => {
    const repo = escrever(base(), 'dois')
    const nova = rodar(repo, 'git switch -c nova', 'git add .', 'git commit -m "dois"')
    expect(executar(escrever(nova, 'três'), 'git switch main').ok).toBe(false)
    expect(rodar(nova, 'git switch main').pasta['a.txt']).toBe('um')
  })

  it('cancela uma junção com conflito', () => {
    const nova = rodar(
      escrever(rodar(base(), 'git switch -c nova'), 'dois'),
      'git add .',
      'git commit -m "dois"',
      'git switch main'
    )
    const main = rodar(escrever(nova, 'três'), 'git add .', 'git commit -m "três"')
    const conflito = executar(main, 'git merge nova')
    expect(conflito.repo.juncao).toBeDefined()
    expect(executar(conflito.repo, 'git add .').ok).toBe(false)
    expect(rodar(conflito.repo, 'git merge --abort').pasta['a.txt']).toBe('três')
  })

  it('protege uma branch que ainda não foi juntada', () => {
    const nova = rodar(
      escrever(rodar(base(), 'git switch -c nova'), 'dois'),
      'git add .',
      'git commit -m "dois"',
      'git switch main'
    )
    expect(executar(nova, 'git branch -d nova').ok).toBe(false)
    expect(executar(nova, 'git branch -D nova').ok).toBe(true)
  })

  it('revert desfaz sem apagar a versão antiga', () => {
    const repo = rodar(escrever(base(), 'dois'), 'git commit -am "dois"', 'git revert --no-edit HEAD')
    expect(arvoreAtual(repo)['a.txt']).toBe('um')
    expect(commitsConhecidos(repo)).toHaveLength(3)
    expect(situacao(repo).alterados).toEqual([])
  })

  const emDuasVersoes = () => rodar(escrever(base(), 'dois'), 'git commit -am "dois"')

  it('reset leva os textos, a separação ou nada, conforme a opção', () => {
    const [soft, misto, hard] = ['--soft', '--mixed', '--hard'].map((o) =>
      rodar(emDuasVersoes(), `git reset ${o} HEAD~1`)
    )
    expect([soft, misto, hard].map((r) => r!.pasta['a.txt'])).toEqual(['dois', 'dois', 'um'])
    expect([soft, misto, hard].map((r) => situacao(r!).preparados.length)).toEqual([1, 0, 0])
  })

  it('reflog encontra uma versão que saiu do histórico', () => {
    const repo = rodar(emDuasVersoes(), 'git reset --hard HEAD~1')
    expect(commitsConhecidos(repo)).toHaveLength(1)
    expect(executar(repo, 'git reflog').saida).toHaveLength(3)
    expect(rodar(repo, 'git branch volta HEAD@{1}', 'git switch volta').pasta['a.txt']).toBe('dois')
  })

  it('stash guarda e devolve a mudança', () => {
    const guardado = rodar(escrever(base(), 'dois'), 'git stash')
    expect(guardado.pasta['a.txt']).toBe('um')
    const devolvido = rodar(guardado, 'git stash pop')
    expect(devolvido.pasta['a.txt']).toBe('dois')
    expect(devolvido.gaveta).toEqual([])
  })

  it('amend troca a última versão sem criar outra', () => {
    const repo = rodar(escrever(base(), 'dois'), 'git add .', 'git commit --amend --no-edit')
    expect(commitsConhecidos(repo).map((c) => c.mensagem)).toEqual(['primeira'])
    expect(arvoreAtual(repo)['a.txt']).toBe('dois')
  })

  it('nenhum comando apaga um arquivo que o Git não acompanha', () => {
    const comIgnorado = escrever(escrever(emDuasVersoes(), 'senha.txt', '.gitignore'), 'coral', 'senha.txt')
    expect(situacao(comIgnorado).novos.map((m) => m.arquivo)).toEqual(['.gitignore'])
    for (const cmd of ['git reset --hard HEAD~1', 'git revert HEAD', 'git switch -c x', 'git add .'])
      expect(rodar(comIgnorado, cmd).pasta['senha.txt'], cmd).toBe('coral')
    expect('senha.txt' in rodar(comIgnorado, 'git add .').preparo).toBe(false)
  })

  it.each(['$ git init', '> git init', 'C:\\Users\\Ana> git init', 'PS C:\\Users\\Ana> git init'])(
    'avisa para não copiar o começo da linha: %s',
    (texto) => {
      const r = executar(repositorioVazio(), texto)
      expect(r.ok).toBe(false)
      expect(r.explicacao).toMatch(/Não copie.*Digite só: git init$/)
    }
  )

  it('responde a qualquer nome, até os que o JavaScript já usa', () => {
    for (const nome of ['constructor', 'toString', '__proto__', 'origin/constructor', 'toString~1']) {
      for (const c of ['switch', 'switch -c', 'add', 'branch', 'merge', 'reset', 'restore', 'show', 'rm']) {
        const r = executar(base(), `git ${c} ${nome}`)
        expect(r.ok, `${c} ${nome}`).toBe(false)
        expect(r.explicacao).toContain(nome)
      }
    }
    expect(executar(escrever(base(), 'dois'), 'git commit -am constructor').ok).toBe(true)
  })

  it('entende aspas retas e curvas', () => {
    expect(separar('git commit -m “olá mar”')).toEqual(['git', 'commit', '-m', 'olá mar'])
    expect(separar('git commit -m "aberta')).toBeNull()
  })

  it('resolve um conflito ficando com qualquer lado', () => {
    const texto = 'a\n<<<<<<< HEAD\nb\n=======\nc\n>>>>>>> x\nd'
    expect(resolverConflito(texto, 'minha')).toBe('a\nb\nd')
    expect(resolverConflito(texto, 'outra')).toBe('a\nc\nd')
    expect(resolverConflito(texto, 'ambas')).toBe('a\nb\nc\nd')
    expect(temMarcas(texto)).toBe(true)
  })
})

describe('partida', () => {
  const fase = deTerminal[0]!

  it('conta cada dica uma vez só', () => {
    const uma = jogar(fase, comecar(fase), { tipo: 'dica', objetivo: 0 })
    expect(jogar(fase, uma, { tipo: 'dica', objetivo: 0 }).dicas).toEqual([0])
    expect([0, 1, 2, 3].map(contarEstrelas)).toEqual([3, 2, 2, 1])
  })

  it('volta ao fácil quando o modo guardado não existe', () => {
    expect([lerModo(null), lerModo('xyz'), lerModo('facil')]).toEqual(['facil', 'facil', 'facil'])
  })

  it('tem 10 fases em cada modo, sem repetir nenhuma', () => {
    expect(new Set(fases.map((f) => f.id)).size).toBe(fases.length)
    expect(new Set(fases.map((f) => f.titulo)).size).toBe(fases.length)
    for (const { id } of modos) expect(fasesDoModo(id).length, id).toBe(10)
  })

  it('aceita quem se adianta', () => {
    const passos = ['git init', 'git add .', 'git status', 'git status']
    const partida = passos.reduce((p, texto) => jogar(fase, p, { tipo: 'comando', texto }), comecar(fase))
    expect(partida.feitos).toEqual([0, 1, 2])
  })

  it('não mostra no desenho o que a equipe enviou antes de você receber', () => {
    const resgate = deTerminal.find((f) => f.id === 'resgate')!
    const antes = desenhar(resgate.inicio())
    expect(antes.commits.some((c) => c.autor === 'colega')).toBe(false)
    const depois = desenhar(executar(resgate.inicio(), 'git fetch').repo)
    expect(depois.commits.some((c) => c.autor === 'colega')).toBe(true)
  })
})

describe('progresso', () => {
  it('ignora dados estranhos', () => {
    expect(lerProgresso('{')).toEqual({})
    expect(lerProgresso('null')).toEqual({})
    expect(lerProgresso('{"juntar":3,"conflito":99,"outra":2}')).toEqual({ juntar: 3 })
  })

  it('guarda a melhor nota e libera todas as conquistas no fim', () => {
    expect(registrar({ juntar: 3 }, 'juntar', 1).juntar).toBe(3)
    const tudo = Object.fromEntries(fases.map((f) => [f.id, 3]))
    expect(conquistas.every((c) => c.ganhou(tudo))).toBe(true)
    expect(conquistas.some((c) => c.ganhou({}))).toBe(false)
    expect(modos.some((m) => proximaFase(tudo, m.id))).toBe(false)
  })
})
