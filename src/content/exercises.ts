/**
 * Exercises in ABC notation (https://abcnotation.com/wiki/abc:standard).
 * Lower-case c is c'' (hole 5 blow). All exercises are our own.
 */

export interface Exercise {
  id: string
  title: string
  description: string
  /** Default tempo in quarter notes per minute. */
  tempo: number
  abc: string
}

export const exercises: Exercise[] = [
  {
    id: 'kanal-5',
    title: 'Kanal 5: blasen und ziehen',
    description:
      "Blasen ergibt c'', ziehen ergibt d''. Atme ruhig und gleichmäßig, ohne zu pressen.",
    tempo: 60,
    abc: `X:1
M:4/4
L:1/4
K:C
c c d d | c d c2 | d d c c | d2 c2 |]`,
  },
  {
    id: 'kanal-5-6',
    title: 'Kanal 5 und 6',
    description:
      "Jetzt kommt Kanal 6 dazu: blasen e'', ziehen f''. Verschiebe die Mundharmonika, nicht den Kopf.",
    tempo: 66,
    abc: `X:1
M:4/4
L:1/4
K:C
c d e f | e d c2 | e f e d | c4 |]`,
  },
  {
    id: 'drei-kanaele-3-4',
    title: 'Drei Kanäle im 3/4-Takt',
    description:
      "Kanal 7 bringt g'' (blasen) und a'' (ziehen). Zähle 1, 2, 3 und betone die Eins jedes Takts.",
    tempo: 80,
    abc: `X:1
M:3/4
L:1/4
K:C
c e g | f d2 | e g a | g3 |
a g f | e d c | d e d | c3 |]`,
  },
]
