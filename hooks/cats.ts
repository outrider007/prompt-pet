import type { Cat, Rows } from '../types'

// The built-in cats, own pixel art after two memes: "Snow Leopard Paws at You"
// and Meowl. One character is one pixel. What each stands for:
//   g fur  d markings  o second color  l muzzle  s shadow around the paw
//   p nose and ears  k eyes  e iris  h glint in the eye  w paw  b paw pads
const BASE = {
  k: '#17171c',
  h: '#ffffff',
  p: '#c98b86',
}

// Meowl after the 2013 picture: a cat's head on an owl's body, on a branch.
//   o f wings  c shade on the belly  t r branch  y claws
const OWL = {
  head: [
    '..g.......g..',
    '..gpgdgdgpg..',
    '..ggdgwgdgg..',
    '..dkhgwgkhd..',
    '..gkkwwwkkg..',
    '..dwwwpwwwd..',
  ],
  shut: ['..dgggwgggd..', '..gkkwwwkkg..'],
  body: ['...wwwwwww...', '..ofwwwwwfo..', '..oowwwwwof..', '..fowwwwcof..', '...fww.wwf...'],
  wingsUp: ['oofwwwwwwwfoo', '.oowwwwwwwoo.', '...wwwwwww...', '...wwwwwww...', '....ww.ww....'],
  wingsDown: ['..oowwwwwoo..', '.oofwwwwwfoo.', 'oof.wwwww.foo', 'of..wwwww..fo', '....ww.ww....'],
  branch: 'trttyttyttrtt',
}

const EMPTY = '.............'
const closed: Rows = [...OWL.head.slice(0, 3), ...OWL.shut, ...OWL.head.slice(5)]
const sit = (head: Rows): Rows => [...head, ...OWL.body, OWL.branch]
// The head one pixel lower, sunk between the shoulders.
const duck = (head: Rows): Rows => [EMPTY, ...head, ...OWL.body.slice(1), OWL.branch]

export const DEFAULT_CAT = 'snowmei'

/** In the order a bare `/pet model` walks through them. */
export const CATS: Readonly<Record<string, Cat>> = {
  snowmei: {
    aliases: ['irbis', 'leopard'],
    name: 'Snowmei',
    about: { cs: 'sněžný leopard Meimei', en: 'Meimei as a snow leopard' },
    body: [
      '.dd.......dd.',
      '.dlg.....gld.',
      '.glldgdgdllg.',
      '.ggdgdgdgdgg.',
      '.dgkhgggkhgd.',
      '.ggkkgpgkkgg.',
      '.dglllklllgd.',
      '..gglllllgg..',
      '..gdggdggdg..',
      '.gdggdggdggd.',
      '.ggdggggdggg.',
      '.gdggdgdggdg.',
    ],
    shut: ['.dgggggggggd.', '.ggkkgpgkkgg.'],
    palette: { ...BASE, g: '#a9adb5', d: '#5b5e66', l: '#cfd2d6', s: '#6f737c', w: '#f7f7f3', b: '#17171c' },
  },
  meimei: {
    aliases: ['meiemi'],
    name: 'Meimei',
    about: { cs: 'normální Meimei, zlatohnědá', en: 'the usual Meimei, golden brown' },
    body: [
      '.g.........g.',
      '.gpg.....gpg.',
      '.gpgddgddgpg.',
      '.ggggdgdgggg.',
      '.dgkhgggkhgd.',
      '.ggkkgpgkkgg.',
      '.dglllklllgd.',
      '..gglllllgg..',
      '..ggglllggg..',
      '.gggglllgggg.',
      '.dggglllgggd.',
      '.ggggglggggg.',
    ],
    shut: ['.dgggggggggd.', '.ggkkgpgkkgg.'],
    palette: { ...BASE, g: '#b58a5a', d: '#7a5633', l: '#ecd9bb', s: '#805c38', w: '#f0dfc4', b: '#8a5a50' },
  },
  zrzka: {
    english: 'ginger',
    name: { cs: 'Zrzka', en: 'Ginger' },
    about: { cs: 'zrzavá, zelené oči', en: 'orange, green eyes' },
    body: [
      '.g.........g.',
      '.gpg.....gpg.',
      '.gpgdgdgdgpg.',
      '.gggdgdgdggg.',
      '.dghkggghkgd.',
      '.ggekgpgekgg.',
      '.dglllklllgd.',
      '..gglllllgg..',
      '..ggglllggg..',
      '.ddgglllggdd.',
      '.gggglllgggg.',
      '.ddggglgggdd.',
    ],
    shut: ['.dgggggggggd.', '.ggkkgpgkkgg.'],
    palette: { ...BASE, g: '#e8954a', d: '#b8622a', l: '#fbe6cc', s: '#a4551f', w: '#fff1de', b: '#e58f8a', e: '#7fae4e' },
  },
  mourek: {
    english: 'tabby',
    name: { cs: 'Mourek', en: 'Tabby' },
    about: { cs: 'šedý mourovatý, žluté oči', en: 'grey tabby, yellow eyes' },
    body: [
      '.g.........g.',
      '.gpg.....gpg.',
      '.gpgdgdgdgpg.',
      '.ggddgdgddgg.',
      '.dghkggghkgd.',
      '.ggekgpgekgg.',
      '.dglllklllgd.',
      '..gglllllgg..',
      '..ddgggggdd..',
      '.ggggdddgggg.',
      '.dddgggggddd.',
      '.ggggdddgggg.',
    ],
    shut: ['.dgggggggggd.', '.ggkkgpgkkgg.'],
    palette: { ...BASE, g: '#8f8a80', d: '#4c4842', l: '#d3cdc0', s: '#45413b', w: '#e9e4d8', b: '#3a3432', e: '#c9b24a' },
  },
  cerna: {
    english: 'black',
    name: { cs: 'Černá', en: 'Black' },
    about: { cs: 'černá, žluté oči', en: 'black, yellow eyes' },
    body: [
      '.g.........g.',
      '.gpg.....gpg.',
      '.gpgggggggpg.',
      '.ggggggggggg.',
      '.gghkggghkgg.',
      '.ggekgpgekgg.',
      '.ggggggggggg.',
      '..ggggggggg..',
      '..ggggggggg..',
      '.ggggggggggg.',
      '.ggggggggggg.',
      '.ggggggggggg.',
    ],
    shut: ['.ggggggggggg.', '.ggddgpgddgg.'],
    palette: { ...BASE, g: '#3a3a46', d: '#8a8a9a', s: '#1f1f28', w: '#5a5a6a', b: '#e09a9a', p: '#a8706f', e: '#f0c83c' },
  },
  siamka: {
    english: 'siamese',
    name: { cs: 'Siamka', en: 'Siamese' },
    about: { cs: 'siamská, modré oči', en: 'Siamese, blue eyes' },
    body: [
      '.d.........d.',
      '.ddd.....ddd.',
      '.ddgggggggdd.',
      '.gggggdggggg.',
      '.gghkdddhkgg.',
      '.gdekdpdekdg.',
      '.ggdddkdddgg.',
      '..ggdddddgg..',
      '..ggggggggg..',
      '.ggggggggggg.',
      '.ggggggggggg.',
      '.dgggggggggd.',
    ],
    shut: ['.gggddddgggg.', '.gdkkdpdkkdg.'],
    palette: { ...BASE, g: '#eadbc3', d: '#6b4a3a', s: '#a08468', w: '#7d5847', b: '#e8b0a4', e: '#5fb4ea' },
  },
  trikolorka: {
    english: 'calico',
    name: { cs: 'Trikolorka', en: 'Calico' },
    about: { cs: 'bílo-zrzavo-černá', en: 'white, orange and black' },
    body: [
      '.o.........d.',
      '.opo.....dpd.',
      '.opogggggdpd.',
      '.ooooggddddd.',
      '.oohkggdhkdd.',
      '.ooekgpgekdd.',
      '.ogllgkgllgd.',
      '..gglllllgg..',
      '..ggggggggg..',
      '.oogggggggdd.',
      '.ooogggggddd.',
      '.oogggggggdd.',
    ],
    shut: ['.ooooggddddd.', '.ookkgpgkkdd.'],
    palette: { ...BASE, g: '#f2ece2', o: '#e08a3e', d: '#3b3638', l: '#ffffff', s: '#a89f94', w: '#ffffff', b: '#e58f8a', e: '#7fae4e' },
  },
  meowl: {
    name: 'Meowl',
    about: {
      cs: 'napůl kočka, napůl sova; po kliknutí mává křídly',
      en: 'half cat, half owl; flaps its wings when clicked',
    },
    palette: {
      g: '#a88b5e',
      d: '#54402a',
      o: '#b98a48',
      f: '#7d5c34',
      w: '#f3efe6',
      c: '#d8d0c1',
      p: '#d9978e',
      k: '#0f0d0c',
      h: '#f4f0e8',
      t: '#7b6b58',
      r: '#5a4c3d',
      y: '#c9a883',
    },
    frames: {
      idle: [sit(OWL.head), duck(OWL.head)],
      blink: [sit(closed), duck(closed)],
      happy: [sit(closed), duck(closed)],
      love: [
        [...OWL.head, ...OWL.wingsUp, OWL.branch],
        [...OWL.head, ...OWL.wingsDown, OWL.branch],
      ],
      sleep: [sit(closed), sit(closed)],
    },
  },
}
