import { ExerciseCard } from '../components/ExerciseCard'
import { exercises } from '../content/exercises'

export function ExercisesPage() {
  return (
    <section>
      <h1>Übungen</h1>
      <p>
        Erste Übungen auf den Kanälen 5 bis 7. Hör dir jede Übung zuerst an, stell das Tempo langsam
        ein und spiel dann mit. Mit dem Metronom hörst du vorher einen Takt zum Einzählen.
      </p>
      {exercises.map((ex) => (
        <ExerciseCard key={ex.id} exercise={ex} />
      ))}
    </section>
  )
}
