import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FaseDeLeitura } from '@/components/jogo/FaseDeLeitura'
import { FaseDeTerminal } from '@/components/jogo/FaseDeTerminal'
import { fases } from '@/lib/jogo/fases'

type Props = PageProps<'/fase/[id]'>

export const dynamicParams = false
export const generateStaticParams = () => fases.map(({ id }) => ({ id }))

async function encontrar(params: Props['params']) {
  const { id } = await params
  return fases.find((f) => f.id === id) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, titulo, resumo } = await encontrar(params)
  return { title: titulo, description: resumo, alternates: { canonical: `/fase/${id}` } }
}

export default async function PaginaDaFase({ params }: Props) {
  // As fases têm funções, que não atravessam do servidor para o navegador. Por isso vai só o id.
  const { id, tipo } = await encontrar(params)
  return tipo === 'terminal' ? <FaseDeTerminal key={id} id={id} /> : <FaseDeLeitura key={id} id={id} />
}
