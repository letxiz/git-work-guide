'use client'

import { IconRotate } from '@tabler/icons-react'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import { fases } from '@/lib/jogo/fases'
import { comecar, contarEstrelas, jogar, terminou, type Jogada } from '@/lib/jogo/partida'
import { Arquivos } from './Arquivos'
import { Cabine } from './Cabine'
import { Desenho } from './Desenho'
import css from './FaseDeTerminal.module.css'
import { FimDeFase } from './FimDeFase'
import { Missao } from './Missao'
import { Terminal } from './Terminal'
import { concluirFase } from './usarProgresso'

function acharFase(id: string) {
  const fase = fases.find((f) => f.id === id)
  if (fase?.tipo !== 'terminal') throw new Error(`A fase ${id} não tem terminal`)
  return fase
}

export function FaseDeTerminal({ id }: { id: string }) {
  const fase = acharFase(id)
  const [partida, setPartida] = useState(() => comecar(fase))
  const [digitado, setDigitado] = useState('')
  const campo = useRef<HTMLInputElement>(null)
  const fim = useRef<HTMLDialogElement>(null)
  const acabou = terminou(fase, partida)
  const estrelas = contarEstrelas(partida.dicas.length)

  function fazer(jogada: Jogada) {
    const nova = jogar(fase, partida, jogada)
    // A tela muda antes de a janela abrir, para ela já mostrar a nota certa.
    flushSync(() => setPartida(nova))
    if (terminou(fase, nova) && !acabou) {
      concluirFase(id, contarEstrelas(nova.dicas.length))
      fim.current?.showModal()
    }
  }

  function enviar() {
    setDigitado('')
    fazer({ tipo: 'comando', texto: digitado })
  }

  function usarComando(comando: string) {
    flushSync(() => setDigitado(comando))
    campo.current?.focus()
  }

  function recomecar() {
    fim.current?.close()
    setDigitado('')
    fazer({ tipo: 'recomecar' })
  }

  return (
    <Cabine
      fase={fase}
      feito={partida.feitos.length}
      total={fase.objetivos.length}
      acoes={
        <button type="button" className={botao.discreto} onClick={recomecar}>
          <Icone de={IconRotate} /> Recomeçar
        </button>
      }
    >
      <div className={css.painel}>
        <Missao
          fase={fase}
          partida={partida}
          digitado={digitado}
          aoMudar={setDigitado}
          aoEnviar={enviar}
          aoUsarComando={usarComando}
          aoPedirDica={(objetivo) => fazer({ tipo: 'dica', objetivo })}
          aoVerResultado={() => fim.current?.showModal()}
        />
        <div className={css.instrumentos}>
          <Terminal
            linhas={partida.linhas}
            valor={digitado}
            aoMudar={setDigitado}
            aoEnviar={enviar}
            campo={campo}
          />
          <Arquivos
            repo={partida.repo}
            comAjuda={fase.modo !== 'dificil'}
            aoSalvar={(nome, texto) => fazer({ tipo: 'arquivo', nome, texto })}
          />
          <Desenho repo={partida.repo} />
        </div>
      </div>
      <FimDeFase ref={fim} fase={fase} estrelas={estrelas} aoRepetir={recomecar} />
    </Cabine>
  )
}
