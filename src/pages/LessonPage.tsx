import { Link, useParams } from 'react-router'
import { lessonOrder } from '../content/curriculum'
import { findLesson } from '../content/lessons'
import { currentLesson, isUnlocked, nextLesson } from '../domain/progress'
import { LessonContent } from '../components/LessonContent'
import { useProgress } from '../hooks/useProgress'
import styles from './LessonPage.module.css'

export function LessonPage() {
  const { id } = useParams()
  const { completed, setCompleted } = useProgress()
  const lesson = findLesson(id)

  if (!lesson) {
    return (
      <section>
        <h1>Lektion nicht gefunden</h1>
        <p>
          Zurück zum <Link to="/lernplan">Lernplan</Link>.
        </p>
      </section>
    )
  }

  if (!isUnlocked(lessonOrder, completed, lesson.id)) {
    const current = findLesson(currentLesson(lessonOrder, completed))
    return (
      <section>
        <p className={styles.crumb}>
          <Link to="/lernplan">Lernplan</Link> · Modul {lesson.module.number}
        </p>
        <h1>🔒 {lesson.title}</h1>
        <p>
          Diese Lektion wird freigeschaltet, sobald du die Lektion davor erledigt hast. Der Lernplan
          baut aufeinander auf, damit du nichts Wichtiges verpasst.
        </p>
        {current && (
          <p>
            Weiter geht es mit <Link to={`/lektion/${current.id}`}>{current.title}</Link>.
          </p>
        )}
      </section>
    )
  }

  const done = completed.has(lesson.id)
  const next = findLesson(nextLesson(lessonOrder, lesson.id))

  return (
    <article>
      <p className={styles.crumb}>
        <Link to="/lernplan">Lernplan</Link> · Modul {lesson.module.number}: {lesson.module.title} ·
        Lektion {lesson.number} von {lessonOrder.length}
      </p>
      <h1>{lesson.title}</h1>
      {lesson.goal && (
        <p className={styles.goal}>
          <strong>Ziel:</strong> {lesson.goal}
        </p>
      )}
      <LessonContent markdown={lesson.body} />
      <footer className={styles.finish}>
        {done ? (
          <>
            <p>
              <strong>✓ Erledigt.</strong>{' '}
              {next ? (
                <Link to={`/lektion/${next.id}`}>
                  Weiter zu Lektion {next.number}: {next.title}
                </Link>
              ) : (
                <>
                  Das war die letzte Lektion. <Link to="/lernplan">Zum Lernplan</Link>
                </>
              )}
            </p>
            <button
              type="button"
              className={styles.undo}
              onClick={() => setCompleted(lesson.id, false)}
            >
              Doch nicht erledigt
            </button>
          </>
        ) : (
          <>
            <p>Klappt das Stück? Dann hak die Lektion ab, die nächste wird freigeschaltet.</p>
            <button
              type="button"
              className={styles.done}
              onClick={() => setCompleted(lesson.id, true)}
            >
              ✓ Lektion erledigt
            </button>
          </>
        )}
      </footer>
    </article>
  )
}
