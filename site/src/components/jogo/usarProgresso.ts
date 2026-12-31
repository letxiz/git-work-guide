'use client'

import { useMemo, useSyncExternalStore } from 'react'
import { lerProgresso, registrar } from '@/lib/jogo/progresso'
import { criarGuardado } from './guardado'

const { ler, guardar, assinar } = criarGuardado('progresso')

export function useProgresso() {
  const texto = useSyncExternalStore(assinar, ler, () => null)
  return useMemo(() => lerProgresso(texto), [texto])
}

export const concluirFase = (id: string, estrelas: number) =>
  guardar(JSON.stringify(registrar(lerProgresso(ler()), id, estrelas)))
export const apagarProgresso = () => guardar(null)
