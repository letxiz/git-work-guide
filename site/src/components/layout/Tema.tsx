'use client'

import { IconMoon, IconSun } from '@tabler/icons-react'
import { Icone } from '@/components/ui/Icone'
import { alternarTema } from '@/lib/tema'
import cabecalho from './Cabecalho.module.css'
import css from './Tema.module.css'

export function Tema() {
  return (
    <button
      type="button"
      className={cabecalho.icone}
      aria-label="Trocar entre tema claro e escuro"
      onClick={alternarTema}
    >
      <span className={css.lua}>
        <Icone de={IconMoon} tamanho={24} />
      </span>
      <span className={css.sol}>
        <Icone de={IconSun} tamanho={24} />
      </span>
    </button>
  )
}
