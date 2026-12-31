import {
  ancestrais,
  arvoreAtual,
  baseComum,
  commitDe,
  conflitos,
  criarCommit,
  estaLimpo,
  ignorado,
  juntarArvores,
  situacao,
  soltos,
  temMarcas,
  ultimoCommit,
  type Arvore,
  type Commit,
  type Repositorio
} from './repositorio'
import {
  acharCommit,
  certo,
  erro,
  linhasDoDiff,
  lista,
  naoAchei,
  type Comando,
  type Resposta
} from './resposta'
import { cherryPick, reflog, reset, rm, show, stash } from './socorro'

/** Separa as palavras e respeita as aspas. Devolve null se faltou fechar alguma. */
export function separar(texto: string): string[] | null {
  const limpo = texto.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").trim()
  const palavras: string[] = []
  let atual = ''
  let aspas = ''
  let aberta = false
  for (const letra of limpo) {
    if (aspas) {
      if (letra === aspas) aspas = ''
      else atual += letra
    } else if (letra === '"' || letra === "'") {
      aspas = letra
      aberta = true
    } else if (/\s/.test(letra)) {
      if (atual || aberta) palavras.push(atual)
      atual = ''
      aberta = false
    } else atual += letra
  }
  if (aspas) return null
  if (atual || aberta) palavras.push(atual)
  return palavras
}

const emUso = (repo: Repositorio, id: number) => ancestrais(repo, id)

const init: Comando = (repo) => {
  if (repo.iniciado)
    return certo(repo, ['Reinitialized existing Git repository'], 'O Git já cuidava desta pasta. Nada mudou.')
  return certo(
    { ...repo, iniciado: true },
    ['Initialized empty Git repository'],
    'Pronto: o Git está cuidando desta pasta. Ele ainda não guardou nenhuma versão.'
  )
}

const status: Comando = (repo) => {
  const { preparados, alterados, novos } = situacao(repo)
  const pendentes = conflitos(repo)
  const saida = [`On branch ${repo.atual}`]
  const frases: string[] = [`Você está em “${repo.atual}”.`]

  if (pendentes.length) {
    saida.push('You have unmerged paths.', ...pendentes.map((a) => `        both modified:   ${a}`))
    return certo(
      repo,
      saida,
      `Os dois lados mudaram ${lista(pendentes)}. Abra o arquivo, deixe como deve ficar e use git add.`
    )
  }
  if (repo.juncao) saida.push('All conflicts fixed but you are still merging.')

  const nomes = { novo: 'new file:  ', alterado: 'modified:  ', apagado: 'deleted:   ' }
  if (preparados.length) {
    saida.push('Changes to be committed:', ...preparados.map((m) => `        ${nomes[m.tipo]} ${m.arquivo}`))
    frases.push(`Pronto para salvar: ${lista(preparados.map((m) => m.arquivo))}.`)
  }
  if (alterados.length) {
    saida.push(
      'Changes not staged for commit:',
      ...alterados.map((m) => `        ${nomes[m.tipo]} ${m.arquivo}`)
    )
    frases.push(`Mudou, mas ainda não foi escolhido: ${lista(alterados.map((m) => m.arquivo))}.`)
  }
  if (novos.length) {
    saida.push('Untracked files:', ...novos.map((m) => `        ${m.arquivo}`))
    frases.push(`Arquivo novo, que o Git ainda não acompanha: ${lista(novos.map((m) => m.arquivo))}.`)
  }
  if (saida.length === 1) {
    saida.push('nothing to commit, working tree clean')
    frases.push('Está tudo salvo.')
  }
  return certo(repo, saida, frases.join(' '))
}

const add: Comando = (repo, args) => {
  const alvos = args.filter((a) => !a.startsWith('-') || a === '-A')
  if (!alvos.length)
    return erro(
      repo,
      ['Nothing specified, nothing added.'],
      'Faltou dizer qual arquivo. Exemplo: git add diario.txt'
    )

  const tudo = alvos.some((a) => a === '.' || a === '-A')
  const nomes = tudo ? Object.keys(repo.pasta).filter((n) => n in repo.preparo || !ignorado(repo, n)) : alvos
  const faltando = nomes.find((n) => !(n in repo.pasta))
  if (faltando !== undefined) {
    return erro(
      repo,
      [`fatal: pathspec '${faltando}' did not match any files`],
      `Não existe um arquivo chamado “${faltando}”. Confira o nome em Sua pasta.`
    )
  }
  const escondido = nomes.find((n) => !(n in repo.preparo) && ignorado(repo, n))
  if (escondido)
    return erro(
      repo,
      ['The following paths are ignored by one of your .gitignore files:', escondido],
      `O .gitignore manda o Git ignorar ${escondido}.`
    )
  const marcado = nomes.find((n) => temMarcas(repo.pasta[n] ?? ''))
  if (marcado) {
    return erro(
      repo,
      [],
      `O arquivo ${marcado} ainda tem as marcas do conflito. Resolva antes. O Git de verdade aceitaria assim mesmo, e as marcas iriam junto.`
    )
  }
  const preparo = { ...repo.preparo }
  for (const n of nomes) preparo[n] = repo.pasta[n] ?? ''
  return certo(
    { ...repo, preparo },
    [],
    `Separado para a próxima versão: ${lista(nomes)}. O Git não mostra mensagem quando dá certo.`
  )
}

const commit: Comando = (repo, args) => {
  const i = args.findIndex((a) => a === '-m' || a === '-am')
  const mensagem = i >= 0 ? args[i + 1] : undefined
  const pendentes = conflitos(repo)
  if (pendentes.length) {
    return erro(
      repo,
      ['error: Committing is not possible because you have unmerged files.'],
      `Falta resolver ${lista(pendentes)} e usar git add.`
    )
  }
  if (i >= 0 && !mensagem?.trim()) {
    return erro(
      repo,
      ["error: switch `m' requires a value"],
      'Faltou a mensagem. Exemplo: git commit -m "Anota o que mudou"'
    )
  }
  if (args.includes('-am')) repo = { ...repo, preparo: trocarConhecidos(repo) }

  if (args.includes('--amend')) return refazer(repo, mensagem, args.includes('--no-edit'))

  const { preparados, alterados, novos } = situacao(repo)
  if (!preparados.length && !repo.juncao) {
    if (alterados.length || novos.length) {
      return erro(
        repo,
        ['no changes added to commit'],
        'Você mudou arquivos, mas não escolheu nenhum. Use git add antes.'
      )
    }
    return erro(repo, ['nothing to commit, working tree clean'], 'Não há nada novo para salvar.')
  }
  if (!mensagem && !repo.juncao) {
    return erro(
      repo,
      ['Aborting commit due to empty commit message.'],
      'Escreva uma mensagem junto. Exemplo: git commit -m "Anota o que mudou"'
    )
  }

  const pai = ultimoCommit(repo)
  const texto = mensagem ?? `Merge branch '${repo.juncao?.nome}'`
  const pais = [pai?.id, repo.juncao?.commit].filter((id) => id !== undefined)
  const { repo: novo, commit: criado } = criarCommit(repo, { mensagem: texto, pais, arvore: repo.preparo })
  const final: Repositorio = { ...novo, ramos: { ...novo.ramos, [repo.atual]: criado.id }, juncao: undefined }
  const n = preparados.length
  return certo(
    final,
    [
      `[${repo.atual}${pai ? '' : ' (root-commit)'} ${criado.hash}] ${texto}`,
      ` ${n} file${n === 1 ? '' : 's'} changed`
    ],
    repo.juncao
      ? 'Os dois caminhos viraram um só. Conflito resolvido.'
      : `Versão guardada com o código ${criado.hash}. Você pode voltar a ela quando quiser.`
  )
}

/** git commit --amend: troca a última versão por outra, com o que está separado agora. */
function refazer(repo: Repositorio, mensagem: string | undefined, manter: boolean): Resposta {
  const antigo = ultimoCommit(repo)
  if (!antigo || repo.juncao)
    return erro(repo, ['fatal: You have nothing to amend.'], 'Não há uma versão pronta para refazer.')
  if (!mensagem && !manter)
    return erro(
      repo,
      [],
      'Diga o que fazer com a mensagem: --no-edit mantém a atual, e -m "nova mensagem" troca.'
    )
  const { repo: novo, commit } = criarCommit(repo, {
    mensagem: mensagem ?? antigo.mensagem,
    pais: antigo.pais,
    arvore: repo.preparo
  })
  return certo(
    { ...novo, ramos: { ...repo.ramos, [repo.atual]: commit.id } },
    [`[${repo.atual} ${commit.hash}] ${commit.mensagem}`],
    `A última versão foi refeita e ganhou outro código: ${commit.hash}. Não apareceu uma versão a mais.`
  )
}

function trocarConhecidos(repo: Repositorio): Arvore {
  return Object.fromEntries(Object.keys(repo.preparo).map((n) => [n, repo.pasta[n] ?? '']))
}

const log: Comando = (repo, args) => {
  const pedido = args.find((a) => !a.startsWith('-'))
  const ultimo = pedido ? acharCommit(repo, pedido) : ultimoCommit(repo)
  if (pedido && !ultimo) return naoAchei(repo, pedido)
  if (!ultimo)
    return erro(
      repo,
      [`fatal: your current branch '${repo.atual}' does not have any commits yet`],
      'Ainda não há versões salvas.'
    )

  const nomes = (c: Commit) => {
    const locais = Object.entries(repo.ramos)
      .filter(([, id]) => id === c.id)
      .map(([r]) => (r === repo.atual ? `HEAD -> ${r}` : r))
    const remotos = Object.entries(repo.rastreados)
      .filter(([, id]) => id === c.id)
      .map(([r]) => `origin/${r}`)
    const todos = [...locais, ...remotos]
    return todos.length ? ` (${todos.join(', ')})` : ''
  }
  const curto = args.includes('--oneline')
  const commits = [...ancestrais(repo, ultimo.id)].sort((a, b) => b - a).map((id) => commitDe(repo, id))
  const saida = commits.flatMap((c) =>
    curto ? [`${c.hash}${nomes(c)} ${c.mensagem}`] : [`commit ${c.hash}${nomes(c)}`, `    ${c.mensagem}`]
  )
  return certo(
    repo,
    saida,
    `${commits.length === 1 ? 'Uma versão salva' : `${commits.length} versões salvas`}, da mais nova para a mais antiga.`
  )
}

const diff: Comando = (repo, args) => {
  const preparado = args.includes('--staged') || args.includes('--cached')
  const [antes, depois] = preparado ? [arvoreAtual(repo), repo.preparo] : [repo.preparo, repo.pasta]
  const { preparados, alterados } = situacao(repo)
  const mudancas = preparado ? preparados : alterados
  const saida = linhasDoDiff(antes, depois, mudancas)
  return certo(
    repo,
    saida,
    saida.length
      ? 'O sinal + mostra o que entrou. O sinal - mostra o que saiu.'
      : 'Nenhuma diferença para mostrar.'
  )
}

const nomeValido = (nome: string) => /^[^\s~^:?*[\\]+$/.test(nome) && !nome.startsWith('-')

const trocarDeRamo: Comando = (repo, args) => {
  const criar = args[0] === '-c' || args[0] === '-b'
  const nome = criar ? args[1] : args[0]
  if (!nome)
    return erro(
      repo,
      ['fatal: missing branch or commit argument'],
      'Faltou o nome do caminho. Exemplo: git switch main'
    )
  if (repo.juncao)
    return erro(
      repo,
      ['fatal: cannot switch branch while merging'],
      'Termine a junção antes de trocar de caminho.'
    )

  if (criar) {
    if (!nomeValido(nome))
      return erro(
        repo,
        [`fatal: '${nome}' is not a valid branch name`],
        'Esse nome não pode ser usado. Troque espaços por hífen.'
      )
    if (nome in repo.ramos)
      return erro(
        repo,
        [`fatal: a branch named '${nome}' already exists`],
        `O caminho “${nome}” já existe. Para entrar nele, tire o -c.`
      )
    const ultimo = args[2] ? acharCommit(repo, args[2]) : ultimoCommit(repo)
    if (args[2]) {
      if (!ultimo) return naoAchei(repo, args[2])
      return trocarDeRamo({ ...repo, ramos: { ...repo.ramos, [nome]: ultimo.id } }, [nome])
    }
    const ramos = ultimo ? { ...repo.ramos, [nome]: ultimo.id } : repo.ramos
    return certo(
      { ...repo, ramos, atual: nome },
      [`Switched to a new branch '${nome}'`],
      `Caminho “${nome}” criado, e você já está nele. O que salvar aqui não mexe nos outros.`
    )
  }

  if (nome === repo.atual) return certo(repo, [`Already on '${nome}'`], `Você já estava em “${nome}”.`)
  const destino = repo.ramos[nome]
  if (destino === undefined)
    return erro(
      repo,
      [`fatal: invalid reference: ${nome}`],
      `Não existe um caminho chamado “${nome}”. Para criar, use git switch -c ${nome}`
    )

  const de = arvoreAtual(repo)
  const para = commitDe(repo, destino).arvore
  const { preparados, alterados } = situacao(repo)
  const mexidos = [...new Set([...preparados, ...alterados].map((m) => m.arquivo))]
  const risco = mexidos.find((a) => de[a] !== para[a])
  if (risco) {
    return erro(
      repo,
      [
        'error: Your local changes to the following files would be overwritten by checkout:',
        `        ${risco}`
      ],
      `Você mudou ${risco} e ainda não salvou. O Git não trocou de caminho para não apagar isso. Faça um commit antes.`
    )
  }
  const levar = (origem: Arvore): Arvore => ({
    ...para,
    ...Object.fromEntries(mexidos.flatMap((a) => (a in origem ? [[a, origem[a] ?? '']] : [])))
  })
  return certo(
    { ...repo, atual: nome, preparo: levar(repo.preparo), pasta: { ...soltos(repo), ...levar(repo.pasta) } },
    [`Switched to branch '${nome}'`],
    `Agora você está em “${nome}”. Os arquivos da pasta mudaram para ficar como nesse caminho.`
  )
}

const branch: Comando = (repo, args) => {
  const [opcao, nome] = args
  if (!opcao) {
    const nomes = [...new Set([...Object.keys(repo.ramos), repo.atual])].sort()
    return certo(
      repo,
      nomes.map((n) => `${n === repo.atual ? '*' : ' '} ${n}`),
      `O * marca onde você está: “${repo.atual}”.`
    )
  }
  if (/^-d$/i.test(opcao)) {
    if (!nome)
      return erro(repo, ['fatal: branch name required'], 'Faltou o nome do caminho que vai ser apagado.')
    const alvo = repo.ramos[nome]
    if (alvo === undefined)
      return erro(repo, [`error: branch '${nome}' not found`], `Não existe um caminho chamado “${nome}”.`)
    if (nome === repo.atual)
      return erro(
        repo,
        [`error: cannot delete branch '${nome}' used by worktree`],
        'Você está nele. Vá para outro caminho antes de apagar.'
      )
    const meu = ultimoCommit(repo)
    if (opcao === '-d' && !(meu && emUso(repo, meu.id).has(alvo))) {
      return erro(
        repo,
        [`error: the branch '${nome}' is not fully merged`],
        `“${nome}” tem versões que ainda não foram juntadas. O Git não apagou para proteger o seu trabalho.`
      )
    }
    const ramos = Object.fromEntries(Object.entries(repo.ramos).filter(([n]) => n !== nome))
    return certo(
      { ...repo, ramos },
      [`Deleted branch ${nome} (was ${commitDe(repo, alvo).hash}).`],
      'Só o nome foi apagado. As versões já fazem parte do caminho em que você está.'
    )
  }
  if (!nomeValido(opcao))
    return erro(
      repo,
      [`fatal: '${opcao}' is not a valid branch name`],
      'O treino não conhece essa opção do git branch.'
    )
  if (opcao in repo.ramos)
    return erro(repo, [`fatal: a branch named '${opcao}' already exists`], `O caminho “${opcao}” já existe.`)
  const ultimo = nome ? acharCommit(repo, nome) : ultimoCommit(repo)
  if (nome && !ultimo) return naoAchei(repo, nome)
  if (!ultimo)
    return erro(
      repo,
      ['fatal: not a valid object name'],
      'Salve a primeira versão antes de criar um caminho.'
    )
  return certo(
    { ...repo, ramos: { ...repo.ramos, [opcao]: ultimo.id } },
    [],
    `Caminho “${opcao}” criado. Você continua em “${repo.atual}”.`
  )
}

function juntar(repo: Repositorio, alvo: number, nome: string, mensagem: string): Resposta {
  const meu = ultimoCommit(repo)
  if (!meu) return erro(repo, ['fatal: no commits yet'], 'Salve uma versão antes de juntar.')
  if (!estaLimpo(repo)) {
    return erro(
      repo,
      ['error: Your local changes would be overwritten by merge.'],
      'Você tem mudanças que ainda não salvou. Faça um commit antes de juntar.'
    )
  }
  if (emUso(repo, meu.id).has(alvo))
    return certo(repo, ['Already up to date.'], `Nada para trazer: “${repo.atual}” já tem tudo.`)

  const outro = commitDe(repo, alvo)
  const aplicar = (arvore: Arvore) => ({ preparo: arvore, pasta: { ...soltos(repo), ...arvore } })

  if (emUso(repo, alvo).has(meu.id)) {
    return certo(
      { ...repo, ...aplicar(outro.arvore), ramos: { ...repo.ramos, [repo.atual]: alvo } },
      [`Updating ${meu.hash}..${outro.hash}`, 'Fast-forward'],
      `“${repo.atual}” não tinha nada diferente, então só avançou até a versão mais nova.`
    )
  }

  const base = baseComum(repo, meu.id, alvo)
  const { arvore, emConflito } = juntarArvores(
    base === undefined ? {} : commitDe(repo, base).arvore,
    meu.arvore,
    outro.arvore,
    nome
  )
  if (emConflito.length) {
    return erro(
      { ...repo, ...aplicar(arvore), juncao: { nome, commit: alvo } },
      [
        ...emConflito.map((a) => `CONFLICT (content): Merge conflict in ${a}`),
        'Automatic merge failed; fix conflicts and then commit the result.'
      ],
      `Os dois lados mudaram o mesmo trecho de ${lista(emConflito)}. O Git parou e quer que você escolha. Nada foi perdido.`
    )
  }
  const { repo: comCommit, commit: criado } = criarCommit(repo, { mensagem, pais: [meu.id, alvo], arvore })
  return certo(
    { ...comCommit, ...aplicar(arvore), ramos: { ...repo.ramos, [repo.atual]: criado.id } },
    ["Merge made by the 'ort' strategy."],
    `Os dois caminhos se encontraram. “${repo.atual}” agora tem o trabalho dos dois.`
  )
}

const merge: Comando = (repo, args) => {
  if (args[0] === '--abort') {
    if (!repo.juncao)
      return erro(repo, ['fatal: There is no merge to abort'], 'Não há nenhuma junção em andamento.')
    const arvore = arvoreAtual(repo)
    return certo(
      { ...repo, juncao: undefined, preparo: arvore, pasta: { ...soltos(repo), ...arvore } },
      [],
      'Junção cancelada. Tudo voltou a ser como antes.'
    )
  }
  if (repo.juncao)
    return erro(
      repo,
      ['fatal: You have not concluded your merge'],
      'Já existe uma junção em andamento. Termine ou use git merge --abort.'
    )
  const nome = args.find((a) => !a.startsWith('-'))
  if (!nome)
    return erro(
      repo,
      ['fatal: No branch specified'],
      'Faltou dizer qual caminho você quer trazer. Exemplo: git merge caverna'
    )
  const alvo = repo.ramos[nome] ?? (nome.startsWith('origin/') ? repo.rastreados[nome.slice(7)] : undefined)
  if (alvo === undefined)
    return erro(
      repo,
      [`merge: ${nome} - not something we can merge`],
      `Não existe um caminho chamado “${nome}”. Veja os nomes com git branch.`
    )
  return juntar(repo, alvo, nome, `Merge branch '${nome}'`)
}

const restore: Comando = (repo, args) => {
  const tirar = args.includes('--staged')
  const alvos = args.filter((a) => !a.startsWith('-'))
  if (!alvos.length)
    return erro(
      repo,
      ['fatal: you must specify path(s) to restore'],
      'Faltou dizer qual arquivo. Exemplo: git restore diario.txt'
    )
  const origem = tirar ? arvoreAtual(repo) : repo.preparo
  const nomes = alvos.includes('.') ? Object.keys(origem) : alvos
  const faltando = nomes.find((n) => !(n in origem))
  if (faltando !== undefined) {
    return erro(
      repo,
      [`error: pathspec '${faltando}' did not match any file(s) known to git`],
      `O Git não tem uma versão guardada de “${faltando}”. Confira o nome.`
    )
  }
  const voltar = (arvore: Arvore) => ({
    ...arvore,
    ...Object.fromEntries(nomes.map((n) => [n, origem[n] ?? '']))
  })
  return tirar
    ? certo(
        { ...repo, preparo: voltar(repo.preparo) },
        [],
        `${lista(nomes)} saiu da próxima versão. O que está escrito no arquivo continua igual.`
      )
    : certo(
        { ...repo, pasta: voltar(repo.pasta) },
        [],
        `${lista(nomes)} voltou para como estava guardado. O que não tinha sido salvo foi apagado.`
      )
}

const revert: Comando = (repo, args) => {
  const nome = args.find((a) => !a.startsWith('-'))
  if (!nome)
    return erro(
      repo,
      ['fatal: empty commit set passed'],
      'Faltou dizer qual versão desfazer. HEAD quer dizer “a última”.'
    )
  const alvo = acharCommit(repo, nome)
  const meu = ultimoCommit(repo)
  if (!alvo || !meu) return naoAchei(repo, nome)
  if (!estaLimpo(repo))
    return erro(
      repo,
      ['error: your local changes would be overwritten by revert.'],
      'Você tem mudanças que ainda não salvou. Resolva isso antes.'
    )
  if (alvo.pais.length > 1)
    return erro(
      repo,
      [`error: commit ${alvo.hash} is a merge but no -m option was given.`],
      'Essa versão é uma junção. Neste treino, desfaça uma versão comum.'
    )

  const pai = alvo.pais[0]
  const { arvore, emConflito } = juntarArvores(
    alvo.arvore,
    meu.arvore,
    pai === undefined ? {} : commitDe(repo, pai).arvore,
    'versão anterior'
  )
  if (emConflito.length)
    return erro(
      repo,
      ['error: could not revert'],
      'Uma versão mais nova mexeu no mesmo trecho. Desfaça primeiro a mais nova.'
    )
  const mensagem = `Revert "${alvo.mensagem}"`
  const { repo: novo, commit: criado } = criarCommit(repo, { mensagem, pais: [meu.id], arvore })
  return certo(
    {
      ...novo,
      preparo: arvore,
      pasta: { ...soltos(repo), ...arvore },
      ramos: { ...repo.ramos, [repo.atual]: criado.id }
    },
    [`[${repo.atual} ${criado.hash}] ${mensagem}`],
    `Uma versão nova desfez “${alvo.mensagem}”. A antiga continua no histórico.`
  )
}

const remote: Comando = (repo, args) => {
  const [acao, nome, url] = args
  if (!acao || acao === '-v') {
    const saida = repo.remoto
      ? acao
        ? [`origin  ${repo.remoto} (fetch)`, `origin  ${repo.remoto} (push)`]
        : ['origin']
      : []
    return certo(
      repo,
      saida,
      repo.remoto ? 'Este é o endereço do projeto no GitHub.' : 'O projeto ainda não está ligado ao GitHub.'
    )
  }
  if (acao !== 'add' && acao !== 'set-url')
    return erro(
      repo,
      [`error: unknown subcommand: '${acao}'`],
      'No treino, use git remote add origin seguido do endereço.'
    )
  if (nome !== 'origin' || !url)
    return erro(
      repo,
      ['usage: git remote add <name> <url>'.replace(/[<>]/g, '')],
      'O formato é: git remote add origin, um espaço e o endereço do projeto.'
    )
  if (acao === 'add' && repo.remoto)
    return erro(repo, ['error: remote origin already exists.'], 'O endereço já foi cadastrado.')
  return certo(
    { ...repo, remoto: url },
    [],
    'Agora o Git sabe onde fica o projeto no GitHub. Nada foi enviado ainda.'
  )
}

const push: Comando = (repo, args) => {
  const ligar = args.includes('-u') || args.includes('--set-upstream')
  const [destino, pedido] = args.filter((a) => !a.startsWith('-'))
  if (args.some((a) => a.startsWith('--force') || a === '-f'))
    return erro(repo, [], 'Forçar pode apagar o trabalho dos outros. Neste treino, resolva sem isso.')
  if (!repo.remoto || (destino && destino !== 'origin')) {
    return erro(
      repo,
      [`fatal: '${destino ?? 'origin'}' does not appear to be a git repository`],
      'O Git não sabe para onde enviar. Cadastre o endereço com git remote add origin.'
    )
  }
  const ramo = pedido ?? repo.atual
  if (!destino && !repo.ligados.includes(ramo)) {
    return erro(
      repo,
      [`fatal: The current branch ${ramo} has no upstream branch.`],
      `É o primeiro envio deste caminho. Use git push -u origin ${ramo}`
    )
  }
  const meu = repo.ramos[ramo]
  if (meu === undefined)
    return erro(
      repo,
      [`error: src refspec ${ramo} does not match any`],
      `Não há nenhuma versão em “${ramo}” para enviar.`
    )

  const la = repo.noGitHub[ramo]
  const ligados = ligar && !repo.ligados.includes(ramo) ? [...repo.ligados, ramo] : repo.ligados
  if (la !== undefined && !emUso(repo, meu).has(la)) {
    return erro(
      repo,
      [` ! [rejected]        ${ramo} -> ${ramo} (fetch first)`, 'error: failed to push some refs'],
      'O GitHub tem uma versão que você ainda não tem. O Git recusou para não apagar o trabalho de outra pessoa. Receba antes.'
    )
  }
  if (la === meu) return certo({ ...repo, ligados }, ['Everything up-to-date'], 'O GitHub já tem tudo.')
  return certo(
    {
      ...repo,
      ligados,
      noGitHub: { ...repo.noGitHub, [ramo]: meu },
      rastreados: { ...repo.rastreados, [ramo]: meu }
    },
    [
      `To ${repo.remoto}`,
      la === undefined
        ? ` * [new branch]      ${ramo} -> ${ramo}`
        : `   ${commitDe(repo, la).hash}..${commitDe(repo, meu).hash}  ${ramo} -> ${ramo}`
    ],
    'Enviado. Suas versões agora têm uma cópia no GitHub.'
  )
}

const receber = (repo: Repositorio): Repositorio => ({
  ...repo,
  rastreados: { ...repo.rastreados, ...repo.noGitHub }
})

const fetch: Comando = (repo) => {
  if (!repo.remoto)
    return erro(
      repo,
      ["fatal: 'origin' does not appear to be a git repository"],
      'O projeto ainda não está ligado ao GitHub.'
    )
  const novo = receber(repo)
  const mudou = Object.keys(repo.noGitHub).some((r) => repo.noGitHub[r] !== repo.rastreados[r])
  return certo(
    novo,
    mudou ? [`From ${repo.remoto}`] : [],
    mudou ? 'Há novidades no GitHub. Seus arquivos ainda não mudaram.' : 'Nenhuma novidade no GitHub.'
  )
}

const pull: Comando = (repo, args) => {
  if (!repo.remoto) return fetch(repo, args)
  if (args.includes('--rebase')) return erro(repo, [], 'Neste treino, use git pull --no-rebase --no-edit.')
  const alvo = repo.noGitHub[repo.atual]
  if (alvo === undefined)
    return erro(
      repo,
      ['There is no tracking information for the current branch.'],
      `“${repo.atual}” ainda não existe no GitHub.`
    )
  const novo = receber(repo)
  const meu = ultimoCommit(novo)
  const separados = meu && !emUso(novo, meu.id).has(alvo) && !emUso(novo, alvo).has(meu.id)
  if (separados && !args.includes('--no-rebase')) {
    return erro(
      novo,
      ['fatal: Need to specify how to reconcile divergent branches.'],
      'Você e o GitHub têm versões diferentes, e o Git quer saber como juntar. Use git pull --no-rebase --no-edit'
    )
  }
  return juntar(novo, alvo, 'GitHub', `Merge branch '${repo.atual}' of github.com`)
}

const comandosDoGit: Record<string, Comando> = {
  init,
  status,
  add,
  commit,
  log,
  diff,
  switch: trocarDeRamo,
  checkout: trocarDeRamo,
  branch,
  merge,
  restore,
  revert,
  remote,
  push,
  fetch,
  pull,
  show,
  stash,
  reset,
  rm,
  'cherry-pick': cherryPick,
  reflog
}

/** O começo da linha que os sites mostram antes do comando: "$ git init" ou "C:\\pasta> git init". */
const COPIADO = /^(?:\$|>|PS [^>]*>|[a-z]:\\[^>]*>)\s*((?:git|ls|cat|ajuda)\b.*)$/i

/** Nomes que já existem em todo objeto do JavaScript, como "constructor", e confundiriam o treino. */
const reservado = (palavra: string) => palavra.replace(/^origin\//, '').replace(/(~\d*|\^)$/, '') in {}

const ajuda: Comando = (repo) =>
  certo(
    repo,
    Object.keys(comandosDoGit)
      .filter((c) => c !== 'checkout')
      .map((c) => `git ${c}`),
    'Estes são os comandos que funcionam no treino. Também dá para usar ls, cat e clear.'
  )

export function executar(repo: Repositorio, texto: string): Resposta {
  const copiado = COPIADO.exec(texto.trim())?.[1]
  if (copiado)
    return erro(
      repo,
      [],
      `Não copie o começo da linha. O sinal ${texto.trim().startsWith('$') ? '$' : '>'} só mostra onde o comando começa. Digite só: ${copiado}`
    )

  const palavras = separar(texto)
  if (!palavras) return erro(repo, [], 'Faltou fechar as aspas.')
  const [programa = '', nome, ...args] = palavras
  // No commit, a palavra é só a mensagem e não atrapalha.
  const proibida = nome === 'commit' ? undefined : palavras.find(reservado)
  if (proibida) return erro(repo, [], `O treino não aceita o nome “${proibida}”. Escolha outro.`)

  if (programa === 'ajuda' || programa === 'help') return ajuda(repo, [])
  if (programa === 'ls')
    return certo(repo, [Object.keys(repo.pasta).join('  ')], 'Estes são os arquivos da pasta.')
  if (programa === 'cat') {
    const conteudo = nome === undefined ? undefined : repo.pasta[nome]
    return conteudo === undefined
      ? erro(repo, [], 'Escreva cat e o nome de um arquivo da pasta.')
      : certo(repo, conteudo.split('\n'), `Este é o texto de ${nome}.`)
  }
  if (programa.toLowerCase() !== 'git') {
    const seria = programa in comandosDoGit
    return erro(
      repo,
      [`bash: ${programa}: command not found`],
      seria
        ? `Quase: comece com a palavra git. Tente git ${texto.trim()}`
        : 'O terminal não conhece esse comando. Digite ajuda para ver os que funcionam aqui.'
    )
  }
  if (!nome || nome === '--help' || nome === 'help') return ajuda(repo, [])
  const comando = Object.hasOwn(comandosDoGit, nome) ? comandosDoGit[nome] : undefined
  if (!comando)
    return erro(
      repo,
      [`git: '${nome}' is not a git command.`],
      'Confira as letras. Digite ajuda para ver os comandos do treino.'
    )
  if (!repo.iniciado && nome !== 'init')
    return erro(
      repo,
      ['fatal: not a git repository'],
      'O Git ainda não cuida desta pasta. Comece com git init.'
    )
  const resposta = comando(repo, args)
  return { ...resposta, repo: anotarPasso(repo, resposta.repo, nome, args) }
}

/** Sempre que você muda de versão, o Git anota. É isso que o reflog mostra depois. */
function anotarPasso(antes: Repositorio, depois: Repositorio, nome: string, args: string[]): Repositorio {
  const commit = ultimoCommit(depois)
  if (!commit || commit.id === ultimoCommit(antes)?.id) return depois
  const texto = `${nome}: ${nome === 'reset' ? `moving to ${args.at(-1)}` : commit.mensagem}`
  return { ...depois, passos: [{ commit: commit.id, texto }, ...(antes.passos ?? [])] }
}
