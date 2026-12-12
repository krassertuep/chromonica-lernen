import abcjs from 'abcjs'
import { useEffect, useMemo, useRef } from 'react'
import { TONE_SECONDS, playTone } from '../services/audio'
import { annotateAbc, extractNotes } from '../services/notation'

/**
 * A small notation example inside the theory text: no player controls,
 * but every note can be clicked to hear it.
 */
export function ScoreExample({ abc, names = false }: { abc: string; names?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const source = useMemo(() => {
    const full = /^X:/m.test(abc) ? abc : `X:1\n${abc}`
    return annotateAbc(full, { tabs: false, names })
  }, [abc, names])

  useEffect(() => {
    const target = ref.current
    if (!target) return
    const notes = extractNotes(source)
    let clear: (() => void) | undefined
    abcjs.renderAbc(target, source, {
      add_classes: true,
      // Short examples get a short staff instead of stretching over the whole width.
      staffwidth: Math.min(520, 110 + notes.length * 34),
      scale: 1.15,
      selectionColor: 'currentColor',
      clickListener: (abcElem) => {
        const note = notes.find((n) => n.endChar === abcElem.endChar)
        if (!note) return
        const elements = abcElem.abselem?.elemset ?? []
        void playTone(note.midi).then(() => {
          clear?.()
          elements.forEach((el) => el.classList.add('abc-playing'))
          const timer = setTimeout(() => clear?.(), TONE_SECONDS * 1000)
          clear = () => {
            clearTimeout(timer)
            elements.forEach((el) => el.classList.remove('abc-playing'))
          }
        })
      },
    })
    return () => clear?.()
  }, [source])

  return <div ref={ref} className="score score-example" />
}
