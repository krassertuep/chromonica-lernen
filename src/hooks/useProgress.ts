import { useSyncExternalStore } from 'react'
import { getCompleted, resetProgress, setCompleted, subscribe } from '../services/progressStore'

/** Completed lessons plus actions; re-renders when progress changes (in any tab). */
export function useProgress() {
  const completed = useSyncExternalStore(subscribe, getCompleted)
  return { completed, setCompleted, resetProgress }
}
