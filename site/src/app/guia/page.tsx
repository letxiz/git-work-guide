import type { Metadata } from 'next'
import { ListaDeSecoes } from '@/components/guia/ListaDeSecoes'
import css from '../pagina.module.css'

export const metadata: Metadata = {
  title: 'Guia completo',
  description: 'Todos os assuntos do guia de Git: do primeiro projeto ao trabalho em equipe.',
  alternates: { canonical: '/guia' }
}

export default function Guia() {
  return (
    <div className={css.pagina}>
      <h1>Guia completo</h1>
      <p className={css.intro}>Escolha um assunto. Se nunca usou Git, comece por Primeiros passos.</p>
      <ListaDeSecoes />
    </div>
  )
}
