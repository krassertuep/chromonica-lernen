import { HOLE_COUNT, formatTab, toneAt } from '../domain/harmonica'
import { playTone } from '../services/audio'
import styles from './HarmonicaDiagram.module.css'

const HOLE_W = 30
const PAD = 14
const BODY_W = PAD * 2 + HOLE_COUNT * HOLE_W
const SLIDE_W = 34

/**
 * Drawing of the Chromonica 270 seen from the front, with the holes of a lesson
 * highlighted, plus a small table of their tones to listen to.
 */
export function HarmonicaDiagram({ from, to }: { from: number; to: number }) {
  const holes = Array.from({ length: HOLE_COUNT }, (_, i) => i + 1)
  const active = holes.filter((h) => h >= from && h <= to)
  const label = from === to ? `Kanal ${from}` : `Kanäle ${from} bis ${to}`

  return (
    <figure className={styles.figure}>
      <svg
        viewBox={`0 0 ${BODY_W + SLIDE_W + 24} 92`}
        className={styles.svg}
        role="img"
        aria-label={`Mundharmonika von vorn, ${label} hervorgehoben, Schieber rechts`}
      >
        {holes.map((h) => (
          <text key={`n${h}`} x={PAD + (h - 0.5) * HOLE_W} y={16} className={styles.number}>
            {h}
          </text>
        ))}
        <rect x={0} y={24} width={BODY_W} height={52} rx={10} className={styles.body} />
        <rect x={6} y={36} width={BODY_W - 12} height={28} rx={4} className={styles.mouthpiece} />
        {holes.map((h) => (
          <rect
            key={h}
            x={PAD + (h - 1) * HOLE_W + 6}
            y={42}
            width={HOLE_W - 12}
            height={16}
            rx={3}
            className={h >= from && h <= to ? styles.holeActive : styles.hole}
          />
        ))}
        <rect x={BODY_W} y={40} width={SLIDE_W - 6} height={20} rx={6} className={styles.slide} />
        <text x={BODY_W + (SLIDE_W - 6) / 2} y={88} className={styles.number}>
          Schieber
        </text>
      </svg>
      <figcaption className={styles.caption}>
        {label}. Klicke auf einen Ton, um ihn zu hören.
      </figcaption>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Kanal</th>
            {active.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(['blow', 'draw'] as const).map((breath) => (
            <tr key={breath}>
              <th scope="row">{breath === 'blow' ? 'Blasen' : 'Ziehen'}</th>
              {active.map((hole) => {
                const tone = toneAt({ hole, breath, slide: false })
                return (
                  <td key={hole}>
                    <button
                      type="button"
                      className={styles.tone}
                      onClick={() => void playTone(tone.midi)}
                      aria-label={`${tone.germanName} anhören (Kanal ${hole}, ${breath === 'blow' ? 'blasen' : 'ziehen'})`}
                    >
                      {tone.germanName}
                      <small>{formatTab(tone)}</small>
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  )
}
