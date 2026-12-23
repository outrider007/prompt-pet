import type { Cat, Species } from '../../types'

import { BIRDS } from './birds.ts'
import { BLOCKY_CATS, BLOCKY_DOGS } from './blocky.ts'
import { CATS } from './cats.ts'
import { DOGS } from './dogs.ts'
import { FISH } from './fish.ts'
import { OTHERS } from './others.ts'
import { TURTLES } from './turtles.ts'

// Imports carry `.ts` here, so skills/design-pet/scripts/preview.mjs can run
// these files in Node.

type Pets = Readonly<Record<string, Cat>>

const GROUPS: Readonly<Record<Species, Pets>> = {
  cat: { ...CATS, ...BLOCKY_CATS },
  dog: { ...DOGS, ...BLOCKY_DOGS },
  turtle: TURTLES,
  bird: BIRDS,
  fish: FISH,
  other: OTHERS,
}

export const SPECIES = Object.keys(GROUPS) as readonly Species[]

export const DEFAULT_PET = 'snowmei'

/** Every built-in pet, in the order `/pet model` walks through a species. */
export const PETS: Pets = Object.fromEntries(
  SPECIES.flatMap(species => Object.entries(GROUPS[species]).map(([id, pet]) => [id, { species, ...pet }])),
)
