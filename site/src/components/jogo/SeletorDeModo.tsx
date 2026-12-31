'use client'

import { IconStarFilled } from '@tabler/icons-react'
import { useId } from 'react'
import { fasesDoModo } from '@/lib/jogo/fases'
import { modos } from '@/lib/jogo/modos'
import css from './SeletorDeModo.module.css'
import { escolherModo, useModo } from './usarModo'
import { useProgresso } from './usarProgresso'

/** Cada modo é uma expedição diferente. Escolher um troca o mapa. */
export function SeletorDeModo() {
  const grupo = useId()
  const atual = useModo()
  const progresso = useProgresso()

  return (
    <fieldset className={css.modos}>
      <legend>Escolha uma expedição</legend>
      {modos.map(({ id, nome, titulo, resumo }) => {
        const lista = fasesDoModo(id)
        const estrelas = lista.reduce((soma, f) => soma + (progresso[f.id] ?? 0), 0)
        return (
          <label key={id}>
            <input
              type="radio"
              name={grupo}
              value={id}
              checked={atual === id}
              onChange={() => escolherModo(id)}
            />
            <span className={css.nome}>{nome}</span>
            <strong>{titulo}</strong>
            <span>{resumo}</span>
            <span className={css.placar}>
              {lista.length} fases
              <span>
                <IconStarFilled size={16} aria-hidden="true" /> {estrelas}/{lista.length * 3}
              </span>
            </span>
          </label>
        )
      })}
    </fieldset>
  )
}
