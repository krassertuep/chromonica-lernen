import { describe, expect, it } from 'vitest'
import { frequencyToNote, germanName, internationalName, midiToFrequency } from './notes'

describe('midiToFrequency', () => {
  it('maps A4 to 440 Hz', () => expect(midiToFrequency(69)).toBe(440))
  it('maps middle C to about 261.63 Hz', () => expect(midiToFrequency(60)).toBeCloseTo(261.63, 2))
  it('doubles per octave', () => expect(midiToFrequency(81)).toBeCloseTo(880, 6))
})

describe('frequencyToNote', () => {
  it('finds the exact note', () => expect(frequencyToNote(440)).toEqual({ midi: 69, cents: 0 }))
  it('reports a sharp note in positive cents', () => {
    const { midi, cents } = frequencyToNote(445)
    expect(midi).toBe(69)
    expect(cents).toBe(20)
  })
  it('reports a flat note in negative cents', () => {
    expect(frequencyToNote(midiToFrequency(60) * 2 ** (-30 / 1200))).toEqual({
      midi: 60,
      cents: -30,
    })
  })
  it('rejects non-positive input', () => {
    expect(() => frequencyToNote(0)).toThrow(RangeError)
    expect(() => frequencyToNote(Number.NaN)).toThrow(RangeError)
  })
})

describe('note names', () => {
  it('uses scientific notation internationally', () => {
    expect(internationalName(60)).toBe('C4')
    expect(internationalName(71)).toBe('B4')
    expect(internationalName(61)).toBe('C#4')
  })
  it('uses German Helmholtz notation with h for B', () => {
    expect(germanName(60)).toBe("c'")
    expect(germanName(71)).toBe("h'")
    expect(germanName(72)).toBe("c''")
    expect(germanName(66)).toBe("fis'")
    expect(germanName(48)).toBe('c')
    expect(germanName(36)).toBe('C')
    expect(germanName(24)).toBe('C,')
  })
})
