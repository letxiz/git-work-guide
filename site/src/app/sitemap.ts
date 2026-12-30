import type { MetadataRoute } from 'next'
import { paginas } from '@/lib/navegacao'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/algo-deu-errado', '/comandos', '/guia', ...paginas.map((p) => p.href)].map((caminho) => ({
    url: new URL(caminho, site.url).href
  }))
}
