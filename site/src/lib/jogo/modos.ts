export type Modo = 'facil' | 'intermediario' | 'dificil'

export interface InfoDoModo {
  id: Modo
  nome: string
  titulo: string
  resumo: string
}

/** Do mais fácil para o mais difícil. Cada um tem as próprias fases. */
export const modos: InfoDoModo[] = [
  {
    id: 'facil',
    nome: 'Fácil',
    titulo: 'Primeiro mergulho',
    resumo: 'Aprenda o básico, passo a passo. Cada comando novo aparece pronto.'
  },
  {
    id: 'intermediario',
    nome: 'Intermediário',
    titulo: 'Restaurante no recife',
    resumo: 'Resolva problemas do dia a dia de uma equipe, montando os comandos com peças.'
  }
]

export const lerModo = (texto: string | null): Modo => modos.find((m) => m.id === texto)?.id ?? 'facil'
export const modoSeguinte = (modo: Modo): InfoDoModo | undefined =>
  modos[modos.findIndex((m) => m.id === modo) + 1]
