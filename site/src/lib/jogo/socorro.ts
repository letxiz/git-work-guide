import {
  ancestrais,
  arvoreAtual,
  commitDe,
  comparar,
  criarCommit,
  estaLimpo,
  juntarArvores,
  soltos,
  ultimoCommit,
  type Arvore,
  type Repositorio
} from './repositorio'
import { acharCommit, certo, erro, linhasDoDiff, lista, naoAchei, type Comando } from './resposta'

/** Comandos para sair de situações difíceis. São os do modo intermediário e do difícil. */

const soComando = (args: string[]) => args.filter((a) => !a.startsWith('-'))

export const show: Comando = (repo, args) => {
  const nome = soComando(args)[0] ?? 'HEAD'
  const commit = acharCommit(repo, nome)
  if (!commit) return naoAchei(repo, nome)
  const pai = commit.pais[0]
  const antes = pai === undefined ? {} : commitDe(repo, pai).arvore
  return certo(
    repo,
    [
      `commit ${commit.hash}`,
      `    ${commit.mensagem}`,
      ...linhasDoDiff(antes, commit.arvore, comparar(antes, commit.arvore))
    ],
    'Isto foi o que mudou nessa versão: + entrou, - saiu.'
  )
}

export const reflog: Comando = (repo) => {
  const passos = repo.passos ?? []
  return certo(
    repo,
    passos.map(({ commit, texto }, i) => `${commitDe(repo, commit).hash} HEAD@{${i}}: ${texto}`),
    'São os lugares por onde você passou, do mais novo para o mais antigo. Aqui aparecem até as versões que saíram do desenho.'
  )
}

export const reset: Comando = (repo, args) => {
  const [nome = 'HEAD'] = soComando(args)
  const commit = acharCommit(repo, nome)
  if (!commit) {
    return nome in repo.pasta
      ? erro(repo, [], `Para tirar um arquivo da próxima versão, use git restore --staged ${nome}`)
      : naoAchei(repo, nome)
  }
  const ramos = { ...repo.ramos, [repo.atual]: commit.id }
  const movido: Repositorio = { ...repo, ramos, juncao: undefined }
  if (args.includes('--soft'))
    return certo(
      movido,
      [],
      `Você voltou para “${commit.mensagem}”. Os textos continuam na pasta, separados para salvar de novo.`
    )
  if (args.includes('--hard'))
    return certo(
      { ...movido, preparo: commit.arvore, pasta: { ...soltos(repo), ...commit.arvore } },
      [`HEAD is now at ${commit.hash} ${commit.mensagem}`],
      `Tudo voltou para “${commit.mensagem}”. O que não estava guardado em uma versão foi apagado.`
    )
  return certo(
    { ...movido, preparo: commit.arvore },
    [],
    `Você voltou para “${commit.mensagem}”. Os textos continuam na pasta, mas nada está separado.`
  )
}

const acompanhados = (repo: Repositorio): Arvore =>
  Object.fromEntries(Object.entries(repo.pasta).filter(([nome]) => nome in repo.preparo))

export const stash: Comando = (repo, args) => {
  const gaveta = repo.gaveta ?? []
  const acao = args[0]?.startsWith('-') ? 'push' : (args[0] ?? 'push')

  if (acao === 'list')
    return certo(
      repo,
      gaveta.map((_, i) => `stash@{${i}}: WIP`),
      gaveta.length ? 'Isto está na gaveta. Para pegar de volta, use git stash pop' : 'A gaveta está vazia.'
    )

  if (acao === 'push') {
    if (repo.juncao) return erro(repo, ['error: could not write index'], 'Termine a junção primeiro.')
    if (estaLimpo(repo))
      return certo(repo, ['No local changes to save'], 'Não há nada para guardar na gaveta.')
    const base = arvoreAtual(repo)
    return certo(
      {
        ...repo,
        gaveta: [...gaveta, { base, pasta: acompanhados(repo) }],
        preparo: base,
        pasta: { ...soltos(repo), ...base }
      },
      [`Saved working directory and index state WIP on ${repo.atual}`],
      'Suas mudanças foram para a gaveta, e a pasta ficou limpa. Para pegar de volta, use git stash pop'
    )
  }

  if (acao !== 'pop') return erro(repo, [], 'Neste treino, use git stash, git stash list ou git stash pop.')
  const guardado = gaveta.at(-1)
  if (!guardado) return erro(repo, ['No stash entries found.'], 'A gaveta está vazia.')
  if (!estaLimpo(repo))
    return erro(repo, [], 'Neste treino, salve o que está na pasta antes de abrir a gaveta.')
  const { arvore, emConflito } = juntarArvores(guardado.base, repo.preparo, guardado.pasta, 'Stashed changes')
  if (emConflito.length)
    return erro(
      repo,
      emConflito.map((a) => `CONFLICT (content): Merge conflict in ${a}`),
      `O arquivo ${lista(emConflito)} mudou no mesmo trecho. Volte para o caminho em que você guardou.`
    )
  const criados = Object.fromEntries(Object.entries(arvore).filter(([nome]) => !(nome in guardado.base)))
  return certo(
    {
      ...repo,
      gaveta: gaveta.slice(0, -1),
      preparo: { ...criados, ...repo.preparo },
      pasta: { ...soltos(repo), ...arvore }
    },
    ['Changes not staged for commit:', 'Dropped refs/stash@{0}'],
    'As mudanças saíram da gaveta e voltaram para a pasta. Você continua de onde parou.'
  )
}

export const rm: Comando = (repo, args) => {
  const nomes = soComando(args)
  if (!nomes.length) return erro(repo, ['fatal: No pathspec was given.'], 'Faltou dizer qual arquivo.')
  const faltando = nomes.find((n) => !(n in repo.preparo))
  if (faltando !== undefined)
    return erro(
      repo,
      [`fatal: pathspec '${faltando}' did not match any files`],
      `O Git não acompanha nenhum arquivo chamado “${faltando}”.`
    )
  const sem = (arvore: Arvore): Arvore =>
    Object.fromEntries(Object.entries(arvore).filter(([nome]) => !nomes.includes(nome)))
  const saida = nomes.map((n) => `rm '${n}'`)
  const preparo = sem(repo.preparo)
  if (args.includes('--cached'))
    return certo(
      { ...repo, preparo },
      saida,
      `O Git parou de acompanhar ${lista(nomes)}, mas o arquivo continua na sua pasta. As versões antigas ainda têm uma cópia.`
    )
  if (nomes.some((n) => repo.pasta[n] !== arvoreAtual(repo)[n]))
    return erro(
      repo,
      ['error: the following file has local modifications'],
      'Esse arquivo tem mudanças que não foram salvas. O Git não apagou para proteger você.'
    )
  return certo(
    { ...repo, preparo, pasta: sem(repo.pasta) },
    saida,
    `${lista(nomes)} foi apagado da pasta e vai sair da próxima versão.`
  )
}

export const cherryPick: Comando = (repo, args) => {
  const nome = soComando(args)[0]
  if (!nome)
    return erro(repo, ['fatal: empty commit set passed'], 'Faltou o código da versão que você quer copiar.')
  const alvo = acharCommit(repo, nome)
  const meu = ultimoCommit(repo)
  if (!alvo || !meu) return naoAchei(repo, nome)
  if (!estaLimpo(repo))
    return erro(
      repo,
      ['error: your local changes would be overwritten by cherry-pick.'],
      'Você tem mudanças que ainda não salvou. Resolva isso antes.'
    )
  if (alvo.pais.length > 1)
    return erro(repo, [`error: commit ${alvo.hash} is a merge`], 'Neste treino, copie uma versão comum.')
  if (ancestrais(repo, meu.id).has(alvo.id))
    return erro(repo, ['The previous cherry-pick is now empty'], `“${repo.atual}” já tem essa versão.`)

  const pai = alvo.pais[0]
  const antes = pai === undefined ? {} : commitDe(repo, pai).arvore
  const { arvore, emConflito } = juntarArvores(antes, meu.arvore, alvo.arvore, alvo.hash)
  if (emConflito.length)
    return erro(
      repo,
      [`error: could not apply ${alvo.hash}... ${alvo.mensagem}`],
      `${lista(emConflito)} mudou nos dois lados. O Git de verdade deixaria as marcas do conflito; neste treino, nada mudou.`
    )
  const { repo: novo, commit } = criarCommit(repo, { mensagem: alvo.mensagem, pais: [meu.id], arvore })
  return certo(
    {
      ...novo,
      preparo: arvore,
      pasta: { ...soltos(repo), ...arvore },
      ramos: { ...repo.ramos, [repo.atual]: commit.id }
    },
    [`[${repo.atual} ${commit.hash}] ${commit.mensagem}`],
    `“${alvo.mensagem}” foi copiada para “${repo.atual}”, com um código novo.`
  )
}
