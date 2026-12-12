import abcjs, { type TuneObject } from 'abcjs'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Exercise } from '../content/exercises'
import {
  HARMONICA_PROGRAM,
  TONE_SECONDS,
  audioContext,
  playTone,
  soundFontUrl,
} from '../services/audio'
import { metronomePattern } from '../services/metronome'
import { annotateAbc, extractNotes, type AnnotatedNote } from '../services/notation'
import styles from './ExerciseCard.module.css'

/** Only one exercise plays at a time: starting one stops the other. */
let stopActive: (() => void) | null = null

/** CSS class for the note that is sounding right now (clicked or during playback). */
const PLAYING_CLASS = 'abc-playing'

export function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const scoreRef = useRef<HTMLDivElement>(null)
  const tuneRef = useRef<TuneObject | null>(null)
  const notesRef = useRef<AnnotatedNote[]>([])
  const stopRef = useRef<(() => void) | null>(null)
  const clearClickRef = useRef<(() => void) | null>(null)

  const [tempo, setTempo] = useState(exercise.tempo)
  const [metronome, setMetronome] = useState(false)
  const [muted, setMuted] = useState(false)
  const [showTabs, setShowTabs] = useState(true)
  const [showNames, setShowNames] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const annotated = useMemo(
    () => annotateAbc(exercise.abc, { tabs: showTabs, names: showNames }),
    [exercise.abc, showTabs, showNames],
  )

  // Draw the score whenever the annotated ABC changes.
  useEffect(() => {
    const target = scoreRef.current
    if (!target) return
    stopRef.current?.()
    clearClickRef.current?.()
    notesRef.current = extractNotes(annotated)
    const [tune] = abcjs.renderAbc(target, annotated, {
      add_classes: true,
      responsive: 'resize',
      // abcjs would paint a clicked note red and keep it that way; we use our own
      // highlight instead (same colour as during playback, gone when the tone ends).
      selectionColor: 'currentColor',
      clickListener: (abcElem) => {
        const note = notesRef.current.find((n) => n.endChar === abcElem.endChar)
        if (!note) return
        // Highlight once the tone actually starts (the first time it has to load).
        void playTone(note.midi)
          .then(() => highlightClicked(abcElem.abselem?.elemset ?? []))
          .catch(() => setError('Ton konnte nicht geladen werden.'))
      },
    })
    tuneRef.current = tune
  }, [annotated])

  // Stop playback when the card disappears (e.g. page change).
  useEffect(
    () => () => {
      stopRef.current?.()
      clearClickRef.current?.()
    },
    [],
  )

  /** Colour a clicked note for as long as its tone sounds. */
  function highlightClicked(elements: Element[]) {
    clearClickRef.current?.()
    elements.forEach((el) => el.classList.add(PLAYING_CLASS))
    const clear = () => {
      clearTimeout(timer)
      elements.forEach((el) => el.classList.remove(PLAYING_CLASS))
      if (clearClickRef.current === clear) clearClickRef.current = null
    }
    const timer = setTimeout(clear, TONE_SECONDS * 1000)
    clearClickRef.current = clear
  }

  async function play() {
    const tune = tuneRef.current
    if (!tune) return
    stopActive?.()
    clearClickRef.current?.()
    setError(null)
    setLoading(true)
    try {
      const ctx = audioContext()
      if (ctx.state === 'suspended') await ctx.resume()
      const beatsPerBar = tune.getMeterFraction().num
      const msPerBar = tune.millisecondsPerMeasure(tempo)
      const synth = new abcjs.synth.CreateSynth()
      await synth.init({
        visualObj: tune,
        audioContext: ctx,
        millisecondsPerMeasure: msPerBar,
        options: {
          soundFontUrl,
          program: HARMONICA_PROGRAM,
          qpm: tempo,
          // "Ton stumm": the melody is silent, only the metronome sounds.
          voicesOff: muted,
          ...(metronome ? { drum: metronomePattern(beatsPerBar), drumBars: 1, drumIntro: 1 } : {}),
        },
      })
      await synth.prime()

      const highlighted: Element[] = []
      const clearHighlight = () => {
        highlighted.forEach((el) => el.classList.remove(PLAYING_CLASS))
        highlighted.length = 0
      }
      let done = false
      let introTimer: ReturnType<typeof setTimeout> | undefined
      const finish = (stopAudio: boolean) => {
        if (done) return
        done = true
        clearTimeout(introTimer)
        timer.stop()
        if (stopAudio) synth.stop()
        clearHighlight()
        setPlaying(false)
        if (stopActive === stop) stopActive = null
        if (stopRef.current === stop) stopRef.current = null
      }
      const stop = () => finish(true)
      const timer = new abcjs.TimingCallbacks(tune, {
        qpm: tempo,
        eventCallback: (ev) => {
          clearHighlight()
          if (!ev) {
            finish(false)
            return
          }
          ev.elements?.forEach((group) =>
            group.forEach((el) => {
              el.classList.add(PLAYING_CLASS)
              highlighted.push(el)
            }),
          )
        },
      })

      synth.start()
      // With the metronome on, abcjs plays one bar of count-in before the music.
      if (metronome) introTimer = setTimeout(() => timer.start(), msPerBar)
      else timer.start()
      stopActive = stop
      stopRef.current = stop
      setPlaying(true)
    } catch {
      setError('Die Wiedergabe ist in diesem Browser gerade nicht möglich.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <article className={styles.card}>
      <h2>{exercise.title}</h2>
      <p>{exercise.description}</p>
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.play}
          onClick={() => (playing ? stopRef.current?.() : void play())}
          disabled={loading}
        >
          {loading ? 'Lädt …' : playing ? '■ Stopp' : '▶ Abspielen'}
        </button>
        <label className={styles.tempo}>
          Tempo <output>{tempo}</output>
          <input
            type="range"
            min={40}
            max={160}
            step={2}
            value={tempo}
            disabled={playing}
            onChange={(e) => setTempo(Number(e.target.value))}
            aria-label="Tempo in Viertelnoten pro Minute"
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={metronome}
            disabled={playing}
            onChange={(e) => setMetronome(e.target.checked)}
          />{' '}
          Metronom
        </label>
        <label title="Nur Metronom und mitlaufende Markierung, ohne Melodie">
          <input
            type="checkbox"
            checked={muted}
            disabled={playing}
            onChange={(e) => {
              setMuted(e.target.checked)
              // Without melody you need the beat, so switch the metronome on.
              if (e.target.checked) setMetronome(true)
            }}
          />{' '}
          Ton stumm
        </label>
        <label>
          <input
            type="checkbox"
            checked={showTabs}
            onChange={(e) => setShowTabs(e.target.checked)}
          />{' '}
          Griffschrift
        </label>
        <label>
          <input
            type="checkbox"
            checked={showNames}
            onChange={(e) => setShowNames(e.target.checked)}
          />{' '}
          Notennamen
        </label>
      </div>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
      <div ref={scoreRef} className={`score ${styles.score}`} />
      <p className={styles.hint}>
        Tipp: Klicke auf eine Note, um sie einzeln zu hören. Griffschrift: 5 = Kanal 5 blasen, -5 =
        ziehen, &lt; = Schieber drücken.
      </p>
    </article>
  )
}
