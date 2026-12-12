import { describe, expect, it } from 'vitest'
import { completionRatio, currentLesson, isUnlocked, lessonStatus, nextLesson } from './progress'

const order = ['a', 'b', 'c', 'd']

describe('progress rules', () => {
  it('opens only the first lesson at the start', () => {
    const none = new Set<string>()
    expect(order.map((id) => lessonStatus(order, none, id))).toEqual([
      'current',
      'locked',
      'locked',
      'locked',
    ])
  })

  it('unlocks the next lesson once one is done', () => {
    const done = new Set(['a'])
    expect(order.map((id) => lessonStatus(order, done, id))).toEqual([
      'done',
      'current',
      'locked',
      'locked',
    ])
  })

  it('keeps later done lessons and opens the one after them when an earlier one is undone', () => {
    const done = new Set(['b', 'c'])
    expect(order.map((id) => lessonStatus(order, done, id))).toEqual([
      'current',
      'done',
      'done',
      'open',
    ])
    expect(isUnlocked(order, done, 'd')).toBe(true)
  })

  it('treats unknown lessons as locked', () => {
    expect(lessonStatus(order, new Set(), 'x')).toBe('locked')
  })

  it('finds current and next lessons', () => {
    expect(currentLesson(order, new Set(['a', 'b']))).toBe('c')
    expect(currentLesson(order, new Set(order))).toBeUndefined()
    expect(nextLesson(order, 'c')).toBe('d')
    expect(nextLesson(order, 'd')).toBeUndefined()
  })

  it('computes the share of done lessons, ignoring unknown ids', () => {
    expect(completionRatio(order, new Set(['a', 'x']))).toBe(0.25)
    expect(completionRatio([], new Set())).toBe(0)
  })
})
