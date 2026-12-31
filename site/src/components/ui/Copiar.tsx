'use client'

import { IconCheck, IconCopy } from '@tabler/icons-react'
import { useEffect, useState } from 'react'
import css from './Copiar.module.css'
import { Icone } from './Icone'

type Aviso = '' | 'Copiado' | 'Não foi possível copiar'

export function Copiar({ texto }: { texto: string }) {
  const [aviso, setAviso] = useState<Aviso>('')

  useEffect(() => {
    if (!aviso) return
    const espera = setTimeout(() => setAviso(''), 1800)
    return () => clearTimeout(espera)
  }, [aviso])

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      setAviso('Copiado')
    } catch {
      setAviso('Não foi possível copiar')
    }
  }

  return (
    <button
      type="button"
      className={css.copiar}
      aria-label={`Copiar: ${texto}`}
      title="Copiar"
      onClick={copiar}
    >
      <Icone de={aviso === 'Copiado' ? IconCheck : IconCopy} />
      <span className={css.aviso} role="status">
        {aviso}
      </span>
    </button>
  )
}
