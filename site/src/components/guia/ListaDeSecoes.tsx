import {
  IconArrowBackUp,
  IconGitBranch,
  IconGitCommit,
  IconGitPullRequest,
  IconHistory,
  IconListSearch,
  IconSettings,
  IconTerminal2,
  IconTool,
  type Icon
} from '@tabler/icons-react'
import Link from 'next/link'
import { Icone } from '@/components/ui/Icone'
import { secoes } from '@/lib/navegacao'
import css from './ListaDeSecoes.module.css'

const icones: Record<string, Icon> = {
  'getting-started': IconSettings,
  'daily-commands': IconTerminal2,
  'branch-management': IconGitBranch,
  commits: IconGitCommit,
  history: IconHistory,
  'undo-changes': IconArrowBackUp,
  collaboration: IconGitPullRequest,
  troubleshooting: IconTool
}

export function ListaDeSecoes() {
  return (
    <ul className={css.lista}>
      {secoes.map(({ pasta, titulo, resumo, href }) => (
        <li key={pasta}>
          <Link href={href}>
            <Icone de={icones[pasta] ?? IconListSearch} tamanho={28} />
            <span>
              <strong>{titulo}</strong>
              {resumo}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
