export type Risco = 'seguro' | 'atencao' | 'perigo'

export interface Comando {
  grupo: string
  quero: string
  faz: string
  comando: string
  risco: Risco
  link: string
  /** Palavras que a pessoa pode digitar na busca e que não aparecem no texto. */
  termos: string
}

export interface Opcao {
  texto: string
  dica: string
  vai: string
}

export interface Pergunta {
  tipo: 'pergunta'
  titulo: string
  opcoes: Opcao[]
  ajuda?: string
}

export interface Solucao {
  tipo: 'solucao'
  titulo: string
  risco: Risco
  texto: string
  comandos: { cmd: string; faz: string }[]
  link: string
}

export type Passo = Pergunta | Solucao
