import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Cat, Custom, Lang, Look } from '../types'

import { CATS, DEFAULT_CAT } from './cats'
import { loadCustom } from './custom'
import { draw, paint, SIZE } from './sprites'
import { COMMAND, inLang, plain, TEXTS, VERBS } from './texts'

const TICK_MS = 700
const SLEEP_AFTER_MS = 3 * 60_000
const HAPPY_MS = 6_000
const LOVE_MS = 4_000
// Every how many ticks it looks whether another chat was opened here.
const FOLLOW_EVERY = 4
// How many chats keep their cat; the oldest are forgotten.
const MAX_CHATS = 300
const NO_CUSTOM: Custom = { cats: {}, problems: [] }

const look = atom({ plugin: 'prompt-pet', key: 'look' } as const, { mood: 'idle', frame: 0 })
const model = atom({ plugin: 'prompt-pet', key: 'model' } as const, DEFAULT_CAT)
const names = atom({ plugin: 'prompt-pet', key: 'names' } as const, {})
const lang = atom({ plugin: 'prompt-pet', key: 'lang' } as const, 'en')
const custom = atom({ plugin: 'prompt-pet', key: 'custom' } as const, NO_CUSTOM)
const isHidden = atom({ plugin: 'prompt-pet', key: 'isHidden' } as const, false)

/** What one chat remembers, stored under `chat:<session id>`. */
type Chat = { model: string; isHidden: boolean; at: number }
type Cats = Readonly<Record<string, Cat>>

/** A record's own value: `constructor` and the like are not cats. */
const own = <T,>(record: Readonly<Record<string, T>>, key: string): T | undefined =>
  Object.hasOwn(record, key) ? record[key] : undefined

const chatKey = (id: string) => `chat:${id}`

/** What a person types to choose the cat, in their language. */
const labelOf = (id: string, cats: Cats, inLanguage: Lang): string => {
  const cat = own(cats, id)
  const english = inLanguage === 'en' && cat === own(CATS, id) ? cat?.english : undefined

  return english === undefined || own(cats, english) !== undefined ? id : english
}

const findCat = (text: string, cats: Cats): string | undefined => {
  const wanted = plain(text)
  if (own(cats, wanted) !== undefined) return wanted

  return Object.keys(cats).find(id => {
    const cat = cats[id]

    return [cat?.english, ...(cat?.aliases ?? [])].some(one => one !== undefined && plain(one) === wanted)
  })
}

const readChat = async ($: EngineInterface, id: string): Promise<Chat | undefined> => {
  const saved = (await $.store.get(chatKey(id))) as Partial<Chat> | undefined
  if (typeof saved?.model !== 'string') return undefined

  return { model: saved.model, isHidden: saved.isHidden === true, at: Number(saved.at) || 0 }
}

/** Saves the cat with the chat and, for `asLast`, as the one new chats start with. */
const remember = async ($: EngineInterface, asLast: boolean): Promise<void> => {
  // Nobody sees the cat of a `claude -p` run. The desktop app is not interactive either, but it draws.
  if ((await $.session.surfaces()).length === 0) return
  const kind = await read($, model)
  const hidden = await read($, isHidden)
  const chat: Chat = { model: kind, isHidden: hidden, at: await $.clock.now() }
  await $.store.set(chatKey(await $.session.id()), chat)
  if (!asLast) return
  if ((await $.store.get('model')) !== kind) await $.store.set('model', kind)
  if (((await $.store.get('isHidden')) === true) !== hidden) await $.store.set('isHidden', hidden)
}

/** Takes the cat of the chat that is open now (after /resume and /clear too); returns its id. */
const follow = async ($: EngineInterface, previous: string): Promise<string> => {
  const id = await $.session.id()
  if (id === previous) return id
  const chat = await readChat($, id)
  if (chat === undefined) {
    await remember($, false)
  } else {
    await update($, model, () => chat.model)
    await update($, isHidden, () => chat.isHidden)
  }

  return id
}

let chatId = ''
let following: Promise<void> = Promise.resolve()

/** Follows one at a time, so the timer never puts back what a command just changed. */
const catchUp = ($: EngineInterface): Promise<void> => {
  const now = following.then(async () => {
    chatId = await follow($, chatId)
  })
  following = now.catch(() => {})

  return now
}

const forgetOldest = async ($: EngineInterface): Promise<void> => {
  const keys = (await $.store.keys()).filter(key => key.startsWith('chat:'))
  if (keys.length <= MAX_CHATS) return
  const dated = await Promise.all(
    keys.map(async key => ({ key, at: (await readChat($, key.slice(5)))?.at ?? 0 })),
  )
  dated.sort((a, b) => a.at - b.at)
  for (const { key } of dated.slice(0, keys.length - MAX_CHATS)) await $.store.delete(key)
}

/** The saved language, else the system's: Czech for Czech and Slovak, English otherwise. */
const chooseLang = async ($: EngineInterface): Promise<Lang> => {
  const saved = await $.store.get('lang')
  if (saved === 'cs' || saved === 'en') return saved
  const system =
    (await $.env.get('LC_ALL')) || (await $.env.get('LC_MESSAGES')) || (await $.env.get('LANG')) || ''

  return /^(cs|sk)/i.test(system) ? 'cs' : 'en'
}

const announce = async ($: EngineInterface, inLanguage: Lang): Promise<void> => {
  const { about: description, hint: argumentHint } = TEXTS[inLanguage]
  try {
    await $.command.register({
      name: 'pet',
      aliases: ['kocka', 'kitty'],
      description,
      argumentHint,
      immediate: true,
    })
  } catch {
    // Another command already answers to one of the other names.
    try {
      await $.command.register({ name: 'pet', description, argumentHint, immediate: true })
    } catch {
      // The cat still sits there, without its command.
      $.ui.log(TEXTS[inLanguage].taken)
    }
  }
}

/** Reads the person's own cats again; draws only when one changed. */
const refreshCustom = async ($: EngineInterface): Promise<Cats> => {
  const fresh = await loadCustom($)
  if (JSON.stringify(await read($, custom)) !== JSON.stringify(fresh)) {
    await update($, custom, () => fresh)
  }

  return { ...CATS, ...fresh.cats }
}

const overview = (cats: Cats, { cats: mine, problems }: Custom, current: string, inLanguage: Lang) => {
  const t = TEXTS[inLanguage]
  const models = Object.keys(cats).map(id => {
    const about = inLang(cats[id]?.about, inLanguage) ?? inLang(cats[id]?.name, inLanguage) ?? ''
    const notes = [about, own(mine, id) === undefined ? '' : `(${t.own})`, id === current ? t.sitsHere : '']

    return [`${COMMAND} model ${labelOf(id, cats, inLanguage)}`, notes.filter(Boolean).join(' ')] as const
  })
  const controls = t.rows.map(([verb, what]) => [`${COMMAND} ${verb}`.trimEnd(), what] as const)
  const width = Math.max(...[...models, ...controls].map(([command]) => command.length)) + 3
  const table = (rows: readonly (readonly [string, string])[]) =>
    rows.map(([command, what]) => `  ${command.padEnd(width)}${what}`)

  return [
    t.cats,
    ...table(models),
    '',
    t.controls,
    ...table(controls),
    '',
    t.custom,
    ...(problems.length === 0 ? [] : ['', t.problems, ...problems.map(one => `  ${one}`)]),
  ].join('\n')
}

export const register: Register = on => {
  let isWorking = false
  let activeAt = 0
  let happyUntil = 0
  let loveUntil = 0
  let tick = 0
  let timer: { cancel: () => void } | undefined

  const pick = (now: number): Look => {
    const slow = (Math.floor(tick / 4) % 2) as 0 | 1
    const fast = (tick % 2) as 0 | 1

    if (now < loveUntil) return { mood: 'love', frame: fast }
    if (isWorking) return { mood: 'work', frame: fast }
    if (now < happyUntil) return { mood: 'happy', frame: fast }
    if (now - activeAt > SLEEP_AFTER_MS) return { mood: 'sleep', frame: slow }

    return { mood: tick % 8 === 7 ? 'blink' : 'idle', frame: slow }
  }

  on('session.start', async ($, e, next) => {
    const inLanguage = await chooseLang($)
    await update($, lang, () => inLanguage)
    await announce($, inLanguage)
    await refreshCustom($)

    const savedNames = await $.store.get('names')
    await update($, names, () =>
      typeof savedNames === 'object' && savedNames !== null ? (savedNames as Record<string, string>) : {},
    )
    // A new chat starts with the last cat used; a reload keeps the one that sits.
    const held = await $.state.get({ plugin: 'prompt-pet', key: 'model' } as const)
    if (held.version === 0) {
      const lastModel = await $.store.get('model')
      const lastHidden = (await $.store.get('isHidden')) === true
      await update($, model, () => (typeof lastModel === 'string' ? lastModel : DEFAULT_CAT))
      await update($, isHidden, () => lastHidden)
    }
    if (e.isInteractive) {
      await catchUp($)
      await forgetOldest($)
    }

    activeAt = await $.clock.now()
    let last = ''
    timer?.cancel()
    timer = $.clock.every(TICK_MS, async () => {
      tick += 1
      if (e.isInteractive && tick % FOLLOW_EVERY === 0) await catchUp($)
      const seen = pick(await $.clock.now())
      const key = `${seen.mood}${seen.frame}`
      // Drawn again only when the cat really changed.
      if (key === last) return
      last = key
      await update($, look, () => seen)
    })

    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    activeAt = await $.clock.now()
    await catchUp($)
    await remember($, true)

    return next(e)
  })

  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) isWorking = true

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId !== undefined) return next(e)

    isWorking = false
    activeAt = await $.clock.now()
    if (e.reason === 'answer') happyUntil = activeAt + HAPPY_MS
    // Claude may have just drawn a cat.
    await refreshCustom($)

    return next(e)
  })

  // A click on the cat, posted by pet.tsx.
  on('ui.message', { element: 'pet' }, async ($, e, next) => {
    activeAt = await $.clock.now()
    loveUntil = activeAt + LOVE_MS
    await update($, look, () => ({ mood: 'love', frame: 0 }))

    return next(e)
  })

  on('command.run', { command: 'pet' }, async ($, e) => {
    await catchUp($)
    const [typed = '', ...rest] = e.args.trim().split(/\s+/)
    const verb = VERBS[plain(typed)]
    const say = (text: string) => ({ text, isTextDisplayOnly: true }) as const
    const cats = await refreshCustom($)
    const inLanguage = await read($, lang)
    const t = TEXTS[inLanguage]
    const chosen = await read($, model)
    const current = own(cats, chosen) === undefined ? DEFAULT_CAT : chosen
    const known = await read($, names)
    const nameOf = (id: string) => own(known, id) ?? inLang(own(cats, id)?.name, inLanguage) ?? id

    if (verb === 'model') {
      const ids = Object.keys(cats)
      const following = ids[(ids.indexOf(current) + 1) % ids.length]
      const wanted = rest[0] === undefined ? following : findCat(rest[0], cats)
      if (wanted === undefined) {
        return say(t.models(ids.map(id => labelOf(id, cats, inLanguage)).join(', ')))
      }
      await update($, model, () => wanted)
      await remember($, true)

      return say(t.sits(nameOf(wanted)))
    }

    if (verb === 'name') {
      const wanted = [...rest.join(' ')].slice(0, SIZE.width).join('')
      if (wanted === '') return say(t.needsName)
      let renamed: Record<string, string> = {}
      for (let isSet = false; !isSet; ) {
        const held = await $.store.get('names', { isVersioned: true })
        const saved = typeof held.value === 'object' && held.value !== null ? (held.value as Record<string, string>) : {}
        renamed = { ...saved, [current]: wanted }
        ;({ isSet } = await $.store.set('names', renamed, { ifVersion: held.version }))
      }
      await update($, names, () => renamed)

      return say(t.named(wanted))
    }

    if (verb === 'hide' || verb === 'show') {
      await update($, isHidden, () => verb === 'hide')
      await remember($, true)

      return say(verb === 'hide' ? t.hidden : t.shown)
    }

    if (verb === 'lang') {
      const wanted = plain(rest[0] ?? '')
      if (wanted !== 'cs' && wanted !== 'en') return say(t.languages)
      await $.store.set('lang', wanted)
      await update($, lang, () => wanted)
      await announce($, wanted)

      return say(TEXTS[wanted].language)
    }

    if (typed !== '') return say(overview(cats, await read($, custom), current, inLanguage))

    activeAt = await $.clock.now()
    loveUntil = activeAt + LOVE_MS

    return say(t.purrs(nameOf(current)))
  })

  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    if (e.surface !== 'terminal' && e.surface !== 'desktop') return next(e)
    if ((await read($, isHidden)) || e.props.maxColumns < SIZE.width) return next(e)

    const { Box, Client } = $.ui.resolve(e)
    const id = await read($, model)
    const mine = (await read($, custom)).cats
    const cat = own(mine, id) ?? own(CATS, id) ?? CATS[DEFAULT_CAT]
    if (cat === undefined) return next(e)
    const seen = await read($, look)

    return (
      <Box flexDirection="column" width={SIZE.width}>
        <Client
          key="pet"
          module="./pet.tsx"
          props={e.surface === 'desktop' ? { painting: paint(cat, seen) } : { rows: draw(cat, seen) }}
          width={SIZE.width}
          height={SIZE.height}
        />
      </Box>
    )
  })
}
