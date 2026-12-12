import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  STORAGE_KEY,
  clearCache,
  getCompleted,
  parseStored,
  resetProgress,
  setCompleted,
  subscribe,
} from './progressStore'

beforeEach(() => {
  localStorage.clear()
  clearCache()
})

describe('progressStore', () => {
  it('saves completed lessons in localStorage', () => {
    setCompleted('der-erste-ton', true)
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual({
      version: 1,
      completed: ['der-erste-ton'],
    })
    clearCache()
    expect(getCompleted().has('der-erste-ton')).toBe(true)
  })

  it('can undo a lesson and reset everything', () => {
    setCompleted('a', true)
    setCompleted('b', true)
    setCompleted('a', false)
    expect([...getCompleted()]).toEqual(['b'])
    resetProgress()
    expect(getCompleted().size).toBe(0)
  })

  it('returns the same object until something changes', () => {
    const first = getCompleted()
    expect(getCompleted()).toBe(first)
    setCompleted('a', true)
    expect(getCompleted()).not.toBe(first)
  })

  it('notifies subscribers', () => {
    const listener = vi.fn()
    const unsubscribe = subscribe(listener)
    setCompleted('a', true)
    expect(listener).toHaveBeenCalledTimes(1)
    unsubscribe()
    setCompleted('b', true)
    expect(listener).toHaveBeenCalledTimes(1)
  })

  it.each([
    ['nothing stored', null],
    ['broken JSON', '{nope'],
    ['unknown version', '{"version":99,"completed":["a"]}'],
    ['wrong shape', '{"version":1,"completed":"a"}'],
    ['null', 'null'],
  ])('starts fresh on %s', (_, raw) => {
    expect(parseStored(raw).size).toBe(0)
  })

  it('ignores entries that are not strings', () => {
    expect([...parseStored('{"version":1,"completed":["a",3,null]}')]).toEqual(['a'])
  })
})
