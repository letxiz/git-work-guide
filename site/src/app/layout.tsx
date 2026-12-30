import type { Metadata, Viewport } from 'next'
import { Red_Hat_Mono, Red_Hat_Text, Unbounded } from 'next/font/google'
import { Cabecalho } from '@/components/layout/Cabecalho'
import { Rodape } from '@/components/layout/Rodape'
import { site } from '@/lib/site'
import { SCRIPT_DO_TEMA } from '@/lib/tema'
import './globals.css'

const titulo = Unbounded({ subsets: ['latin'], variable: '--fonte-titulo' })
const texto = Red_Hat_Text({ subsets: ['latin'], variable: '--fonte-texto' })
const codigo = Red_Hat_Mono({ subsets: ['latin'], variable: '--fonte-codigo', preload: false })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.nome}: aprenda Git jogando`, template: `%s | ${site.nome}` },
  description: site.descricao,
  authors: [site.autora],
  openGraph: { type: 'website', locale: 'pt_BR', siteName: site.nome },
  twitter: { card: 'summary_large_image' }
}

export const viewport: Viewport = {
  themeColor: '#0c1927'
}

export default function LayoutPrincipal({ children }: LayoutProps<'/'>) {
  return (
    // O script abaixo muda o atributo do tema antes de o React assumir a página.
    <html
      lang="pt-BR"
      className={`${titulo.variable} ${texto.variable} ${codigo.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_DO_TEMA }} />
      </head>
      <body>
        <Cabecalho />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <Rodape />
      </body>
    </html>
  )
}
