interface Props {
  title: string
  sprint?: string
}

export function PlaceholderPage({ title, sprint }: Props) {
  return (
    <section>
      <h1>{title}</h1>
      <p>{sprint ? `Kommt in ${sprint}.` : 'Diese Seite gibt es nicht.'}</p>
    </section>
  )
}
