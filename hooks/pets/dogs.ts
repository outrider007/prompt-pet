import type { Cat, Rows } from '../../types'

import { both, draw, duck, moods, move, put, same } from './art.ts'

// Black noses would vanish on a dark terminal where they touch the edge, so
// those are a lighter brown (n).
const BASE = { k: '#17171c', h: '#ffffff' }
const NOSE = '#5b4a50'

const HOWL: Rows = [
  '.nn..........',
  '.www.........',
  '..wwww.......',
  '.w.wwwwd.....',
  '.wwwwkwddd...',
  '..wwwwwwdddd.',
  '.....wwwddddd',
  '.....wwwddd.d',
  '.....wwwdddd.',
  '....wwwwdddd.',
  '....wwwwddddd',
  '....wwwwddddd',
]

const CORGI_BUTT: Rows = [
  '.............',
  '..o.......o..',
  '..oo.....oo..',
  '..ooooooooo..',
  '..ooooooooo..',
  '.ooooooooooo.',
  '.oooowwwoooo.',
  '.ooowwwwwooo.',
  '.owwwwdwwwwo.',
  '.wwwwwdwwwww.',
  '..wwwwdwwww..',
  '..ww.....ww..',
]

export const DOGS: Readonly<Record<string, Cat>> = {
  barzoj: {
    english: 'borzoi',
    aliases: ['chrt'],
    name: { cs: 'Barzoj', en: 'Borzoi' },
    about: { cs: 'ruský chrt s dlouhým čumákem', en: 'the hound with the long nose' },
    palette: { ...BASE, w: '#f4efe6', s: '#c9c0b2', o: '#c98f55', d: '#99673a', n: NOSE, p: '#e8788a' },
    frames: moods(
      [
        '.............',
        '.......ooo...',
        '......ooooo..',
        '.....wokoodd.',
        '...wwwooooddd',
        '.nwwwwwoooodd',
        '.nswwwwoooo..',
        '....ssswwoo..',
        '.......wwwo..',
        '.......wwwww.',
        '......wwwwww.',
        '......wwwwwww',
      ],
      {
        shut: put({ 3: '......dd' }),
        sway: duck(9),
        love: [put({ 7: '..pp' }), put({ 7: '..pp', 8: '..pp', 3: '...........__' })],
      },
    ),
  },
  shiba: {
    aliases: ['doge', 'shiba-inu', 'siba'],
    name: 'Shiba',
    about: { cs: 'shiba inu, kouká bokem jako Doge', en: 'shiba inu with the Doge side-eye' },
    palette: { ...BASE, o: '#dc9548', w: '#fbeeda', i: '#8f5a35', m: '#8a5a45', p: '#e8788a' },
    frames: moods(
      [
        '...o......o..',
        '..ooo....ooo.',
        '..oiooooooio.',
        '.oooooooooooo',
        '.oowwooowwooo',
        '.oohkooohkooo',
        '.owwwwwwwwooo',
        '.wwkkkwwwwwoo',
        '.wwwkwwwwwwoo',
        '..wmmmwwwwooo',
        '...wwwwwwoooo',
        '..wwwwwwooooo',
      ],
      {
        shut: put({ 5: '...ii...ii' }),
        sway: duck(10),
        love: [put({ 10: '....pp' }), put({ 5: '...kh...kh', 10: '....pp', 11: '....pp' })],
      },
    ),
  },
  husky: {
    aliases: ['haski'],
    name: 'Husky',
    about: { cs: 'šedý, modré oči; po kliknutí vyje', en: 'grey, blue eyes; howls when clicked' },
    palette: { ...BASE, d: '#4d525e', w: '#f2f3f5', i: '#a08a8c', e: '#4fb0ee', n: NOSE },
    frames: moods(
      [
        '..d.......d..',
        '.ddd.....ddd.',
        '.didd...ddid.',
        '.ddddddddddd.',
        '.ddwwdddwwdd.',
        '.dwekwdwekwd.',
        '.dwwwwdwwwwd.',
        '.dwwwkkkwwwd.',
        '..wwwwkwwww..',
        '.ddwwwwwwwdd.',
        '.dddwwwwwddd.',
        '.dddwwwwwddd.',
      ],
      {
        shut: put({ 5: '...kk...kk' }),
        sway: duck(10),
        love: [draw(HOWL), draw(put({ 3: '..w' })(HOWL))],
      },
    ),
  },
  jezevcik: {
    english: 'dachshund',
    aliases: ['wiener', 'parek'],
    name: { cs: 'Jezevčík', en: 'Dachshund' },
    about: { cs: 'dlouhý; při práci běhá', en: 'long; runs along while Claude works' },
    palette: { ...BASE, o: '#a4582c', d: '#6d3619', l: '#c67c45', n: NOSE, p: '#e8788a' },
    frames: moods(
      [
        '.............',
        '.............',
        '.............',
        '.............',
        '..ooo........',
        '.okodd......o',
        'nooodd.....o.',
        '.ooodooooooo.',
        '...oooooooooo',
        '...oooooooooo',
        '...lllooooooo',
        '...l.l....l.l',
      ],
      {
        shut: put({ 5: '..d' }),
        sway: put({ 5: '...........o_' }),
        work: [same, put({ 5: '...........o_', 11: '..._l_l..l_l_' })],
        love: [both(move(0, -2), put({ 5: 'p' })), put({ 5: '...........o_', 7: 'p', 8: 'p' })],
        // Lies down on its belly.
        sleep: [both(put({ 11: '_____________' }), move(0, 1)), both(put({ 11: '_____________' }), move(0, 1), put({ 7: '......oooo' }))],
      },
    ),
  },
  corgi: {
    aliases: ['korgi'],
    name: 'Corgi',
    about: { cs: 's jazykem; po kliknutí se otočí a vrtí zadkem', en: 'tongue out; turns and wiggles when clicked' },
    palette: { ...BASE, o: '#dd8c40', w: '#fdf6ea', i: '#e3aa92', p: '#e8788a', d: '#e4d6c2' },
    frames: moods(
      [
        '.o.........o.',
        '.ooo.....ooo.',
        '.oioo...ooio.',
        '.oiooowoooio.',
        '..oooowoooo..',
        '..ohkowohko..',
        '..okkowokko..',
        '..oowkkkwoo..',
        '...wwwkwww...',
        '...wwwpwww...',
        '..owwwpwwwo..',
        '..owwwwwwwo..',
      ],
      {
        shut: put({ 5: '...oo...oo' }),
        sway: put({ 10: '......w' }),
        work: [duck(11), put({ 10: '......w' })],
        love: [draw(move(-1, 0)(CORGI_BUTT)), draw(move(1, 0)(CORGI_BUTT))],
        sleep: [put({ 9: '......w', 10: '......w' }), both(put({ 9: '......w', 10: '......w' }), duck(11))],
      },
    ),
  },
  mops: {
    english: 'pug',
    aliases: ['mopslik'],
    name: { cs: 'Mops', en: 'Pug' },
    about: { cs: 'vrásčitý, po kliknutí vyplázne jazyk', en: 'wrinkly; sticks its tongue out when clicked' },
    palette: { g: '#d9b98c', d: '#3b3230', k: '#0f0d0c', h: '#ffffff', p: '#e08a96' },
    frames: moods(
      [
        '.............',
        '..ggggggggg..',
        '.ddgggdgggdd.',
        '.ddggdgdggdd.',
        '.ddgggggggdd.',
        '.dghkggghkgd.',
        '.ggkkdddkkgg.',
        '.gdddkkkdddg.',
        '.gddddkddddg.',
        '..gdddpdddg..',
        '..ggggggggg..',
        '.ggggggggggg.',
      ],
      {
        shut: put({ 5: '...gg...gg' }),
        sway: duck(10),
        love: [put({ 9: '.....ppp' }), put({ 9: '.....ppp', 10: '.....ppp', 11: '......p' })],
      },
    ),
  },
}
