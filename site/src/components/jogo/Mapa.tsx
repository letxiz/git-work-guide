'use client'

import Link from 'next/link'
import { AguaViva, Baleia, Cardume, PeixeLanterna } from '@/components/mar/Bichos'
import { Submarino } from '@/components/mar/Submarino'
import { fasesDoModo } from '@/lib/jogo/fases'
import { proximaFase } from '@/lib/jogo/progresso'
import css from './Mapa.module.css'
import { NotaEmEstrelas } from './NotaEmEstrelas'
import { Profundimetro } from './Profundimetro'
import { useModo } from './usarModo'
import { useProgresso } from './usarProgresso'

/** Posição de cada fase, em % da largura. O cabo passa por todas. */
const POSICOES = [50, 66, 72, 58, 38, 28, 36, 56, 68, 50]
const posicao = (i: number) => POSICOES[i] ?? 50

const desenharCabo = (total: number) =>
  Array.from({ length: total }, (_, i) => {
    const y = i + 0.5
    return i === 0
      ? `M${posicao(0)} 0V${y}`
      : `C${posicao(i - 1)} ${y - 0.45} ${posicao(i)} ${y - 0.55} ${posicao(i)} ${y}`
  }).join('')

export const metros = (n: number) => `${n.toLocaleString('pt-BR')} m`

export function Mapa() {
  const modo = useModo()
  const fases = fasesDoModo(modo)
  const progresso = useProgresso()
  const proxima = proximaFase(progresso, modo)

  return (
    <div className={css.mapa} data-modo={modo} style={{ '--fases': fases.length } as React.CSSProperties}>
      {modo !== 'dificil' && <Cardume className={css.cardume} />}
      <Baleia className={css.baleia} />
      <AguaViva className={css.aguaViva} />
      {modo !== 'intermediario' && <PeixeLanterna className={css.lanterna} />}

      <svg
        className={css.cabo}
        viewBox={`0 0 100 ${fases.length}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={desenharCabo(fases.length)} vectorEffect="non-scaling-stroke" />
      </svg>

      <ol>
        {fases.map((fase, i) => {
          const nota = progresso[fase.id] ?? 0
          const atual = fase.id === proxima?.id
          return (
            <li
              key={fase.id}
              style={{ '--x': `${posicao(i)}%` } as React.CSSProperties}
              data-lado={posicao(i) > 50 ? 'esquerda' : 'direita'}
            >
              {atual && <Submarino className={css.submarino} />}
              <Link href={`/fase/${fase.id}`} data-estado={nota ? 'feita' : atual ? 'atual' : 'futura'}>
                <span className={css.numero}>{i + 1}</span>
                <span className={css.placa}>
                  <span className={css.metros}>{metros(fase.profundidade)}</span>
                  <strong>{fase.titulo}</strong>
                  <span className={css.resumo}>{fase.resumo}</span>
                  {nota > 0 && <NotaEmEstrelas nota={nota} />}
                  {atual && <span className={css.chamada}>{i === 0 ? 'Comece aqui' : 'Continue daqui'}</span>}
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
      <Profundimetro fases={fases} />
    </div>
  )
}
