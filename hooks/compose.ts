import type { Cat, Mood, Rows, Species } from '../types'

// Turns a cat into pixels, and checks one a person wrote. This file imports
// types only, so skills/design-pet/scripts/preview.mjs can run it in Node.

export const WIDTH = 13
export const HEIGHT = 12

const SPECIES: readonly Species[] = ['cat', 'dog', 'turtle', 'bird', 'fish', 'other']
const MOODS: readonly Mood[] = ['idle', 'blink', 'work', 'happy', 'love', 'sleep']

// The paw: s shadow, w fur, b pads.
const PAW = ['..sss..', '.swwws.', 'swbwbws', 'swwwwws', 'swbbbws']
// The paw pushed towards you after a click.
const BIG_PAW = [
  '..sssss..',
  '.swwwwws.',
  'swbwbwbws',
  'swbwbwbws',
  'swwwwwwws',
  'swwbbbwws',
  'swbbbbbws',
]

const stamp = (under: Rows, over: Rows, x: number, y: number): Rows =>
  under.map((row, at) => {
    const top = over[at - y]
    if (top === undefined) return row

    return [...row]
      .map((px, col) => {
        const ink = top[col - x]

        return ink === undefined || ink === '.' ? px : ink
      })
      .join('')
  })

const closeEyes = (drawing: Rows, shut: Rows | undefined): Rows =>
  shut === undefined ? drawing : stamp(drawing, shut, 0, 6 - shut.length)

const drawing = (cat: Cat, mood: Mood, frame: 0 | 1): Rows => {
  const own = cat.frames?.[mood]
  if (own !== undefined) return own[frame]

  const isShut = mood === 'blink' || mood === 'happy' || mood === 'sleep'
  const idle = cat.frames?.idle
  if (idle !== undefined) {
    // Closed eyes fit the first drawing only: the head may move in the second.
    return isShut ? closeEyes(idle[0], cat.shut) : idle[frame]
  }

  const body = cat.body ?? []
  if (mood === 'sleep') return closeEyes(body, cat.shut)
  if (mood === 'love') return stamp(body, BIG_PAW, 2, frame === 0 ? 6 : 7)

  return stamp(isShut ? closeEyes(body, cat.shut) : body, PAW, 3, frame === 0 ? 8 : 7)
}

/** The color of every pixel, row by row; `undefined` is transparent. */
export const pixels = (cat: Cat, mood: Mood, frame: 0 | 1): (string | undefined)[][] =>
  drawing(cat, mood, frame).map(row => [...row].map(px => cat.palette[px]))

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const checkText = (value: unknown, where: string): string[] => {
  const isText =
    value === undefined ||
    typeof value === 'string' ||
    (isRecord(value) && Object.values(value).every(one => typeof one === 'string'))

  return isText ? [] : [`${where} must be a text, or { "cs": "...", "en": "..." }`]
}

const checkRows = (
  value: unknown,
  where: string,
  rows: { min: number; max: number },
  palette: Record<string, unknown>,
): string[] => {
  if (!Array.isArray(value)) return [`${where} must be a list of rows`]
  const size = rows.min === rows.max ? `${rows.min}` : `${rows.min} to ${rows.max}`
  const wrong =
    value.length < rows.min || value.length > rows.max
      ? [`${where} has ${value.length} rows, it needs ${size}`]
      : []

  return value.reduce<string[]>((found, row, at) => {
    if (typeof row !== 'string') return [...found, `${where} row ${at} is not a text`]
    if (row.length !== WIDTH) {
      return [...found, `${where} row ${at} has ${row.length} characters, it needs ${WIDTH}`]
    }
    const unknown = [...new Set(row)].filter(px => px !== '.' && !(px in palette))

    return unknown.length === 0
      ? found
      : [...found, `${where} row ${at} uses ${unknown.join(' ')}, missing from the palette`]
  }, wrong)
}

/** What is wrong with a cat a person wrote; an empty list when it can be drawn. */
export const checkCat = (value: unknown): string[] => {
  if (!isRecord(value)) return ['the file must hold one { ... } object']
  const { palette, body, shut, frames } = value
  if (!isRecord(palette)) return ['palette is missing']

  const full = { min: HEIGHT, max: HEIGHT }
  const found = [
    ...checkText(value.name, 'name'),
    ...checkText(value.about, 'about'),
    ...(value.species === undefined || SPECIES.includes(value.species as Species)
      ? []
      : [`species must be one of ${SPECIES.join(', ')}`]),
    ...(value.english === undefined || typeof value.english === 'string' ? [] : ['english must be a text']),
    ...(value.aliases === undefined ||
    (Array.isArray(value.aliases) && value.aliases.every(one => typeof one === 'string'))
      ? []
      : ['aliases must be a list of texts']),
    ...Object.entries(palette)
      .filter(([px, color]) => px.length !== 1 || px === '.' || !/^#[0-9a-f]{6}$/i.test(String(color)))
      .map(([px]) => `palette "${px}" must be one character with a #rrggbb color`),
    ...(shut === undefined ? [] : checkRows(shut, 'shut', { min: 1, max: 4 }, palette)),
  ]

  if (frames !== undefined) {
    if (!isRecord(frames)) return [...found, 'frames must be an object']
    if (frames.idle === undefined) found.push('frames needs at least idle')
    for (const [mood, pair] of Object.entries(frames)) {
      if (!MOODS.includes(mood as Mood)) found.push(`frames.${mood} is not a mood`)
      else if (!Array.isArray(pair) || pair.length !== 2) found.push(`frames.${mood} needs two drawings`)
      else pair.forEach((one, at) => found.push(...checkRows(one, `frames.${mood}[${at}]`, full, palette)))
    }

    return found
  }

  const paw = ['s', 'w', 'b'].filter(px => !(px in palette))
  if (paw.length > 0) found.push(`palette needs ${paw.join(' ')} for the paw`)

  return [...found, ...checkRows(body, 'body', full, palette)]
}
