import { site } from '@/lib/site'
import css from './Rodape.module.css'

export function Rodape() {
  return (
    <footer className={css.rodape}>
      <p>
        © 2026 <a href={site.autora.url}>{site.autora.nome}</a>. Todos os direitos autorais reservados.
      </p>
    </footer>
  )
}
