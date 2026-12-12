# 0006 – Lektionen als Markdown-Dateien mit eingebetteten Noten

Datum: 2026-12-12 · Status: angenommen

## Kontext

Der Lernplan soll wachsen (8 Module), ohne dass für jede neue Lektion die App umgebaut werden muss.
Lektionen bestehen aus Text, Notenbeispielen, Übungen mit Wiedergabe und Grafiken der
Mundharmonika. Inhalte sollen im Repository liegen und per Pull Request änderbar sein (Konzept).

Optionen: Lektionen als React-Komponenten (flexibel, aber Inhalt und Code vermischt), als JSON
(gut maschinenlesbar, aber Fließtext darin ist mühsam), als Markdown (lesbar, verbreitet) oder in
einem Headless CMS (eigener Dienst, Konto, Drittanbieter).

## Entscheidung

- Jede Lektion ist eine Datei `src/content/lessons/<id>.md` mit kurzem Kopf (`titel`, `ziel`) und
  Markdown-Text.
- Besondere Codeblöcke werden zu interaktiven Bausteinen: ` ```abc ` (Übung mit Wiedergabe, Titel
  `T:`, Tempo `Q:`, Beschreibung `N:`), ` ```noten ` und ` ```noten-namen ` (Notenbeispiel zum
  Anklicken), ` ```kanaele ` (Zeichnung der Mundharmonika, z. B. `5-7`).
- Reihenfolge und Module stehen in `src/content/curriculum.ts`, weil die Reihenfolge eine
  didaktische Entscheidung ist und nicht vom Dateinamen abhängen soll.
- Vite bündelt die Dateien beim Build (`import.meta.glob`). Zur Laufzeit wird nichts nachgeladen.
- Darstellung mit **react-markdown**. Es erzeugt React-Elemente statt HTML-Text und ignoriert
  rohes HTML in den Dateien. Damit kann auch eine fehlerhafte Inhaltsdatei kein Skript in die
  Seite einschleusen (Schutz vor Cross-Site-Scripting).

## Konsequenzen

- Eine neue Lektion heißt: eine Datei schreiben und eine Zeile in `curriculum.ts` ergänzen.
- Ein automatischer Test prüft alle Lektionen: Datei vorhanden, Titel und Ziel gesetzt, jede Übung
  hat Titel und Beschreibung, und jede Note ist auf den Kanälen des Moduls ohne Schieber spielbar.
- react-markdown bringt etwa 15 kleine Pakete aus dem verbreiteten unified-Ökosystem mit
  (mehr Abhängigkeiten, von Dependabot und `npm audit` überwacht).
- Wollen wir später Inhalte ohne neuen Build ändern, wäre ein CMS der nächste Schritt; das Format
  ließe sich übernehmen.
