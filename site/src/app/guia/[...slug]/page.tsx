import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Conteudo } from '@/components/guia/Conteudo'
import { MenuDoGuia } from '@/components/guia/MenuDoGuia'
import { Icone } from '@/components/ui/Icone'
import { lerPagina } from '@/lib/guia'
import { paginas, vizinhas } from '@/lib/navegacao'
import { site } from '@/lib/site'
import css from './page.module.css'

type Props = PageProps<'/guia/[...slug]'>

// Todas as páginas são geradas no build. Outro endereço é "não encontrada".
export const dynamicParams = false

export function generateStaticParams() {
  return paginas.map(({ href }) => ({ slug: href.split('/').slice(2) }))
}

async function encontrar(params: Props['params']) {
  const href = `/guia/${(await params).slug.join('/')}`
  return paginas.find((p) => p.href === href) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pagina = await encontrar(params)
  const { titulo, descricao } = await lerPagina(pagina)
  return { title: titulo, description: descricao, alternates: { canonical: pagina.href } }
}

export default async function PaginaDoGuia({ params }: Props) {
  const pagina = await encontrar(params)
  const { titulo, conteudo, sumario } = await lerPagina(pagina)
  const { anterior, proxima } = vizinhas(pagina.href)

  return (
    <div className={css.pagina}>
      <div className={css.lateral}>
        <MenuDoGuia atual={pagina.href} />
      </div>

      <details className={css.menuNoCelular}>
        <summary>Todas as páginas do guia</summary>
        <MenuDoGuia atual={pagina.href} />
      </details>

      <article className={css.artigo}>
        <h1>{titulo}</h1>
        <Conteudo raiz={conteudo} />

        <nav className={css.vizinhas} aria-label="Outras páginas">
          {anterior && (
            <Link href={anterior.href} rel="prev">
              <small>
                <Icone de={IconArrowLeft} tamanho={18} /> Anterior
              </small>
              {anterior.titulo}
            </Link>
          )}
          {proxima && (
            <Link className={css.proxima} href={proxima.href} rel="next">
              <small>
                Próxima <Icone de={IconArrowRight} tamanho={18} />
              </small>
              {proxima.titulo}
            </Link>
          )}
        </nav>
      </article>

      <div className={css.sumario}>
        {sumario.length > 1 && (
          <nav aria-labelledby="nesta-pagina">
            <h2 id="nesta-pagina">Nesta página</h2>
            <ul>
              {sumario.map(({ id, texto, nivel }) => (
                <li key={id} data-nivel={nivel}>
                  <a href={`#${id}`}>{texto}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <a className={css.fonte} href={`${site.repositorio}/blob/main/${pagina.arquivo}`}>
          Ver este texto no GitHub
        </a>
      </div>
    </div>
  )
}
