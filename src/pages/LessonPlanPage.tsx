import { useState } from 'react'
import { Link } from 'react-router'
import { curriculum, lessonOrder } from '../content/curriculum'
import { findLesson } from '../content/lessons'
import { completionRatio, currentLesson, lessonStatus, type LessonStatus } from '../domain/progress'
import { useProgress } from '../hooks/useProgress'
import styles from './LessonPlanPage.module.css'

const STATUS_LABEL: Record<LessonStatus, string> = {
  done: 'erledigt',
  current: 'als Nächstes',
  open: 'offen',
  locked: 'gesperrt',
}
const STATUS_ICON: Record<LessonStatus, string> = {
  done: '✓',
  current: '▶',
  open: '○',
  locked: '🔒',
}

export function LessonPlanPage() {
  const { completed, resetProgress } = useProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  const ratio = completionRatio(lessonOrder, completed)
  const doneCount = lessonOrder.filter((id) => completed.has(id)).length
  const current = findLesson(currentLesson(lessonOrder, completed))

  return (
    <section>
      <h1>Lernplan</h1>
      <p>
        Vier Module führen dich vom ersten Ton bis zur C-Dur-Tonleiter. Jede Lektion hat ein Ziel,
        kurze Theorie, Übungen zum Anhören und Mitspielen und zum Schluss ein kleines Stück. Wenn du
        eine Lektion erledigt hast, wird die nächste freigeschaltet.
      </p>

      <div className={styles.summary}>
        <div>
          <div
            className={styles.bar}
            role="progressbar"
            aria-label="Fortschritt im Lernplan"
            aria-valuemin={0}
            aria-valuemax={lessonOrder.length}
            aria-valuenow={doneCount}
          >
            <div className={styles.fill} style={{ width: `${Math.round(ratio * 100)}%` }} />
          </div>
          <p className={styles.count}>
            {doneCount} von {lessonOrder.length} Lektionen erledigt
          </p>
        </div>
        {current ? (
          <Link to={`/lektion/${current.id}`} className={styles.continue}>
            {doneCount === 0 ? 'Loslegen' : 'Weiterlernen'}: {current.title}
          </Link>
        ) : (
          <p className={styles.count}>Alle Lektionen erledigt. Stark!</p>
        )}
      </div>

      {curriculum.map((module) => (
        <section key={module.number} className={styles.module}>
          <h2>
            Modul {module.number}: {module.title}
          </h2>
          <p>{module.summary}</p>
          <ol className={styles.lessons}>
            {module.lessons.map((id) => {
              const lesson = findLesson(id)
              if (!lesson) return null
              const status = lessonStatus(lessonOrder, completed, id)
              return (
                <li key={id} className={styles[status]}>
                  <span className={styles.icon} aria-hidden="true">
                    {STATUS_ICON[status]}
                  </span>
                  <span className={styles.text}>
                    {status === 'locked' ? (
                      <span className={styles.title}>
                        {lesson.number}. {lesson.title}
                      </span>
                    ) : (
                      <Link to={`/lektion/${id}`} className={styles.title}>
                        {lesson.number}. {lesson.title}
                      </Link>
                    )}
                    <span className={styles.goal}>{lesson.goal}</span>
                  </span>
                  <span className={styles.status}>{STATUS_LABEL[status]}</span>
                </li>
              )
            })}
          </ol>
        </section>
      ))}

      <div className={styles.reset}>
        {confirmReset ? (
          <>
            <span>Wirklich den ganzen Fortschritt löschen?</span>{' '}
            <button
              type="button"
              onClick={() => {
                resetProgress()
                setConfirmReset(false)
              }}
            >
              Ja, zurücksetzen
            </button>{' '}
            <button type="button" onClick={() => setConfirmReset(false)}>
              Abbrechen
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setConfirmReset(true)} disabled={doneCount === 0}>
            Fortschritt zurücksetzen
          </button>
        )}
        <p className={styles.privacy}>
          Dein Fortschritt wird nur in diesem Browser gespeichert, nicht auf einem Server.
        </p>
      </div>
    </section>
  )
}
