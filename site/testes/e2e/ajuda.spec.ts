import { expect, test } from '@playwright/test'
import { conferirPaginas } from './conferir'

conferirPaginas(['/algo-deu-errado', '/comandos'])

test('leva do erro ao comando pronto', async ({ page, context, browserName }) => {
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/algo-deu-errado')
  await page.getByRole('button', { name: 'Trabalhei no lugar errado' }).click()
  await page.getByRole('button', { name: /^Não/ }).click()
  await page.getByLabel('Nome da branch certa').fill('minha-tela')
  await page.getByRole('button', { name: 'Copiar: git switch minha-tela' }).click()
  await expect(page.getByText('Copiado')).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('git switch minha-tela')

  await page.getByRole('list', { name: 'Suas respostas' }).getByRole('button').first().click()
  await expect(page.getByRole('heading', { name: 'O que aconteceu?' })).toBeFocused()
})

test('acha um comando pelas palavras da pessoa', async ({ page }) => {
  await page.goto('/comandos')
  await page.getByRole('searchbox', { name: 'Buscar um comando' }).fill('subir')
  await expect(page.getByRole('main').getByRole('link', { name: 'Enviar as novas versões' })).toBeVisible()
})
