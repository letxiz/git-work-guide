import { posix } from 'node:path'
import { paginas } from './navegacao'
import { site } from './site'

const hrefPorArquivo = new Map(paginas.map((p) => [p.arquivo, p.href]))

/** Os textos usam links entre arquivos .md, que funcionam no GitHub. Aqui viram endereços do site. */
export function resolverLink(url: string, arquivo: string) {
  if (/^[a-z]+:/i.test(url) || url.startsWith('#')) return url
  const [caminho = '', ancora] = url.split('#')
  const alvo = posix.join(posix.dirname(arquivo), caminho)
  const href = hrefPorArquivo.get(alvo) ?? `${site.repositorio}/blob/main/${alvo}`
  return ancora ? `${href}#${ancora}` : href
}
