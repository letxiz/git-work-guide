import type { Icon } from '@tabler/icons-react'

/** Ícones com o mesmo traço no site inteiro. São sempre decorativos: o texto ao lado diz o que é. */
export function Icone({ de: Desenho, tamanho = 20 }: { de: Icon; tamanho?: number }) {
  return <Desenho size={tamanho} stroke={1.75} aria-hidden="true" />
}
