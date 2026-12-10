/**
 * abcjs drum pattern for a metronome: a high woodblock on beat 1,
 * a low woodblock on the other beats. Format: "d d d d <notes> <volumes>".
 */
export function metronomePattern(beatsPerBar: number): string {
  const beats = Math.max(1, Math.round(beatsPerBar))
  const hits = Array.from({ length: beats }, () => 'd').join('')
  const notes = [76, ...Array.from({ length: beats - 1 }, () => 77)].join(' ')
  const volumes = [110, ...Array.from({ length: beats - 1 }, () => 70)].join(' ')
  return `${hits} ${notes} ${volumes}`
}
