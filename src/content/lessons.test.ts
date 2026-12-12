import { describe, expect, it } from 'vitest'
import { chooseTabs } from '../domain/tab'
import { extractNotes } from '../services/notation'
import { curriculum, lessonOrder } from './curriculum'
import { parseExercise } from './exercise'
import { lessonFileIds, lessons, parseFrontmatter } from './lessons'

/** All fenced blocks of one language in a Markdown text. */
function blocks(markdown: string, language: string): string[] {
  const re = new RegExp('```' + language + '\\n([\\s\\S]*?)```', 'g')
  return [...markdown.matchAll(re)].map((m) => m[1])
}

/** Highest hole a module may use (module 1-2: hole 5, module 3: 7, module 4: 8). */
const MAX_HOLE: Record<number, number> = { 1: 5, 2: 5, 3: 7, 4: 8 }

describe('parseFrontmatter', () => {
  it('reads key: value pairs and returns the rest as body', () => {
    const { data, body } = parseFrontmatter('---\ntitel: A: B\nziel: C\n---\n\n## Text')
    expect(data).toEqual({ titel: 'A: B', ziel: 'C' })
    expect(body).toBe('\n## Text')
  })

  it('leaves files without front matter untouched', () => {
    expect(parseFrontmatter('## Text').body).toBe('## Text')
  })
})

describe('lesson content', () => {
  it('has exactly one file per lesson in the curriculum', () => {
    expect([...lessonFileIds].sort()).toEqual([...lessonOrder].sort())
    expect(new Set(lessonOrder).size).toBe(lessonOrder.length)
  })

  it('covers modules 1 to 4 with a title and a goal for every lesson', () => {
    expect(curriculum.map((m) => m.number)).toEqual([1, 2, 3, 4])
    for (const lesson of lessons) {
      expect(lesson.title, lesson.id).not.toBe(lesson.id)
      expect(lesson.goal, lesson.id).not.toBe('')
    }
  })

  it('gives every lesson at least one exercise with title and description', () => {
    for (const lesson of lessons) {
      const exercises = blocks(lesson.body, 'abc').map(parseExercise)
      expect(exercises.length, lesson.id).toBeGreaterThan(0)
      for (const ex of exercises) {
        expect(ex.title, lesson.id).not.toBe('Übung')
        expect(ex.description, `${lesson.id}: ${ex.title}`).not.toBe('')
      }
    }
  })

  it('only uses notes that are playable without slide on the holes of the module', () => {
    for (const lesson of lessons) {
      for (const source of blocks(lesson.body, 'abc')) {
        const ex = parseExercise(source)
        const notes = extractNotes(ex.abc)
        expect(notes.length, `${lesson.id}: ${ex.title}`).toBeGreaterThan(0)
        chooseTabs(notes.map((n) => n.midi)).forEach((pos, i) => {
          const where = `${lesson.id}: ${ex.title}, note ${i + 1}`
          expect(pos, where).toBeDefined()
          expect(pos!.slide, where).toBe(false)
          expect(pos!.hole, where).toBeGreaterThanOrEqual(5)
          expect(pos!.hole, where).toBeLessThanOrEqual(MAX_HOLE[lesson.module.number])
        })
      }
    }
  })
})
