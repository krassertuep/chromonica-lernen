import { NavLink, Outlet } from 'react-router'
import styles from './Layout.module.css'

const links = [
  { to: '/', label: 'Start' },
  { to: '/lernplan', label: 'Lernplan' },
  { to: '/uebungen', label: 'Übungen' },
  { to: '/bibliothek', label: 'Bibliothek' },
  { to: '/stimmgeraet', label: 'Stimmgerät' },
  { to: '/mundharmonika', label: 'Deine Mundharmonika' },
]

export function Layout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <span className={styles.brand}>Chromonica lernen</span>
        <nav aria-label="Hauptnavigation">
          <ul className={styles.nav}>
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) => (isActive ? styles.active : undefined)}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        Klänge: FluidR3 GM Soundfont von Frank Wen,{' '}
        <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. Noten: abcjs.
      </footer>
    </div>
  )
}
