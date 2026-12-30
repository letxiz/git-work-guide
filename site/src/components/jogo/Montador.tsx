import { IconArrowBackUp, IconPlayerPlay } from '@tabler/icons-react'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import { separar } from '@/lib/jogo/terminal'
import css from './Montador.module.css'

interface Props {
  pecas: string[]
  comando: string
  aoMudar: (comando: string) => void
  aoEnviar: () => void
}

/** Monta o comando peça por peça. O texto é o mesmo do terminal, então dá para misturar com o teclado. */
export function Montador({ pecas, comando, aoMudar, aoEnviar }: Props) {
  const usadas = separar(comando) ?? []
  const jaUsou = (peca: string) => usadas.includes(peca.replaceAll('"', ''))

  function tirarUltima() {
    // Um texto entre aspas conta como uma peça só.
    aoMudar(
      comando
        .trimEnd()
        .replace(/(?:"[^"]*"|\S+)$/, '')
        .trimEnd()
    )
  }

  return (
    <div className={css.montador}>
      <p>Toque nas peças na ordem certa. Algumas sobram.</p>
      <div className={css.pecas}>
        {pecas.map((peca) => (
          <button
            key={peca}
            type="button"
            disabled={jaUsou(peca)}
            onClick={() => aoMudar(`${comando.trimEnd()} ${peca}`.trimStart())}
          >
            {peca}
          </button>
        ))}
      </div>
      <output className={css.montado} aria-label="Comando montado">
        {comando || 'O comando aparece aqui'}
      </output>
      <div className={css.acoes}>
        <button type="button" className={botao.luz} disabled={!comando.trim()} onClick={aoEnviar}>
          <Icone de={IconPlayerPlay} /> Executar
        </button>
        <button type="button" className={botao.discreto} disabled={!comando.trim()} onClick={tirarUltima}>
          <Icone de={IconArrowBackUp} /> Tirar a última
        </button>
      </div>
    </div>
  )
}
