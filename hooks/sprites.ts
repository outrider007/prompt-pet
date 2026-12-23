import type { Cat, Look, Mood, Run } from '../types'

import { HEIGHT, pixels, WIDTH } from './compose'

/** The cell a cat takes, in terminal characters. */
export const SIZE = { width: WIDTH, height: HEIGHT / 2 }

// A small sign beside the ears, one per frame.
const EFFECTS: Partial<Record<Mood, readonly [Run, Run]>> = {
  happy: [{ text: '♪', color: '#f2c14e' }, { text: ' ' }],
  love: [{ text: '♥', color: '#f08ca0' }, { text: ' ' }],
  sleep: [{ text: 'z', color: '#9a8f86' }, { text: 'Z', color: '#9a8f86' }],
}
// Between the ears where that is free, else in a corner.
const EFFECT_SPOTS = [6, 12, 0]

// Two pixels, one above the other, share one character.
const half = (top: string | undefined, bottom: string | undefined): Run => {
  if (top !== undefined && bottom !== undefined) return { text: '▀', color: top, bg: bottom }
  if (top !== undefined) return { text: '▀', color: top }
  if (bottom !== undefined) return { text: '▄', color: bottom }

  return { text: ' ' }
}

export const draw = (cat: Cat, { mood, frame }: Look): Run[][] => {
  const grid = pixels(cat, mood, frame)
  const rows = Array.from({ length: SIZE.height }, (_, y) =>
    Array.from({ length: SIZE.width }, (_, x) => half(grid[y * 2]?.[x], grid[y * 2 + 1]?.[x])),
  )
  const effect = EFFECTS[mood]?.[frame]
  const [top] = rows
  const spot = EFFECT_SPOTS.find(x => top?.[x]?.text === ' ')
  if (effect !== undefined && top !== undefined && spot !== undefined) top[spot] = effect

  return rows
}
