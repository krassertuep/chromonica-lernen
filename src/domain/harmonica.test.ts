import { describe, expect, it } from 'vitest'
import { allTones, formatTab, midiAt, positionsFor, parseHoleRange, toneAt } from './harmonica'

describe('Chromonica 270 layout', () => {
  it('starts at middle C on hole 1 blow', () => {
    expect(toneAt({ hole: 1, breath: 'blow', slide: false }).germanName).toBe("c'")
  })

  it('has c and d on hole 5 (first lesson of most method books)', () => {
    expect(toneAt({ hole: 5, breath: 'blow', slide: false }).germanName).toBe("c''")
    expect(toneAt({ hole: 5, breath: 'draw', slide: false }).germanName).toBe("d''")
  })

  it('plays a full C major scale on holes 5 to 8', () => {
    const scale = [
      { hole: 5, breath: 'blow' },
      { hole: 5, breath: 'draw' },
      { hole: 6, breath: 'blow' },
      { hole: 6, breath: 'draw' },
      { hole: 7, breath: 'blow' },
      { hole: 7, breath: 'draw' },
      { hole: 8, breath: 'draw' },
      { hole: 8, breath: 'blow' },
    ] as const
    const names = scale.map((p) => toneAt({ ...p, slide: false }).germanName)
    expect(names).toEqual(["c''", "d''", "e''", "f''", "g''", "a''", "h''", "c'''"])
  })

  it('raises every note by a semitone with the slide', () => {
    for (const t of allTones().filter((t) => !t.slide)) {
      expect(midiAt({ ...t, slide: true })).toBe(t.midi + 1)
    }
  })

  it("covers 48 tones from c' up to cis''''", () => {
    const tones = allTones()
    expect(tones).toHaveLength(48)
    expect(Math.min(...tones.map((t) => t.midi))).toBe(60)
    expect(Math.max(...tones.map((t) => t.midi))).toBe(97)
  })

  it('rejects holes outside 1..12', () => {
    expect(() => midiAt({ hole: 0, breath: 'blow', slide: false })).toThrow(RangeError)
    expect(() => midiAt({ hole: 13, breath: 'blow', slide: false })).toThrow(RangeError)
  })
})

describe('positionsFor', () => {
  it('prefers the plain position and lists alternatives', () => {
    // c'' can be played as hole 4 blow or hole 5 blow, or hole 4 draw + slide (h' + 1).
    expect(positionsFor(72)).toEqual([
      { hole: 4, breath: 'blow', slide: false },
      { hole: 5, breath: 'blow', slide: false },
      { hole: 4, breath: 'draw', slide: true },
    ])
  })
  it('returns nothing outside the range', () => expect(positionsFor(40)).toEqual([]))
})

describe('formatTab', () => {
  it('marks draw notes with a minus and the slide with <', () => {
    expect(formatTab({ hole: 5, breath: 'blow', slide: false })).toBe('5')
    expect(formatTab({ hole: 5, breath: 'draw', slide: true })).toBe('-5<')
  })
})

describe('parseHoleRange', () => {
  it('reads single holes and ranges', () => {
    expect(parseHoleRange('5')).toEqual({ from: 5, to: 5 })
    expect(parseHoleRange(' 5-7 \n')).toEqual({ from: 5, to: 7 })
    expect(parseHoleRange('8-5')).toEqual({ from: 5, to: 8 })
  })

  it('clamps to the instrument and falls back to hole 5', () => {
    expect(parseHoleRange('0-20')).toEqual({ from: 1, to: 12 })
    expect(parseHoleRange('Kanal fünf')).toEqual({ from: 5, to: 5 })
  })
})
