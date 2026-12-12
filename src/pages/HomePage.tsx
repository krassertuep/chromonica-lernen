import { Link } from 'react-router'
import { lessonOrder } from '../content/curriculum'
import { findLesson } from '../content/lessons'
import { currentLesson } from '../domain/progress'
import { useProgress } from '../hooks/useProgress'

export function HomePage() {
  const { completed } = useProgress()
  const current = findLesson(currentLesson(lessonOrder, completed))
  const started = completed.size > 0

  return (
    <section>
      <h1>Chromatische Mundharmonika lernen</h1>
      <p>
        Schritt für Schritt vom ersten Ton bis zum ersten Lied: kurze Theorie, jede Übung zum
        Anhören und bald eine Tonerkennung, die dir sagt, ob dein Ton stimmt.
      </p>
      <p>
        {current ? (
          <>
            {started ? 'Weiter geht es mit ' : 'Fang an mit '}
            <Link to={`/lektion/${current.id}`}>
              Lektion {current.number}: {current.title}
            </Link>
            , oder schau dir den ganzen <Link to="/lernplan">Lernplan</Link> an.
          </>
        ) : (
          <>
            Du hast alle Lektionen im <Link to="/lernplan">Lernplan</Link> erledigt.
          </>
        )}
      </p>
      <p>
        Welche Töne <Link to="/mundharmonika">deine Chromonica 270</Link> auf welchem Kanal spielt,
        siehst du in der Übersicht.
      </p>
    </section>
  )
}
