import { spawnSync } from 'node:child_process'
import { realpathSync } from 'node:fs'

// No Windows, o terminal do VS Code informa o disco como "c:" em vez de "C:",
// e o Vitest acaba carregando a si mesmo duas vezes. Aqui a pasta é corrigida antes.
const cwd = realpathSync.native('.')
const { status } = spawnSync(process.execPath, ['node_modules/vitest/vitest.mjs', ...process.argv.slice(2)], {
  cwd,
  stdio: 'inherit'
})
process.exit(status ?? 1)
