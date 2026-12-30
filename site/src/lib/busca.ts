import type { Comando } from './tipos'

export interface ItemDaBusca {
  pagina: string
  secao: string
  href: string
  texto: string
}

/** Sem acento e em minúsculas, para "alteracao" achar "Alteração". */
export function normalizar(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

const separarTermos = (consulta: string) => normalizar(consulta).split(/\s+/).filter(Boolean)

export function filtrarComandos(comandos: Comando[], consulta: string) {
  const termos = separarTermos(consulta)
  return comandos.filter((c) => {
    const texto = normalizar(`${c.quero} ${c.faz} ${c.comando} ${c.grupo} ${c.termos}`)
    return termos.every((termo) => texto.includes(termo))
  })
}

const SECOES_POR_PAGINA = 2

/** Título da página vale mais que título da seção, que vale mais que o texto. */
export function buscarNoGuia(itens: ItemDaBusca[], consulta: string, limite = 12) {
  const termos = separarTermos(consulta)
  if (!termos.length) return []

  const porPagina = new Map<string, number>()
  return itens
    .map((item) => {
      const [pagina, secao, texto] = [item.pagina, item.secao, item.texto].map(normalizar) as [
        string,
        string,
        string
      ]
      let pontos = 0
      for (const termo of termos) {
        const valor =
          (pagina.includes(termo) ? 6 : 0) + (secao.includes(termo) ? 3 : 0) + (texto.includes(termo) ? 1 : 0)
        if (!valor) return { item, pontos: 0 }
        pontos += valor
      }
      // A abertura da página vem antes das seções dela.
      return { item, pontos: item.secao ? pontos : pontos + 4 }
    })
    .filter((r) => r.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos)
    .filter(({ item }) => {
      // Uma página só não pode ocupar a lista inteira.
      const vezes = porPagina.get(item.pagina) ?? 0
      porPagina.set(item.pagina, vezes + 1)
      return vezes < SECOES_POR_PAGINA
    })
    .slice(0, limite)
    .map((r) => r.item)
}

/** Um pedaço do texto em volta do primeiro termo encontrado. */
export function trecho(texto: string, consulta: string, tamanho = 130) {
  const base = normalizar(texto)
  const posicoes = separarTermos(consulta)
    .map((termo) => base.indexOf(termo))
    .filter((i) => i >= 0)
  const alvo = posicoes.length ? Math.min(...posicoes) : 0
  const inicio = alvo < 50 ? 0 : texto.indexOf(' ', alvo - 40) + 1
  const fim = inicio + tamanho
  if (fim >= texto.length) return `${inicio ? '…' : ''}${texto.slice(inicio)}`
  return `${inicio ? '…' : ''}${texto.slice(inicio, texto.lastIndexOf(' ', fim))}…`
}
