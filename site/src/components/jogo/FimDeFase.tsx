import { IconArrowRight } from '@tabler/icons-react'
import Link from 'next/link'
import type { Ref } from 'react'
import { Submarino } from '@/components/mar/Submarino'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import { faseSeguinte, type Fase } from '@/lib/jogo/fases'
import { modoSeguinte } from '@/lib/jogo/modos'
import css from './FimDeFase.module.css'
import { NotaEmEstrelas } from './NotaEmEstrelas'
import { escolherModo } from './usarModo'

interface Props {
  ref: Ref<HTMLDialogElement>
  fase: Fase
  estrelas: number
  aoRepetir?: () => void
}

const BOLHAS = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 37) % 100,
  tamanho: 8 + ((i * 13) % 22),
  espera: (i % 7) * 0.12
}))

export function FimDeFase({ ref, fase, estrelas, aoRepetir }: Props) {
  const seguinte = faseSeguinte(fase)
  const outroModo = modoSeguinte(fase.modo)

  return (
    <dialog ref={ref} className={css.janela} aria-labelledby="fim-titulo">
      <div className={css.bolhas} aria-hidden="true">
        {BOLHAS.map(({ x, tamanho, espera }, i) => (
          <span
            key={i}
            style={{ left: `${x}%`, width: tamanho, height: tamanho, animationDelay: `${espera}s` }}
          />
        ))}
      </div>
      <Submarino className={css.submarino} />
      <h2 id="fim-titulo">{seguinte ? 'Fase concluída' : 'Você terminou esta expedição!'}</h2>
      <NotaEmEstrelas nota={estrelas} tamanho={44} />
      {estrelas < 3 && <p>Para ganhar 3 estrelas, termine sem pedir dicas.</p>}

      <h3>O que você aprendeu</h3>
      <ul>
        {fase.aprendeu.map((item) => (
          <li key={item}>
            {/^git [a-z-]+( (-|HEAD|pop|add|origin)\S*)*$/.test(item) ? <code>{item}</code> : item}
          </li>
        ))}
      </ul>

      <div className={css.acoes}>
        {seguinte ? (
          <Link className={botao.luz} href={`/fase/${seguinte.id}`}>
            Descer mais <Icone de={IconArrowRight} />
          </Link>
        ) : outroModo ? (
          <Link className={botao.luz} href="/#fases" onClick={() => escolherModo(outroModo.id)}>
            Ir para o {outroModo.nome.toLowerCase()} <Icone de={IconArrowRight} />
          </Link>
        ) : (
          <Link className={botao.luz} href="/#conquistas">
            Ver conquistas
          </Link>
        )}
        {aoRepetir && estrelas < 3 && (
          <button type="button" className={botao.secundario} onClick={aoRepetir}>
            Jogar de novo
          </button>
        )}
        <Link className={botao.discreto} href={fase.guia}>
          Saber mais no guia
        </Link>
      </div>
    </dialog>
  )
}
