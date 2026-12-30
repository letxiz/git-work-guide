import type { Repositorio } from './repositorio'
import { executar } from './terminal'
import type { Contexto, FaseDeTerminal } from './tiposDaFase'

export interface Linha {
  id: number
  tipo: 'comando' | 'saida' | 'explicacao' | 'erro' | 'objetivo'
  texto: string
}

export interface Partida {
  repo: Repositorio
  linhas: Linha[]
  /** Objetivos cumpridos, pela posição na fase. */
  feitos: number[]
  /** Objetivos em que a pessoa pediu a dica. */
  dicas: number[]
}

export type Jogada =
  | { tipo: 'comando'; texto: string }
  | { tipo: 'arquivo'; nome: string; texto: string }
  | { tipo: 'dica'; objetivo: number }
  | { tipo: 'recomecar' }

type LinhaNova = Omit<Linha, 'id'>

function escrever(linhas: Linha[], novas: LinhaNova[]): Linha[] {
  const proximo = (linhas.at(-1)?.id ?? -1) + 1
  return [...linhas, ...novas.map((linha, i) => ({ ...linha, id: proximo + i }))]
}

/** Em ordem, um objetivo só vale depois do anterior. No modo livre, vale o que está certo agora. */
function cumpridos(fase: FaseDeTerminal, antes: number[], ctx: Contexto): number[] {
  const todos = fase.objetivos.map((_, i) => i)
  if (fase.livre) return todos.filter((i) => fase.objetivos[i]?.feito(ctx))
  const parou = todos.find((i) => i >= antes.length && !fase.objetivos[i]?.feito(ctx))
  return todos.slice(0, parou)
}

export function comecar(fase: FaseDeTerminal): Partida {
  const repo = fase.inicio()
  const feitos = fase.livre ? cumpridos(fase, [], { repo, ultimo: '', deuCerto: true }) : []
  return { repo, linhas: [], feitos, dicas: [] }
}

export const terminou = (fase: FaseDeTerminal, partida: Partida) =>
  partida.feitos.length >= fase.objetivos.length

export function contarEstrelas(dicas: number) {
  if (dicas === 0) return 3
  return dicas <= 2 ? 2 : 1
}

function avancar(fase: FaseDeTerminal, partida: Partida, ctx: Contexto): Partida {
  const feitos = cumpridos(fase, partida.feitos, ctx)
  const novos = feitos
    .filter((i) => !partida.feitos.includes(i))
    .map((i): LinhaNova => ({ tipo: 'objetivo', texto: fase.objetivos[i]?.titulo ?? '' }))
  return { ...partida, feitos, linhas: escrever(partida.linhas, novos) }
}

export function jogar(fase: FaseDeTerminal, partida: Partida, jogada: Jogada): Partida {
  switch (jogada.tipo) {
    case 'recomecar':
      return comecar(fase)

    case 'dica':
      return partida.dicas.includes(jogada.objetivo)
        ? partida
        : { ...partida, dicas: [...partida.dicas, jogada.objetivo] }

    case 'arquivo': {
      const repo = { ...partida.repo, pasta: { ...partida.repo.pasta, [jogada.nome]: jogada.texto } }
      return avancar(fase, { ...partida, repo }, { repo, ultimo: '', deuCerto: true })
    }

    case 'comando': {
      const texto = jogada.texto.trim().replace(/\s+/g, ' ')
      if (!texto) return partida
      if (texto === 'clear' || texto === 'cls') return { ...partida, linhas: [] }
      const { repo, saida, explicacao, ok } = executar(partida.repo, texto)
      const linhas = escrever(partida.linhas, [
        { tipo: 'comando', texto },
        ...saida.map((linha): LinhaNova => ({ tipo: 'saida', texto: linha })),
        { tipo: ok ? 'explicacao' : 'erro', texto: explicacao }
      ])
      return avancar(fase, { ...partida, repo, linhas }, { repo, ultimo: texto, deuCerto: ok })
    }
  }
}
