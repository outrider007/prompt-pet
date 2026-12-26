import { expect, mock, test } from 'claude-code/testing'

import { checkCat, HEIGHT, pixels, WIDTH } from '../hooks/compose'
import { PETS as CATS, SPECIES } from '../hooks/pets/index'
import { paint } from '../hooks/sprites'
import { inLang, SPECIES_WORDS } from '../hooks/texts'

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
  expect(await run($, 'lang cs')).toBe('Mazlíček teď mluví česky.')
  expect(await run($)).toBe('Zrzka přede. ♥')
  expect(await run($, 'jazyk xx')).toBe('Jazyky: cs, en')
})

test('cats answer to both languages, accents and aliases', async ($, on) => {
  await setup($, on)
  expect(await run($, 'model Černá')).toBe('Teď tu sedí Černá.')
  expect(await run($, 'model calico')).toBe('Teď tu sedí Trikolorka.')
  expect(await run($, 'model meiemi')).toBe('Teď tu sedí Meimei.')
  expect(await run($, 'model drak')).toMatch(/^Modely:\n  kocka: snowmei, meimei, zrzka/)
})

const idsOf = (species: string) => Object.keys(CATS).filter(id => CATS[id]?.species === species)

test('a bare model walks through one species and stays in it', async ($, on) => {
  await setup($, on)
  expect(await run($, 'model pes')).toBe('Teď tu sedí Barzoj.')
  const seen = [await run($, 'model')]
  for (const _ of idsOf('dog').slice(1)) seen.push(await run($, 'model'))
  expect(new Set(seen).size).toBe(idsOf('dog').length)
  expect(seen.at(-1)).toBe('Teď tu sedí Barzoj.')
})

test('a species alone, with a pet, and a pet alone', async ($, on) => {
  await setup($, on)
  expect(await run($, 'model pes shiba')).toBe('Teď tu sedí Shiba.')
  expect(await run($, 'model dog')).toBe('Teď tu sedí Husky.')
  expect(await run($, 'model Želva')).toBe('Teď tu sedí Suchozemka.')
  expect(await run($, 'model tučňák')).toBe('Teď tu sedí Tučňák.')
  expect(await run($, 'model zlatá rybka')).toBe('Teď tu sedí Zlatá rybka.')
  expect(await run($, 'model fish shark')).toBe('Teď tu sedí Žralok.')
  expect(await run($, 'model kocka')).toBe('Teď tu sedí Snowmei.')
  expect(await run($, 'model blocky-dog')).toBe('Teď tu sedí Kostkopes.')
  expect(await run($, 'model kostkokočka')).toBe('Teď tu sedí Kostkokočka.')
  // Not a dog, so only the dogs are listed.
  expect(await run($, 'model pes meowl')).toMatch(/^Modely:\n  pes: barzoj, [^\n]*$/)
})

test('no two pets answer to the same word, nor to a species', async () => {
  const words = Object.entries(CATS).flatMap(([id, pet]) => [id, pet.english, ...(pet.aliases ?? [])])
  const all = [
    ...words.filter(word => word !== undefined),
    ...SPECIES.flatMap(species => Object.values(SPECIES_WORDS[species]).flat()),
  ]
  expect(all.filter((word, at) => all.indexOf(word) !== at)).toEqual([])
  expect(all.filter(word => !/^[a-z0-9-]{1,24}$/.test(word))).toEqual([])
})

test('every pet has a name that fits, moves, and shows its heart', async () => {
  for (const [id, pet] of Object.entries(CATS)) {
    for (const lang of ['cs', 'en'] as const) {
      expect({ id, fits: (inLang(pet.name, lang) ?? 'too long, or none').length <= WIDTH }).toEqual({ id, fits: true })
      expect({ id, about: typeof inLang(pet.about, lang) }).toEqual({ id, about: 'string' })
    }
    for (const mood of ['idle', 'work', 'happy', 'love'] as const) {
      const moves = JSON.stringify(pixels(pet, mood, 0)) !== JSON.stringify(pixels(pet, mood, 1))
      expect({ id, mood, moves: moves || pet.body !== undefined }).toEqual({ id, mood, moves: true })
    }
    expect({ id, heart: paint(pet, { mood: 'love', frame: 0 }).sign?.text }).toEqual({ id, heart: '♥' })
  }
})

test('each species is pleased in its own way', async ($, on) => {
  await setup($, on, { stored: { model: 'shiba' } })
  expect(await run($)).toBe('Shiba vrtí ocasem. ♥')
  await run($, 'model ryba')
  expect(await run($)).toBe('Zlatá rybka pouští bubliny. ♥')
})

test('an own pet belongs to its species, one without it to the cats', async ($, on) => {
  const { name, species, ...drawing } = JSON.parse(OWN)
  await setup($, on, {
    files: {
      'rex.json': JSON.stringify({ ...drawing, name: 'Rex', species: 'dog' }),
      'mikes.json': JSON.stringify(drawing),
      // Replaces the built-in one, so it stays a dog.
      'husky.json': JSON.stringify({ ...drawing, name: 'Můj husky' }),
      'drak.json': JSON.stringify({ ...drawing, species: 'dragon' }),
    },
  })
  const dogs = await run($, 'pomoc pes')
  expect(dogs).toMatch(/model rex .*\(vlastní\)/)
  expect(dogs).toMatch(/model husky .*\(vlastní\)/)
  expect(dogs.includes('mikes')).toBe(false)
  expect(await run($, 'pomoc kocka')).toMatch(/model mikes /)
  expect(await run($, 'model pes husky')).toBe('Teď tu sedí Můj husky.')
  expect(await run($, 'pomoc')).toMatch(/drak\.json: species must be one of cat, dog/)
})

test('a name is kept for the cat that sits there', async ($, on) => {
  await setup($, on, { stored: { names: { snowmei: 'Líza' } } })
  expect(await run($)).toBe('Líza přede. ♥')
  await run($, 'jmeno Mourek')
  expect(await run($)).toBe('Mourek přede. ♥')
})

test('the overview lists cats and commands in both languages', async ($, on) => {
  await setup($, on, { stored: { model: 'zrzka' } })
  expect(await run($, 'pomoc')).toMatch(/^Teď tu sedí Zrzka\.[^]*\/pet model pes +barzoj, shiba/)
  const czech = await run($, 'pomoc kocka')
  expect(czech).toMatch(/\/pet model zrzka .*← sedí tu/)
  expect(czech).toMatch(/\/pet model meowl /)
  await run($, 'lang en')
  expect(await run($, 'help cat')).toMatch(/\/pet model ginger .*← sits here/)
  const english = await run($, 'help')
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
  expect(await run($, 'pomoc kocka')).toMatch(/model mikes .*Mine \(vlastní\) ← sedí tu/)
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

test('in the terminal it floats, so a missing status line does not cut its ears', async ($, on) => {
  await setup($, on)
  const ui = await ($ as any).ui.mount(cell('terminal'))
  const [wrapped] = (await ui.drawn()).children
  expect(wrapped.children[0]).toMatchObject({
    type: 'Box',
    props: { width: WIDTH, height: 1 },
    children: [{ type: 'Box', props: { position: 'absolute', bottom: 0, width: WIDTH, height: HEIGHT / 2 } }],
  })
  await ui.unmount()
})

test('on the desktop it stays in its own cell', async ($, on) => {
  await setup($, on)
  const ui = await ($ as any).ui.mount(cell('desktop'))
  expect(JSON.stringify(await ui.drawn())).not.toContain('absolute')
  await ui.unmount()
})
