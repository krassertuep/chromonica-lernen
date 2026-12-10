import { HOLE_COUNT, formatTab, toneAt, type Breath } from '../domain/harmonica'
import { playTone } from '../services/audio'
import styles from './HarmonicaPage.module.css'

const holes = Array.from({ length: HOLE_COUNT }, (_, i) => i + 1)

const rows: { label: string; breath: Breath; slide: boolean }[] = [
  { label: 'Blasen + Schieber', breath: 'blow', slide: true },
  { label: 'Blasen', breath: 'blow', slide: false },
  { label: 'Ziehen', breath: 'draw', slide: false },
  { label: 'Ziehen + Schieber', breath: 'draw', slide: true },
]

export function HarmonicaPage() {
  return (
    <section>
      <h1>Deine Chromonica 270</h1>
      <p>
        12 Kanäle in C-Stimmung. Alle vier Kanäle wiederholt sich dasselbe Muster eine Oktave höher:
        Blasen ergibt c, e, g, c, Ziehen ergibt d, f, a, h. Mit gedrücktem Schieber klingt jeder Ton
        einen Halbton höher.
      </p>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <caption className={styles.caption}>Tonbelegung (deutsche Notennamen)</caption>
          <thead>
            <tr>
              <th scope="col">Kanal</th>
              {holes.map((h) => (
                <th key={h} scope="col" className={h === 5 ? styles.highlight : undefined}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className={row.slide ? styles.slide : undefined}>
                <th scope="row">{row.label}</th>
                {holes.map((hole) => {
                  const tone = toneAt({ hole, breath: row.breath, slide: row.slide })
                  return (
                    <td
                      key={hole}
                      title={`${tone.internationalName}, ${tone.frequency.toFixed(1)} Hz, Griff ${formatTab(tone)}`}
                      className={hole === 5 ? styles.highlight : undefined}
                    >
                      <button
                        type="button"
                        className={styles.tone}
                        onClick={() => void playTone(tone.midi)}
                        aria-label={`${tone.germanName} anhören (Kanal ${hole}, ${row.label})`}
                      >
                        {tone.germanName}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.note}>
        Kanal 5 ist hervorgehoben: Hier beginnt der Lernplan mit c'' (blasen) und d'' (ziehen).
        Klicke auf einen Ton, um ihn zu hören. Fahre mit der Maus darüber, um Frequenz und
        Griffschrift zu sehen.
      </p>
    </section>
  )
}
