import { IconChevronRight } from '@tabler/icons-react'
import Link from 'next/link'
import { Icone } from '@/components/ui/Icone'
import { secoes } from '@/lib/navegacao'
import css from './MenuDoGuia.module.css'

export function MenuDoGuia({ atual }: { atual: string }) {
  const marcar = (href: string) => (href === atual ? 'page' : undefined)

  return (
    <nav aria-label="Páginas do guia">
      <ul className={css.menu}>
        {secoes.map((secao) => {
          if (!secao.paginas.length) {
            return (
              <li key={secao.href}>
                <Link className={css.direto} href={secao.href} aria-current={marcar(secao.href)}>
                  {secao.titulo}
                </Link>
              </li>
            )
          }
          const aberta = secao.href === atual || secao.paginas.some((p) => p.href === atual)
          return (
            <li key={secao.href}>
              <details open={aberta}>
                <summary>
                  {secao.titulo}
                  <Icone de={IconChevronRight} tamanho={18} />
                </summary>
                <ul>
                  {[{ titulo: 'Visão geral', href: secao.href }, ...secao.paginas].map(({ titulo, href }) => (
                    <li key={href}>
                      <Link href={href} aria-current={marcar(href)}>
                        {titulo}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
