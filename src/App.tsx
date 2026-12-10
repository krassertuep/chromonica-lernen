import { HashRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { HarmonicaPage } from './pages/HarmonicaPage'
import { ExercisesPage } from './pages/ExercisesPage'
import { HomePage } from './pages/HomePage'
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
          <Route path="uebungen" element={<ExercisesPage />} />
          <Route path="lernplan" element={<PlaceholderPage title="Lernplan" sprint="Sprint 2" />} />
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
