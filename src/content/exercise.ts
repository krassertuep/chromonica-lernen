/**
 * An exercise is a short piece in ABC notation (https://abcnotation.com/wiki/abc:standard).
 * Lower-case c is c'' (hole 5 blow). Lessons contain exercises as ```abc blocks;
 * the ABC header fields T: (title), Q: (tempo) and N: (description) become card texts.
 */

export interface Exercise {
  title: string
  description: string
  /** Default tempo in quarter notes per minute. */
  tempo: number
  abc: string
}

export const DEFAULT_TEMPO = 72

/** Header fields we show outside the score, so abcjs must not draw them. */
const CARD_FIELDS = /^([TQN]):\s*(.*)$/

export function parseExercise(source: string): Exercise {
  let title = 'Übung'
  let tempo = DEFAULT_TEMPO
  const description: string[] = []
  const lines: string[] = []
  for (const line of source.trim().split('\n')) {
    const match = CARD_FIELDS.exec(line.trim())
    if (!match) {
      lines.push(line)
      continue
    }
    const [, field, value] = match
    if (field === 'T') title = value
    if (field === 'N') description.push(value)
    if (field === 'Q') {
      // Accept "Q:1/4=60" as well as "Q:60".
      const bpm = Number(value.split('=').pop())
      if (Number.isFinite(bpm) && bpm > 0) tempo = bpm
    }
  }
  const abc = lines.join('\n')
  return {
    title,
    description: description.join(' '),
    tempo,
    abc: /^X:/m.test(abc) ? abc : `X:1\n${abc}`,
  }
}
