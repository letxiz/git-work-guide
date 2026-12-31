import { expect, test } from '@playwright/test'
import { fases } from '../../src/lib/jogo/fases'
import { conferirPaginas } from './conferir'

conferirPaginas(['/fase/por-que-git', '/fase/primeira-versao', '/fase/conflito'])

for (const fase of fases) {
  if (fase.tipo !== 'terminal') continue
  test(`joga a fase "${fase.titulo}" até o fim`, async ({ page }) => {
    await page.goto(`/fase/${fase.id}`)
    for (const { solucao } of fase.objetivos) {
      for (const jogada of solucao) {
        if ('comando' in jogada) {
          await page.getByLabel('Digite um comando').fill(jogada.comando)
          await page.keyboard.press('Enter')
        } else {
          await page.getByRole('button', { name: `Editar ${jogada.arquivo}` }).click()
          await page.getByLabel(jogada.arquivo).fill(jogada.texto)
          await page.getByRole('button', { name: 'Salvar arquivo' }).click()
        }
      }
    }
    const fim = page.getByRole('dialog')
    await expect(fim.getByRole('img', { name: '3 de 3 estrelas' })).toBeVisible()
  })
}

test('passa de uma fase para a outra e guarda as estrelas', async ({ page }) => {
  await page.goto('/fase/por-que-git')
  await page.getByRole('button', { name: 'Organizar com o Git' }).click()
  await expect(page.getByText('Como a receita estava na versão 1')).toBeVisible()
  await page.getByRole('button', { name: 'Versão 4' }).click()
  await page.getByRole('button', { name: 'Concluir a fase' }).click()
  await page.getByRole('link', { name: 'Descer mais' }).click()

  await expect(page.getByRole('heading', { level: 1 })).toHaveText(fases[1]!.titulo)
  for (const nome of ['Colocar na caixa', 'Fechar a caixa', 'Enviar', 'E para receber?']) {
    await page.getByRole('button', { name: nome, exact: true }).click()
  }
  await page.getByRole('button', { name: 'Concluir a fase' }).click()
  await page.getByRole('link', { name: 'Descer mais' }).waitFor()
  await page.reload()
  await expect(
    page.getByRole('link', { name: `6/${fases.length * 3} estrelas. Ver conquistas` })
  ).toBeVisible()
})

test('vai para a próxima fase e volta sem passar pelo mapa', async ({ page }) => {
  await page.goto(`/fase/${fases[0]!.id}`)
  const vizinhas = page.getByRole('navigation', { name: 'Fases' })
  const titulo = page.getByRole('heading', { level: 1 })
  await expect(vizinhas.getByRole('link', { name: 'Anterior' })).toHaveCount(0)
  await vizinhas.getByRole('link', { name: 'Próxima' }).click()
  await expect(titulo).toHaveText(fases[1]!.titulo)
  await vizinhas.getByRole('link', { name: 'Próxima' }).click()
  await expect(titulo).toHaveText(fases[2]!.titulo)
  await vizinhas.getByRole('link', { name: 'Anterior' }).click()
  await expect(titulo).toHaveText(fases[1]!.titulo)
})

test('preenche o comando ensinado', async ({ page }) => {
  await page.goto('/fase/primeira-versao')
  await page.getByRole('button', { name: 'git init' }).click()
  await expect(page.getByLabel('Digite um comando')).toHaveValue('git init')
  await expect(page.getByLabel('Digite um comando')).toBeFocused()
})
