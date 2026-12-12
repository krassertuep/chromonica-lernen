# Chromonica lernen

Eine Browser-App, mit der Anfänger die chromatische Mundharmonika (Hohner Chromonica 270, C-Stimmung,
12 Kanäle) lernen: Lernplan mit Theorie und Übungen, alles zum Anhören, Notenverständnis und eine
Tonerkennung per Mikrofon. Läuft komplett im Browser, ohne Konto und ohne Server.

Status: **Sprint 2 (Lernplan)**, Version 0.3.0. Konzept und Roadmap stehen im Konzeptdokument des Projekts.

## Schnellstart

Voraussetzung: [Node.js](https://nodejs.org/) 22 oder neuer.

```bash
npm install      # Abhängigkeiten installieren
npm run dev      # Entwicklungsserver auf http://localhost:5173
npm test         # Tests ausführen
npm run build    # fertige statische Seite nach dist/ bauen
```

## Projektaufbau

```
src/
  domain/       Fachlogik ohne Oberfläche: Harmonika-Modell, Notenrechnung (gut testbar)
  components/   wiederverwendbare Oberflächen-Bausteine
  services/     Anbindung an den Browser: Klang, Noten-Aufbereitung, Speicher
  hooks/        React-Bausteine, die Dienste an die Oberfläche anschließen
  content/      Lerninhalte: curriculum.ts (Reihenfolge) und lessons/*.md (eine Datei pro Lektion)
  pages/        eine Datei pro Seite (Lernplan, Lektion, Bibliothek, ...)
docs/adr/       Architekturentscheidungen (Architecture Decision Records)
.github/        CI, Deployment, Dependabot, Vorlagen für Issues und Pull Requests
```

Die Schichten sind im Konzept beschrieben: Oberfläche → Fachlogik → Dienste → Inhalte. Jede Schicht
nutzt nur die darunter.

## Arbeitsweise

1. Jede Änderung beginnt als Issue (User Story oder Fehler) mit Akzeptanzkriterien.
2. Pro Issue ein Branch, z. B. `feature/12-stimmgeraet`.
3. Pull Request mit Verweis auf das Issue. Die CI prüft Formatierung, Lint, Typen, Tests, Build und
   bekannte Sicherheitslücken.
4. Der Product Owner nimmt ab, dann Merge nach `main`. Jeder Merge wird automatisch auf GitHub Pages
   veröffentlicht.

Commit-Nachrichten folgen [Conventional Commits](https://www.conventionalcommits.org/)
(`feat:`, `fix:`, `docs:`, `test:`, `chore:`). Code und Commits sind Englisch, die App ist Deutsch.

## Lizenz

Code: MIT (siehe [LICENSE](LICENSE)). Lerninhalte (Texte, Notensätze), sobald vorhanden:
CC BY-SA 4.0. Lieder in der Bibliothek sind gemeinfreie Melodien in eigenem Notensatz.
