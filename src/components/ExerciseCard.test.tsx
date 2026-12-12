import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { exercises } from '../content/exercises'
import { ExerciseCard } from './ExerciseCard'

describe('ExerciseCard', () => {
  it('switches the metronome on when the tone is muted', () => {
    render(<ExerciseCard exercise={exercises[0]} />)
    const metronome = screen.getByRole('checkbox', { name: 'Metronom' })
    const muted = screen.getByRole('checkbox', { name: 'Ton stumm' })
    expect(metronome).not.toBeChecked()
    fireEvent.click(muted)
    expect(muted).toBeChecked()
    expect(metronome).toBeChecked()
  })
})
