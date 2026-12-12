import { describe, expect, it } from 'vitest'
import { DEFAULT_TEMPO, parseExercise } from './exercise'

describe('parseExercise', () => {
  it('moves title, tempo and description out of the ABC', () => {
    const ex = parseExercise(`T:Kanal 5
N:Erster Satz.
N:Zweiter Satz.
Q:1/4=66
M:4/4
L:1/4
K:C
c d c2 |]`)
    expect(ex.title).toBe('Kanal 5')
    expect(ex.description).toBe('Erster Satz. Zweiter Satz.')
    expect(ex.tempo).toBe(66)
    expect(ex.abc).toBe('X:1\nM:4/4\nL:1/4\nK:C\nc d c2 |]')
  })

  it('falls back to defaults', () => {
    const ex = parseExercise('X:3\nK:C\nc4 |]')
    expect(ex.title).toBe('Übung')
    expect(ex.tempo).toBe(DEFAULT_TEMPO)
    expect(ex.abc).toBe('X:3\nK:C\nc4 |]')
  })
})
