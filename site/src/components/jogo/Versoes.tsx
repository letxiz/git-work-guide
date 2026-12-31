'use client'

import { IconArrowLeft, IconArrowRight, IconFileText } from '@tabler/icons-react'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import css from './Versoes.module.css'

const arquivosSoltos = ['receita.txt', 'receita_final.txt', 'receita_final2.txt', 'receita_AGORA_VAI.txt']

interface Versao {
  bilhete: string
  linhas: string[]
  /** A linha que mudou nesta versão. */
  mudou?: string
}

const versoes: [Versao, ...Versao[]] = [
  { bilhete: 'Receita criada', linhas: ['3 ovos', '2 xícaras de farinha', '1 xícara de açúcar'] },
  {
    bilhete: 'Menos açúcar',
    linhas: ['3 ovos', '2 xícaras de farinha', 'Meia xícara de açúcar'],
    mudou: 'Meia xícara de açúcar'
  },
  {
    bilhete: 'Leite adicionado',
    linhas: ['3 ovos', '2 xícaras de farinha', 'Meia xícara de açúcar', '1 xícara de leite'],
    mudou: '1 xícara de leite'
  },
  {
    bilhete: 'Cobertura adicionada',
    linhas: [
      '3 ovos',
      '2 xícaras de farinha',
      'Meia xícara de açúcar',
      '1 xícara de leite',
      'Cobertura de chocolate'
    ],
    mudou: 'Cobertura de chocolate'
  }
]

function dica(n: number) {
  if (n === 0) return 'Esta é a primeira versão. Clique na versão 2 para ver o que mudou.'
  if (n < versoes.length - 1) return `A linha destacada é o que mudou. Agora clique na versão ${n + 2}.`
  return 'Esta é a versão mais nova. As outras continuam guardadas: clique em qualquer uma para rever.'
}

export function Versoes({ aoVerTudo }: { aoVerTudo: () => void }) {
  const [comGit, setComGit] = useState(false)
  const [n, setN] = useState(0)
  const titulo = useRef<HTMLHeadingElement>(null)
  const versao = versoes[n] ?? versoes[0]

  function escolher(i: number) {
    setN(i)
    if (i === versoes.length - 1) aoVerTudo()
  }

  function alternar(valor: boolean) {
    flushSync(() => {
      setComGit(valor)
      setN(0)
    })
    titulo.current?.focus({ preventScroll: true })
  }

  return (
    <div className={css.quadro}>
      <div className={css.lado}>
        <h2 ref={titulo} tabIndex={-1}>
          {comGit ? 'Com o Git' : 'Sem o Git'}
        </h2>
        {comGit ? (
          <>
            <p className={css.arquivo}>
              <Icone de={IconFileText} tamanho={22} /> receita.txt
            </p>
            <ol className={css.versoes}>
              {versoes.map((v, i) => (
                <li key={v.bilhete}>
                  <button type="button" aria-pressed={n === i} onClick={() => escolher(i)}>
                    <span className={css.no} aria-hidden="true" />
                    <span>
                      <strong>Versão {i + 1}</strong>
                      {v.bilhete}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <ul className={css.soltos}>
            {arquivosSoltos.map((nome) => (
              <li key={nome} className={css.arquivo}>
                <Icone de={IconFileText} tamanho={22} /> {nome}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={css.lado}>
        {comGit ? (
          <>
            <div aria-live="polite">
              <p className={css.pergunta}>Como a receita estava na versão {n + 1}</p>
              <ul className={css.receita}>
                {versao.linhas.map((linha) => (
                  <li key={linha} className={linha === versao.mudou ? css.mudou : undefined}>
                    {linha}
                    {linha === versao.mudou && <span>mudou aqui</span>}
                  </li>
                ))}
              </ul>
            </div>
            <p>{dica(n)}</p>
            <button type="button" className={botao.discreto} onClick={() => alternar(false)}>
              <Icone de={IconArrowLeft} /> Ver como era sem o Git
            </button>
          </>
        ) : (
          <>
            <p className={css.pergunta}>Qual destes é o mais novo?</p>
            <p>Para descobrir, você teria que abrir um por um e comparar.</p>
            <button
              type="button"
              className={`${botao.principal} ${css.organizar}`}
              onClick={() => alternar(true)}
            >
              Organizar com o Git <Icone de={IconArrowRight} />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
