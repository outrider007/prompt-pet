import type { Lang, Localized } from '../types'

/** The main name; `/kocka` and `/kitty` are the same command. */
export const COMMAND = '/pet'

/** What a person may type after the command, whichever language is on. */
export const VERBS: Record<string, 'model' | 'name' | 'hide' | 'show' | 'lang'> = {
  model: 'model',
  jmeno: 'name',
  name: 'name',
  schovej: 'hide',
  hide: 'hide',
  ukaz: 'show',
  show: 'show',
  jazyk: 'lang',
  lang: 'lang',
  language: 'lang',
}

type Texts = {
  about: string
  hint: string
  cats: string
  controls: string
  sitsHere: string
  own: string
  /** What each command does, for the overview. */
  rows: readonly (readonly [string, string])[]
  custom: string
  problems: string
  purrs: (name: string) => string
  sits: (name: string) => string
  models: (list: string) => string
  needsName: string
  named: (name: string) => string
  hidden: string
  shown: string
  language: string
  languages: string
  taken: string
}

export const TEXTS: Record<Lang, Texts> = {
  cs: {
    about: 'Pohladí kočku; přehled koček a příkazů: /pet pomoc',
    hint: '[pomoc | model [název] | jmeno <jméno> | schovej | ukaz | jazyk <cs|en>]',
    cats: 'Kočky:',
    controls: 'Ovládání:',
    sitsHere: '← sedí tu',
    own: 'vlastní',
    rows: [
      ['', 'pohladí ji (nebo na ni klikni)'],
      ['model', 'přepne na další v pořadí'],
      ['jmeno <jméno>', 'přejmenuje tu, co tam sedí'],
      ['schovej', 'schová ji'],
      ['ukaz', 'vrátí ji zpátky'],
      ['jazyk en', 'přepne do angličtiny'],
      ['pomoc', 'ukáže tenhle přehled'],
    ],
    custom:
      'Vlastní kočka: řekni Claudovi, jakou chceš, nebo mu dej fotku. Třeba „udělej mi kočku podle téhle fotky“.',
    problems: 'Tyhle soubory nejdou nakreslit:',
    purrs: name => `${name} přede. ♥`,
    sits: name => `Teď tu sedí ${name}.`,
    models: list => `Modely: ${list}`,
    needsName: 'Napiš i jméno, třeba: /pet jmeno Líza',
    named: name => `Teď se jmenuje ${name}.`,
    hidden: 'Schováno. Zpátky: /pet ukaz',
    shown: 'A je zpátky.',
    language: 'Kočka teď mluví česky.',
    languages: 'Jazyky: cs, en',
    taken: 'Příkaz /pet už tu patří něčemu jinému, takže kočka zatím neposlouchá. Kliknout na ni jde dál.',
  },
  en: {
    about: 'Pets the cat; all cats and commands: /pet help',
    hint: '[help | model [name] | name <name> | hide | show | lang <cs|en>]',
    cats: 'Cats:',
    controls: 'Controls:',
    sitsHere: '← sits here',
    own: 'your own',
    rows: [
      ['', 'pets it (or click the cat)'],
      ['model', 'switches to the next one'],
      ['name <name>', 'renames the one that sits here'],
      ['hide', 'hides it'],
      ['show', 'brings it back'],
      ['lang cs', 'switches to Czech'],
      ['help', 'shows this overview'],
    ],
    custom:
      'Your own cat: tell Claude what it should look like, or give it a photo. For example "make me a cat from this photo".',
    problems: 'These files cannot be drawn:',
    purrs: name => `${name} purrs. ♥`,
    sits: name => `${name} sits here now.`,
    models: list => `Models: ${list}`,
    needsName: 'Add a name too, for example: /pet name Lisa',
    named: name => `It is called ${name} now.`,
    hidden: 'Hidden. To bring it back: /pet show',
    shown: 'Back again.',
    language: 'The cat speaks English now.',
    languages: 'Languages: cs, en',
    taken: 'Something else here already answers to /pet, so the cat takes no commands. You can still click it.',
  },
}

export const inLang = (text: Localized | undefined, lang: Lang): string | undefined =>
  typeof text === 'object' ? (text[lang] ?? text.en ?? text.cs) : text

/** Lowercase and without accents, so `Černá` finds `cerna`. */
export const plain = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
