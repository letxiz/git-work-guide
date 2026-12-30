import { partesDoComando, type Valores } from '@/lib/trocas'
import { Copiar } from './Copiar'
import css from './LinhaDeComando.module.css'

interface Props {
  cmd: string
  valores?: Valores
  tom?: 'claro' | 'escuro'
}

export function LinhaDeComando({ cmd, valores, tom = 'escuro' }: Props) {
  const partes = partesDoComando(cmd, valores)

  return (
    <div className={`${css.linha} ${css[tom]}`}>
      <code>
        {partes.map((parte, i) =>
          parte.estado === 'fixo' ? (
            parte.texto
          ) : (
            <span key={i} className={css[parte.estado]}>
              {parte.texto}
            </span>
          )
        )}
      </code>
      <Copiar texto={partes.map((parte) => parte.texto).join('')} />
    </div>
  )
}
