import { IconBrandGithub } from '@tabler/icons-react'
import Link from 'next/link'
import { Icone } from '@/components/ui/Icone'
import { site } from '@/lib/site'
import { Busca } from './Busca'
import css from './Cabecalho.module.css'
import { Estrelas } from './Estrelas'
import { Menu } from './Menu'
import { Tema } from './Tema'

const [, inicio, fim] = /^(.*) (\S+)$/.exec(site.nome) ?? ['', site.nome, '']

export function Cabecalho() {
  return (
    <header className={css.topo}>
      <a className={css.pular} href="#conteudo">
        Ir para o conteúdo
      </a>
      <div className={css.barra}>
        <Link className={css.nome} href="/">
          {inicio} <span>{fim}</span>
        </Link>
        <Menu />
        <Busca />
        <Estrelas />
        <Tema />
        <a
          className={`${css.icone} ${css.github}`}
          href={site.repositorio}
          aria-label="Ver o projeto no GitHub"
        >
          <Icone de={IconBrandGithub} tamanho={24} />
        </a>
      </div>
    </header>
  )
}
