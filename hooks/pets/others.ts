import type { Cat, Rows } from '../../types'

import { both, draw, duck, moods, move, put, same } from './art.ts'

const BASE = { k: '#17171c', h: '#ffffff', n: '#4d4450' }

const CURLED: Rows = [
  '.............',
  '....s.s.s....',
  '...dsdsdsd...',
  '..sdsdsdsds..',
  '.sdsdsdsdsds.',
  '.dsdsdsdsdsd.',
  '.sdsdsdsdsds.',
  '.dsdsooosdsd.',
  '.sdsokokosds.',
  '..sdsonosds..',
  '...dsdsdsd...',
  '....s.s.s....',
]
const CURLED_ASLEEP = put({ 8: '.....d.d' })(CURLED)

const LEFT_EAR_DOWN = put({ 0: '...__', 1: '...__', 2: '..www', 3: '.wiiw' })
const RIGHT_EAR_DOWN = put({ 0: '........__', 1: '........__', 2: '........www', 3: '........wiiw' })

const GILLS = put({
  1: 'r_........._r',
  2: '_r.........r_',
  3: 'rr.........rr',
  4: '_r.........r_',
  5: 'rr.........rr',
  6: '_r.........r_',
})

export const OTHERS: Readonly<Record<string, Cat>> = {
  kapybara: {
    english: 'capybara',
    aliases: ['kapibara'],
    name: { cs: 'Kapybara', en: 'Capybara' },
    about: { cs: 'v lázni, na hlavě mandarinka', en: 'in a hot bath, a mandarin on its head' },
    palette: { ...BASE, o: '#a9794b', d: '#80583a', m: '#f39a2e', l: '#6fae4a', a: '#3f86a8', w: '#8cc4d8' },
    frames: moods(
      [
        '......l......',
        '.....mmm.....',
        '..d..mmm..d..',
        '..ooooooooo..',
        '.ooooooooooo.',
        '.okkoooookko.',
        '.ooooooooooo.',
        '.ooodddddooo.',
        '.ooodndndooo.',
        '.ooodddddooo.',
        'waawwaaawwaaw',
        'aaaaaaaaaaaaa',
      ],
      {
        shut: put({ 5: '..dd.....dd' }),
        sway: put({ 10: 'awwaawwwaawwa' }),
        // Chews.
        work: [
          put({ 7: '...dddddo', 8: '...dndndo', 9: '...dddddo' }),
          put({ 7: '....oddddd', 8: '....odndnd', 9: '....oddddd', 10: 'awwaawwwaawwa' }),
        ],
        // The mandarin hops.
        love: [put({ 0: '.....mmm', 1: '.....mmm', 2: '.....___' }), put({ 10: 'awwaawwwaawwa' })],
      },
    ),
  },
  axolotl: {
    aliases: ['axik'],
    name: 'Axolotl',
    about: { cs: 'růžový; po kliknutí zamává žábrami', en: 'pink; waves its gills when clicked' },
    palette: { ...BASE, p: '#f5b8c6', r: '#dd5f86', l: '#fbdde3', m: '#b8607a' },
    frames: moods(
      [
        '.............',
        '.r.........r.',
        'rr.ppppppp.rr',
        '.rpppppppppr.',
        'rrppppppppprr',
        '.rpkpppppkpr.',
        'rrppppppppprr',
        '..ppmpppmpp..',
        '...ppmmmpp...',
        '....ppppp....',
        '...pplllpp...',
        '...p.lll.p...',
      ],
      {
        shut: put({ 5: '...mm...mm' }),
        sway: GILLS,
        work: [same, duck(9)],
        love: [both(GILLS, put({ 9: '.....mmm' })), put({ 9: '.....mmm' })],
      },
    ),
  },
  zaba: {
    english: 'frog',
    aliases: ['zabka'],
    name: { cs: 'Žába', en: 'Frog' },
    about: { cs: 'po kliknutí nafoukne hrdlo a zakváká', en: 'puffs up its throat and croaks when clicked' },
    palette: { ...BASE, g: '#6bb04a', d: '#4b8436', l: '#dfe8b4', m: '#3c6a2c' },
    frames: moods(
      [
        '.............',
        '..ggg...ggg..',
        '.ghkg...ghkg.',
        '.gkkg...gkkg.',
        '.ggggggggggg.',
        'ggggggggggggg',
        'gmgggggggggmg',
        'ggmmmmmmmmmgg',
        '.glllllllllg.',
        '..lllllllll..',
        '.gglllllllgg.',
        'ggg.gg.gg.ggg',
      ],
      {
        shut: put({ 2: '..gg.....gg', 3: '..mm.....mm' }),
        sway: duck(9),
        love: [
          put({ 8: '.lllllllllll.', 9: 'lllllllllllll', 10: 'lllllllllllll' }),
          put({ 8: '..mmmmmmmmm' }),
        ],
      },
    ),
  },
  krecek: {
    english: 'hamster',
    name: { cs: 'Křeček', en: 'Hamster' },
    about: { cs: 'po kliknutí si nacpe tváře semínkem', en: 'stuffs its cheeks with a seed when clicked' },
    palette: { ...BASE, o: '#dfa05a', w: '#fbf1e2', i: '#e6a5a0', p: '#eba6a2', m: '#a86a5c', s: '#8f6b3c' },
    frames: moods(
      [
        '.............',
        '..oo.....oo..',
        '.oioo...ooio.',
        '.ooooooooooo.',
        '.oohkooohkoo.',
        '.ookkoookkoo.',
        'owwwwwpwwwwwo',
        'wwwwwwmwwwwww',
        'wwwwwwwwwwwww',
        '.owwppwppwwo.',
        '.owwwwwwwwwo.',
        '..pp.....pp..',
      ],
      {
        shut: put({ 4: '...oo...oo' }),
        sway: duck(10),
        work: [same, put({ 8: '....pp.pp', 9: '....ww.ww' })],
        love: [
          put({ 8: '......s', 9: '....psssp', 10: '.....psp' }),
          put({ 5: 'w...........w', 6: 'w...........w', 8: '.....psp', 9: 'ww..wpspw..ww' }),
        ],
      },
    ),
  },
  kralik: {
    english: 'rabbit',
    aliases: ['bunny', 'kralicek'],
    name: { cs: 'Králík', en: 'Rabbit' },
    about: { cs: 'bílý; po kliknutí stříhá ušima', en: 'white; flicks its ears when clicked' },
    palette: { ...BASE, w: '#eeebe8', i: '#eab0b4', p: '#e08a96' },
    frames: moods(
      [
        '...ww...ww...',
        '...wi...iw...',
        '...wi...iw...',
        '...wi...iw...',
        '...wwwwwww...',
        '..wwwwwwwww..',
        '..whkwwwhkw..',
        '..wkkwpwkkw..',
        '..wwwwwwwww..',
        '...wwwwwww...',
        '..wwwwwwwww..',
        '..wwwwwwwww..',
      ],
      {
        shut: put({ 6: '...ww...ww' }),
        sway: duck(10),
        // Twitches its nose.
        work: [same, put({ 7: '......w', 8: '......p' })],
        love: [LEFT_EAR_DOWN, RIGHT_EAR_DOWN],
        sleep: [both(LEFT_EAR_DOWN, RIGHT_EAR_DOWN), both(LEFT_EAR_DOWN, RIGHT_EAR_DOWN, duck(10))],
      },
    ),
  },
  beranek: {
    english: 'lop',
    aliases: ['zakrsly-beranek', 'lop-rabbit'],
    name: { cs: 'Beránek', en: 'Lop' },
    about: { cs: 'králík s ušima dolů; po kliknutí s nimi mává', en: 'lop rabbit; flaps its ears when clicked' },
    palette: { ...BASE, o: '#b98455', d: '#8e5f3a', w: '#f3e6d3', p: '#d98a8a' },
    frames: moods(
      [
        '.............',
        '....ooooo....',
        '..ooooooooo..',
        '.ddooooooodd.',
        '.ddhkooohkdd.',
        '.ddkkoookkdd.',
        '.ddoowpwoodd.',
        '.ddowwwwwodd.',
        '.dd.wwwww.dd.',
        '...ooooooo...',
        '..ooowwwooo..',
        '..ooowwwooo..',
      ],
      {
        shut: put({ 4: '...oo...oo' }),
        sway: duck(10),
        work: [same, put({ 6: '......w', 7: '......p' })],
        love: [
          put({
            3: 'dd.........dd',
            4: 'ddd.......ddd',
            5: 'dd_......._dd',
            6: '.__.......__.',
            7: '.__.......__.',
            8: '.__.......__.',
          }),
          same,
        ],
      },
    ),
  },
  jezek: {
    english: 'hedgehog',
    aliases: ['jezecek'],
    name: { cs: 'Ježek', en: 'Hedgehog' },
    about: { cs: 'po kliknutí se stočí do klubíčka, spí taky tak', en: 'curls up when clicked, and to sleep' },
    palette: { ...BASE, s: '#a98a68', d: '#5e4a3a', o: '#e6c79c' },
    frames: moods(
      [
        '.............',
        '.............',
        '.....s.s.s...',
        '....sdsdsds..',
        '...sdsdsdsds.',
        '..odsdsdsdsds',
        '.ooosdsdsdsd.',
        '.okoodsdsdsds',
        'nooooosdsdsd.',
        '.ooooooooooo.',
        '...oo....oo..',
        '.............',
      ],
      {
        shut: put({ 7: '..d' }),
        // Sniffs.
        sway: put({ 7: 'n', 8: '_' }),
        work: [same, put({ 7: 'n', 8: '_', 10: '..._oo..._oo' })],
        love: [draw(CURLED), draw(CURLED_ASLEEP)],
        sleep: [draw(CURLED_ASLEEP), draw(CURLED_ASLEEP)],
      },
    ),
  },
}
