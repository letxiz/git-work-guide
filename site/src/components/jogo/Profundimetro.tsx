'use client'

import { useEffect, useRef } from 'react'
import type { Fase } from '@/lib/jogo/fases'
import css from './Profundimetro.module.css'

/** Mostra a profundidade enquanto a pessoa rola o mapa. É só um enfeite, então o leitor de tela ignora. */
export function Profundimetro({ fases }: { fases: Fase[] }) {
  const caixa = useRef<HTMLDivElement>(null)
  const numero = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let quadro = 0
    function medir() {
      quadro = 0
      const mapa = caixa.current?.parentElement
      if (!mapa || !numero.current) return
      const { top, height } = mapa.getBoundingClientRect()
      // Posição do meio da tela, contada em fases.
      const ponto = ((innerHeight / 2 - top) / height) * fases.length - 0.5
      const i = Math.min(Math.max(Math.floor(ponto), 0), fases.length - 2)
      const parte = Math.min(Math.max(ponto - i, 0), 1)
      const [de, ate] = [fases[i]?.profundidade ?? 0, fases[i + 1]?.profundidade ?? 0]
      numero.current.textContent = Math.round(de + (ate - de) * parte).toLocaleString('pt-BR')
    }
    const agendar = () => (quadro ||= requestAnimationFrame(medir))
    medir()
    addEventListener('scroll', agendar, { passive: true })
    addEventListener('resize', agendar)
    return () => {
      cancelAnimationFrame(quadro)
      removeEventListener('scroll', agendar)
      removeEventListener('resize', agendar)
    }
  }, [fases])

  return (
    <div ref={caixa} className={css.trilho} aria-hidden="true">
      <p className={css.visor}>
        <span ref={numero}>5</span> m
      </p>
    </div>
  )
}
