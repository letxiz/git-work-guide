import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { buscarNoGuia, trecho } from '@/lib/busca'
import { criarIndiceDaBusca, lerPagina } from '@/lib/guia'
import { resolverLink } from '@/lib/links'
import { paginas, secoes, vizinhas } from '@/lib/navegacao'

describe('guia', () => {
  it('tem no menu todos os arquivos Markdown das pastas', () => {
    const arquivos = secoes.flatMap((s) =>
      readdirSync(join('..', s.pasta))
        .filter((f) => f.endsWith('.md'))
        .map((f) => join(s.pasta, f).replaceAll('\\', '/'))
    )
    expect(paginas.map((p) => p.arquivo).sort()).toEqual(arquivos.sort())
  })

  it('só tem links internos que existem, com a âncora certa', async () => {
    const indice = new Set((await criarIndiceDaBusca()).map((i) => i.href))
    const quebrados: string[] = []
    for (const pagina of paginas) {
      const { conteudo } = await lerPagina(pagina)
      for (const [, href = ''] of JSON.stringify(conteudo).matchAll(/"href":"([^"]+)"/g)) {
        const alvo = href.startsWith('#') ? pagina.href + href : href
        if (/^https?:/.test(alvo) ? alvo.includes('/blob/main/') : !indice.has(alvo))
          quebrados.push(`${pagina.arquivo}: ${href}`)
      }
    }
    expect(quebrados).toEqual([])
  }, 30_000)

  it('tem título e descrição em todas as páginas', async () => {
    for (const pagina of paginas) {
      const { titulo, descricao } = await lerPagina(pagina)
      expect(titulo, pagina.arquivo).toBeTruthy()
      expect(descricao, pagina.arquivo).toBeTruthy()
    }
  }, 30_000)

  it('converte links de arquivo em endereços do site', () => {
    expect(resolverLink('../commits/amend.md', 'history/git-log.md')).toBe('/guia/commits/amend')
    expect(resolverLink('README.md#x', 'commits/amend.md')).toBe('/guia/commits#x')
    expect(resolverLink('https://github.com', 'commits/amend.md')).toBe('https://github.com')
  })

  it('liga as páginas na ordem de leitura', () => {
    expect(vizinhas(paginas[0]!.href).anterior).toBeUndefined()
    expect(vizinhas(paginas.at(-1)!.href).proxima).toBeUndefined()
    expect(vizinhas(paginas[1]!.href).anterior).toEqual(paginas[0])
  })
})

describe('busca no guia', () => {
  const itens = [
    { pagina: 'Git Log', secao: 'Dica', href: '/a', texto: 'fala de conflito' },
    { pagina: 'Conflitos de merge', secao: '', href: '/b', texto: 'abra o arquivo' }
  ]

  it('põe primeiro a página que tem o termo no título', () => {
    expect(buscarNoGuia(itens, 'conflito').map((i) => i.href)).toEqual(['/b', '/a'])
  })

  it('exige todos os termos e não responde a uma busca vazia', () => {
    expect(buscarNoGuia(itens, 'conflito arquivo').map((i) => i.href)).toEqual(['/b'])
    expect(buscarNoGuia(itens, '  ')).toEqual([])
  })

  it.each([
    'fatal: not a git repository',
    'fatal: not a git repository (or any of the parent directories): .git',
    "error: failed to push some refs to 'https://github.com/maria/bolo.git'",
    'subir'
  ])('acha no guia: %s', async (consulta) => {
    const achados = buscarNoGuia(await criarIndiceDaBusca(), consulta)
    expect(achados.length).toBeGreaterThan(0)
    if (consulta.includes('repository')) {
      expect(trecho(achados[0]!.texto, consulta)).toContain('not a git repository')
    }
  })

  it('não inventa resultado para uma busca sem sentido', async () => {
    expect(buscarNoGuia(await criarIndiceDaBusca(), 'xyz qwe')).toEqual([])
  })

  it('não deixa uma página ocupar a lista inteira', () => {
    const secoes = ['', '1', '2', '3'].map((secao) => ({
      pagina: 'Merge',
      secao,
      href: `/m#${secao}`,
      texto: ''
    }))
    expect(buscarNoGuia(secoes, 'merge').map((i) => i.secao)).toEqual(['', '1'])
  })

  it('mostra o trecho em volta do termo', () => {
    const texto = `${'palavra '.repeat(30)}achado ${'depois '.repeat(30)}`
    expect(trecho(texto, 'achado')).toContain('achado')
  })
})
