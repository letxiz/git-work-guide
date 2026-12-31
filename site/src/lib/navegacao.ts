export interface Pagina {
  titulo: string
  href: string
  /** Caminho do Markdown, a partir da raiz do repositório. */
  arquivo: string
}

export interface Secao extends Pagina {
  pasta: string
  resumo: string
  paginas: Pagina[]
}

function secao(
  pasta: string,
  titulo: string,
  resumo: string,
  paginas: [arquivo: string, titulo: string][] = []
): Secao {
  return {
    pasta,
    titulo,
    resumo,
    href: `/guia/${pasta}`,
    arquivo: `${pasta}/README.md`,
    paginas: paginas.map(([nome, tituloDaPagina]) => ({
      titulo: tituloDaPagina,
      href: `/guia/${pasta}/${nome}`,
      arquivo: `${pasta}/${nome}.md`
    }))
  }
}

export const secoes: Secao[] = [
  secao('getting-started', 'Primeiros passos', 'Instale o Git e faça seu primeiro projeto', [
    ['installation', 'Instalar o Git'],
    ['git-config', 'Configuração inicial'],
    ['primeiro-projeto', 'Seu primeiro projeto'],
    ['glossario', 'Palavras do Git'],
    ['ssh', 'Chave SSH'],
    ['gitignore', 'Ignorar arquivos'],
    ['aliases', 'Atalhos (aliases)']
  ]),
  secao('daily-commands', 'Comandos do dia a dia', 'O que você usa sempre: salvar, enviar e receber', [
    ['git-init', 'git init'],
    ['git-clone', 'git clone'],
    ['git-status', 'git status'],
    ['git-add', 'git add'],
    ['git-commit', 'git commit'],
    ['git-push', 'git push'],
    ['git-fetch', 'git fetch'],
    ['git-pull', 'git pull']
  ]),
  secao('branch-management', 'Branches', 'Trabalhe em algo novo sem mexer no resto do projeto', [
    ['create-branch', 'Criar'],
    ['switch-branch', 'Trocar'],
    ['list-branches', 'Ver todas'],
    ['branch-naming', 'Escolher um nome'],
    ['sync-with-main', 'Atualizar com a main'],
    ['compare-branches', 'Comparar'],
    ['merge', 'Juntar com merge'],
    ['rebase', 'Reorganizar com rebase'],
    ['rename-branch', 'Mudar o nome'],
    ['delete-branch', 'Apagar do computador'],
    ['remote-branches', 'Apagar do GitHub']
  ]),
  secao('commits', 'Commits', 'Escreva boas mensagens e corrija a última versão', [
    ['conventional-commits', 'Padrão de mensagens'],
    ['amend', 'Corrigir o último commit']
  ]),
  secao('history', 'Histórico', 'Descubra o que mudou, quando e por quem', [
    ['git-log', 'git log'],
    ['git-show', 'git show'],
    ['git-diff', 'git diff'],
    ['git-blame', 'git blame'],
    ['git-reflog', 'git reflog']
  ]),
  secao('undo-changes', 'Desfazer alterações', 'Volte atrás do jeito certo para cada caso', [
    ['git-restore', 'git restore'],
    ['git-stash', 'git stash'],
    ['git-reset', 'git reset'],
    ['git-revert', 'git revert']
  ]),
  secao('collaboration', 'Trabalho em equipe', 'Peça revisão e contribua com outros projetos', [
    ['branch-workflow', 'Como a equipe trabalha'],
    ['pull-requests', 'Pull requests'],
    ['forks', 'Contribuir com um fork']
  ]),
  secao('troubleshooting', 'Resolver problemas', 'Entenda as mensagens de erro e recupere o que sumiu', [
    ['common-errors', 'Erros comuns'],
    ['merge-conflicts', 'Conflitos de merge'],
    ['stash-conflicts', 'Conflitos de stash'],
    ['wrong-branch', 'Branch errada'],
    ['rejected-push', 'Push rejeitado'],
    ['non-fast-forward', 'Non-fast-forward'],
    ['authentication-errors', 'O GitHub não me reconhece'],
    ['remote-repository', 'Repositório remoto'],
    ['permissions-errors', 'Erros de permissão'],
    ['detached-head', 'Detached HEAD'],
    ['recover-commit', 'Recuperar commit'],
    ['recover-branch', 'Recuperar branch'],
    ['undo-merge', 'Desfazer merge'],
    ['undo-push', 'Desfazer push'],
    ['force-push', 'Push forçado']
  ]),
  secao('cheatsheet', 'Lista de comandos', 'Todos os comandos em uma página só')
]

/** Todas as páginas na ordem de leitura. */
export const paginas: Pagina[] = secoes.flatMap(({ titulo, href, arquivo, paginas }) => [
  { titulo, href, arquivo },
  ...paginas
])

export function vizinhas(href: string) {
  const i = paginas.findIndex((p) => p.href === href)
  return { anterior: paginas[i - 1], proxima: i < 0 ? undefined : paginas[i + 1] }
}
