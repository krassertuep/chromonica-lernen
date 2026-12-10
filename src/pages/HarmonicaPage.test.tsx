import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { HarmonicaPage } from './HarmonicaPage'

describe('HarmonicaPage', () => {
  it('shows the blow and draw notes of hole 5', () => {
    render(
      <MemoryRouter>
        <HarmonicaPage />
      </MemoryRouter>,
    )
    const blowRow = screen.getByRole('row', { name: /^Blasen c'/ })
    const drawRow = screen.getByRole('row', { name: /^Ziehen d'/ })
    // column 0 is the row header, so hole 5 is cell index 4 among the data cells
    expect(within(blowRow).getAllByRole('cell')[4]).toHaveTextContent("c''")
    expect(within(drawRow).getAllByRole('cell')[4]).toHaveTextContent("d''")
  })
})
