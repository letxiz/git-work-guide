import { IconStar, IconStarFilled } from '@tabler/icons-react'
import css from './NotaEmEstrelas.module.css'

export function NotaEmEstrelas({ nota, tamanho = 20 }: { nota: number; tamanho?: number }) {
  return (
    <span className={css.nota} role="img" aria-label={`${nota} de 3 estrelas`}>
      {[1, 2, 3].map((n) =>
        n <= nota ? (
          <IconStarFilled key={n} size={tamanho} aria-hidden="true" />
        ) : (
          <IconStar key={n} size={tamanho} stroke={1.75} aria-hidden="true" />
        )
      )}
    </span>
  )
}
