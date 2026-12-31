import { expect, it } from 'vitest'
import { dificil } from '@/lib/jogo/dificil'
import { lerModo } from '@/lib/jogo/modos'
import { comecar, jogar } from '@/lib/jogo/partida'

it('o site lembra o modo difícil', () => {
  expect(lerModo('dificil')).toBe('dificil')
})

const tentar = (id: string, ...comandos: string[]) => {
  const alvo = dificil.find((f) => f.id === id)
  if (alvo?.tipo !== 'terminal') throw new Error(id)
  return comandos.reduce((p, texto) => jogar(alvo, p, { tipo: 'comando', texto }), comecar(alvo))
}

it('no difícil, um atalho que estraga outra coisa não termina a fase', () => {
  // Voltar com reset recupera o motor, mas perde o painel.
  expect(tentar('calibragem-perdida', 'git reset --hard HEAD@{2}').feitos).toEqual([0])
  // Voltar até antes da culpada perde o trabalho da equipe.
  expect(tentar('oxigenio', 'git reset --hard HEAD~3').feitos).toEqual([0])
  // Um revert deixa a versão intrusa no histórico.
  expect(tentar('versao-intrusa', 'git branch sirene', 'git revert HEAD~1').feitos).toEqual([0, 2])
  // Juntar o conserto sem tirar o laser.
  expect(tentar('juncao-errada', 'git merge conserto').feitos).not.toContain(1)
  // Enviar sem tirar a senha.
  expect(tentar('blecaute', 'git switch -c reparo', 'git push -u origin reparo').feitos).not.toContain(2)
})
