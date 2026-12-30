'use client'

import { IconCornerDownLeft, IconStarFilled } from '@tabler/icons-react'
import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { Icone } from '@/components/ui/Icone'
import type { Linha } from '@/lib/jogo/partida'
import instrumento from './instrumento.module.css'
import css from './Terminal.module.css'

interface Props {
  linhas: Linha[]
  valor: string
  aoMudar: (valor: string) => void
  aoEnviar: () => void
  campo: RefObject<HTMLInputElement | null>
}

export function Terminal({ linhas, valor, aoMudar, aoEnviar, campo }: Props) {
  const tela = useRef<HTMLDivElement>(null)
  const [historico, setHistorico] = useState<string[]>([])
  const [posicao, setPosicao] = useState(0)

  useEffect(() => {
    tela.current?.scrollTo({ top: tela.current.scrollHeight })
  }, [linhas])

  function enviar() {
    if (!valor.trim()) return
    setHistorico([...historico, valor])
    setPosicao(historico.length + 1)
    aoEnviar()
  }

  // As setas trazem de volta o que já foi digitado, como em um terminal de verdade.
  function navegar(e: KeyboardEvent) {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    e.preventDefault()
    const nova = Math.min(Math.max(posicao + (e.key === 'ArrowUp' ? -1 : 1), 0), historico.length)
    setPosicao(nova)
    aoMudar(historico[nova] ?? '')
  }

  return (
    <section className={instrumento.quadro} aria-labelledby="terminal">
      <h2 id="terminal">Terminal</h2>
      <div ref={tela} className={css.tela} role="log" aria-label="Respostas do terminal" tabIndex={0}>
        {linhas.length === 0 && (
          <p className={css.vazio}>
            Digite o comando embaixo e aperte Enter. Se quiser ver todos, digite ajuda.
          </p>
        )}
        {linhas.map(({ id, tipo, texto }) => (
          <p key={id} className={css[tipo]}>
            {tipo === 'objetivo' && <IconStarFilled size={16} aria-hidden="true" />}
            {texto}
          </p>
        ))}
      </div>
      <form
        className={css.entrada}
        onSubmit={(e) => {
          e.preventDefault()
          enviar()
        }}
      >
        <span aria-hidden="true">$</span>
        <input
          ref={campo}
          value={valor}
          onChange={(e) => aoMudar(e.target.value)}
          onKeyDown={navegar}
          aria-label="Digite um comando"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
        />
        <button type="submit" aria-label="Executar comando">
          <Icone de={IconCornerDownLeft} tamanho={22} />
        </button>
      </form>
    </section>
  )
}
