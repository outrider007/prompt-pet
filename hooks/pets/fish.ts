import type { Cat, Rows } from '../../types'

import { both, draw, mirror, moods, move, put, same } from './art.ts'
import type { Step } from './art.ts'

// A fish has no eyelids: it never blinks, and sleeps still at the bottom.
//   q bubbles
const BASE = { k: '#17171c', h: '#ffffff', n: '#4d4450', q: '#a9d8ee' }

const asleep = (step: Step): readonly [Step, Step] => [step, step]

const GOLD = { ...BASE, o: '#f08a2c', l: '#f9c46a', f: '#f7a94e' }
const GOLD_TAIL = put({
  2: '............_',
  3: '..........ff_',
  8: '..........ff_',
  9: '..........ff_',
  10: '...........__',
})

// The bowl; the water inside is 11 pixels wide and 6 tall.
const bowl = (water: Rows): Rows => [
  '...ggggggg...',
  '..g.......g..',
  '.gaaaaaaaaag.',
  ...water.map(row => `g${row}g`),
  '.gsssssssssg.',
  '..gsssssssg..',
  '...ggggggg...',
]
const STILL = 'aaaaaaaaaaa'
const LITTLE: Rows = ['aaaooaaafaa', 'aaooooaffaa', 'aokoooofaaa', 'aaooooaffaa', 'aaaooaaafaa']
const LITTLE_WAG: Rows = ['aaaooaafaaa', 'aaooooaffaa', 'aokoooofaaa', 'aaooooaffaa', 'aaaooaafaaa']

const CLOWN = { ...BASE, o: '#f07a28', w: '#f8f6f0', p: '#c77fb0' }
const CLOWNFISH: Rows = [
  '.............',
  '.....nnn.....',
  '...owooow....',
  '..oowooowo..n',
  '.ooowooowo.oo',
  'ohkowooowowoo',
  'okkowwoowowoo',
  'ooowwooowowoo',
  '.oowwooowo.oo',
  '..oowooow...n',
  '....nnonn....',
  '.............',
]
const CLOWN_TAIL = put({ 3: '............_', 4: '...........o_', 8: '...........o_', 9: '............_' })
// Rows of the sea anemone in front of the fish.
const anemone = put({
  7: 'p...........p',
  8: 'p_p...p...p_p',
  9: 'pp_p_ppp_p_pp',
  10: '_ppppppppppp_',
  11: '__ppppppppp__',
})
const inAnemone = (down: number, isSwaying = false): Rows =>
  both(
    isSwaying ? CLOWN_TAIL : same,
    move(0, down),
    anemone,
    isSwaying ? put({ 7: '_p........._' }) : same,
  )(CLOWNFISH)

const INFLATED: Rows = [
  '...s..s..s...',
  '.s..ddddd..s.',
  '..dydddddyd..',
  '.ddhkdddhkdd.',
  'sddkkdddkkdds',
  '.ddddmmmdddd.',
  '.dwwwwmwwwwd.',
  'swwwwwwwwwwws',
  '.wwwwwwwwwww.',
  '..wwwwwwwww..',
  '.s..wwwww..s.',
  '...s..s..s...',
]

// The fins folded along the body.
const FOLDED = put({
  0: '......____',
  1: '.....______',
  2: '.....fff__.__',
  3: '............_',
  8: '............_',
  9: '....fff___.__',
  10: '.....________',
  11: '......____',
})

const TEETH: Rows = [
  '......d......',
  '.....ddd.....',
  '...ddddddd...',
  '..ddddddddd..',
  '.dhkdddddhkd.',
  '.dkkdddddkkd.',
  '.ddwwwwwwwdd.',
  'ddwzmzmzmzwdd',
  'd.wwmmmmmww.d',
  '..wwwwwwwww..',
  '...wwwwwww...',
  '....wwwww....',
]
const SHARK_TAIL = put({ 2: '............_', 3: '...........d_', 7: '...........d_', 8: '............_' })

export const FISH: Readonly<Record<string, Cat>> = {
  'zlata-rybka': {
    english: 'goldfish',
    aliases: ['rybicka', 'zlatarybka'],
    name: { cs: 'Zlatá rybka', en: 'Goldfish' },
    about: { cs: 'po kliknutí pouští bubliny', en: 'blows bubbles when clicked' },
    palette: GOLD,
    frames: moods(
      [
        '.............',
        '.....ff......',
        '....ffff....f',
        '..oooooo..fff',
        '.oolooooo.ff.',
        'ohkooooooff..',
        'okkoooooof...',
        'oooloolooff..',
        '.llllooo..ff.',
        '..lllll...fff',
        '....ff.....ff',
        '.............',
      ],
      {
        sway: GOLD_TAIL,
        work: [same, both(GOLD_TAIL, move(0, -1))],
        love: [put({ 0: '..q', 3: 'q' }), both(GOLD_TAIL, put({ 1: '.q', 2: 'q', 0: '...q' }))],
        sleep: asleep(move(0, 1)),
      },
    ),
  },
  akvarium: {
    english: 'fishbowl',
    aliases: ['aquarium', 'bowl'],
    name: { cs: 'Akvárko', en: 'Fishbowl' },
    about: { cs: 'zlatá rybka v kouli; po kliknutí se otočí', en: 'a goldfish in a bowl; turns around when clicked' },
    palette: { ...GOLD, g: '#a9c9d6', a: '#24506e', s: '#c9a878' },
    frames: moods(bowl([STILL, ...LITTLE]), {
      sway: draw(bowl([...LITTLE_WAG, STILL])),
      work: [same, draw(bowl([STILL, ...LITTLE_WAG]))],
      love: [draw(bowl([...mirror(LITTLE), 'aaaaaaaaaqa'])), draw(bowl(['aqaaaaaaaaa', ...LITTLE]))],
      sleep: asleep(same),
    }),
  },
  klaun: {
    english: 'clownfish',
    name: { cs: 'Klaun', en: 'Clownfish' },
    about: { cs: 'pruhovaný; po kliknutí pouští bubliny', en: 'striped; blows bubbles when clicked' },
    palette: CLOWN,
    frames: moods(CLOWNFISH, {
      sway: both(CLOWN_TAIL, move(0, 1)),
      work: [same, CLOWN_TAIL],
      love: [put({ 1: '..q', 3: 'q' }), both(CLOWN_TAIL, put({ 0: '..q', 2: 'q' }))],
      sleep: asleep(move(0, 1)),
    }),
  },
  sasanka: {
    english: 'anemone',
    aliases: ['klaun-v-sasance'],
    name: { cs: 'Klaun', en: 'Clownfish' },
    about: { cs: 'klaun v sasance; po kliknutí se v ní schová', en: 'clownfish in its anemone; hides there when clicked' },
    palette: CLOWN,
    frames: moods(inAnemone(-1), {
      sway: draw(inAnemone(-1, true)),
      love: [draw(inAnemone(4)), draw(inAnemone(-1))],
      sleep: asleep(draw(inAnemone(2))),
    }),
  },
  ctverzubec: {
    english: 'puffer',
    aliases: ['pufferfish', 'fugu'],
    name: { cs: 'Čtverzubec', en: 'Puffer' },
    about: { cs: 'po kliknutí se nafoukne a vystrčí bodliny', en: 'puffs up and shows its spikes when clicked' },
    palette: { ...BASE, d: '#b9a04e', y: '#7d6a30', w: '#f3efdf', f: '#d9c06a', m: '#8c4f45', s: '#d8c98c' },
    frames: moods(
      [
        '.............',
        '.............',
        '.............',
        '....ddddd....',
        '..ddyddydd...',
        '.dhkddyddd.dd',
        '.dkkdyddyddd.',
        'mwwdddfddd.dd',
        '.wwwwffwww...',
        '..wwwwwww....',
        '.............',
        '.............',
      ],
      {
        sway: both(put({ 5: '............_', 7: '......ff...._', 8: '.....ww' }), move(0, 1)),
        work: [same, put({ 5: '............_', 7: '......ff...._', 8: '.....ww' })],
        love: [draw(INFLATED), draw(put({ 1: '._........._', 4: '_..........._', 7: '_..........._', 10: '._........._' })(INFLATED))],
        sleep: asleep(move(0, 2)),
      },
    ),
  },
  bojovnice: {
    english: 'betta',
    aliases: ['fighting-fish'],
    name: { cs: 'Bojovnice', en: 'Betta' },
    about: { cs: 'modrá s červenou; po kliknutí roztáhne ploutve', en: 'blue and red; flares its fins when clicked' },
    palette: { ...BASE, b: '#2f6fc4', f: '#d0383f', l: '#f28a6a' },
    frames: moods(
      [
        '......ffff...',
        '.....ffffff..',
        '....fffff.fff',
        '..bbbbff.ffff',
        '.bbbbbbbffffl',
        'bhkbbbbbfffll',
        'bkkbbbbbffffl',
        '.bbbbbbffffll',
        '..bfbfff.ffff',
        '....ffffff.ff',
        '.....ffffl.f.',
        '......ffl....',
      ],
      {
        sway: put({
          0: '......_fff',
          2: '............_',
          3: '............l',
          4: '...........l_',
          6: '...........l_',
          8: '............l',
          9: '............_',
          11: '......_ffl',
        }),
        love: [FOLDED, same],
        sleep: asleep(both(FOLDED, move(0, 2))),
      },
    ),
  },
  zralok: {
    english: 'shark',
    name: { cs: 'Žralok', en: 'Shark' },
    about: { cs: 'po kliknutí se otočí a vycení zuby', en: 'turns to you and shows its teeth when clicked' },
    palette: { ...BASE, d: '#6f8aa3', g: '#4d6579', w: '#e9eef2', m: '#7a3038', z: '#ffffff' },
    frames: moods(
      [
        '.............',
        '......d......',
        '......dd....d',
        '......ddd..dd',
        '..dddddddd.dd',
        '.dhkddgddddd.',
        'dddddgdddddd.',
        'nwwwwdddd..dd',
        '.wwwwwdd....d',
        '....ddd......',
        '....dd.......',
        '.............',
      ],
      {
        sway: both(SHARK_TAIL, move(0, 1)),
        work: [same, SHARK_TAIL],
        love: [draw(TEETH), draw(put({ 7: '...wwwwwww', 8: '....zmzmz' })(TEETH))],
        sleep: asleep(move(0, 1)),
      },
    ),
  },
}
