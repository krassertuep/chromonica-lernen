/**
 * Choosing where to play each note of a melody.
 *
 * Many notes can be played in more than one place (c'' is hole 4 blow AND hole 5 blow,
 * f'' is hole 6 draw OR hole 6 blow with slide). We pick, note by note:
 *   1. positions without slide before positions with slide,
 *   2. the hole closest to the previous note (less moving of the harmonica),
 *   3. on a tie, the higher hole.
 * The first note is compared with hole 5, where beginners start.
 */

import { positionsFor, type Position } from './harmonica'

export const HOME_HOLE = 5

export function chooseTabs(midis: readonly number[]): (Position | undefined)[] {
  let previousHole = HOME_HOLE
  return midis.map((midi) => {
    const candidates = positionsFor(midi)
    if (candidates.length === 0) return undefined
    const best = [...candidates].sort(
      (a, b) =>
        Number(a.slide) - Number(b.slide) ||
        Math.abs(a.hole - previousHole) - Math.abs(b.hole - previousHole) ||
        b.hole - a.hole,
    )[0]
    previousHole = best.hole
    return best
  })
}
