import { Link } from 'react-router'

export function HomePage() {
  return (
    <section>
      <h1>Chromatische Mundharmonika lernen</h1>
      <p>
        Schritt für Schritt vom ersten Ton bis zum ersten Lied: kurze Theorie, jede Übung zum
        Anhören und eine Tonerkennung, die dir sagt, ob dein Ton stimmt.
      </p>
      <p>
        Die App befindet sich im Aufbau. Als Erstes kannst du dir ansehen, welche Töne{' '}
        <Link to="/mundharmonika">deine Chromonica 270</Link> auf welchem Kanal spielt.
      </p>
    </section>
  )
}
