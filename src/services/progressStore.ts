/**
 * Saves learning progress in the browser's localStorage: no account, no server.
 *
 * Stored as JSON under one versioned key. If the data is missing, broken or from an
 * unknown version, we start fresh instead of crashing. A "version" field lets us
 * migrate the format later without losing anyone's progress.
 */

export const STORAGE_KEY = 'chromonica-lernen:progress'
const VERSION = 1

interface StoredProgress {
  version: number
  completed: string[]
}

type Listener = () => void
const listeners = new Set<Listener>()
let cache: ReadonlySet<string> | undefined

function storage(): Storage | undefined {
  try {
    return globalThis.localStorage
  } catch {
    // Access can throw, e.g. when the browser blocks storage for this site.
    return undefined
  }
}

export function parseStored(raw: string | null): ReadonlySet<string> {
  if (!raw) return new Set()
  try {
    const data = JSON.parse(raw) as Partial<StoredProgress>
    if (data?.version !== VERSION || !Array.isArray(data.completed)) return new Set()
    return new Set(data.completed.filter((id): id is string => typeof id === 'string'))
  } catch {
    return new Set()
  }
}

/** The completed lesson ids. Returns the same object until something changes (needed by React). */
export function getCompleted(): ReadonlySet<string> {
  cache ??= parseStored(storage()?.getItem(STORAGE_KEY) ?? null)
  return cache
}

function save(completed: ReadonlySet<string>) {
  cache = completed
  const data: StoredProgress = { version: VERSION, completed: [...completed] }
  try {
    storage()?.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // Storage full or blocked: progress then only lasts until the page is closed.
  }
  listeners.forEach((l) => l())
}

export function setCompleted(id: string, done: boolean) {
  const next = new Set(getCompleted())
  if (done) next.add(id)
  else next.delete(id)
  save(next)
}

export function resetProgress() {
  save(new Set())
}

/** Get notified on changes, also from other tabs of the same app. */
export function subscribe(listener: Listener): () => void {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return
    cache = undefined
    listener()
  }
  globalThis.addEventListener?.('storage', onStorage)
  return () => {
    listeners.delete(listener)
    globalThis.removeEventListener?.('storage', onStorage)
  }
}

/** Only for tests: forget the cached state. */
export function clearCache() {
  cache = undefined
}
