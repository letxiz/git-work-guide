/** Um Git em miniatura, só com o que as fases usam. As funções nunca alteram o estado recebido. */
export type Arvore = Readonly<Record<string, string>>

export interface Commit {
  id: number
  hash: string
  mensagem: string
  pais: number[]
  arvore: Arvore
  /** Em qual caminho ele foi criado. Define a linha dele no desenho. */
  ramo: string
  autor: 'você' | 'colega'
}

export interface Repositorio {
  iniciado: boolean
  /** Os arquivos como estão na pasta. */
  pasta: Arvore
  /** O que já passou pelo git add. */
  preparo: Arvore
  commits: Commit[]
  ramos: Record<string, number>
  atual: string
  /** Endereço do projeto no GitHub. */
  remoto?: string
  /** O que existe no GitHub de verdade. */
  noGitHub: Record<string, number>
  /** O que o seu computador sabe do GitHub desde a última conversa. */
  rastreados: Record<string, number>
  /** Branches ligadas ao GitHub com push -u. */
  ligados: string[]
  juncao?: { nome: string; commit: number }
  /** O que o git stash guardou, do mais antigo para o mais novo. */
  gaveta?: { base: Arvore; pasta: Arvore }[]
  /** Por onde você passou, do mais novo para o mais antigo. É o que o git reflog mostra. */
  passos?: { commit: number; texto: string }[]
}

export const repositorioVazio = (pasta: Arvore = {}): Repositorio => ({
  iniciado: false,
  pasta,
  preparo: {},
  commits: [],
  ramos: {},
  atual: 'main',
  noGitHub: {},
  rastreados: {},
  ligados: []
})

const gerarHash = (id: number) =>
  (Math.imul(id + 11, 0x9e3779b1) >>> 0).toString(16).padStart(8, '0').slice(0, 7)

export function commitDe(repo: Repositorio, id: number): Commit {
  const commit = repo.commits[id]
  if (!commit) throw new Error(`Commit ${id} não existe`)
  return commit
}

export function ultimoCommit(repo: Repositorio): Commit | undefined {
  const id = repo.ramos[repo.atual]
  return id === undefined ? undefined : commitDe(repo, id)
}

export const arvoreAtual = (repo: Repositorio): Arvore => ultimoCommit(repo)?.arvore ?? {}

export function ancestrais(repo: Repositorio, inicio: number): Set<number> {
  const vistos = new Set<number>()
  const fila = [inicio]
  for (let id = fila.pop(); id !== undefined; id = fila.pop()) {
    if (vistos.has(id)) continue
    vistos.add(id)
    fila.push(...commitDe(repo, id).pais)
  }
  return vistos
}

/** Commits que o seu computador conhece. O que um colega enviou só aparece depois de receber. */
export function commitsConhecidos(repo: Repositorio): Commit[] {
  const pontas = [...Object.values(repo.ramos), ...Object.values(repo.rastreados)]
  const ids = new Set(pontas.flatMap((id) => [...ancestrais(repo, id)]))
  return repo.commits.filter((c) => ids.has(c.id))
}

export function criarCommit(
  repo: Repositorio,
  dados: Pick<Commit, 'mensagem' | 'pais' | 'arvore'> & Partial<Pick<Commit, 'ramo' | 'autor'>>
): { repo: Repositorio; commit: Commit } {
  const id = repo.commits.length
  const commit: Commit = { ramo: repo.atual, autor: 'você', ...dados, id, hash: gerarHash(id) }
  return { repo: { ...repo, commits: [...repo.commits, commit] }, commit }
}

export interface Mudanca {
  arquivo: string
  tipo: 'novo' | 'alterado' | 'apagado'
}

export function comparar(antes: Arvore, depois: Arvore): Mudanca[] {
  const nomes = [...new Set([...Object.keys(antes), ...Object.keys(depois)])].sort()
  return nomes.flatMap((arquivo): Mudanca[] => {
    if (antes[arquivo] === depois[arquivo]) return []
    if (!(arquivo in antes)) return [{ arquivo, tipo: 'novo' }]
    if (!(arquivo in depois)) return [{ arquivo, tipo: 'apagado' }]
    return [{ arquivo, tipo: 'alterado' }]
  })
}

/** O .gitignore do jogo entende nomes de arquivo, pastas e *.extensão. */
export function ignorado(repo: Repositorio, arquivo: string) {
  const regras = (repo.pasta['.gitignore'] ?? '').split('\n').map((linha) => linha.trim())
  return regras.some((regra) => {
    if (!regra || regra.startsWith('#')) return false
    if (regra.startsWith('*')) return arquivo.endsWith(regra.slice(1))
    return regra.endsWith('/') ? arquivo.startsWith(regra) : arquivo === regra
  })
}

/** Arquivos da pasta que o Git não acompanha. Nenhum comando pode apagá-los. */
export const soltos = (repo: Repositorio): Arvore =>
  Object.fromEntries(Object.entries(repo.pasta).filter(([nome]) => !(nome in repo.preparo)))

export function situacao(repo: Repositorio) {
  const naPasta = comparar(repo.preparo, repo.pasta)
  return {
    preparados: comparar(arvoreAtual(repo), repo.preparo),
    alterados: naPasta.filter((m) => m.tipo !== 'novo'),
    novos: naPasta.filter((m) => m.tipo === 'novo' && !ignorado(repo, m.arquivo))
  }
}

export function estaLimpo(repo: Repositorio) {
  const { preparados, alterados } = situacao(repo)
  return !preparados.length && !alterados.length
}

const MARCA = /^(<{7}|={7}|>{7})/m
export const temMarcas = (texto: string) => MARCA.test(texto)

export function conflitos(repo: Repositorio) {
  if (!repo.juncao) return []
  // Um arquivo em conflito fica com as marcas no preparo até a pessoa resolver e usar git add.
  return Object.keys(repo.preparo).filter((arquivo) => temMarcas(repo.preparo[arquivo] ?? ''))
}

/** O commit mais novo que os dois lados têm em comum. */
export function baseComum(repo: Repositorio, a: number, b: number): number | undefined {
  const deA = ancestrais(repo, a)
  return [...ancestrais(repo, b)].filter((id) => deA.has(id)).sort((x, y) => y - x)[0]
}

/** Junta dois lados arquivo por arquivo. Se os dois mudaram o mesmo arquivo, deixa as marcas de conflito. */
export function juntarArvores(base: Arvore, minha: Arvore, outra: Arvore, nomeDaOutra: string) {
  const resultado: Record<string, string> = {}
  const emConflito: string[] = []

  for (const arquivo of new Set([...Object.keys(base), ...Object.keys(minha), ...Object.keys(outra)])) {
    const [b, m, o] = [base[arquivo], minha[arquivo], outra[arquivo]]
    let final: string | undefined
    if (m === o || o === b) final = m
    else if (m === b) final = o
    else {
      final = marcarConflito(m ?? '', o ?? '', nomeDaOutra)
      emConflito.push(arquivo)
    }
    if (final !== undefined) resultado[arquivo] = final
  }
  return { arvore: resultado as Arvore, emConflito }
}

function marcarConflito(minha: string, outra: string, nome: string) {
  const [a, b] = [minha.split('\n'), outra.split('\n')]
  let inicio = 0
  while (inicio < a.length && inicio < b.length && a[inicio] === b[inicio]) inicio++
  let fim = 0
  while (fim < a.length - inicio && fim < b.length - inicio && a.at(-1 - fim) === b.at(-1 - fim)) fim++

  return [
    ...a.slice(0, inicio),
    '<<<<<<< HEAD',
    ...a.slice(inicio, a.length - fim),
    '=======',
    ...b.slice(inicio, b.length - fim),
    `>>>>>>> ${nome}`,
    ...a.slice(a.length - fim)
  ].join('\n')
}

/** Resolve um conflito ficando com um dos lados ou com os dois. */
export function resolverConflito(texto: string, escolha: 'minha' | 'outra' | 'ambas') {
  return texto.replace(
    /<{7}[^\n]*\n([\s\S]*?)\n?={7}\n([\s\S]*?)\n?>{7}[^\n]*/g,
    (_, minha: string, outra: string) =>
      escolha === 'minha' ? minha : escolha === 'outra' ? outra : `${minha}\n${outra}`
  )
}
