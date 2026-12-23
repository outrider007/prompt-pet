export type Mood = 'idle' | 'blink' | 'work' | 'happy' | 'love' | 'sleep'
export type Look = { mood: Mood; frame: 0 | 1 }
export type Lang = 'cs' | 'en'
/** One text for both languages, or one per language. */
export type Localized = string | { cs?: string; en?: string }
/** One run of text in one color; `bg` colors the lower half of the cell. */
export type Run = { text: string; color?: string; bg?: string }

/** Pixels of one color side by side, counted in pixels from the top left. */
export type Fill = { x: number; y: number; width: number; color: string }
/** A drawing in filled boxes; `sign` stands in the top row, at column `x`. */
export type Painting = { fills: Fill[]; sign?: Run & { x: number } }

/** What `/pet model` groups the pets by. */
export type Species = 'cat' | 'dog' | 'turtle' | 'bird' | 'fish' | 'other'

/** Rows of a drawing: 13 characters each, one character per pixel. */
export type Rows = readonly string[]

/**
 * One pet of any species, built in or read from a person's JSON file. The format is explained
 * in skills/design-pet/SKILL.md.
 */
export type Cat = {
  /** A cat where it is left out. */
  species?: Species
  /** What a built-in cat answers to in English, where its id is a Czech word. */
  english?: string
  aliases?: readonly string[]
  name?: Localized
  about?: Localized
  /** Pixel character to `#rrggbb`; `.` is transparent. */
  palette: Readonly<Record<string, string>>
  /** The whole cat, 12 rows, without the paw. */
  body?: Rows
  /** The eye rows with the eyes closed; they end at row 5 of the body. */
  shut?: Rows
  /** Two whole drawings per mood, for a shape that has no paw to show. */
  frames?: Partial<Record<Mood, readonly [Rows, Rows]>>
}

/** What was read from the person's own folder of cats. */
export type Custom = { cats: Record<string, Cat>; problems: string[] }

declare module 'claude-code' {
  interface PluginState {
    'prompt-pet': {
      look: Look
      model: string
      names: Record<string, string>
      lang: Lang
      custom: Custom
      isHidden: boolean
    }
  }
}
