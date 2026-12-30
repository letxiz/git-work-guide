import { IconAlertTriangle, IconShieldCheck, IconTrash, type Icon } from '@tabler/icons-react'
import type { Risco } from '@/lib/tipos'
import { Icone } from './Icone'
import css from './SeloDeRisco.module.css'

const niveis: Record<Risco, { curto: string; longo: string; icone: Icon }> = {
  seguro: { curto: 'Seguro', longo: 'Seguro: não apaga o seu trabalho', icone: IconShieldCheck },
  atencao: { curto: 'Atenção', longo: 'Atenção: leia tudo antes de executar', icone: IconAlertTriangle },
  perigo: { curto: 'Apaga alterações', longo: 'Cuidado: apaga alterações', icone: IconTrash }
}

export function SeloDeRisco({ nivel, completo = false }: { nivel: Risco; completo?: boolean }) {
  const { curto, longo, icone } = niveis[nivel]
  return (
    <span className={`${css.selo} ${css[nivel]}`}>
      <Icone de={icone} tamanho={18} />
      {completo ? longo : curto}
    </span>
  )
}
