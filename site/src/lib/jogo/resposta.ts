import {
  commitDe,
  commitsConhecidos,
  ultimoCommit,
  type Arvore,
  type Commit,
  type Mudanca,
  type Repositorio
} from './repositorio'

/**
 * O que um comando devolve.
 * `saida` imita o Git de verdade, em inglês. `explicacao` diz a mesma coisa em português simples.
 */
export interface Resposta {
  repo: Repositorio
  saida: string[]
  explicacao: string
  ok: boolean
}

export type Comando = (repo: Repositorio, args: string[]) => Resposta

export const certo = (repo: Repositorio, saida: string[], explicacao: string): Resposta => ({
  repo,
  saida,
  explicacao,
  ok: true
})
export const erro = (repo: Repositorio, saida: string[], explicacao: string): Resposta => ({
  repo,
  saida,
  explicacao,
  ok: false
})

export const lista = (nomes: string[]) =>
  nomes.length < 2 ? (nomes[0] ?? '') : `${nomes.slice(0, -1).join(', ')} e ${nomes.at(-1)}`

export const linhasDoDiff = (antes: Arvore, depois: Arvore, mudancas: Mudanca[]) =>
  mudancas.flatMap(({ arquivo }) => {
    const a = arquivo in antes ? (antes[arquivo] ?? '').split('\n') : []
    const b = arquivo in depois ? (depois[arquivo] ?? '').split('\n') : []
    return [
      arquivo,
      ...a.filter((l) => !b.includes(l)).map((l) => `-${l}`),
      ...b.filter((l) => !a.includes(l)).map((l) => `+${l}`)
    ]
  })

function acharPonto(repo: Repositorio, nome: string): Commit | undefined {
  if (nome.toUpperCase() === 'HEAD') return ultimoCommit(repo)
  const passo = /^HEAD@\{(\d+)\}$/i.exec(nome)
  const id = passo
    ? repo.passos?.[Number(passo[1])]?.commit
    : (repo.ramos[nome] ?? (nome.startsWith('origin/') ? repo.rastreados[nome.slice(7)] : undefined))
  if (id !== undefined) return commitDe(repo, id)
  if (nome.length < 4) return undefined
  // Uma versão que saiu do desenho ainda pode ser achada pelo código, como no Git.
  const perdidos = (repo.passos ?? []).map((p) => commitDe(repo, p.commit))
  return [...commitsConhecidos(repo), ...perdidos].find((c) => c.hash.startsWith(nome.toLowerCase()))
}

/** Entende HEAD, HEAD~2, HEAD^, HEAD@{1}, nomes de branch e códigos de versão. */
export function acharCommit(repo: Repositorio, texto: string): Commit | undefined {
  const [, nome = '', til, chapeu] = /^(.*?)(?:~(\d*)|(\^))?$/.exec(texto) ?? []
  let commit = acharPonto(repo, nome)
  const voltar = chapeu ? 1 : til === undefined ? 0 : Number(til || 1)
  for (let i = 0; i < voltar && commit; i++)
    commit = commit.pais[0] === undefined ? undefined : commitDe(repo, commit.pais[0])
  return commit
}

export const naoAchei = (repo: Repositorio, nome: string) =>
  erro(
    repo,
    [`fatal: bad revision '${nome}'`],
    `Não achei a versão “${nome}”. Veja os códigos com git log --oneline.`
  )
