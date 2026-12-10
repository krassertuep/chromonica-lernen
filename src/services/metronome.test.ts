import { describe, expect, it } from 'vitest'
import { metronomePattern } from './metronome'

describe('metronomePattern', () => {
  it('accents the first beat in 4/4', () => {
    expect(metronomePattern(4)).toBe('dddd 76 77 77 77 110 70 70 70')
  })
  it('works for 3/4', () => {
    expect(metronomePattern(3)).toBe('ddd 76 77 77 110 70 70')
  })
})
