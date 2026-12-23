#!/usr/bin/env node
// Checks a pet and draws every mood of it into a PNG. Needs Node 22.18 or newer
// (it reads the mod's own .ts files), and nothing installed.
//
//   node preview.mjs <pet.json | built-in id> [out.png]
//   node preview.mjs --dump <built-in id>      its JSON, a start for a new pet
//   node preview.mjs --all [out.png]           all built-in pets, two rows per species
import { readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { crc32, deflateSync } from 'node:zlib'

import { checkCat, HEIGHT, pixels, WIDTH } from '../../../hooks/compose.ts'
import { PETS, SPECIES } from '../../../hooks/pets/index.ts'

const SCALE = 12
const SMALL_SCALE = 8
const BACKGROUND = '#16161e'
const SHOTS = [
  ['idle', 0],
  ['idle', 1],
  ['blink', 0],
  ['love', 0],
  ['love', 1],
  ['sleep', 0],
]

const fail = message => {
  console.error(message)
  process.exit(1)
}

const load = what => {
  if (Object.hasOwn(PETS, what)) return PETS[what]
  let cat
  try {
    cat = JSON.parse(readFileSync(what, 'utf8'))
  } catch (error) {
    fail(`${what}: ${error.message}\nBuilt-in pets: ${Object.keys(PETS).join(', ')}`)
  }
  const problems = checkCat(cat)
  if (problems.length > 0) fail(problems.map(one => `✘ ${one}`).join('\n'))

  return cat
}

const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data])
  const length = Buffer.alloc(4)
  const sum = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  sum.writeUInt32BE(crc32(body))

  return Buffer.concat([length, body, sum])
}

const png = (grid, scale) => {
  const width = grid[0].length * scale
  const height = grid.length * scale
  const lines = grid.flatMap(row => {
    const line = [0, ...row.flatMap(color => Array(scale).fill([1, 3, 5].map(at => parseInt(color.slice(at, at + 2), 16))).flat())]

    return Array(scale).fill(Buffer.from(line))
  })
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header.set([8, 2, 0, 0, 0], 8)

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(Buffer.concat(lines))),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

/** One row per list of drawings, with a pixel of space around each. */
const sheet = rows => {
  const across = Math.max(...rows.map(row => row.length))
  const grid = Array.from({ length: rows.length * (HEIGHT + 2) }, () =>
    Array(across * (WIDTH + 2)).fill(BACKGROUND),
  )
  rows.forEach((row, down) =>
    row.forEach((drawing, right) =>
      drawing.forEach((line, y) =>
        line.forEach((color, x) => {
          if (color !== undefined) grid[down * (HEIGHT + 2) + 1 + y][right * (WIDTH + 2) + 1 + x] = color
        }),
      ),
    ),
  )

  return grid
}

const [first, second] = process.argv.slice(2)
if (first === undefined) fail('Usage: node preview.mjs <pet.json | built-in id> [out.png]')

if (first === '--dump') {
  if (!Object.hasOwn(PETS, second ?? '')) fail(`Built-in pets: ${Object.keys(PETS).join(', ')}`)
  // The built-in pet keeps its own names.
  const { english, aliases, ...cat } = PETS[second]
  console.log(JSON.stringify(cat, null, 2))
} else {
  const out = second ?? join(tmpdir(), 'prompt-pet-preview.png')
  const ofSpecies = species => Object.values(PETS).filter(pet => pet.species === species)
  const rows =
    first === '--all'
      ? SPECIES.flatMap(species => ['idle', 'love'].map(mood => ofSpecies(species).map(pet => pixels(pet, mood, 0))))
      : [SHOTS.map(([mood, frame]) => pixels(load(first), mood, frame))]
  writeFileSync(out, png(sheet(rows), first === '--all' ? SMALL_SCALE : SCALE))
  console.log(first === '--all' ? out : `✔ The pet is fine. Left to right: ${SHOTS.map(shot => shot.join(' ')).join(', ')}\n${out}`)
}
