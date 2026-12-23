import type { Lang, Localized, Species } from '../types'

/** The main name; `/kocka` and `/kitty` are the same command. */
export const COMMAND = '/pet'

/** What a person may type after the command, whichever language is on. */
export const VERBS: Record<string, 'model' | 'name' | 'hide' | 'show' | 'lang' | 'help'> = {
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
  pomoc: 'help',
  help: 'help',
}

/** What a species is called in the command: shown first, the rest understood too. */
export const SPECIES_WORDS: Record<Species, Record<Lang, readonly [string, ...string[]]>> = {
  cat: { cs: ['kocka', 'kocky', 'kocicka'], en: ['cat', 'cats'] },
  dog: { cs: ['pes', 'psi', 'pejsek'], en: ['dog', 'dogs'] },
  turtle: { cs: ['zelva', 'zelvy'], en: ['turtle', 'turtles'] },
  bird: { cs: ['ptak', 'ptaci', 'ptacek'], en: ['bird', 'birds'] },
  fish: { cs: ['ryba', 'ryby', 'rybka'], en: ['fish', 'fishes'] },
  other: { cs: ['ostatni', 'jine'], en: ['other', 'others'] },
}

type Texts = {
  about: string
  hint: string
  species: string
  /** Under the list of species. */
  tips: readonly string[]
  controls: string
  sitsHere: string
  own: string
  /** What each command does, for the overview. */
  rows: readonly (readonly [string, string])[]
  custom: string
  problems: string
  /** What a pet does when it is petted. */
  pleased: Record<Species, (name: string) => string>
  sits: (name: string) => string
  models: string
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
    about: 'Pohladí mazlíčka; přehled zvířat a příkazů: /pet pomoc',
    hint: '[pomoc [druh] | model [druh] [název] | jmeno <jméno> | schovej | ukaz | jazyk <cs|en>]',
    species: 'Zvířata:',
    tips: ['Vybrat jedno: /pet model shiba', 'Popis celého druhu: /pet pomoc pes'],
    controls: 'Ovládání:',
    sitsHere: '← sedí tu',
    own: 'vlastní',
    rows: [
      ['', 'pohladí ho (nebo na něj klikni)'],
      ['model', 'přepne na další stejného druhu'],
      ['model pes', 'přepne na jiný druh'],
      ['model shiba', 'vybere konkrétní zvíře'],
      ['jmeno <jméno>', 'přejmenuje toho, kdo tam sedí'],
      ['schovej', 'schová ho'],
      ['ukaz', 'vrátí ho zpátky'],
      ['jazyk en', 'přepne do angličtiny'],
      ['pomoc', 'ukáže tenhle přehled'],
    ],
    custom:
      'Vlastní mazlíček: řekni Claudovi, jakého chceš, nebo mu dej fotku. Třeba „udělej mi kočku podle téhle fotky“.',
    problems: 'Tyhle soubory nejdou nakreslit:',
    pleased: {
      cat: name => `${name} přede. ♥`,
      dog: name => `${name} vrtí ocasem. ♥`,
      turtle: name => `${name} se spokojeně usmívá. ♥`,
      bird: name => `${name} radostně pípá. ♥`,
      fish: name => `${name} pouští bubliny. ♥`,
      other: name => `${name} má radost. ♥`,
    },
    sits: name => `Teď tu sedí ${name}.`,
    models: 'Modely:',
    needsName: 'Napiš i jméno, třeba: /pet jmeno Líza',
    named: name => `Teď se jmenuje ${name}.`,
    hidden: 'Schováno. Zpátky: /pet ukaz',
    shown: 'A je zpátky.',
    language: 'Mazlíček teď mluví česky.',
    languages: 'Jazyky: cs, en',
    taken: 'Příkaz /pet už tu patří něčemu jinému, takže mazlíček zatím neposlouchá. Kliknout na něj jde dál.',
  },
  en: {
    about: 'Pets your pet; all animals and commands: /pet help',
    hint: '[help [species] | model [species] [name] | name <name> | hide | show | lang <cs|en>]',
    species: 'Pets:',
    tips: ['To pick one: /pet model shiba', 'More about a species: /pet help dog'],
    controls: 'Controls:',
    sitsHere: '← sits here',
    own: 'your own',
    rows: [
      ['', 'pets it (or click it)'],
      ['model', 'switches to the next one of its species'],
      ['model dog', 'switches to another species'],
      ['model shiba', 'picks one pet'],
      ['name <name>', 'renames the one that sits here'],
      ['hide', 'hides it'],
      ['show', 'brings it back'],
      ['lang cs', 'switches to Czech'],
      ['help', 'shows this overview'],
    ],
    custom:
      'Your own pet: tell Claude what it should look like, or give it a photo. For example "make me a cat from this photo".',
    problems: 'These files cannot be drawn:',
    pleased: {
      cat: name => `${name} purrs. ♥`,
      dog: name => `${name} wags its tail. ♥`,
      turtle: name => `${name} smiles slowly. ♥`,
      bird: name => `${name} chirps happily. ♥`,
      fish: name => `${name} blows bubbles. ♥`,
      other: name => `${name} is happy. ♥`,
    },
    sits: name => `${name} sits here now.`,
    models: 'Models:',
    needsName: 'Add a name too, for example: /pet name Lisa',
    named: name => `It is called ${name} now.`,
    hidden: 'Hidden. To bring it back: /pet show',
    shown: 'Back again.',
    language: 'The pet speaks English now.',
    languages: 'Languages: cs, en',
    taken: 'Something else here already answers to /pet, so the pet takes no commands. You can still click it.',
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
