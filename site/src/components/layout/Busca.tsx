'use client'

import { IconSearch, IconX } from '@tabler/icons-react'
import Link from 'next/link'
import { useDeferredValue, useMemo, useRef, useState } from 'react'
import { Icone } from '@/components/ui/Icone'
import { buscarNoGuia, trecho, type ItemDaBusca } from '@/lib/busca'
import css from './Busca.module.css'

type Indice = ItemDaBusca[] | 'erro' | null

export function Busca() {
  const janela = useRef<HTMLDialogElement>(null)
  const [indice, setIndice] = useState<Indice>(null)
  const [digitado, setDigitado] = useState('')
  const consulta = useDeferredValue(digitado.trim())
  const resultados = useMemo(
    () => (Array.isArray(indice) ? buscarNoGuia(indice, consulta) : []),
    [indice, consulta]
  )

  async function abrir() {
    janela.current?.showModal()
    if (Array.isArray(indice)) return
    try {
      const resposta = await fetch('/busca.json')
      if (!resposta.ok) throw new Error(resposta.statusText)
      setIndice((await resposta.json()) as ItemDaBusca[])
    } catch {
      setIndice('erro')
    }
  }

  const fechar = () => janela.current?.close()

  return (
    <>
      <button type="button" className={css.abrir} onClick={abrir}>
        <Icone de={IconSearch} />
        <span>Buscar no guia</span>
      </button>

      <dialog
        ref={janela}
        className={css.janela}
        aria-label="Buscar no guia"
        onClose={() => setDigitado('')}
        onClick={(e) => e.target === e.currentTarget && fechar()}
      >
        <div className={css.conteudo}>
          <div className={css.campo}>
            <Icone de={IconSearch} tamanho={22} />
            <input
              type="text"
              value={digitado}
              onChange={(e) => setDigitado(e.target.value)}
              placeholder="Ex.: conflito, apagar branch"
              aria-label="O que você procura?"
              autoComplete="off"
              autoFocus
            />
            <button type="button" aria-label="Fechar busca" onClick={fechar}>
              <Icone de={IconX} tamanho={22} />
            </button>
          </div>

          <Situacao indice={indice} consulta={consulta} total={resultados.length} />

          {resultados.length > 0 && (
            <ul className={css.resultados}>
              {resultados.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} onClick={fechar}>
                    <strong>{r.pagina}</strong>
                    {r.secao && <span className={css.secao}>{r.secao}</span>}
                    {r.texto && <small>{trecho(r.texto, consulta)}</small>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  )
}

function Situacao({ indice, consulta, total }: { indice: Indice; consulta: string; total: number }) {
  let texto = `${total} ${total === 1 ? 'resultado' : 'resultados'}`
  if (indice === 'erro') texto = 'Não foi possível carregar a busca. Confira a internet e abra de novo.'
  else if (!consulta) texto = 'Escreva uma palavra ou um pedaço da mensagem de erro.'
  else if (!indice) texto = 'Procurando…'
  else if (!total) texto = `Nada encontrado para “${consulta}”. Tente uma palavra só.`

  return (
    <p className={css.situacao} role="status">
      {texto}
    </p>
  )
}
