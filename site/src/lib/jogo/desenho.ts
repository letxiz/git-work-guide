import { commitsConhecidos, type Repositorio } from './repositorio'

/** Transforma o repositório em posições para o SVG. */
const PASSO = 96
const MARGEM = 84
const FAIXAS = [100, 188, 292]
const yDaFaixa = (faixa: number) => FAIXAS[faixa] ?? 0

export interface Etiqueta {
  nome: string
  texto: string
  tipo: 'atual' | 'ramo' | 'github'
  x: number
  y: number
  largura: number
}

export function desenhar(repo: Repositorio) {
  const conhecidos = commitsConhecidos(repo)
  // A main fica em cima. Cada outro caminho ganha uma linha, na ordem em que aparece.
  const outros = [...new Set(conhecidos.map((c) => c.ramo).filter((ramo) => ramo !== 'main'))]
  const commits = conhecidos.map((c, i) => {
    const faixa = Math.min(outros.indexOf(c.ramo) + 1, FAIXAS.length - 1)
    return { ...c, faixa, x: MARGEM + i * PASSO, y: yDaFaixa(faixa) }
  })
  const porId = new Map(commits.map((c) => [c.id, c]))

  const linhas = commits.flatMap((filho) =>
    filho.pais.flatMap((id) => {
      const pai = porId.get(id)
      if (!pai) return []
      return [
        {
          chave: `${id}-${filho.id}`,
          faixa: Math.max(pai.faixa, filho.faixa),
          d: curva(pai, filho, filho.pais.length > 1)
        }
      ]
    })
  )

  const usados = new Map<number, number>()
  const nomes = [
    ...Object.entries(repo.ramos).map(([nome, id]) => ({
      nome,
      id,
      tipo: nome === repo.atual ? ('atual' as const) : ('ramo' as const)
    })),
    ...Object.entries(repo.rastreados).map(([nome, id]) => ({ nome, id, tipo: 'github' as const }))
  ]
  const etiquetas = nomes.flatMap(({ nome, id, tipo }): Etiqueta[] => {
    const commit = porId.get(id)
    if (!commit) return []
    const ordem = usados.get(id) ?? 0
    usados.set(id, ordem + 1)
    const texto = tipo === 'atual' ? `você: ${nome}` : tipo === 'github' ? 'GitHub' : nome
    const largura = texto.length * 7.8 + 22
    const y = commit.faixa === 0 ? commit.y - 54 - ordem * 32 : commit.y + 26 + ordem * 32
    return [{ nome: `${tipo}-${nome}`, texto, tipo, largura, y, x: Math.max(6, commit.x - largura / 2) }]
  })

  const ultimo = porId.get(repo.ramos[repo.atual] ?? -1)
  return {
    largura: MARGEM * 2 + Math.max(0, commits.length - 1) * PASSO,
    altura: yDaFaixa(Math.max(1, ...commits.map((c) => c.faixa))) + 88,
    commits,
    linhas,
    etiquetas,
    xAtual: ultimo?.x ?? 0,
    atual: ultimo?.id
  }
}

interface Ponto {
  x: number
  y: number
}

function curva(pai: Ponto, filho: Ponto, juncao: boolean) {
  if (pai.y === filho.y) return `M${pai.x} ${pai.y}H${filho.x}`
  if (juncao)
    return `M${pai.x} ${pai.y}H${filho.x - PASSO}C${filho.x - 42} ${pai.y} ${filho.x - 54} ${filho.y} ${filho.x} ${filho.y}`
  return `M${pai.x} ${pai.y}C${pai.x + 54} ${pai.y} ${pai.x + 42} ${filho.y} ${pai.x + PASSO} ${filho.y}H${filho.x}`
}
