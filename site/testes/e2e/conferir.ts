import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

function ouvirErros(page: Page) {
  const erros: string[] = []
  page.on('pageerror', (e) => erros.push(e.message))
  page.on('console', (m) => m.type() === 'error' && erros.push(m.text()))
  return erros
}

/** Confere acessibilidade, erros e rolagem lateral de cada página, nos dois temas. */
export function conferirPaginas(enderecos: string[]) {
  for (const tema of ['light', 'dark'] as const) {
    for (const endereco of enderecos) {
      test(`${endereco} no tema ${tema}: acessível, sem erros e sem rolagem lateral`, async ({ page }) => {
        const erros = ouvirErros(page)
        await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' })
        await page.goto(endereco)
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)

        const sobra = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        )
        expect(sobra).toBe(0)
        const { violations } = await new AxeBuilder({ page }).analyze()
        expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([])
        expect(erros).toEqual([])
      })
    }
  }
}
