'use client'

import { IconSearch } from '@tabler/icons-react'
import Link from 'next/link'
import { useState } from 'react'
import { Icone } from '@/components/ui/Icone'
import { LinhaDeComando } from '@/components/ui/LinhaDeComando'
import { SeloDeRisco } from '@/components/ui/SeloDeRisco'
import { comandos } from '@/data/comandos'
import { filtrarComandos } from '@/lib/busca'
import css from './BuscaDeComandos.module.css'

const TODOS = 'Todos'
const grupos = [TODOS, ...new Set(comandos.map((c) => c.grupo))]

export function BuscaDeComandos() {
  const [busca, setBusca] = useState('')
  const [grupo, setGrupo] = useState('Salvar e enviar')
  const buscando = busca.trim() !== ''

  // Ao digitar, a busca considera todos os grupos.
  const lista = buscando
    ? filtrarComandos(comandos, busca)
    : comandos.filter((c) => grupo === TODOS || c.grupo === grupo)

  function escolher(novo: string) {
    setGrupo(novo)
    setBusca('')
  }

  return (
    <div>
      <label className={css.campo}>
        <Icone de={IconSearch} tamanho={22} />
        <span className="oculto">Buscar um comando</span>
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Ex.: salvar, enviar, voltar atrás"
          autoComplete="off"
        />
      </label>

      <div className={css.grupos} role="group" aria-label="Filtrar por assunto">
        {grupos.map((g) => (
          <button key={g} type="button" aria-pressed={!buscando && g === grupo} onClick={() => escolher(g)}>
            {g}
          </button>
        ))}
      </div>

      {lista.length > 0 ? (
        <ul className={css.lista}>
          {lista.map((c) => (
            <li key={c.quero}>
              <div>
                <Link href={c.link}>{c.quero}</Link>
                <small>{c.faz}</small>
              </div>
              <LinhaDeComando cmd={c.comando} tom="claro" />
              <SeloDeRisco nivel={c.risco} />
            </li>
          ))}
        </ul>
      ) : (
        <p className={css.vazio}>
          Nenhum comando para “{busca}”. Tente uma palavra só, como “salvar” ou “enviar”.
        </p>
      )}
      <p className="oculto" role="status">
        {lista.length} comandos na lista
      </p>
    </div>
  )
}
