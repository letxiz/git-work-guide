import { expect, test } from '@playwright/test'
import { conferirPaginas } from './conferir'

conferirPaginas(['/fase/pedido-urgente'])

test('no intermediário, monta o comando com peças', async ({ page }) => {
  await page.goto('/fase/faltou-um-arquivo')
  for (const peca of ['git', 'commit', 'add', 'precos.txt']) {
    await page.getByRole('button', { name: peca, exact: true }).click()
    if (peca === 'commit') await page.getByRole('button', { name: 'Tirar a última' }).click()
  }
  await expect(page.getByLabel('Comando montado')).toHaveText('git add precos.txt')
  await page.getByRole('button', { name: 'Executar', exact: true }).click()
  await expect(page.getByText('Refaça a última versão')).toBeVisible()
  await expect(page.getByRole('progressbar')).toHaveJSProperty('value', 1)
})
