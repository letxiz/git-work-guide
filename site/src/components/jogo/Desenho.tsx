'use client'

import { useEffect, useRef } from 'react'
import { desenhar } from '@/lib/jogo/desenho'
import type { Repositorio } from '@/lib/jogo/repositorio'
import css from './Desenho.module.css'
import instrumento from './instrumento.module.css'

export function Desenho({ repo }: { repo: Repositorio }) {
  const rolagem = useRef<HTMLDivElement>(null)
  const { largura, altura, commits, linhas, etiquetas, xAtual, atual } = desenhar(repo)

  // Em telas estreitas, o desenho acompanha a versão atual.
  useEffect(() => {
    const el = rolagem.current
    el?.scrollTo({ left: Math.max(0, xAtual - el.clientWidth * 0.6), behavior: 'smooth' })
  }, [xAtual])

  return (
    <section className={instrumento.quadro} aria-labelledby="versoes">
      <h2 id="versoes">Versões guardadas</h2>
      {commits.length === 0 ? (
        <p className={css.vazio}>
          {repo.iniciado
            ? 'Nenhuma ainda. Cada versão (commit) vira uma bolinha aqui.'
            : 'O Git ainda não cuida desta pasta.'}
        </p>
      ) : (
        <div ref={rolagem} className={css.rolagem} tabIndex={0} role="group" aria-label="Desenho das versões">
          <svg
            width={largura}
            height={altura}
            viewBox={`0 0 ${largura} ${altura}`}
            role="img"
            aria-label={`${commits.length} ${commits.length === 1 ? 'versão' : 'versões'}. Você está em ${repo.atual}. A mais nova: ${commits.at(-1)?.mensagem}.`}
          >
            {linhas.map(({ chave, d, faixa }) => (
              <path key={chave} d={d} className={css.linha} data-faixa={faixa} />
            ))}
            {commits.map(({ id, x, y, faixa, hash, mensagem }) => (
              <g key={id} className={css.commit} data-faixa={faixa}>
                <title>{mensagem}</title>
                <circle cx={x} cy={y} r="15" />
                {id === atual && <circle cx={x} cy={y} r="7" className={css.centro} />}
                <text x={x} y={faixa ? y - 26 : y + 36} textAnchor="middle">
                  {hash}
                </text>
              </g>
            ))}
            {etiquetas.map(({ nome, texto, tipo, x, y, largura }) => (
              <g
                key={nome}
                className={css.etiqueta}
                data-tipo={tipo}
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                <rect width={largura} height="27" rx="8" />
                <text x={largura / 2} y="18.5" textAnchor="middle">
                  {texto}
                </text>
              </g>
            ))}
          </svg>
        </div>
      )}
    </section>
  )
}
