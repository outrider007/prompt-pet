import type { Cat, Rows } from '../../types'

import { both, draw, duck, moods, move, put, same } from './art.ts'

const BASE = { k: '#17171c', h: '#ffffff', n: '#4d4450', t: '#7b6b58' }
const BRANCH = 'ttttnttnttttt'

const MACAW: Rows = [
  '.....rrrr....',
  '....rrrrrr...',
  '..uuwwkrrrr..',
  '.uuuwwwrrrr..',
  '.uunnwrrrrr..',
  '.u..cccrrrr..',
  '....cccyyrrr.',
  '....cccbyyrr.',
  '....cccbbyyr.',
  '.....ccbbbyr.',
  BRANCH,
  '..........rbb',
]
const MACAW_FACE: Rows = ['....rrrrr....', '...rrrrrrr...', '...rwkrkwr...', '...rwuuuwr...']
const MACAW_TAIL: Rows = [BRANCH, '.....rbr.....']
const macaw = moods(MACAW, {
  shut: put({ 2: '.....nn' }),
  sway: duck(8),
  // Spreads its wings.
  love: [
    draw([
      ...MACAW_FACE,
      'b...rrnrr...b',
      'bbyrrcccrrybb',
      'bbyycccccyybb',
      '.bbycccccybb.',
      '..b.ccccc.b..',
      '....ccccc....',
      ...MACAW_TAIL,
    ]),
    draw([
      ...MACAW_FACE,
      '....rrnrr....',
      '...rrcccrr...',
      '..yycccccyy..',
      '.byycccccyyb.',
      'bbbycccccybbb',
      'bb..ccccc..bb',
      ...MACAW_TAIL,
    ]),
  ],
})
const RED = { ...BASE, r: '#d63a34', c: '#d63a34', w: '#f6ede2', u: '#e9d9b8', y: '#f2b632', b: '#2b6fc2' }

export const BIRDS: Readonly<Record<string, Cat>> = {
  ara: {
    english: 'macaw',
    aliases: ['ara-cerveny', 'red-macaw'],
    name: { cs: 'Ara', en: 'Macaw' },
    about: { cs: 'červený papoušek; po kliknutí roztáhne křídla', en: 'red parrot; spreads its wings when clicked' },
    palette: RED,
    frames: macaw,
  },
  'ara-modry': {
    english: 'blue-macaw',
    name: { cs: 'Modrý ara', en: 'Blue Macaw' },
    about: { cs: 'modrožlutý papoušek, taky umí křídla', en: 'blue and yellow parrot, spreads its wings too' },
    palette: { ...RED, r: '#2f86cf', c: '#f0b030', y: '#5bb0e8', b: '#1f5a9e' },
    frames: macaw,
  },
  andulka: {
    english: 'budgie',
    aliases: ['budgerigar', 'parakeet'],
    name: { cs: 'Andulka', en: 'Budgie' },
    about: { cs: 'modrá; po kliknutí třepetá křídly', en: 'blue; flutters its wings when clicked' },
    palette: { ...BASE, y: '#f4f4f1', d: '#4c5260', g: '#5aa9e0', c: '#4f8fd6', o: '#e0a23c', p: '#6b5fc0', b: '#2a5f9e' },
    frames: moods(
      [
        '....yyyyy....',
        '...yyyyyyy...',
        '..dyyyyyyyd..',
        '..dykycykyd..',
        '..dyyyoyyyd..',
        '..dypyyypyd..',
        '..dgggggggd..',
        '.ddgggggggdd.',
        '.ddgggggggdd.',
        '..dgggggggd..',
        BRANCH,
        '.....bbb.....',
      ],
      {
        shut: put({ 3: '...nn...nn' }),
        sway: duck(8),
        love: [
          put({
            2: 'd...........d',
            3: 'dd.........dd',
            4: 'dd.........dd',
            5: '.dd.......dd.',
            6: '.dd.......dd.',
            7: '._........._.',
            8: '._........._.',
          }),
          put({ 7: 'd...........d', 8: 'dd.........dd', 9: 'dd.........dd' }),
        ],
      },
    ),
  },
  korela: {
    english: 'cockatiel',
    name: { cs: 'Korela', en: 'Cockatiel' },
    about: { cs: 'oranžové tváře; po kliknutí zvedne chocholku', en: 'orange cheeks; raises its crest when clicked' },
    palette: { ...BASE, y: '#f5df72', o: '#ee8a3c', g: '#8d929c', w: '#f2f2ee' },
    frames: moods(
      [
        '........y....',
        '......yyy....',
        '....yyyy.....',
        '...ykyyyg....',
        '..nyyooyg....',
        '...yyoogg....',
        '....ggggggg..',
        '....gggwwgg..',
        '....ggggwwgg.',
        '.....gggggwg.',
        BRANCH,
        '..........gg.',
      ],
      {
        shut: put({ 3: '...nn' }),
        sway: duck(8),
        love: [put({ 0: '....y.y._', 1: '....yyyy_' }), same],
      },
    ),
  },
  tucnak: {
    english: 'penguin',
    name: { cs: 'Tučňák', en: 'Penguin' },
    about: { cs: 'při práci přešlapuje, po kliknutí mává', en: 'waddles while Claude works, waves when clicked' },
    palette: { ...BASE, d: '#414a60', w: '#f5f6f8', o: '#f0a13a' },
    frames: moods(
      [
        '....ddddd....',
        '...ddddddd...',
        '..ddwwdwwdd..',
        '..dwhkwhkwd..',
        '..dwkkokkwd..',
        '..dwwooowwd..',
        '.dddwwwwwddd.',
        '.ddwwwwwwwdd.',
        'dd.wwwwwww.dd',
        'd..wwwwwww..d',
        '...dwwwwwd...',
        '..ooo...ooo..',
      ],
      {
        shut: put({ 3: '....ww.ww' }),
        sway: duck(9),
        work: [put({ 11: '..___' }), put({ 11: '........___' })],
        love: [
          put({
            4: 'd...........d',
            5: 'dd.........dd',
            7: '._........._.',
            8: '__.........__',
            9: '_..........._',
          }),
          same,
        ],
      },
    ),
  },
  tucnacek: {
    english: 'penguin-chick',
    aliases: ['mlade-tucnaka', 'chick'],
    name: { cs: 'Tučňáček', en: 'Chick' },
    about: { cs: 'chlupaté mládě; po kliknutí poskakuje', en: 'fluffy baby penguin; hops when clicked' },
    palette: { ...BASE, d: '#414a60', w: '#f5f6f8', g: '#aab1bd' },
    frames: moods(
      [
        '.............',
        '...ddddddd...',
        '..ddddddddd..',
        '..dwwwdwwwd..',
        '..dwkwdwkwd..',
        '..dwwwnwwwd..',
        '...gwwwwwg...',
        '..ggggggggg..',
        '.ggggggggggg.',
        '.ggggggggggg.',
        '..ggggggggg..',
        '...nn...nn...',
      ],
      {
        shut: put({ 4: '...nnn.nnn' }),
        sway: duck(9),
        work: [put({ 11: '...__' }), put({ 11: '........__' })],
        love: [both(put({ 7: 'g...........g', 8: 'g...........g' }), move(0, -1)), duck(9)],
      },
    ),
  },
}
