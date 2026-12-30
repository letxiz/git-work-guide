const CHAVE = 'tema'

/** Roda antes da primeira pintura, para a página não piscar no tema errado. */
export const SCRIPT_DO_TEMA = `(function(){var t;try{t=localStorage.getItem('${CHAVE}')}catch(e){}
if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'escuro':'claro';
document.documentElement.dataset.tema=t})()`

export function alternarTema() {
  const raiz = document.documentElement
  const novo = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro'
  raiz.dataset.tema = novo
  try {
    localStorage.setItem(CHAVE, novo)
  } catch {
    // Sem permissão para guardar: o tema vale só para esta visita.
  }
}
