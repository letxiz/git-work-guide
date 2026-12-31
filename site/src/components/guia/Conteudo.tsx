import type { Root } from 'hast'
import { toJsxRuntime, type Components } from 'hast-util-to-jsx-runtime'
import { toString } from 'hast-util-to-string'
import Link from 'next/link'
import { Fragment, jsx, jsxs } from 'react/jsx-runtime'
import { Copiar } from '@/components/ui/Copiar'
import css from './Conteudo.module.css'

const componentes: Partial<Components> = {
  a: ({ href = '', children }) =>
    href.startsWith('http') ? <a href={href}>{children}</a> : <Link href={href}>{children}</Link>,

  // Comandos têm botão de copiar. O que só aparece na tela, não.
  pre: ({ node, ...props }) => {
    const codigo = node?.children[0]
    const classes = codigo?.type === 'element' ? codigo.properties.className : undefined
    const eTexto = [classes].flat().includes('language-text')
    return (
      <div className={css.bloco} data-tipo={eTexto ? 'texto' : 'comando'}>
        <pre {...props} />
        {!eTexto && node && <Copiar texto={toString(node).trimEnd()} />}
      </div>
    )
  },

  table: ({ children }) => (
    <div className={css.tabela} tabIndex={0} role="group" aria-label="Tabela">
      <table>{children}</table>
    </div>
  )
}

export function Conteudo({ raiz }: { raiz: Root }) {
  return (
    <div className={css.conteudo}>
      {toJsxRuntime(raiz, { Fragment, jsx, jsxs, components: componentes, passNode: true })}
    </div>
  )
}
