import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { parseExercise } from '../content/exercise'
import { ExerciseCard } from './ExerciseCard'

const exercise = parseExercise(`T:Test
Q:60
M:4/4
L:1/4
K:C
c c d d | c4 |]`)

describe('ExerciseCard', () => {
  it('switches the metronome on when the tone is muted', () => {
    render(<ExerciseCard exercise={exercise} />)
    const metronome = screen.getByRole('checkbox', { name: 'Metronom' })
    const muted = screen.getByRole('checkbox', { name: 'Ton stumm' })
    expect(metronome).not.toBeChecked()
    fireEvent.click(muted)
    expect(muted).toBeChecked()
    expect(metronome).toBeChecked()
  })
})
