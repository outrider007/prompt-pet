import type { Cat, Rows } from '../../types'

import { both, draw, moods, move, part, put, same } from './art.ts'

const BASE = { k: '#17171c', h: '#ffffff' }

// Pulled into the shell, only the eyes look out.
const HIDDEN: Rows = [
  '.............',
  '.............',
  '.............',
  '.............',
  '.............',
  '.....ddddd...',
  '....dyydyyd..',
  '...dyyydyyyd.',
  '...ddddddddd.',
  '.nhdyydyydyyd',
  '.nndyydyydyyd',
  '..lllllllllll',
]

const FLIPPERS_UP = put({ 8: '_gggggg___gg_', 9: 'ggggg______g_', 10: '_____________', 11: '_____________' })

const STRETCHED: Rows = [
  '.ggg.........',
  'ghkrr........',
  'ggggg........',
  '.ggg.........',
  '..gg..dddd...',
  '.gggdttdtdd..',
  '..gdttdtttdd.',
  '..gdddddddddd',
  '..gdttdttdttd',
  '..gyyyyyyyyy.',
  '..ggg....ggg.',
  '..gg.....gg..',
]

export const TURTLES: Readonly<Record<string, Cat>> = {
  suchozemska: {
    english: 'tortoise',
    aliases: ['suchozemska-zelva'],
    name: { cs: 'Suchozemka', en: 'Tortoise' },
    about: { cs: 'suchozemská; po kliknutí se schová do krunýře', en: 'hides in its shell when clicked' },
    palette: { ...BASE, g: '#9a9a5c', d: '#6b4a2b', y: '#d2a551', l: '#e0c88c', m: '#5f6038', n: '#3a2a1e' },
    frames: moods(
      [
        '.............',
        '.............',
        '.............',
        '.....ddddd...',
        '....dyydyyd..',
        '...dyyydyyyd.',
        '.ggddddddddd.',
        'gkgdyydyydyyd',
        'gggdyydyydyyd',
        '.ggllllllllll',
        '...ggg...ggg.',
        '...ggg...ggg.',
      ],
      {
        shut: put({ 7: '.m' }),
        sway: part([0, 6, 2, 9], 0, 1),
        work: [put({ 11: '...___' }), put({ 11: '.........___' })],
        love: [draw(HIDDEN), draw(put({ 9: '..n' })(HIDDEN))],
        sleep: [move(0, 2), move(0, 2)],
      },
    ),
  },
  morska: {
    english: 'sea-turtle',
    aliases: ['morska-zelva'],
    name: { cs: 'Mořská želva', en: 'Sea Turtle' },
    about: { cs: 'plave a mává ploutvemi', en: 'swims and flaps its flippers' },
    palette: { ...BASE, g: '#6fae9a', d: '#2f5f5a', t: '#4f9180', l: '#e6dfba', m: '#3f7468' },
    frames: moods(
      [
        '.............',
        '.............',
        '......ddddd..',
        '.ggg.dttdttd.',
        'gghkgdttdttdd',
        'ggkkgdddddddd',
        '.ggggdttdttd.',
        '....glllllllg',
        '...ggg....gg.',
        '..gggg.....gg',
        '.gggg........',
        '.ggg.........',
      ],
      {
        shut: put({ 4: '..gg', 5: '..mm' }),
        sway: FLIPPERS_UP,
        love: [both(FLIPPERS_UP, move(0, -2)), same],
        sleep: [both(FLIPPERS_UP, move(0, 2)), both(FLIPPERS_UP, move(0, 2))],
      },
    ),
  },
  vodni: {
    english: 'pond-turtle',
    aliases: ['vodni-zelva'],
    name: { cs: 'Vodní želva', en: 'Pond Turtle' },
    about: { cs: 'červený proužek; po kliknutí natáhne krk', en: 'red stripe; stretches its neck when clicked' },
    palette: { ...BASE, g: '#5f9a4c', d: '#37502f', t: '#6b7d3a', y: '#e8cf6a', r: '#d8483a', m: '#35592c' },
    frames: moods(
      [
        '.............',
        '.ggg.........',
        'ghkrr........',
        'ggggg.dddd...',
        '.gggdttdtdd..',
        '..gdttdtttdd.',
        '..gdddddddddd',
        '..gdttdttdttd',
        '..gyyyyyyyyy.',
        '...gg.....gg.',
        '..ggg....ggg.',
        '..gg.....gg..',
      ],
      {
        shut: put({ 2: '.mm' }),
        sway: part([0, 1, 4, 3], 0, 1),
        work: [put({ 11: '..__' }), put({ 11: '.........__' })],
        love: [draw(STRETCHED), same],
        sleep: [move(0, 2), move(0, 2)],
      },
    ),
  },
}
