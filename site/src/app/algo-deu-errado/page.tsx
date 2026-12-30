import type { Metadata } from 'next'
import { Diagnostico } from '@/components/ajuda/Diagnostico'
import css from '../pagina.module.css'

export const metadata: Metadata = {
  title: 'Algo deu errado?',
  description:
    'Responda até três perguntas e descubra como sair de um erro no Git, com os comandos prontos para copiar.',
  alternates: { canonical: '/algo-deu-errado' }
}

export default function AlgoDeuErrado() {
  return (
    <div className={`${css.pagina} ${css.estreita}`}>
      <h1>Algo deu errado?</h1>
      <p className={css.intro}>
        Conte o que aconteceu. Você não precisa saber o nome do problema: a cada resposta, mostramos o próximo
        passo.
      </p>
      <Diagnostico nivelDoTitulo="h2" />
    </div>
  )
}
