import type { Metadata } from 'next'
import { BuscaDeComandos } from '@/components/ajuda/BuscaDeComandos'
import css from '../pagina.module.css'

export const metadata: Metadata = {
  title: 'Ache um comando',
  description: 'Escreva o que você quer fazer, com as suas palavras, e copie o comando do Git.',
  alternates: { canonical: '/comandos' }
}

export default function Comandos() {
  return (
    <div className={css.pagina}>
      <h1>Ache um comando</h1>
      <p className={css.intro}>
        Escreva o que você quer fazer, com as suas palavras. A parte sublinhada do comando é só um exemplo:
        troque pelo nome do seu arquivo ou da sua branch.
      </p>
      <BuscaDeComandos />
    </div>
  )
}
