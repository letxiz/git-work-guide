import type { Metadata } from 'next'
import Link from 'next/link'
import botao from '@/components/ui/botao.module.css'
import css from './pagina.module.css'

export const metadata: Metadata = { title: 'Página não encontrada' }

export default function NaoEncontrada() {
  return (
    <div className={css.pagina}>
      <h1>Página não encontrada</h1>
      <p className={css.intro}>O endereço pode estar errado ou a página pode ter mudado de lugar.</p>
      <Link className={botao.principal} href="/">
        Voltar ao início
      </Link>
    </div>
  )
}
