import type { Cat, Rows } from '../../types'

// Turns one drawing into all moods, so a pet is drawn once and then only
// touched up. A step takes a drawing and gives a changed one.

export type Step = (rows: Rows) => Rows

const EMPTY = '.............'

/** Paints over rows: `.` keeps the pixel below, `_` clears it. */
export const put =
  (changes: Readonly<Record<number, string>>): Step =>
  rows =>
    rows.map((row, y) =>
      [...row]
        .map((px, x) => {
          const ink = changes[y]?.[x] ?? '.'

          return ink === '.' ? px : ink === '_' ? '.' : ink
        })
        .join(''),
    )

/** Moves the whole drawing; what leaves the picture is cut off. */
export const move =
  (dx: number, dy: number): Step =>
  rows =>
    rows.map((_, y) => [...EMPTY].map((_, x) => rows[y - dy]?.[x - dx] ?? '.').join(''))

/** Moves only the pixels between two corners. */
export const part =
  ([left, top, right, bottom]: readonly [number, number, number, number], dx: number, dy: number): Step =>
  rows => {
    const isIn = (x: number, y: number) => x >= left && x <= right && y >= top && y <= bottom

    return rows.map((row, y) =>
      [...row]
        .map((px, x) => {
          const moved = isIn(x - dx, y - dy) ? rows[y - dy]?.[x - dx] : undefined
          if (moved !== undefined && moved !== '.') return moved

          return isIn(x, y) ? '.' : px
        })
        .join(''),
    )
  }

/** Sinks by a pixel: one row goes and all above it comes down. */
export const duck =
  (row: number): Step =>
  rows => [EMPTY, ...rows.slice(0, row), ...rows.slice(row + 1)]

/** The drawing as in a mirror. */
export const mirror: Step = rows => rows.map(row => [...row].reverse().join(''))

export const both =
  (...steps: readonly Step[]): Step =>
  rows =>
    steps.reduce((drawing, step) => step(drawing), rows)

export const same: Step = rows => rows

type Moves = {
  /** Closes the eyes. Left out for a fish, which has no eyelids. */
  shut?: Step
  /** The small movement of the second drawing. */
  sway: Step
  work?: readonly [Step, Step]
  /** After a click. */
  love: readonly [Step, Step]
  /** On top of the closed eyes. */
  sleep?: readonly [Step, Step]
}

export const moods = (base: Rows, moves: Moves): NonNullable<Cat['frames']> => {
  const { shut = same, sway, love } = moves
  const closed = shut(base)
  const work = moves.work ?? [same, sway]
  const sleep = moves.sleep ?? [same, sway]

  return {
    idle: [base, sway(base)],
    blink: [closed, sway(closed)],
    work: [work[0](base), work[1](base)],
    happy: [work[0](closed), work[1](closed)],
    love: [love[0](base), love[1](base)],
    sleep: [sleep[0](closed), sleep[1](closed)],
  }
}

/** A drawing of its own, whatever was there before. */
export const draw =
  (rows: Rows): Step =>
  () =>
    rows
