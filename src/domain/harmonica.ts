/**
 * Model of a 12-hole chromatic harmonica in C (e.g. Hohner Chromonica 270).
 *
 * Every group of 4 holes repeats the same pattern, one octave higher each time:
 *   blow: C  E  G  C
 *   draw: D  F  A  B (German: h)
 * Pressing the slide raises the note by one semitone.
 */

import { germanName, internationalName, midiToFrequency } from './notes'

export type Breath = 'blow' | 'draw'

export interface Position {
  /** Hole number, 1..12 (German: Kanal). */
  hole: number
  breath: Breath
  slide: boolean
}

export interface Tone extends Position {
  midi: number
  frequency: number
  germanName: string
  internationalName: string
}

export const HOLE_COUNT = 12
/** Lowest blow note of hole 1: middle C (C4, c'). */
const BASE_MIDI = 60

const BLOW_OFFSETS = [0, 4, 7, 12] as const
const DRAW_OFFSETS = [2, 5, 9, 11] as const

export function isValidHole(hole: number): boolean {
  return Number.isInteger(hole) && hole >= 1 && hole <= HOLE_COUNT
}

export function midiAt({ hole, breath, slide }: Position): number {
  if (!isValidHole(hole)) throw new RangeError(`Hole must be 1..${HOLE_COUNT}, got ${hole}`)
  const octave = Math.floor((hole - 1) / 4)
  const index = (hole - 1) % 4
  const offsets = breath === 'blow' ? BLOW_OFFSETS : DRAW_OFFSETS
  return BASE_MIDI + 12 * octave + offsets[index] + (slide ? 1 : 0)
}

export function toneAt(position: Position): Tone {
  const midi = midiAt(position)
  return {
    ...position,
    midi,
    frequency: midiToFrequency(midi),
    germanName: germanName(midi),
    internationalName: internationalName(midi),
  }
}

/** All 48 tones of the instrument (12 holes x blow/draw x slide in/out). */
export function allTones(): Tone[] {
  const tones: Tone[] = []
  for (let hole = 1; hole <= HOLE_COUNT; hole++) {
    for (const breath of ['blow', 'draw'] as const) {
      for (const slide of [false, true]) tones.push(toneAt({ hole, breath, slide }))
    }
  }
  return tones
}

/**
 * Every way to play a given MIDI note, sorted so that the most common
 * choice comes first (no slide before slide, lower hole first).
 * Returns an empty array if the note is out of range.
 */
export function positionsFor(midi: number): Position[] {
  return allTones()
    .filter((t) => t.midi === midi)
    .sort((a, b) => Number(a.slide) - Number(b.slide) || a.hole - b.hole)
    .map(({ hole, breath, slide }) => ({ hole, breath, slide }))
}

/** Short tab notation used under the staff, e.g. "5", "-5", "5<" (slide), "-5<". */
export function formatTab({ hole, breath, slide }: Position): string {
  return `${breath === 'draw' ? '-' : ''}${hole}${slide ? '<' : ''}`
}

/** Parse "5" or "5-7" into a hole range; falls back to hole 5. */
export function parseHoleRange(text: string): { from: number; to: number } {
  const match = /^\s*(\d+)\s*(?:-\s*(\d+))?\s*$/.exec(text)
  if (!match) return { from: 5, to: 5 }
  const clamp = (n: number) => Math.min(HOLE_COUNT, Math.max(1, n))
  const a = clamp(Number(match[1]))
  const b = clamp(Number(match[2] ?? match[1]))
  return { from: Math.min(a, b), to: Math.max(a, b) }
}
