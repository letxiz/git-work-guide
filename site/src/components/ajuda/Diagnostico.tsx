'use client'

import { IconArrowRight, IconRotate } from '@tabler/icons-react'
import Link from 'next/link'
import { useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Icone } from '@/components/ui/Icone'
import { LinhaDeComando } from '@/components/ui/LinhaDeComando'
import { SeloDeRisco } from '@/components/ui/SeloDeRisco'
import { buscarPasso } from '@/data/diagnostico'
import type { Opcao, Pergunta, Solucao } from '@/lib/tipos'
import { camposDosComandos, type Valores } from '@/lib/trocas'
import css from './Diagnostico.module.css'

export function Diagnostico({ nivelDoTitulo: Titulo = 'h3' }: { nivelDoTitulo?: 'h2' | 'h3' }) {
  const [caminho, setCaminho] = useState<Opcao[]>([])
  const titulo = useRef<HTMLHeadingElement>(null)
  const passoEm = (i: number) => buscarPasso(caminho[i - 1]?.vai ?? 'inicio')
  const atual = passoEm(caminho.length)

  // A tela precisa mudar antes, para o leitor de tela anunciar o título novo.
  function ir(novo: Opcao[]) {
    flushSync(() => setCaminho(novo))
    titulo.current?.focus({ preventScroll: true })
  }

  return (
    <div>
      {caminho.length > 0 && (
        <ol className={css.trilha} aria-label="Suas respostas">
          {caminho.map((resposta, i) => (
            <li key={i}>
              <span className={css.no} aria-hidden="true" />
              <span className={css.respondida}>{passoEm(i).titulo}</span>
              <button type="button" onClick={() => ir(caminho.slice(0, i))}>
                <strong>{resposta.texto}</strong> <span className={css.trocar}>Trocar</span>
              </button>
            </li>
          ))}
        </ol>
      )}

      <div className={css.atual} data-tipo={atual.tipo}>
        <span className={css.no} aria-hidden="true" />
        <Titulo ref={titulo} className={css.titulo} tabIndex={-1}>
          {atual.titulo}
        </Titulo>
        {atual.tipo === 'pergunta' ? (
          <Opcoes key={atual.titulo} pergunta={atual} aoEscolher={(opcao) => ir([...caminho, opcao])} />
        ) : (
          <Resultado key={atual.titulo} solucao={atual} aoRecomecar={() => ir([])} />
        )}
      </div>
    </div>
  )
}

function Opcoes({ pergunta, aoEscolher }: { pergunta: Pergunta; aoEscolher: (opcao: Opcao) => void }) {
  return (
    <>
      <div className={css.opcoes}>
        {pergunta.opcoes.map((opcao) => (
          <button key={opcao.texto} type="button" onClick={() => aoEscolher(opcao)}>
            <span>
              <strong>{opcao.texto}</strong>
              <small>{opcao.dica}</small>
            </span>
            <Icone de={IconArrowRight} />
          </button>
        ))}
      </div>
      {pergunta.ajuda && (
        <details className={css.ajuda}>
          <summary>Não sei responder</summary>
          <p>{pergunta.ajuda}</p>
        </details>
      )}
    </>
  )
}

function Resultado({ solucao, aoRecomecar }: { solucao: Solucao; aoRecomecar: () => void }) {
  const id = useId()
  const [valores, setValores] = useState<Valores>({})
  const { comandos } = solucao
  const campos = camposDosComandos(comandos.map((c) => c.cmd))
  const varios = comandos.length > 1

  return (
    <>
      <SeloDeRisco nivel={solucao.risco} completo />
      <p className={css.texto}>{solucao.texto}</p>

      {campos.length > 0 && (
        <div className={css.campos}>
          <strong>Preencha e o comando fica pronto</strong>
          {campos.map(({ nome, campo, exemplo, dica }, i) => (
            <div key={nome} className={css.campo}>
              <label htmlFor={`${id}-${i}`}>{campo}</label>
              <input
                id={`${id}-${i}`}
                type="text"
                value={valores[nome] ?? ''}
                onChange={(e) => setValores({ ...valores, [nome]: e.target.value })}
                placeholder={`Ex.: ${exemplo}`}
                aria-describedby={`${id}-${i}-dica`}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
              />
              <small id={`${id}-${i}-dica`}>{dica}</small>
            </div>
          ))}
        </div>
      )}

      <p className={css.onde}>Abra o terminal na pasta do projeto e execute{varios && ', um de cada vez'}:</p>
      <ol className={css.comandos}>
        {comandos.map(({ cmd, faz }, i) => (
          <li key={cmd + i}>
            {varios && <span className={css.numero}>{i + 1}</span>}
            <div>
              <LinhaDeComando cmd={cmd} valores={valores} />
              <p>{faz}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className={css.acoes}>
        <Link href={solucao.link}>Ler a explicação completa</Link>
        <button type="button" onClick={aoRecomecar}>
          <Icone de={IconRotate} tamanho={18} /> Começar de novo
        </button>
      </div>
    </>
  )
}
