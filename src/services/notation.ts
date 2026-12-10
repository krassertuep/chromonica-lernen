/**
 * Turns an exercise written in ABC notation into ABC with extra lyric lines
 * (German note names and/or harmonica tab) under the notes.
 *
 * We let abcjs parse the tune, work out the MIDI pitch of every note
 * (respecting key signature and accidentals within a bar), choose a harmonica
 * position for it and insert `w:` lines after each line of music.
 */

import abcjs from 'abcjs'
import { formatTab } from '../domain/harmonica'
import { germanName } from '../domain/notes'
import { chooseTabs } from '../domain/tab'

const SCALE = [0, 2, 4, 5, 7, 9, 11]
const ACCIDENTAL_OFFSET: Record<string, number> = {
  sharp: 1,
  flat: -1,
  natural: 0,
  dblsharp: 2,
  dblflat: -2,
}

interface ParsedPitch {
  pitch: number
  accidental?: string
}
interface ParsedElement {
  el_type: string
  rest?: unknown
  pitches?: ParsedPitch[]
  endChar: number
}
interface ParsedLine {
  staff?: { key?: { accidentals?: { acc: string; note: string }[] }; voices: ParsedElement[][] }[]
}

export interface AnnotatedNote {
  midi: number
  /** End position of the note in the original ABC source. */
  endChar: number
  line: number
}

/** abcjs pitch: 0 = C4 (middle C), 7 = C5, one step per staff position. */
function diatonicToMidi(pitch: number, offset: number): number {
  const octave = Math.floor(pitch / 7)
  const step = ((pitch % 7) + 7) % 7
  return 60 + 12 * octave + SCALE[step] + offset
}

const LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b']

/** All notes of the first voice with their MIDI pitches, in playing order. */
export function extractNotes(abc: string): AnnotatedNote[] {
  const tune = abcjs.parseOnly(abc)[0] as unknown as { lines: ParsedLine[] }
  const notes: AnnotatedNote[] = []
  tune.lines.forEach((line, lineIndex) => {
    const staff = line.staff?.[0]
    if (!staff) return
    const keyOffsets = new Map<string, number>()
    for (const k of staff.key?.accidentals ?? []) {
      keyOffsets.set(k.note.toLowerCase(), ACCIDENTAL_OFFSET[k.acc] ?? 0)
    }
    let barAccidentals = new Map<number, number>()
    for (const el of staff.voices[0] ?? []) {
      if (el.el_type === 'bar') {
        barAccidentals = new Map()
        continue
      }
      if (el.el_type !== 'note' || el.rest || !el.pitches?.length) continue
      const p = el.pitches[0]
      if (p.accidental) barAccidentals.set(p.pitch, ACCIDENTAL_OFFSET[p.accidental] ?? 0)
      const letter = LETTERS[((p.pitch % 7) + 7) % 7]
      const offset = barAccidentals.get(p.pitch) ?? keyOffsets.get(letter) ?? 0
      notes.push({ midi: diatonicToMidi(p.pitch, offset), endChar: el.endChar, line: lineIndex })
    }
  })
  return notes
}

/** Escape a word for an ABC `w:` line ("-" separates syllables there). */
const lyricWord = (s: string) => s.replace(/-/g, '\\-')

export interface AnnotateOptions {
  tabs: boolean
  names: boolean
}

export function annotateAbc(abc: string, { tabs, names }: AnnotateOptions): string {
  if (!tabs && !names) return abc
  const notes = extractNotes(abc)
  const positions = chooseTabs(notes.map((n) => n.midi))

  // Group notes per line of music; insert the w: lines after the source line holding its last note.
  const byLine = new Map<number, number[]>()
  notes.forEach((n, i) => byLine.set(n.line, [...(byLine.get(n.line) ?? []), i]))

  const inserts: { at: number; text: string }[] = []
  for (const indices of byLine.values()) {
    const lastEnd = notes[indices[indices.length - 1]].endChar
    const newline = abc.indexOf('\n', lastEnd)
    const at = newline === -1 ? abc.length : newline
    let text = ''
    if (names) text += '\nw: ' + indices.map((i) => lyricWord(germanName(notes[i].midi))).join(' ')
    if (tabs) {
      text +=
        '\nw: ' +
        indices
          .map((i) => {
            const pos = positions[i]
            return pos ? lyricWord(formatTab(pos)) : '*'
          })
          .join(' ')
    }
    inserts.push({ at, text })
  }
  let result = abc
  for (const { at, text } of inserts.sort((a, b) => b.at - a.at)) {
    result = result.slice(0, at) + text + result.slice(at)
  }
  return result
}
