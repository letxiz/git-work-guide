import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { Element, Root } from 'hast'
import type { Root as RaizMarkdown } from 'mdast'
import rehypeShiki from '@shikijs/rehype'
import { toString } from 'hast-util-to-string'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { visit } from 'unist-util-visit'
import type { ItemDaBusca } from './busca'
import { resolverLink } from './links'
import { paginas, type Pagina } from './navegacao'
import { temaClaro, temaEscuro } from './temaDoCodigo'

export interface Titulo {
  id: string
  texto: string
  nivel: 2 | 3
}

export interface PaginaDoGuia {
  titulo: string
  descricao: string
  conteudo: Root
  sumario: Titulo[]
}

function ajustarLinks(arquivo: string) {
  return (raiz: RaizMarkdown) => {
    visit(raiz, 'link', (link) => {
      link.url = resolverLink(link.url, arquivo)
    })
  }
}

const processador = (arquivo: string) =>
  unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(() => ajustarLinks(arquivo))
    .use(remarkRehype)
    .use(rehypeSlug)

/** Os textos do guia ficam na raiz do repositório, uma pasta acima do site. */
const lerArquivo = (pagina: Pagina) =>
  readFile(join(/* turbopackIgnore: true */ process.cwd(), '..', pagina.arquivo), 'utf8')

const elementos = (raiz: Root) => raiz.children.filter((no): no is Element => no.type === 'element')

/** Avisos que se repetem em muitas páginas e não dizem do que ela trata. */
const eAviso = (texto: string) => /^(Nos comandos desta página|Não conhece uma palavra)/.test(texto)

function encurtar(texto: string, limite = 155) {
  if (texto.length <= limite) return texto
  return `${texto.slice(0, texto.lastIndexOf(' ', limite))}…`
}

export async function lerPagina(pagina: Pagina): Promise<PaginaDoGuia> {
  const fluxo = processador(pagina.arquivo).use(rehypeShiki, {
    themes: { light: temaClaro, dark: temaEscuro },
    defaultColor: false,
    addLanguageClass: true,
    langs: ['bash', 'diff', 'ini'],
    langAlias: { gitignore: 'ini' }
  })
  const conteudo = (await fluxo.run(fluxo.parse(await lerArquivo(pagina)))) as Root

  const h1 = elementos(conteudo).find((e) => e.tagName === 'h1')
  // O título é mostrado pela página, e as linhas "---" só servem para a leitura no GitHub.
  conteudo.children = conteudo.children.filter(
    (no) => no !== h1 && !(no.type === 'element' && no.tagName === 'hr')
  )

  const paragrafos = elementos(conteudo)
    .filter((e) => e.tagName === 'p')
    .map(toString)
  const descricao = paragrafos.find((t) => !eAviso(t)) ?? ''

  const sumario = elementos(conteudo).flatMap((e): Titulo[] => {
    if (e.tagName !== 'h2' && e.tagName !== 'h3') return []
    return [{ id: String(e.properties.id), texto: toString(e), nivel: e.tagName === 'h2' ? 2 : 3 }]
  })

  return { titulo: h1 ? toString(h1) : pagina.titulo, descricao: encurtar(descricao), conteudo, sumario }
}

/** Um item por seção de cada página, para a busca levar direto ao ponto certo. */
export async function criarIndiceDaBusca(): Promise<ItemDaBusca[]> {
  const porPagina = await Promise.all(
    paginas.map(async (pagina) => {
      const fluxo = processador(pagina.arquivo)
      const raiz = (await fluxo.run(fluxo.parse(await lerArquivo(pagina)))) as Root
      const itens: ItemDaBusca[] = []
      let titulo = pagina.titulo

      for (const e of elementos(raiz)) {
        const texto = toString(e).replace(/\s+/g, ' ').trim()
        if (e.tagName === 'h1') {
          titulo = texto
          itens.push({ pagina: titulo, secao: '', href: pagina.href, texto: '' })
        } else if (e.tagName === 'h2' || e.tagName === 'h3') {
          itens.push({ pagina: titulo, secao: texto, href: `${pagina.href}#${e.properties.id}`, texto: '' })
        } else if (!eAviso(texto)) {
          const atual = itens.at(-1)
          if (atual) atual.texto = `${atual.texto} ${texto}`.trim()
        }
      }
      return itens
    })
  )
  return porPagina.flat()
}
