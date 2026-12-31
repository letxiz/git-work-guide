import type { ThemeRegistration } from 'shiki'

interface Cores {
  texto: string
  comando: string
  opcao: string
  comentario: string
}

/** Destaque de código nas cores da paleta Deep Sea. */
const criarTema = (
  type: 'light' | 'dark',
  { texto, comando, opcao, comentario }: Cores
): ThemeRegistration => ({
  name: `deep-sea-${type}`,
  type,
  colors: { 'editor.foreground': texto, 'editor.background': '#00000000' },
  settings: [
    { settings: { foreground: texto } },
    {
      scope: ['entity.name.function', 'entity.name.command', 'support.function', 'keyword'],
      settings: { foreground: comando }
    },
    { scope: ['constant'], settings: { foreground: opcao } },
    { scope: ['comment'], settings: { foreground: comentario } }
  ]
})

export const temaClaro = criarTema('light', {
  texto: '#0c1927',
  comando: '#486484',
  opcao: '#304469',
  comentario: '#4f637d'
})
export const temaEscuro = criarTema('dark', {
  texto: '#f3f3f1',
  comando: '#9cb1c9',
  opcao: '#c0cad8',
  comentario: '#a1b0c4'
})
