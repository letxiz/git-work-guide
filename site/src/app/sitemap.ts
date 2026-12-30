import type { MetadataRoute } from 'next'
import { fases } from '@/lib/jogo/fases'
import { paginas } from '@/lib/navegacao'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/algo-deu-errado',
    '/comandos',
    '/guia',
    ...fases.map((f) => `/fase/${f.id}`),
    ...paginas.map((p) => p.href)
  ].map((caminho) => ({
    url: new URL(caminho, site.url).href
  }))
}
