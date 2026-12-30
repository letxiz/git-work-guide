'use client'

/** Um texto guardado no navegador, que avisa a tela quando muda (também em outra aba). */
export function criarGuardado(chave: string) {
  const ouvintes = new Set<() => void>()
  /** Usada quando o navegador não deixa guardar nada: o valor vale até fechar a página. */
  let reserva: string | null = null

  return {
    ler() {
      try {
        return localStorage.getItem(chave) ?? reserva
      } catch {
        return reserva
      }
    },
    guardar(texto: string | null) {
      reserva = texto
      try {
        if (texto === null) localStorage.removeItem(chave)
        else localStorage.setItem(chave, texto)
      } catch {
        // Continua com a reserva.
      }
      ouvintes.forEach((avisar) => avisar())
    },
    assinar(avisar: () => void) {
      ouvintes.add(avisar)
      window.addEventListener('storage', avisar)
      return () => {
        ouvintes.delete(avisar)
        window.removeEventListener('storage', avisar)
      }
    }
  }
}
