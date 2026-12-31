import { expect, test } from '@playwright/test'
import { conferirPaginas } from './conferir'

conferirPaginas(['/fase/blecaute'])

test('no difícil, a pista custa estrela', async ({ page }) => {
  await page.goto('/fase/calibragem-perdida')
  await page.getByRole('button', { name: 'Quero uma pista' }).click()
  await expect(page.getByText(/Quem mostra é o git reflog/)).toBeVisible()
  const campo = page.getByLabel('Digite um comando')
  await campo.fill('git cherry-pick HEAD@{2}')
  await campo.press('Enter')
  const fim = page.getByRole('dialog')
  await expect(fim.getByRole('img', { name: '2 de 3 estrelas' })).toBeVisible()
  await fim.getByRole('button', { name: 'Jogar de novo' }).click()
  await expect(fim).toBeHidden()
})
