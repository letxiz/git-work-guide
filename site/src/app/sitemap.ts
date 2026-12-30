import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/'].map((caminho) => ({
    url: new URL(caminho, site.url).href
  }))
}
