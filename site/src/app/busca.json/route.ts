import { criarIndiceDaBusca } from '@/lib/guia'

// Gerado uma vez no build e baixado só quando a pessoa abre a busca.
export const dynamic = 'force-static'

export async function GET() {
  return Response.json(await criarIndiceDaBusca())
}
