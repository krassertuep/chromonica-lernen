/**
 * Learning progress: which lessons are done, which one is next, which are locked.
 * Pure functions without storage, so the rules are easy to test.
 *
 * Rule: a lesson is open once the lesson before it is done. The first lesson is always open.
 */

export type LessonStatus = 'done' | 'current' | 'open' | 'locked'

export function lessonStatus(
  order: string[],
  completed: ReadonlySet<string>,
  id: string,
): LessonStatus {
  const index = order.indexOf(id)
  if (index === -1) return 'locked'
  if (completed.has(id)) return 'done'
  if (id === currentLesson(order, completed)) return 'current'
  if (index === 0 || completed.has(order[index - 1])) return 'open'
  return 'locked'
}

export function isUnlocked(order: string[], completed: ReadonlySet<string>, id: string): boolean {
  return lessonStatus(order, completed, id) !== 'locked'
}

/** The first lesson that is not done yet, or undefined when everything is done. */
export function currentLesson(order: string[], completed: ReadonlySet<string>): string | undefined {
  return order.find((id) => !completed.has(id))
}

/** The lesson after the given one, if any. */
export function nextLesson(order: string[], id: string): string | undefined {
  const index = order.indexOf(id)
  return index === -1 ? undefined : order[index + 1]
}

/** Share of done lessons, 0..1. Ignores ids that are not (or no longer) in the plan. */
export function completionRatio(order: string[], completed: ReadonlySet<string>): number {
  if (order.length === 0) return 0
  return order.filter((id) => completed.has(id)).length / order.length
}
