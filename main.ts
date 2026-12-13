import { cpSync, statSync, writeFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildDossier } from './vendor/makefun-game.ts'

const root = fileURLToPath(new URL('.', import.meta.url))
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output')
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993, game_max_bytes: 50331648, game_path_max_bytes: 1000
}

function checkLayout(base: string) {
  for (const path of ['game/index.html', 'game/src/main.js', 'screenshots']) {
    const item = statSync(join(base, path))
    if (path === 'screenshots' ? !item.isDirectory() : !item.isFile())
      throw new Error('Invalid layout at ' + path)
  }
}

checkLayout(root)
for (const dir of ['game', 'screenshots'])
  cpSync(join(root, dir), join(out, dir), { recursive: true })
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps))
