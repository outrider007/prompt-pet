import type { EngineInterface } from 'claude-code'

import type { Cat, Custom } from '../types'

import { checkCat } from './compose'

const MAX_BYTES = 100_000

/**
 * Reads the person's own cats: every `<id>.json` in `~/.claude/prompt-pets`.
 * They live outside the mod, so an update of the mod never touches them.
 */
export async function loadCustom($: EngineInterface): Promise<Custom> {
  const home = (await $.env.get('HOME')) ?? (await $.env.get('USERPROFILE')) ?? ''
  const config = (await $.env.get('CLAUDE_CONFIG_DIR')) ?? `${home}/.claude`
  const folder = `${config}/prompt-pets`
  const cats: Record<string, Cat> = {}
  const problems: string[] = []

  let files
  try {
    files = await $.fs.list(folder)
  } catch {
    return { cats, problems }
  }

  for (const file of [...files].sort((a, b) => a.name.localeCompare(b.name))) {
    if (file.kind !== 'file' || !file.name.endsWith('.json')) continue
    const id = file.name.slice(0, -5)
    if (!/^[a-z0-9_-]{1,24}$/.test(id)) {
      problems.push(`${file.name}: use a-z, 0-9, - and _ in the file name`)
      continue
    }
    if (file.size > MAX_BYTES) {
      problems.push(`${file.name}: too large`)
      continue
    }
    try {
      const value: unknown = JSON.parse(await $.fs.read(`${folder}/${file.name}`))
      const [wrong] = checkCat(value)
      if (wrong === undefined) cats[id] = value as Cat
      else problems.push(`${file.name}: ${wrong}`)
    } catch {
      problems.push(`${file.name}: not valid JSON`)
    }
  }

  return { cats, problems }
}
