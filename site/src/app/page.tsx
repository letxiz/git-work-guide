import type { Metadata } from 'next'
import Link from 'next/link'
import { fasesDoModo } from '@/lib/jogo/fases'
import { modos } from '@/lib/jogo/modos'
import css from './pagina.module.css'

export const metadata: Metadata = { alternates: { canonical: '/' } }

// Versão simples: a página inicial completa chega na branch feat/inicio.
export default function Inicio() {
  return (
    <div id="fases" className={css.pagina}>
      <h1>O que é o Git Work Guide?</h1>
      <p className={css.intro}>
        É um jogo para aprender Git, em português e do zero. O Git é um programa que guarda as versões do seu
        projeto, para você voltar atrás e trabalhar com outras pessoas.
      </p>
      {modos.map((modo) => (
        <section key={modo.id}>
          <h2>{modo.titulo}</h2>
          <ol>
            {fasesDoModo(modo.id).map((fase) => (
              <li key={fase.id}>
                <Link href={`/fase/${fase.id}`}>{fase.titulo}</Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
