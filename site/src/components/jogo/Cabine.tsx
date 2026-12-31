import { IconArrowLeft } from '@tabler/icons-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Icone } from '@/components/ui/Icone'
import { modos } from '@/lib/jogo/modos'
import { fasesDoModo, type Fase } from '@/lib/jogo/fases'
import css from './Cabine.module.css'
import { escolherModo } from './usarModo'

/** A moldura de todas as fases: título, progresso e o caminho de volta para o mapa. */
export function Cabine({
  fase,
  feito,
  total,
  acoes,
  children
}: {
  fase: Fase
  feito: number
  total: number
  acoes?: ReactNode
  children: ReactNode
}) {
  const lista = fasesDoModo(fase.modo)
  const modo = modos.find((m) => m.id === fase.modo)

  return (
    <div className={`${css.cabine} cabine`}>
      <div className={css.topo}>
        <Link href="/#fases" onClick={() => escolherModo(fase.modo)}>
          <Icone de={IconArrowLeft} /> Mapa
        </Link>
        <div className={css.nome}>
          <p>
            Modo {modo?.nome.toLowerCase()}: fase {lista.indexOf(fase) + 1} de {lista.length}, a{' '}
            {fase.profundidade.toLocaleString('pt-BR')} m
          </p>
          <h1>{fase.titulo}</h1>
        </div>
        {acoes}
      </div>
      <progress className={css.progresso} value={feito} max={total} aria-label="Progresso da fase" />
      {children}
    </div>
  )
}
