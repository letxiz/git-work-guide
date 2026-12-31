import { describe, expect, it } from 'vitest'
import { comandos } from '@/data/comandos'
import { buscarPasso, passos } from '@/data/diagnostico'
import { filtrarComandos } from '@/lib/busca'
import { paginas } from '@/lib/navegacao'
import { camposDosComandos, partesDoComando, trocas } from '@/lib/trocas'

const enderecos = new Set(paginas.map((p) => p.href))

describe('ajuda para erros', () => {
  it('toda resposta leva a um passo que existe', () => {
    for (const passo of Object.values(passos)) {
      if (passo.tipo === 'pergunta')
        for (const o of passo.opcoes) expect(() => buscarPasso(o.vai)).not.toThrow()
    }
  })

  it('todo passo é alcançável em até três perguntas', () => {
    const vistos = new Set<string>()
    const visitar = (id: string, perguntas: number) => {
      vistos.add(id)
      const passo = buscarPasso(id)
      if (passo.tipo === 'solucao') return expect(perguntas).toBeLessThanOrEqual(3)
      for (const o of passo.opcoes) visitar(o.vai, perguntas + 1)
    }
    visitar('inicio', 0)
    expect([...vistos].sort()).toEqual(Object.keys(passos).sort())
  })
})

it('comandos e soluções apontam para páginas que existem', () => {
  const links = [
    ...comandos.map((c) => c.link),
    ...Object.values(passos).flatMap((p) => (p.tipo === 'solucao' ? [p.link] : []))
  ]
  expect(links.filter((l) => !enderecos.has(l))).toEqual([])
})

it('nenhum comando mostra um marcador entre < >', () => {
  const todos = [
    ...comandos.map((c) => c.comando),
    ...Object.values(passos).flatMap((p) => (p.tipo === 'solucao' ? p.comandos.map((c) => c.cmd) : []))
  ]
  for (const cmd of todos)
    expect(
      partesDoComando(cmd)
        .map((p) => p.texto)
        .join('')
    ).not.toMatch(/[<>]/)
  expect(Object.values(trocas).every((t) => t.exemplo)).toBe(true)
})

describe('busca de comandos', () => {
  it('ignora acentos e maiúsculas', () => {
    expect(filtrarComandos(comandos, 'VERSÃO')).toEqual(filtrarComandos(comandos, 'versao'))
  })

  it('acha pelas palavras de quem está começando', () => {
    expect(filtrarComandos(comandos, 'subir').map((c) => c.comando)).toContain('git push')
    expect(filtrarComandos(comandos, 'xyz')).toEqual([])
  })

  it.each([
    ['voltar atrás', 'git reset --soft HEAD~1'],
    ['mudar de branch', 'git switch <branch>'],
    ['trocar de branch', 'git switch <branch>'],
    ['apagar arquivo', 'git rm --cached <arquivo>'],
    ['como salvar', 'git commit -m "mensagem"'],
    ['quero apagar uma branch', 'git branch -d <branch>']
  ])('entende o pedido "%s"', (pedido, comando) => {
    expect(filtrarComandos(comandos, pedido).map((c) => c.comando)).toContain(comando)
  })
})

describe('preencher comandos', () => {
  const escrever = (cmd: string, valores = {}) =>
    partesDoComando(cmd, valores)
      .map((p) => p.texto)
      .join('')

  it('usa o exemplo até a pessoa digitar', () => {
    expect(escrever('git add <arquivo>')).toBe('git add index.html')
    expect(escrever('git add <arquivo>', { '<arquivo>': ' bolo.txt ' })).toBe('git add bolo.txt')
  })

  it('põe aspas em nomes com espaço', () => {
    expect(escrever('git add <arquivo>', { '<arquivo>': 'meu bolo.txt' })).toBe('git add "meu bolo.txt"')
  })

  it('pede cada valor uma vez só', () => {
    expect(camposDosComandos(['git add <arquivo>', 'git restore <arquivo>', 'git push'])).toHaveLength(1)
  })
})
