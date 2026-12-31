import { expect, test } from '@playwright/test'
import { fases } from '../../src/lib/jogo/fases'

test('indica a próxima fase', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('progresso', '{"por-que-git":3,"ate-o-github":3}'))
  await page.goto('/')
  await expect(page.getByRole('link', { name: /Continue daqui/ })).toHaveAttribute(
    'href',
    `/fase/${fases[2]!.id}`
  )
})

test('deixa apagar o progresso', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('pronto')) localStorage.setItem('progresso', '{"por-que-git":3}')
    sessionStorage.setItem('pronto', '1')
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Apagar meu progresso' }).click()
  await page.getByRole('button', { name: 'Apagar progresso' }).click()
  await expect(
    page.getByRole('link', { name: `0/${fases.length * 3} estrelas. Ver conquistas` })
  ).toBeVisible()
})

test('cada modo mostra o próprio mapa e o site lembra a escolha', async ({ page }) => {
  await page.goto('/')
  const mapa = page.locator('#fases')
  await expect(mapa.getByRole('link', { name: /Para que serve o Git/ })).toBeVisible()
  await page.getByRole('radio', { name: /^Difícil/ }).check()
  await expect(mapa.getByRole('link', { name: /Para que serve o Git/ })).toBeHidden()
  await expect(mapa.getByRole('link', { name: /A calibragem sumiu/ })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('radio', { name: /^Difícil/ })).toBeChecked()
})
