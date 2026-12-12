/**
 * Loads the lesson files (Markdown) at build time.
 *
 * Each file starts with a small front matter block:
 *   ---
 *   titel: Der erste Ton
 *   ziel: Du spielst einen klaren Einzelton auf Kanal 5.
 *   ---
 * Vite bundles the files as plain text; nothing is fetched at runtime.
 */

import { curriculum, type Module } from './curriculum'

export interface Lesson {
  id: string
  title: string
  goal: string
  /** Markdown body without the front matter. */
  body: string
  module: Module
  /** Position in the whole plan, starting at 1. */
  number: number
}

/** Parse "key: value" lines between two "---" lines at the top of a file. */
export function parseFrontmatter(source: string): { data: Record<string, string>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source)
  if (!match) return { data: {}, body: source }
  const data: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const colon = line.indexOf(':')
    if (colon > 0) data[line.slice(0, colon).trim()] = line.slice(colon + 1).trim()
  }
  return { data, body: source.slice(match[0].length) }
}

const files = import.meta.glob<string>('./lessons/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

/** Lesson ids that have a file, e.g. "der-erste-ton". */
export const lessonFileIds = Object.keys(files).map((path) =>
  path.replace(/^\.\/lessons\//, '').replace(/\.md$/, ''),
)

function buildLessons(): Lesson[] {
  const lessons: Lesson[] = []
  for (const module of curriculum) {
    for (const id of module.lessons) {
      const source = files[`./lessons/${id}.md`]
      if (source === undefined) throw new Error(`Lesson file missing: lessons/${id}.md`)
      const { data, body } = parseFrontmatter(source)
      lessons.push({
        id,
        title: data.titel ?? id,
        goal: data.ziel ?? '',
        body,
        module,
        number: lessons.length + 1,
      })
    }
  }
  return lessons
}

export const lessons: Lesson[] = buildLessons()

export function findLesson(id: string | undefined): Lesson | undefined {
  return lessons.find((l) => l.id === id)
}
