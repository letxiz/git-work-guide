'use client'

import { IconBook, IconLifebuoy, IconMenu2, IconSubmarine, IconTerminal2, IconX } from '@tabler/icons-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Icone } from '@/components/ui/Icone'
import cabecalho from './Cabecalho.module.css'
import css from './Menu.module.css'

// `area` é o começo dos endereços em que o link fica aceso.
const links = [
  { texto: 'Jogar', href: '/#fases', area: '/fase', icone: IconSubmarine },
  { texto: 'Algo deu errado?', href: '/algo-deu-errado', area: '/algo-deu-errado', icone: IconLifebuoy },
  { texto: 'Comandos', href: '/comandos', area: '/comandos', icone: IconTerminal2 },
  { texto: 'Guia', href: '/guia', area: '/guia', icone: IconBook }
]

function situacao(caminho: string, href: string, area: string) {
  if (caminho === href || (caminho === '/' && href.startsWith('/#'))) return 'page'
  return caminho.startsWith(`${area}/`) ? 'true' : undefined
}

export function Menu() {
  const caminho = usePathname()
  const [aberto, setAberto] = useState(false)

  return (
    <>
      <button
        type="button"
        className={`${cabecalho.icone} ${css.abrir}`}
        aria-expanded={aberto}
        aria-controls="menu"
        aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setAberto(!aberto)}
      >
        <Icone de={aberto ? IconX : IconMenu2} tamanho={24} />
      </button>
      <nav
        id="menu"
        className={css.menu}
        data-aberto={aberto}
        aria-label="Principal"
        onKeyDown={(e) => e.key === 'Escape' && setAberto(false)}
      >
        {links.map(({ texto, href, area, icone }) => (
          <Link
            key={href}
            href={href}
            aria-current={situacao(caminho, href, area)}
            onClick={() => setAberto(false)}
          >
            <Icone de={icone} />
            {texto}
          </Link>
        ))}
      </nav>
    </>
  )
}
