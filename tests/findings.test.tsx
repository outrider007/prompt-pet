// Regression tests for the review findings. Each asserts the CORRECT behaviour, so it fails while the bug is there.
import { expect, mock, test } from 'claude-code/testing'

import { PETS as CATS } from '../hooks/pets/index'
import { checkCat } from '../hooks/compose'

const FOLDER = '/home/me/.claude/prompt-pets'
const chat = { id: 'a' }
// What the plugin's store holds; a test writes here as another session would.
const store = new Map<string, { value: unknown; version: number }>()
const kept = (key: string): any => store.get(key)?.value
const put = (key: string, value: unknown) =>
  store.set(key, { value: JSON.parse(JSON.stringify(value)), version: (store.get(key)?.version ?? 0) + 1 })
// How many times the plugin asked the time, and the looks it drew.
const seen = { now: 0, looks: [] as string[] }

type Setup = {
  stored?: Record<string, unknown>
  lang?: string
  files?: Record<string, string>
  isInteractive?: boolean
  register?: (e: any) => unknown
}

const cell = {
  plugin: 'prompt-pet',
  component: 'BesidePrompt',
  surface: 'terminal',
  props: { maxColumns: 40, floatRows: 10, floatColumns: 80, isWorking: false, view: { kind: 'main' } },
} as any

const setup = async ($: any, on: any, options: Setup = {}) => {
  const { stored = {}, lang = 'cs_CZ.UTF-8', files = {}, isInteractive = true } = options
  chat.id = 'a'
  seen.now = 0
  seen.looks = []
  on('state.set', (_: any, e: any, next: any) => {
    if (e.key === 'look') seen.looks.push(`${e.value.mood}${e.value.frame}`)

    return next(e)
  })
  const counting = (event: string, ...rest: any[]) => {
    const hook = rest.pop()

    return on(event, ...rest, (...args: any[]) => {
      if (event === 'clock.now') seen.now += 1

      return hook(...args)
    })
  }
  const clock = mock.clock(counting as any, { now: 1_000_000 })
  store.clear()
  for (const [key, value] of Object.entries(stored)) put(key, value)
  on('store.get', (_: any, e: any) => {
    const held = store.get(e.key)

    return e.isVersioned === true
      ? { value: held?.value, version: held?.version ?? 0 }
      : { value: held?.value }
  })
  on('store.set', (_: any, e: any) => {
    const version = store.get(e.key)?.version ?? 0
    if (e.ifVersion !== undefined && e.ifVersion !== version) return { value: { isSet: false, version } }
    put(e.key, e.value)

    return { value: e.ifVersion === undefined ? undefined : { isSet: true, version: version + 1 } }
  })
  on('store.delete', (_: any, e: any) => {
    store.delete(e.key)

    return { value: undefined }
  })
  on('store.keys', () => ({ value: [...store.keys()] }))
  mock.env(on, { HOME: '/home/me', LANG: lang })
  on('fs.list', () => ({
    value: Object.entries(files).map(([name, text]) => ({ name, kind: 'file', size: text.length, mtimeMs: 1 })),
  }))
  on('fs.read', (_: any, e: any) => ({ value: files[e.path.replace(`${FOLDER}/`, '')] }))
  on('command.register', (_: any, e: any) => {
    options.register?.(e)

    return { value: { command: 'pet' } }
  })
  on('session.surfaces', () => ({ value: isInteractive ? ['terminal'] : [] }))
  on('session.id', () => ({ value: chat.id }))
  on('session.start', (_: any, e: any) => ({ cwd: e.cwd }))
  on('prompt.submit', (_: any, e: any) => ({ text: e.text }))
  on('ui.message', () => ({}))
  await $.session.start({ cwd: '/', surface: isInteractive ? 'terminal' : null, isInteractive })

  return clock
}

const run = async ($: any, args = ''): Promise<string> => (await $.command.run({ command: 'pet', args })).text

const picture = async ($: any): Promise<string> => {
  const ui = await $.ui.mount(cell)
  const all = await ui.findAll({ type: 'Text', in: 'pet' }).catch(() => [])
  await ui.unmount()

  return all.map((one: any) => one.text).join('|')
}

const own = (extra: Record<string, unknown>) =>
  JSON.stringify({ ...CATS.meimei, english: undefined, aliases: undefined, name: 'Mikeš', ...extra })

test('1a checkCat names wrong aliases and english', async () => {
  const cat = CATS.meimei as any
  expect(checkCat({ ...cat, aliases: 5 }).length).toBe(1)
  expect(checkCat({ ...cat, aliases: 'mourek' }).length).toBe(1)
  expect(checkCat({ ...cat, aliases: [5] }).length).toBe(1)
  expect(checkCat({ ...cat, english: 5 }).length).toBe(1)
  expect(checkCat({ ...cat, english: undefined, aliases: undefined })).toEqual([])
})

test('1b an own cat with wrong aliases does not break the command', async ($, on) => {
  await setup($, on, { files: { 'mikes.json': own({ aliases: 5 }) } })
  expect(await run($, 'model drak')).toMatch(/^Modely:/)
  expect(await run($, 'pomoc')).toMatch(/mikes\.json: /)
})

test('2 a name given in another session stays', async ($, on) => {
  await setup($, on)
  // Another session names its cat after this one started.
  put('names', { meimei: 'Líza' })
  await run($, 'jmeno Mourek')
  expect(kept('names')).toEqual({ meimei: 'Líza', snowmei: 'Mourek' })
})

test('3 a command right after switching chats keeps the cat of that chat', async ($, on) => {
  const clock = await setup($, on, {
    stored: { model: 'siamka', 'chat:b': { model: 'meowl', isHidden: false, at: 1 } },
  })
  chat.id = 'b'
  await run($, 'schovej')
  expect(kept('chat:b').model).toBe('meowl')
  await run($, 'ukaz')
  await clock.advance(3_000)
  expect(await run($)).toBe('Meowl přede. ♥')
})

test('4 an own cat copied from a built-in one is listed by what chooses it', async ($, on) => {
  const dump = JSON.stringify({ ...CATS.zrzka, name: 'Garfield', about: 'Mine' })
  await setup($, on, { lang: 'en_US.UTF-8', files: { 'garfield.json': dump } })
  const help = await run($, 'help cat')
  expect(help).toMatch(/\/pet model garfield +Mine \(your own\)/)
  expect(help.match(/\/pet model ginger /g)?.length).toBe(1)
})

test('4b an own cat named like the English name of a built-in one', async ($, on) => {
  await setup($, on, { lang: 'en_US.UTF-8', files: { 'ginger.json': own({ about: 'Mine' }) } })
  const labels = [...(await run($, 'help cat')).matchAll(/\/pet model (\S+) /g)].map(one => one[1])
  expect(new Set(labels).size).toBe(labels.length)
})

test('5 the cat is loaded though the command cannot be registered', async ($, on) => {
  const logged: string[] = []
  on('ui.log', (_: any, e: any) => {
    logged.push(e.text)

    return { value: undefined }
  })
  await setup($, on, {
    stored: { model: 'siamka' },
    register: () => {
      throw new Error('taken')
    },
  })
  expect(kept('chat:a')?.model).toBe('siamka')
  expect(logged.length).toBe(1)
  expect(logged[0]).toMatch(/\/pet/)
})

test('5a the first prompt does not replace the last cat with the default one', async ($, on) => {
  await setup($, on, {
    stored: { model: 'siamka' },
    register: () => {
      throw new Error('taken')
    },
  })
  await ($ as any).prompt.submit({ text: 'hi' })
  expect(kept('model')).toBe('siamka')
})

test('5b it sleeps too', async ($, on) => {
  const clock = await setup($, on, {
    register: () => {
      throw new Error('taken')
    },
  })
  const before = await picture($)
  await clock.advance(185_000)
  expect((await picture($)) === before).toBe(false)
})

test('5c the language can be switched though the command cannot be registered again', async ($, on) => {
  let isBroken = false
  await setup($, on, {
    lang: 'en_US.UTF-8',
    register: () => {
      if (isBroken) throw new Error('taken')
    },
  })
  isBroken = true
  expect(await run($, 'lang cs')).toBe('Mazlíček teď mluví česky.')
})

test('6 a run without a person saves no chat', async ($, on) => {
  await setup($, on, { isInteractive: false })
  await ($ as any).prompt.submit({ text: 'hi' })
  const keys = [...store.keys()]
  expect(keys.filter((key: string) => key.startsWith('chat:'))).toEqual([])
})

test('6b nor does it change the cat new chats start with', async ($, on) => {
  await setup($, on, { isInteractive: false, stored: { model: 'siamka' } })
  await ($ as any).prompt.submit({ text: 'hi' })
  expect(kept('model')).toBe('siamka')
})

test('7 names of object members are not cats', async ($, on) => {
  await setup($, on)
  const before = await picture($)
  const answer = await run($, 'model constructor')
  expect({ answer, model: kept('model'), isDrawn: (await picture($)) !== '' }).toEqual({
    answer: expect.stringMatching(/^Modely:/),
    model: undefined,
    isDrawn: true,
  })
  expect(await run($, 'model __proto__')).toMatch(/^Modely:/)
  expect(await picture($)).toBe(before)
})

test('7b a stored "constructor" from before the fix still draws a cat', async ($, on) => {
  await setup($, on, { stored: { model: 'constructor' } })
  expect((await picture($)) === '').toBe(false)
  expect(await run($)).toBe('Snowmei přede. ♥')
})

test('7c own cats called constructor and __proto__', async ($, on) => {
  await setup($, on, { files: { 'constructor.json': own({}), '__proto__.json': own({}) } })
  expect(await run($, 'model constructor')).toBe('Teď tu sedí Mikeš.')
  expect(await run($, 'model snowmei')).toBe('Teď tu sedí Snowmei.')
  expect(await run($)).toBe('Snowmei přede. ♥')
})

test('8 a second session.start leaves one timer, and the cat moves while it works', async ($, on) => {
  on('turn.start', (_: any, e: any) => ({ turnId: e.turnId }))
  const clock = await setup($, on)
  await ($ as any).session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  await ($ as any).turn.start({ turnId: 't', prompt: 'hi' })
  seen.now = 0
  seen.looks = []
  await clock.advance(7_000)
  expect(seen.now).toBe(10)
  expect(seen.looks.length).toBe(10)
})
