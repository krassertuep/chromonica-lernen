import { describe, expect, it } from 'vitest'
import { annotateAbc, extractNotes } from './notation'

const tune = (body: string, key = 'C') => `X:1\nM:4/4\nL:1/4\nK:${key}\n${body}`

describe('extractNotes', () => {
  it('reads pitches in octave 5 (lower-case ABC letters)', () => {
    expect(extractNotes(tune('c d e f |]')).map((n) => n.midi)).toEqual([72, 74, 76, 77])
  })
  it('handles octave marks and rests', () => {
    expect(extractNotes(tune("C z c c' |]")).map((n) => n.midi)).toEqual([60, 72, 84])
  })
  it('applies key signature and accidentals that last until the bar line', () => {
    expect(extractNotes(tune('f =f f ^c | c f2 z |]', 'G')).map((n) => n.midi)).toEqual([
      78, 77, 77, 73, 72, 78,
    ])
  })
})

describe('annotateAbc', () => {
  it('adds a tab line with escaped draw marks', () => {
    expect(annotateAbc(tune('c d c d |]'), { tabs: true, names: false })).toContain(
      'w: 5 \\-5 5 \\-5',
    )
  })
  it('adds German note names before the tab line', () => {
    const out = annotateAbc(tune('c d |]'), { tabs: true, names: true })
    expect(out).toMatch(/w: c'' d''\nw: 5 \\-5/)
  })
  it('annotates every line of music separately', () => {
    const out = annotateAbc(tune('c d |\ne f |]'), { tabs: true, names: false })
    expect(out).toBe('X:1\nM:4/4\nL:1/4\nK:C\nc d |\nw: 5 \\-5\ne f |]\nw: 6 \\-6')
  })
  it('returns the input unchanged when nothing is requested', () => {
    expect(annotateAbc(tune('c |]'), { tabs: false, names: false })).toBe(tune('c |]'))
  })
})
