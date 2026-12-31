/**
 * O que muda de pessoa para pessoa em cada comando.
 * Nos dados fica <nome>; na tela aparece um exemplo ou o que a pessoa digitou, nunca o <nome>.
 */
interface Troca {
  campo: string
  exemplo: string
  dica: string
}

export type Valores = Record<string, string>

export interface Parte {
  texto: string
  estado: 'fixo' | 'exemplo' | 'preenchido'
}

const codigoDoCommit: Troca = {
  campo: 'Código do commit',
  exemplo: 'a1b2c3d',
  dica: 'Execute o passo 1 e copie o código que aparece no começo da linha.'
}

export const trocas: Record<string, Troca> = {
  '<arquivo>': {
    campo: 'Nome do arquivo',
    exemplo: 'index.html',
    dica: 'Digite git status no terminal para ver os nomes.'
  },
  '<commit>': codigoDoCommit,
  '<commit-do-merge>': codigoDoCommit,
  '<branch>': {
    campo: 'Nome da branch',
    exemplo: 'feature/login',
    dica: 'Digite git branch no terminal para ver os nomes. A atual tem um *.'
  },
  '<branch-correta>': {
    campo: 'Nome da branch certa',
    exemplo: 'feature/login',
    dica: 'Onde o trabalho deveria estar. Digite git branch para ver os nomes.'
  },
  '<branch-errada>': { campo: 'Nome da branch errada', exemplo: 'main', dica: 'Onde o trabalho foi parar.' },
  '<branch-nova>': {
    campo: 'Nome para a nova branch',
    exemplo: 'feature/login',
    dica: 'Você escolhe o nome. Não use espaços.'
  },
  '<url>': {
    campo: 'Endereço do projeto',
    exemplo: 'https://github.com/usuario/projeto.git',
    dica: 'Copie no botão Code, na página do projeto no GitHub.'
  }
}

const TROCA = /(<[^>]+>)/

/** Divide o comando em partes, já com o valor da pessoa ou o exemplo. */
export function partesDoComando(cmd: string, valores: Valores = {}): Parte[] {
  return cmd
    .split(TROCA)
    .filter(Boolean)
    .map((texto): Parte => {
      const troca = trocas[texto]
      if (!troca) return { texto, estado: 'fixo' }
      const valor = (valores[texto] ?? '').trim()
      if (!valor) return { texto: troca.exemplo, estado: 'exemplo' }
      return { texto: /\s/.test(valor) ? `"${valor}"` : valor, estado: 'preenchido' }
    })
}

export function camposDosComandos(cmds: string[]) {
  const nomes = new Set(cmds.flatMap((cmd) => cmd.split(TROCA)))
  return [...nomes].flatMap((nome) => {
    const troca = trocas[nome]
    return troca ? [{ nome, ...troca }] : []
  })
}
