/**
 * Note math: MIDI numbers, frequencies and German note names.
 *
 * We use MIDI numbers as the single internal representation of a pitch
 * (60 = middle C = C4 = c' in German notation). Everything else is derived.
 */

export const A4_MIDI = 69
export const A4_FREQUENCY = 440

/** German pitch-class names. Note: German uses "h" for B and "b" for B-flat. */
const GERMAN_SHARP_NAMES = [
  'c',
  'cis',
  'd',
  'dis',
  'e',
  'f',
  'fis',
  'g',
  'gis',
  'a',
  'ais',
  'h',
] as const
const INTERNATIONAL_SHARP_NAMES = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
] as const

export function midiToFrequency(midi: number, a4 = A4_FREQUENCY): number {
  return a4 * 2 ** ((midi - A4_MIDI) / 12)
}

export interface DetectedNote {
  /** Nearest MIDI note. */
  midi: number
  /** Deviation from the nearest note in cents (-50 .. +50). */
  cents: number
}

export function frequencyToNote(frequency: number, a4 = A4_FREQUENCY): DetectedNote {
  if (!(frequency > 0)) throw new RangeError(`Frequency must be positive, got ${frequency}`)
  const exact = A4_MIDI + 12 * Math.log2(frequency / a4)
  const midi = Math.round(exact)
  const cents = Math.round((exact - midi) * 100)
  return { midi, cents }
}

const pitchClass = (midi: number) => ((midi % 12) + 12) % 12

/** Scientific pitch notation, e.g. 60 -> "C4". */
export function internationalName(midi: number): string {
  const octave = Math.floor(midi / 12) - 1
  return `${INTERNATIONAL_SHARP_NAMES[pitchClass(midi)]}${octave}`
}

/**
 * German (Helmholtz) notation as used in German method books:
 * C3 -> "c", C4 -> "c'", C5 -> "c''", C2 -> "C".
 */
export function germanName(midi: number): string {
  const name: string = GERMAN_SHARP_NAMES[pitchClass(midi)]
  const octave = Math.floor(midi / 12) - 1
  if (octave >= 3) return name + "'".repeat(octave - 3)
  const capital = name.charAt(0).toUpperCase() + name.slice(1)
  return capital + ','.repeat(2 - octave)
}
