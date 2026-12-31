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

// Palavras que aparecem na pergunta, mas não ajudam a achar a resposta.
const SEM_PESO = new Set(
  'a o as os um uma de do da dos das em no na para pra por com como eu quero meu minha fatal error'.split(' ')
)

// Palavras diferentes para a mesma coisa. Quem procura uma também acha as outras.
const SINONIMOS = [
  ['subir', 'enviar', 'publicar'],
  ['apagar', 'excluir', 'deletar', 'remover'],
  ['mudar', 'trocar'],
  ['baixar', 'clonar', 'puxar'],
  ['salvar', 'guardar', 'gravar'],
  ['juntar', 'unir', 'mesclar']
]

const separarPalavras = (consulta: string) =>
  normalizar(consulta)
    .split(/\s+/)
    .map((p) => p.replace(/^["'“‘(]+|["'”’),:;!?]+$/g, ''))
    .filter(Boolean)

function separarTermos(consulta: string) {
  const palavras = separarPalavras(consulta)
  const comPeso = palavras.filter((p) => !SEM_PESO.has(p))
  return comPeso.length ? comPeso : palavras
}

const formas = (termo: string) => SINONIMOS.find((grupo) => grupo.includes(termo)) ?? [termo]
const tem = (texto: string, termo: string) => formas(termo).some((forma) => texto.includes(forma))

/** O maior pedaço da consulta, com duas palavras ou mais, que aparece igual no texto. */
function maiorFrase(texto: string, palavras: string[]) {
  let maior = ''
  for (let i = 0; i < palavras.length; i++) {
    for (let fim = i + 2; fim <= palavras.length; fim++) {
      const frase = palavras.slice(i, fim).join(' ')
      if (!texto.includes(frase)) break
      if (frase.length > maior.length) maior = frase
    }
  }
  return maior
}

export function filtrarComandos(comandos: Comando[], consulta: string) {
  const termos = separarTermos(consulta)
  return comandos.filter((c) => {
    const texto = normalizar(`${c.quero} ${c.faz} ${c.comando} ${c.grupo} ${c.termos}`)
    return termos.every((termo) => tem(texto, termo))
  })
}

const SECOES_POR_PAGINA = 2

/** Título da página vale mais que título da seção, que vale mais que o texto. */
export function buscarNoGuia(itens: ItemDaBusca[], consulta: string, limite = 12) {
  const termos = separarTermos(consulta)
  if (!termos.length) return []

  const palavras = separarPalavras(consulta)
  const porPagina = new Map<string, number>()
  const achados = itens
    .map((item) => {
      const [pagina, secao, texto] = [item.pagina, item.secao, item.texto].map(normalizar) as [
        string,
        string,
        string
      ]
      let pontos = 0
      for (const termo of termos) {
        const valor = (tem(pagina, termo) ? 6 : 0) + (tem(secao, termo) ? 3 : 0) + (tem(texto, termo) ? 1 : 0)
        if (!valor) return { item, pontos: 0 }
        pontos += valor
      }
      // Três palavras seguidas iguais costumam ser a mensagem de erro que a pessoa colou.
      if (maiorFrase(texto, palavras).split(' ').length > 2) pontos += 20
      // A abertura da página vem antes das seções dela.
      return { item, pontos: item.secao ? pontos : pontos + 4 }
    })
    .filter((r) => r.pontos > 0)

  return (achados.length ? achados : buscarFrase(itens, consulta))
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

/** Uma mensagem de erro inteira traz nomes e endereços da pessoa. Aqui vale o pedaço que o guia conhece. */
function buscarFrase(itens: ItemDaBusca[], consulta: string) {
  const palavras = separarPalavras(consulta)
  const achados = itens.map((item) => ({
    item,
    pontos: maiorFrase(normalizar(`${item.secao} ${item.texto}`), palavras).length
  }))
  const melhor = Math.max(0, ...achados.map((r) => r.pontos))
  return achados.filter((r) => r.pontos >= 8 && r.pontos === melhor)
}

/** Um pedaço do texto em volta do primeiro termo encontrado. */
export function trecho(texto: string, consulta: string, tamanho = 130) {
  const base = normalizar(texto)
  const frase = maiorFrase(base, separarPalavras(consulta))
  const posicoes = (frase ? [frase] : separarTermos(consulta).flatMap(formas))
    .map((termo) => base.indexOf(termo))
    .filter((i) => i >= 0)
  const alvo = posicoes.length ? Math.min(...posicoes) : 0
  const inicio = alvo < 50 ? 0 : texto.indexOf(' ', alvo - 40) + 1
  const fim = inicio + tamanho
  if (fim >= texto.length) return `${inicio ? '…' : ''}${texto.slice(inicio)}`
  return `${inicio ? '…' : ''}${texto.slice(inicio, texto.lastIndexOf(' ', fim))}…`
}
