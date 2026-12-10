import { describe, expect, it } from 'vitest'
import { formatTab } from './harmonica'
import { chooseTabs } from './tab'

const tabs = (midis: number[]) => chooseTabs(midis).map((p) => (p ? formatTab(p) : '?'))

describe('chooseTabs', () => {
  it("starts c'' on hole 5, not hole 4", () => {
    expect(tabs([72, 74])).toEqual(['5', '-5'])
  })

  it('plays the C major scale on holes 5 to 8', () => {
    expect(tabs([72, 74, 76, 77, 79, 81, 83, 84])).toEqual([
      '5',
      '-5',
      '6',
      '-6',
      '7',
      '-7',
      '-8',
      '8',
    ])
  })

  it('stays near the previous hole for repeated C', () => {
    // g' (hole 3) then c'' should use hole 4, not hole 5
    expect(tabs([67, 72])).toEqual(['3', '4'])
  })

  it('uses the slide only when needed', () => {
    expect(tabs([73, 78])).toEqual(['5<', '-6<'])
  })

  it('marks notes outside the range as undefined', () => {
    expect(chooseTabs([40])).toEqual([undefined])
  })
})
