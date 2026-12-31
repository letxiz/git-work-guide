'use client'

import { IconCheck } from '@tabler/icons-react'
import { useRef, useState } from 'react'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import { fases } from '@/lib/jogo/fases'
import { Cabine } from './Cabine'
import { Caminho } from './Caminho'
import css from './FaseDeLeitura.module.css'
import { FimDeFase } from './FimDeFase'
import { concluirFase } from './usarProgresso'
import { Versoes } from './Versoes'

const intros = {
  versoes:
    'Sabe quando você salva o mesmo trabalho com vários nomes, com medo de perder alguma coisa? Clique em “Organizar com o Git” e passe por todas as versões.',
  caminho:
    'É parecido com enviar uma encomenda: você prepara, coloca na caixa, fecha e envia. Siga os passos até o fim.'
}

export function FaseDeLeitura({ id }: { id: string }) {
  const [viuTudo, setViuTudo] = useState(false)
  const fim = useRef<HTMLDialogElement>(null)
  const fase = fases.find((f) => f.id === id)
  if (!fase || fase.tipo === 'terminal') return null

  const Atividade = fase.tipo === 'versoes' ? Versoes : Caminho

  function concluir() {
    concluirFase(id, 3)
    fim.current?.showModal()
  }

  return (
    <Cabine fase={fase} feito={viuTudo ? 1 : 0} total={1}>
      <p className={css.intro}>{intros[fase.tipo]}</p>
      <Atividade aoVerTudo={() => setViuTudo(true)} />
      <div className={css.fim} aria-live="polite">
        {viuTudo && (
          <button type="button" className={botao.luz} onClick={concluir}>
            <Icone de={IconCheck} /> Concluir a fase
          </button>
        )}
      </div>
      <FimDeFase ref={fim} fase={fase} estrelas={3} />
    </Cabine>
  )
}
