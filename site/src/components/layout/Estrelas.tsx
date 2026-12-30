'use client'

import { IconStarFilled } from '@tabler/icons-react'
import Link from 'next/link'
import { useProgresso } from '@/components/jogo/usarProgresso'
import { ESTRELAS_POSSIVEIS, totalDeEstrelas } from '@/lib/jogo/progresso'
import css from './Estrelas.module.css'

export function Estrelas() {
  const total = totalDeEstrelas(useProgresso())
  return (
    <Link
      className={css.estrelas}
      href="/#conquistas"
      aria-label={`${total}/${ESTRELAS_POSSIVEIS} estrelas. Ver conquistas`}
    >
      <IconStarFilled size={17} aria-hidden="true" />
      <span>
        {total}
        <small>/{ESTRELAS_POSSIVEIS}</small>
      </span>
      <span className={css.barra} style={{ width: `${(total / ESTRELAS_POSSIVEIS) * 100}%` }} />
    </Link>
  )
}
