import type { Metadata } from 'next'
import css from './pagina.module.css'

export const metadata: Metadata = { alternates: { canonical: '/' } }

// Versão simples: a página inicial completa chega na branch feat/inicio.
export default function Inicio() {
  return (
    <div className={css.pagina}>
      <h1>O que é o Git Work Guide?</h1>
      <p className={css.intro}>
        É um jogo para aprender Git, em português e do zero. O Git é um programa que guarda as versões do seu
        projeto, para você voltar atrás e trabalhar com outras pessoas.
      </p>
    </div>
  )
}
