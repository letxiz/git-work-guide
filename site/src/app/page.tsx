import { IconBook, IconLifebuoy, IconTerminal2, type Icon } from '@tabler/icons-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Conquistas } from '@/components/jogo/Conquistas'
import { Mapa } from '@/components/jogo/Mapa'
import { SeletorDeModo } from '@/components/jogo/SeletorDeModo'
import { Fundo } from '@/components/mar/Bichos'
import { Submarino } from '@/components/mar/Submarino'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import css from './page.module.css'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const ajudas: { nome: string; texto: string; href: string; icone: Icon }[] = [
  {
    nome: 'Algo deu errado?',
    texto: 'Responda até três perguntas e veja como sair do erro.',
    href: '/algo-deu-errado',
    icone: IconLifebuoy
  },
  {
    nome: 'Ache um comando',
    texto: 'Escreva o que quer fazer e copie o comando.',
    href: '/comandos',
    icone: IconTerminal2
  },
  {
    nome: 'Leia o guia',
    texto: 'Instale o Git e consulte cada assunto com calma.',
    href: '/guia',
    icone: IconBook
  }
]

const ONDA =
  'M0 40C90 10 150 10 240 40S390 70 480 40S630 10 720 40S870 70 960 40S1110 10 1200 40S1350 70 1440 40V120H0Z'

export default function Inicio() {
  return (
    <>
      <section className={css.superficie}>
        <div className={css.astro} aria-hidden="true" />
        <div className={css.chamada}>
          <h1>O que é o Git Work Guide?</h1>
          <p>
            É um <strong>jogo para aprender Git</strong>, em português e do zero. Você pilota um submarino,
            digita comandos de verdade e vê o que cada um faz.
          </p>
          <p>
            O Git é um programa que guarda as versões do seu projeto, para você voltar atrás e trabalhar com
            outras pessoas.
          </p>
          <div className={css.botoes}>
            <a className={botao.luz} href="#fases">
              Começar a descer
            </a>
            <Link className={botao.secundario} href="/guia">
              Ler o guia
            </Link>
          </div>
        </div>
        <Submarino farol={false} className={css.submarino} />
        <div className={css.ondas} aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <svg key={n} viewBox="0 0 1440 120" preserveAspectRatio="none">
              <path d={ONDA} />
            </svg>
          ))}
        </div>
      </section>

      <section id="fases" className={`${css.agua} cabine`}>
        <div className={css.titulo}>
          <h2>Três expedições até o fundo do mar</h2>
          <p>
            Cada uma tem fases e problemas só dela. Não precisa instalar nada, e errar aqui não estraga nada.
          </p>
          <SeletorDeModo />
        </div>
        <Mapa />
        <Fundo className={css.fundo} />
      </section>

      <section id="conquistas" className={`${css.leito} cabine`}>
        <div>
          <h2>Suas conquistas</h2>
          <Conquistas />
        </div>
        <div>
          <h2>Precisa de ajuda agora?</h2>
          <ul className={css.ajudas}>
            {ajudas.map(({ nome, texto, href, icone }) => (
              <li key={href}>
                <Link href={href}>
                  <Icone de={icone} tamanho={34} />
                  <strong>{nome}</strong>
                  {texto}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
