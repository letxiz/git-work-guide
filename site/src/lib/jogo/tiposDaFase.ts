import type { Modo } from './modos'
import type { Repositorio } from './repositorio'

export type Passo = { comando: string } | { arquivo: string; texto: string }

export interface Contexto {
  repo: Repositorio
  /** O último comando digitado, sem espaços sobrando. */
  ultimo: string
  deuCerto: boolean
}

export interface Objetivo {
  titulo: string
  texto: string
  /** Comando ensinado agora: aparece pronto, no modo fácil. */
  ensina?: string
  /** No modo difícil é uma pista em texto. Nos outros, é o comando. */
  dica?: string
  /** As peças para montar o comando, no modo intermediário. */
  pecas?: string[]
  feito: (ctx: Contexto) => boolean
  /** Um jeito de cumprir. Os testes jogam todas as fases com ele. */
  solucao: Passo[]
}

interface FaseBase {
  id: string
  modo: Modo
  titulo: string
  resumo: string
  profundidade: number
  aprendeu: string[]
  /** Página do guia para quem quiser saber mais. */
  guia: string
}

export interface FaseDeTerminal extends FaseBase {
  tipo: 'terminal'
  historia: string
  /** No modo difícil não há ordem: a fase acaba quando todos os objetivos estão certos ao mesmo tempo. */
  livre?: boolean
  inicio: () => Repositorio
  objetivos: Objetivo[]
}

export interface FaseDeLeitura extends FaseBase {
  tipo: 'versoes' | 'caminho'
}

export type Fase = FaseDeTerminal | FaseDeLeitura
