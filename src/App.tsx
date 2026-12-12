import { HashRouter, Navigate, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { HarmonicaPage } from './pages/HarmonicaPage'
import { HomePage } from './pages/HomePage'
import { LessonPage } from './pages/LessonPage'
import { LessonPlanPage } from './pages/LessonPlanPage'
import { PlaceholderPage } from './pages/PlaceholderPage'

/**
 * HashRouter keeps URLs like /#/lernplan. Static hosts such as GitHub Pages
 * then never need to know about our routes (no 404 on page reload).
 */
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="mundharmonika" element={<HarmonicaPage />} />
          <Route path="lernplan" element={<LessonPlanPage />} />
          <Route path="lektion/:id" element={<LessonPage />} />
          {/* The exercises moved into the lessons (sprint 2); keep old links working. */}
          <Route path="uebungen" element={<Navigate to="/lernplan" replace />} />
          <Route
            path="bibliothek"
            element={<PlaceholderPage title="Bibliothek" sprint="Sprint 4" />}
          />
          <Route
            path="stimmgeraet"
            element={<PlaceholderPage title="Stimmgerät" sprint="Sprint 3" />}
          />
          <Route path="*" element={<PlaceholderPage title="Seite nicht gefunden" />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
