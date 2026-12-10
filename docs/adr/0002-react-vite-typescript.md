# 0002 – React, Vite und TypeScript

Datum: 2026-12-10 · Status: angenommen

## Kontext

Wir brauchen ein UI-Framework für eine interaktive App mit mehreren Seiten. Ein Lernziel des Projekts
ist, die verbreiteten Werkzeuge der Webentwicklung kennenzulernen.

## Entscheidung

- **React** als UI-Framework: größte Verbreitung, großes Ökosystem.
- **Vite** als Build-Werkzeug: schneller Entwicklungsserver, erzeugt statische Dateien.
- **TypeScript**: Typfehler fallen beim Schreiben auf.
- **Vitest** und **Testing Library** für Tests, **oxlint** und **Prettier** für Codequalität.
  (oxlint ist der aktuelle Standard der Vite-Vorlage und deutlich schneller als ESLint.)

Betrachtete Alternativen: Svelte (schlanker, kleinere Community), Vue, Next.js (Server-Funktionen
brauchen wir nicht).

## Konsequenzen

React-Code ist etwas umfangreicher als Svelte. Fachlogik liegt bewusst in `src/domain/` ohne
React-Abhängigkeit, damit sie unabhängig vom Framework testbar bleibt.
