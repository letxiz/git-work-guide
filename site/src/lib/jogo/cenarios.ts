import { ancestrais, criarCommit, repositorioVazio, situacao, type Repositorio } from './repositorio'
import { executar } from './terminal'
import type { Contexto, Passo } from './tiposDaFase'

// ---------- montagem dos cenários

export const DIARIO = 'diario.txt'
export const MAPA = 'mapa.txt'
export const DIA1 = 'Dia 1: começamos a descer.'
export const DIA2 = 'Dia 2: vimos um cardume enorme.'
export const ROTA = 'Rota: siga para o sul.'
export const ENDERECO = 'https://github.com/voce/expedicao.git'

export const escrever = (repo: Repositorio, arquivo: string, texto: string): Repositorio => ({
  ...repo,
  pasta: { ...repo.pasta, [arquivo]: texto }
})

export function rodar(repo: Repositorio, ...comandos: string[]) {
  return comandos.reduce((atual, comando) => {
    const resposta = executar(atual, comando)
    if (!resposta.ok) throw new Error(`O cenário falhou em "${comando}": ${resposta.explicacao}`)
    return resposta.repo
  }, repo)
}

export const salvar = (repo: Repositorio, arquivo: string, texto: string, mensagem: string) =>
  rodar(escrever(repo, arquivo, texto), `git add ${arquivo}`, `git commit -m "${mensagem}"`)

export const comUmaVersao = () =>
  salvar(rodar(repositorioVazio(), 'git init'), DIARIO, DIA1, 'Começa o diário')
export const comMapa = () => salvar(comUmaVersao(), MAPA, ROTA, 'Desenha o mapa')

/** Uma pessoa da equipe enviou uma versão que você ainda não recebeu. */
export function comNovidadeNoGitHub(
  repo: Repositorio,
  arquivo: string,
  texto: string,
  mensagem: string
): Repositorio {
  const base = repo.noGitHub.main ?? 0
  const arvore = { ...repo.commits[base]?.arvore, [arquivo]: texto }
  const { repo: novo, commit } = criarCommit(repo, {
    mensagem,
    arvore,
    pais: [base],
    ramo: 'colega',
    autor: 'colega'
  })
  return { ...novo, noGitHub: { ...repo.noGitHub, main: commit.id } }
}

// ---------- jeitos de saber se o objetivo foi cumprido

export const comecaCom =
  (comando: string) =>
  ({ ultimo, deuCerto }: Contexto) =>
    deuCerto && ultimo.startsWith(comando)
export const mudouNaPasta = ({ repo }: Contexto) => situacao(repo).alterados.length > 0
export const preparou = ({ repo }: Contexto) => situacao(repo).preparados.length > 0
export const versoesNoRamo = (repo: Repositorio) => {
  const id = repo.ramos[repo.atual]
  return id === undefined ? 0 : ancestrais(repo, id).size
}
export const temVersoes =
  (n: number) =>
  ({ repo }: Contexto) =>
    versoesNoRamo(repo) >= n
export const naMain = ({ repo }: Contexto) => repo.atual === 'main'
export const juntou = ({ repo }: Contexto) => {
  const id = repo.ramos.main
  return id !== undefined && [...ancestrais(repo, id)].some((c) => (repo.commits[c]?.pais.length ?? 0) > 1)
}

export const editar = (texto: string): Passo => ({ arquivo: DIARIO, texto })
export const digitar = (comando: string): Passo => ({ comando })
