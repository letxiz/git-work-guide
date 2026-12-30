import { expect, test } from '@playwright/test'
import { conferirPaginas } from './conferir'

conferirPaginas(['/guia', '/guia/getting-started/primeiro-projeto', '/guia/cheatsheet'])

test('busca no guia e abre o resultado', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Buscar no guia' }).click()
  const janela = page.getByRole('dialog')
  await janela.getByRole('textbox').fill('conflitos merge')
  await janela
    .getByRole('link', { name: /^Conflitos de merge/ })
    .first()
    .click()
  await expect(page).toHaveURL(/merge-conflicts/)
  await expect(janela).toBeHidden()
})

test('abre o menu no celular', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'O menu já fica aberto no computador')
  await page.goto('/')
  await page.getByRole('button', { name: 'Abrir menu' }).click()
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Guia' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Guia completo' })).toBeVisible()
})
