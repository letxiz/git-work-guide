'use client'

import {
  IconAnchor,
  IconSearch,
  IconShieldCheck,
  IconToolsKitchen2,
  IconBrain,
  IconGitCommit,
  IconGitMerge,
  IconLifebuoy,
  IconSparkles,
  type Icon
} from '@tabler/icons-react'
import { useRef } from 'react'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import { conquistas, ESTRELAS_POSSIVEIS, totalDeEstrelas } from '@/lib/jogo/progresso'
import css from './Conquistas.module.css'
import { apagarProgresso, useProgresso } from './usarProgresso'

const icones: Record<string, Icon> = {
  versao: IconGitCommit,
  caminhos: IconGitMerge,
  calma: IconLifebuoy,
  memoria: IconBrain,
  detetive: IconSearch,
  facil: IconAnchor,
  intermediario: IconToolsKitchen2,
  dificil: IconShieldCheck,
  perfeito: IconSparkles
}

export function Conquistas() {
  const progresso = useProgresso()
  const confirmar = useRef<HTMLDialogElement>(null)
  const total = totalDeEstrelas(progresso)

  function apagar() {
    apagarProgresso()
    confirmar.current?.close()
  }

  return (
    <>
      <p className={css.total}>
        {total} de {ESTRELAS_POSSIVEIS} estrelas. O progresso fica guardado neste navegador.{' '}
        {total > 0 && (
          <button type="button" onClick={() => confirmar.current?.showModal()}>
            Apagar meu progresso
          </button>
        )}
      </p>
      <ul className={css.lista}>
        {conquistas.map(({ id, nome, como, ganhou }) => {
          const tem = ganhou(progresso)
          return (
            <li key={id} data-ganhou={tem}>
              <span className={css.medalha}>
                <Icone de={icones[id] ?? IconSparkles} tamanho={32} />
              </span>
              <span>
                <strong>{nome}</strong>
                {tem ? 'Conquistada' : como}
              </span>
            </li>
          )
        })}
      </ul>

      <dialog ref={confirmar} className={css.confirmar} aria-labelledby="apagar-titulo">
        <h3 id="apagar-titulo">Apagar as {total} estrelas?</h3>
        <p>Todas as fases voltam ao começo. Não dá para desfazer.</p>
        <div>
          <button type="button" className={botao.principal} onClick={() => confirmar.current?.close()}>
            Manter
          </button>
          <button type="button" className={botao.discreto} onClick={apagar}>
            Apagar progresso
          </button>
        </div>
      </dialog>
    </>
  )
}
