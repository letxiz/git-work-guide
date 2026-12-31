'use client'

import { useSyncExternalStore } from 'react'
import { lerModo, type Modo } from '@/lib/jogo/modos'
import { criarGuardado } from './guardado'

const { ler, guardar, assinar } = criarGuardado('modo')

export const useModo = (): Modo => lerModo(useSyncExternalStore(assinar, ler, () => null))
export const escolherModo = (modo: Modo) => guardar(modo)
