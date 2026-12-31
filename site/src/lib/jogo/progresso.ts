import { fases, fasesDoModo } from './fases'
import type { Modo } from './modos'

/** Estrelas ganhas em cada fase. */
export type Progresso = Readonly<Record<string, number>>

export const ESTRELAS_POSSIVEIS = fases.length * 3

export function lerProgresso(texto: string | null): Progresso {
  if (!texto) return {}
  try {
    const dados: unknown = JSON.parse(texto)
    if (typeof dados !== 'object' || dados === null) return {}
    // Só aceita fases que existem e notas válidas: o que está no navegador pode ter sido alterado.
    return Object.fromEntries(
      fases.flatMap(({ id }) => {
        const nota = (dados as Record<string, unknown>)[id]
        return nota === 1 || nota === 2 || nota === 3 ? [[id, nota]] : []
      })
    )
  } catch {
    return {}
  }
}

/** Jogar de novo nunca piora a nota. */
export const registrar = (progresso: Progresso, fase: string, estrelas: number): Progresso => ({
  ...progresso,
  [fase]: Math.max(progresso[fase] ?? 0, estrelas)
})

export const totalDeEstrelas = (progresso: Progresso) =>
  Object.values(progresso).reduce((soma, n) => soma + n, 0)
/** A primeira fase da expedição que ainda não foi concluída. */
export const proximaFase = (progresso: Progresso, modo: Modo) =>
  fasesDoModo(modo).find((f) => !progresso[f.id])

const acabou = (progresso: Progresso, modo: Modo) => !proximaFase(progresso, modo)

export interface Conquista {
  id: string
  nome: string
  como: string
  ganhou: (progresso: Progresso) => boolean
}

export const conquistas: Conquista[] = [
  {
    id: 'versao',
    nome: 'Primeiro registro',
    como: 'Guarde a sua primeira versão',
    ganhou: (p) => !!p['primeira-versao']
  },
  {
    id: 'caminhos',
    nome: 'Dois caminhos, um só mar',
    como: 'Junte duas branches',
    ganhou: (p) => !!p.juntar
  },
  { id: 'calma', nome: 'Calma na pressão', como: 'Resolva um conflito', ganhou: (p) => !!p.conflito },
  {
    id: 'memoria',
    nome: 'Boa memória',
    como: 'Termine 3 fases de terminal sem pedir dica',
    ganhou: (p) => fases.filter((f) => f.tipo === 'terminal' && p[f.id] === 3).length >= 3
  },
  {
    id: 'detetive',
    nome: 'Detetive do histórico',
    como: 'Descubra quem mexeu no oxigênio',
    ganhou: (p) => !!p.oxigenio
  },
  {
    id: 'facil',
    nome: 'Primeiro mergulho',
    como: 'Termine o modo fácil',
    ganhou: (p) => acabou(p, 'facil')
  },
  {
    id: 'intermediario',
    nome: 'Chef do recife',
    como: 'Termine o modo intermediário',
    ganhou: (p) => acabou(p, 'intermediario')
  },
  {
    id: 'dificil',
    nome: 'Estação salva',
    como: 'Termine o modo difícil',
    ganhou: (p) => acabou(p, 'dificil')
  },
  {
    id: 'perfeito',
    nome: 'Mergulho perfeito',
    como: `Junte as ${ESTRELAS_POSSIVEIS} estrelas`,
    ganhou: (p) => totalDeEstrelas(p) === ESTRELAS_POSSIVEIS
  }
]
