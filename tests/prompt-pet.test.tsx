import { expect, mock, test } from 'claude-code/testing'

import { CATS } from '../hooks/cats'
import { checkCat, HEIGHT, pixels, WIDTH } from '../hooks/compose'
import { paint } from '../hooks/sprites'

const MOODS = ['idle', 'blink', 'work', 'happy', 'love', 'sleep'] as const
const FOLDER = '/home/me/.claude/prompt-pets'
const chat = { id: 'a' }
const OWN = JSON.stringify({ ...CATS.meimei, english: undefined, aliases: [], name: 'Mikeš', about: 'Mine' })

type Setup = { stored?: Record<string, unknown>; lang?: string; files?: Record<string, string> }

const cell = (surface: 'terminal' | 'desktop') =>
  ({
    plugin: 'prompt-pet',
    component: 'BesidePrompt',
    surface,
    props: { maxColumns: 40, floatRows: 10, floatColumns: 80, isWorking: false, view: { kind: 'main' } },
  }) as any

const setup = async ($: any, on: any, { stored = {}, lang = 'cs_CZ.UTF-8', files = {} }: Setup = {}) => {
  chat.id = 'a'
  const clock = mock.clock(on, { now: 1_000_000 })
  mock.store(on, stored)
  mock.env(on, { HOME: '/home/me', LANG: lang })
  on('fs.list', () => ({
    value: Object.entries(files).map(([name, text]) => ({
      name,
      kind: 'file',
      size: text.length,
      mtimeMs: 1,
    })),
  }))
  on('fs.read', (_: any, e: any) => ({ value: files[e.path.replace(`${FOLDER}/`, '')] }))
  on('command.register', () => ({ value: { command: 'pet' } }))
  on('session.surfaces', () => ({ value: ['terminal'] }))
  on('session.id', () => ({ value: chat.id }))
  on('session.start', (_: any, e: any) => ({ cwd: e.cwd }))
  on('ui.message', () => ({}))
  on('turn.complete', (_: any, e: any) => ({ text: e.answer }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  return clock
}

const run = async ($: any, args = ''): Promise<string> =>
  (await $.command.run({ command: 'pet', args })).text

/** Everything drawn in the cell; empty while the cat hides. */
const drawn = async ($: any, surface: 'terminal' | 'desktop' = 'terminal'): Promise<boolean> => {
  const ui = await $.ui.mount(cell(surface))
  const wanted = surface === 'desktop' ? { type: 'Box' } : { type: 'Text', text: /▀/ }
  const found = await ui.find({ ...wanted, in: 'pet' }).catch(() => undefined)
  await ui.unmount()

  return found !== undefined
}

const sign = async ($: any, text: RegExp, surface: 'terminal' | 'desktop' = 'terminal'): Promise<boolean> => {
  const ui = await $.ui.mount(cell(surface))
  const found = await ui.find({ type: 'Text', text, in: 'pet' })
  await ui.unmount()

  return found !== undefined
}

test('every built-in cat is whole in every mood', async () => {
  for (const cat of Object.values(CATS)) {
    expect(checkCat(cat)).toEqual([])
    for (const mood of MOODS) {
      for (const frame of [0, 1] as const) {
        const grid = pixels(cat, mood, frame)
        expect(grid.length).toBe(HEIGHT)
        expect(grid.every(row => row.length === WIDTH)).toBe(true)
      }
    }
  }
})

test('the cat is drawn in the terminal and on the desktop, and hides', async ($, on) => {
  await setup($, on)
  expect(await drawn($, 'terminal')).toBe(true)
  expect(await drawn($, 'desktop')).toBe(true)
  await run($, 'schovej')
  expect(await drawn($)).toBe(false)
  await run($, 'show')
  expect(await drawn($)).toBe(true)
})

test('on the desktop it is filled boxes that cover the same pixels', async () => {
  for (const cat of Object.values(CATS)) {
    for (const mood of MOODS) {
      const covered = pixels(cat, mood, 0).map(row => row.map(() => undefined as string | undefined))
      for (const { x, y, width, color } of paint(cat, { mood, frame: 0 }).fills) {
        for (let at = x; at < x + width; at += 1) covered[y]![at] = color
      }
      expect(covered).toEqual(pixels(cat, mood, 0))
    }
  }
})

test('it falls asleep after three quiet minutes', async ($, on) => {
  const clock = await setup($, on)
  await clock.advance(185_000)
  expect(await sign($, /z/i)).toBe(true)
})

for (const surface of ['terminal', 'desktop'] as const) test(`a click pleases it on the ${surface}, and that passes`, async ($, on) => {
  const clock = await setup($, on)
  const ui = await ($ as any).ui.mount(cell(surface))
  await ui.pointer({ type: 'down', x: 3, y: 1, button: 'left' })
  await ui.unmount()
  expect(await sign($, /♥/, surface)).toBe(true)
  await clock.advance(6_000)
  expect(await sign($, /♥/, surface)).toBe(false)
})

test('the language follows the system and can be switched', async ($, on) => {
  await setup($, on, { lang: 'en_US.UTF-8' })
  expect(await run($)).toBe('Snowmei purrs. ♥')
  expect(await run($, 'model ginger')).toBe('Ginger sits here now.')
  expect(await run($, 'lang cs')).toBe('Kočka teď mluví česky.')
  expect(await run($)).toBe('Zrzka přede. ♥')
  expect(await run($, 'jazyk xx')).toBe('Jazyky: cs, en')
})

test('cats answer to both languages, accents and aliases', async ($, on) => {
  await setup($, on)
  expect(await run($, 'model Černá')).toBe('Teď tu sedí Černá.')
  expect(await run($, 'model calico')).toBe('Teď tu sedí Trikolorka.')
  expect(await run($, 'model meiemi')).toBe('Teď tu sedí Meimei.')
  expect(await run($, 'model pes')).toMatch(/^Modely: snowmei, meimei, zrzka/)
})

test('a bare model walks through all cats', async ($, on) => {
  await setup($, on)
  const seen = new Set<string>()
  for (const _ of Object.keys(CATS)) seen.add(await run($, 'model'))
  expect(seen.size).toBe(Object.keys(CATS).length)
})

test('a name is kept for the cat that sits there', async ($, on) => {
  await setup($, on, { stored: { names: { snowmei: 'Líza' } } })
  expect(await run($)).toBe('Líza přede. ♥')
  await run($, 'jmeno Mourek')
  expect(await run($)).toBe('Mourek přede. ♥')
})

test('the overview lists cats and commands in both languages', async ($, on) => {
  await setup($, on, { stored: { model: 'zrzka' } })
  const czech = await run($, 'pomoc')
  expect(czech).toMatch(/\/pet model zrzka .*← sedí tu/)
  expect(czech).toMatch(/\/pet model meowl /)
  await run($, 'lang en')
  const english = await run($, 'help')
  expect(english).toMatch(/\/pet model ginger .*← sits here/)
  expect(english).toMatch(/\/pet name <name>/)
})

test('a chat takes its own cat, a new one the last used', async ($, on) => {
  const clock = await setup($, on, {
    stored: { model: 'siamka', 'chat:b': { model: 'meowl', isHidden: false, at: 1 } },
  })
  expect(await run($)).toBe('Siamka přede. ♥')
  chat.id = 'b'
  await clock.advance(3_000)
  expect(await run($)).toBe('Meowl přede. ♥')
  await run($, 'model cerna')
  chat.id = 'a'
  await clock.advance(3_000)
  expect(await run($)).toBe('Siamka přede. ♥')
})

test('a cat from the own folder can be chosen, a broken one is told', async ($, on) => {
  await setup($, on, { files: { 'mikes.json': OWN, 'spatna.json': '{"palette":{}}', 'rozbita.json': '{' } })
  expect(await run($, 'model mikes')).toBe('Teď tu sedí Mikeš.')
  expect(await drawn($)).toBe(true)
  const help = await run($, 'pomoc')
  expect(help).toMatch(/model mikes .*Mine \(vlastní\) ← sedí tu/)
  expect(help).toMatch(/spatna\.json: palette needs s w b/)
  expect(help).toMatch(/rozbita\.json: not valid JSON/)
})

test('a cat that is gone falls back to the default', async ($, on) => {
  await setup($, on, { stored: { model: 'kocka' } })
  expect(await drawn($)).toBe(true)
  expect(await run($)).toBe('Snowmei přede. ♥')
})

test('mistakes in a cat are named', async () => {
  const cat = CATS.meimei as any
  const [first, ...others] = cat.body
  expect(checkCat({ ...cat, body: [`${first}.`, ...others] })).toEqual([
    'body row 0 has 14 characters, it needs 13',
  ])
  expect(checkCat({ ...cat, body: others })).toEqual(['body has 11 rows, it needs 12'])
  expect(checkCat({ ...cat, palette: { ...cat.palette, g: 'red' } })).toEqual([
    'palette "g" must be one character with a #rrggbb color',
  ])
})
