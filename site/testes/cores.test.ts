import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it('o tema escuro só usa cores que existem no claro', () => {
  const css = readFileSync('src/app/globals.css', 'utf8')
  const nomes = (trecho = '') => [...trecho.matchAll(/^\s*(--[a-z0-9-]+):/gm)].map((m) => m[1])
  const [claro, escuro] = css.split("[data-tema='escuro']")
  expect(nomes(escuro).length).toBeGreaterThan(10)
  expect(nomes(escuro).filter((nome) => !nomes(claro).includes(nome))).toEqual([])
})
