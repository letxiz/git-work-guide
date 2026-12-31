import { dificil } from './dificil'
import { facil } from './facil'
import { intermediario } from './intermediario'
import type { Modo } from './modos'
import type { Fase } from './tiposDaFase'

export type * from './tiposDaFase'

/** Cada modo é uma expedição, com fases próprias. */
export const fases: Fase[] = [...facil, ...intermediario, ...dificil]

export const fasesDoModo = (modo: Modo) => fases.filter((f) => f.modo === modo)

/** A fase de antes, na mesma expedição. */
export function faseAnterior(fase: Fase): Fase | undefined {
  const lista = fasesDoModo(fase.modo)
  return lista[lista.indexOf(fase) - 1]
}

/** A próxima fase da mesma expedição. */
export function faseSeguinte(fase: Fase): Fase | undefined {
  const lista = fasesDoModo(fase.modo)
  return lista[lista.indexOf(fase) + 1]
}
