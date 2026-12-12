import Markdown, { type Components } from 'react-markdown'
import { parseExercise } from '../content/exercise'
import { ExerciseCard } from './ExerciseCard'
import { parseHoleRange } from '../domain/harmonica'
import { HarmonicaDiagram } from './HarmonicaDiagram'
import { ScoreExample } from './ScoreExample'

/**
 * Renders a lesson's Markdown. Fenced code blocks with a special language become
 * interactive parts:
 *   ```abc          exercise with player (title T:, tempo Q:, description N:)
 *   ```noten        notation example, notes clickable
 *   ```noten-namen  the same with German note names under the notes
 *   ```kanaele      harmonica drawing, e.g. "5-7"
 *
 * Security: react-markdown builds React elements and ignores raw HTML,
 * so a lesson file can never inject scripts into the page.
 */
const components: Components = {
  // Code blocks arrive as <pre><code>; we replace the whole <pre>.
  pre({ node, children }) {
    const code = node?.children[0]
    const className = code && code.type === 'element' ? String(code.properties.className ?? '') : ''
    const text =
      code && code.type === 'element'
        ? code.children.map((c) => (c.type === 'text' ? c.value : '')).join('')
        : ''
    const language = /language-([\w-]+)/.exec(className)?.[1]
    switch (language) {
      case 'abc':
        return <ExerciseCard exercise={parseExercise(text)} />
      case 'noten':
        return <ScoreExample abc={text.trim()} />
      case 'noten-namen':
        return <ScoreExample abc={text.trim()} names />
      case 'kanaele':
        return <HarmonicaDiagram {...parseHoleRange(text)} />
      default:
        return <pre>{children}</pre>
    }
  },
}

export function LessonContent({ markdown }: { markdown: string }) {
  return (
    <div className="lesson-content">
      <Markdown components={components}>{markdown}</Markdown>
    </div>
  )
}
