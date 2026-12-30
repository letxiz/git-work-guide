import { expect, test } from '@playwright/test'
import { conferirPaginas } from './conferir'

conferirPaginas(['/'])

test('lembra o tema escolhido', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/')
  await page.getByRole('button', { name: /tema/ }).click()
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'escuro')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'escuro')
})

test('avisa quando a página não existe', async ({ page }) => {
  const resposta = await page.goto('/guia/nao-existe')
  expect(resposta?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible()
})
