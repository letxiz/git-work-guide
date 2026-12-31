import { IconArrowLeft, IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import { modos } from '@/lib/jogo/modos'
import { faseAnterior, faseSeguinte, fasesDoModo, type Fase } from '@/lib/jogo/fases'
import css from './Cabine.module.css'
import { escolherModo } from './usarModo'
import { useProgresso } from './usarProgresso'

/** A moldura de todas as fases: título, progresso, a fase anterior, a próxima e a volta para o mapa. */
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
  const anterior = faseAnterior(fase)
  const seguinte = faseSeguinte(fase)
  const concluida = !!useProgresso()[fase.id]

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
        <nav className={css.vizinhas} aria-label="Fases">
          {anterior && (
            <Link className={botao.secundario} href={`/fase/${anterior.id}`}>
              <Icone de={IconChevronLeft} /> Anterior
            </Link>
          )}
          {seguinte && (
            // Depois de concluir a fase, este botão se destaca.
            <Link className={concluida ? botao.luz : botao.secundario} href={`/fase/${seguinte.id}`}>
              Próxima <Icone de={IconChevronRight} />
            </Link>
          )}
        </nav>
      </div>
      <progress className={css.progresso} value={feito} max={total} aria-label="Progresso da fase" />
      {children}
    </div>
  )
}
