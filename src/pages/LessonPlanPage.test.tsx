import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { lessonOrder } from '../content/curriculum'
import { clearCache } from '../services/progressStore'
import { LessonPage } from './LessonPage'
import { LessonPlanPage } from './LessonPlanPage'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/lernplan" element={<LessonPlanPage />} />
        <Route path="/lektion/:id" element={<LessonPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  localStorage.clear()
  clearCache()
})

describe('learning plan', () => {
  it('lists all modules and links only the first lesson at the start', () => {
    renderAt('/lernplan')
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4)
    expect(screen.getByText(`0 von ${lessonOrder.length} Lektionen erledigt`)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^1\. Halten und atmen/ })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /^2\. Der erste Einzelton/ })).toBeNull()
    expect(screen.getByRole('link', { name: /Loslegen/ })).toBeInTheDocument()
  })

  it('marks a lesson as done and unlocks the next one', () => {
    renderAt('/lektion/halten-und-atmen')
    fireEvent.click(screen.getByRole('button', { name: '✓ Lektion erledigt' }))
    const next = screen.getByRole('link', { name: /Weiter zu Lektion 2/ })
    fireEvent.click(next)
    expect(screen.getByRole('heading', { level: 1, name: 'Der erste Einzelton' })).toBeVisible()
  })

  it('shows a locked lesson only as a hint', () => {
    renderAt('/lektion/punktierte-viertel')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('🔒')
    expect(screen.getByRole('link', { name: 'Halten und atmen' })).toBeInTheDocument()
  })

  it('resets progress only after confirming', () => {
    localStorage.setItem(
      'chromonica-lernen:progress',
      JSON.stringify({ version: 1, completed: ['halten-und-atmen'] }),
    )
    renderAt('/lernplan')
    expect(screen.getByText(`1 von ${lessonOrder.length} Lektionen erledigt`)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Fortschritt zurücksetzen' }))
    fireEvent.click(screen.getByRole('button', { name: 'Abbrechen' }))
    expect(screen.getByText(`1 von ${lessonOrder.length} Lektionen erledigt`)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Fortschritt zurücksetzen' }))
    fireEvent.click(screen.getByRole('button', { name: 'Ja, zurücksetzen' }))
    expect(screen.getByText(`0 von ${lessonOrder.length} Lektionen erledigt`)).toBeInTheDocument()
  })
})
