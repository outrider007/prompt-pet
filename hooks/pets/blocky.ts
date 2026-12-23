import type { Cat, Rows } from '../../types'

import { both, duck, moods, move, put, same } from './art.ts'

// Pets made of cubes, own drawings.
const BASE = { k: '#17171c', h: '#ffffff', n: '#3a3338', r: '#c9343a' }
const DOG = { ...BASE, g: '#d8cfc2', a: '#e6dfd4', b: '#c4b8a8', f: '#9a6a42', l: '#f5ede0', t: '#e8788a' }
const CAT = { ...BASE, o: '#e39a48', a: '#eeb060', d: '#b86a28', w: '#fbeedb', p: '#e08a8a', e: '#6fc05a' }

const LEFT_EAR = put({ 0: '.__' })
const RIGHT_EAR = put({ 0: '...........__' })
const LEFT_LEG = put({ 11: '...__' })
const RIGHT_LEG = put({ 11: '.......__' })

const FACE_DOG: Rows = [
  '.gg........ff',
  '.gg........ff',
  '.ggaaaaggffff',
  '.ggaaaaggffff',
  '.gghkaagghkff',
  '.ggkkaaggkkff',
  '.bbggllllllff',
  '.bbggllllllff',
  '.ggllnnnnllgg',
  '.ggllnnnnllgg',
  '.bbllttllllbb',
  '.bbllttllllbb',
]

const FACE_CAT: Rows = [
  '.oo........oo',
  '.oo........oo',
  '.ooddooooddoo',
  '.ooddooooddoo',
  '.ooaaddddaaoo',
  '.ooaaddddaaoo',
  '.oohkaaoohkoo',
  '.ookeaaookeoo',
  '.ddwwppppwwdd',
  '.ddwwppppwwdd',
  '.oowwwwwwwwoo',
  '.oowwwwwwwwoo',
]

export const BLOCKY_DOGS: Readonly<Record<string, Cat>> = {
  kostkopes: {
    english: 'blocky-dog',
    aliases: ['kostickovy-pes'],
    name: { cs: 'Kostkopes', en: 'Blocky' },
    about: { cs: 'pes z kostek, flek přes oko', en: 'a dog made of cubes, patch over one eye' },
    palette: DOG,
    frames: moods(FACE_DOG, {
      shut: put({ 4: '...gg....gg' }),
      sway: put({ 11: '.....ll' }),
      work: [LEFT_EAR, RIGHT_EAR],
      // Licks its nose.
      love: [put({ 8: '.....tt', 9: '.....tt' }), put({ 10: '.....tttt', 11: '.....tttt' })],
      sleep: [put({ 10: '.....ll', 11: '.....ll' }), both(put({ 10: '.....ll' }), duck(11))],
    }),
  },
  kostkostene: {
    english: 'blocky-puppy',
    aliases: ['kostickove-stene'],
    name: { cs: 'Kostkoštěně', en: 'Blocky Pup' },
    about: { cs: 'celé štěně z kostek, s obojkem', en: 'a whole puppy made of cubes, with a collar' },
    palette: DOG,
    frames: moods(
      [
        '...gg..ff....',
        '...gg..ff....',
        '...gaagff....',
        '...gkagkf....',
        '...gglllf....',
        '...glnnlg....',
        '...gltllg....',
        '..rrrrrrrr...',
        '..ggggggff...',
        '...gggggf....',
        '...gg..gg....',
        '...ll..ll....',
      ],
      {
        shut: put({ 3: '....b..b' }),
        sway: duck(9),
        work: [LEFT_LEG, RIGHT_LEG],
        // Wags its tail.
        love: [
          put({ 6: '...........f', 7: '...........f', 8: '..........f' }),
          put({ 0: '...__..__', 7: '.....t', 8: '..........ff' }),
        ],
      },
    ),
  },
}

export const BLOCKY_CATS: Readonly<Record<string, Cat>> = {
  kostkokocka: {
    english: 'blocky-cat',
    aliases: ['kostickova-kocka'],
    name: { cs: 'Kostkokočka', en: 'Blocky' },
    about: { cs: 'kočka z kostek, po kliknutí mňoukne', en: 'a cat made of cubes; meows when clicked' },
    palette: CAT,
    frames: moods(FACE_CAT, {
      shut: put({ 6: '...oo....oo', 7: '...kk....kk' }),
      sway: duck(11),
      work: [LEFT_EAR, RIGHT_EAR],
      love: [put({ 10: '.....nnnn', 11: '.....rrrr' }), put({ 10: '.....nnnn' })],
    }),
  },
  kostkokote: {
    english: 'blocky-kitten',
    aliases: ['kostickove-kote'],
    name: { cs: 'Kostkokotě', en: 'Blocky Kit' },
    about: { cs: 'celé kotě z kostek, s pruhovaným ocasem', en: 'a whole kitten made of cubes, striped tail' },
    palette: CAT,
    frames: moods(
      [
        '............d',
        '...o....o...o',
        '...oooooo...d',
        '...doddod...o',
        '...okooko...d',
        '...owppwo..oo',
        '...owwwwo.oo.',
        '....rrrr..o..',
        '...oooooooo..',
        '...dowwod....',
        '...oo..oo....',
        '...ww..ww....',
      ],
      {
        shut: put({ 4: '....d..d' }),
        sway: put({ 0: '...........d_', 1: '...........o_' }),
        work: [LEFT_LEG, both(RIGHT_LEG, put({ 0: '...........d_', 1: '...........o_' }))],
        // Jumps for joy.
        love: [both(move(0, -1), put({ 3: '....d..d' })), both(same, put({ 0: '...........d_', 1: '...........o_' }))],
      },
    ),
  },
}
