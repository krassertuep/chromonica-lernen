# Entwicklungsablauf: vom Wunsch bis zur Live-App

Jede Änderung an der App geht denselben Weg. Das Beispiel ist
[PR #11](https://github.com/krassertuep/chromonica-lernen/pull/11) („Ton stumm“ und einheitliche
Markierung), gemergt am 12.12.2026.

```mermaid
flowchart TD
    subgraph PO["Product Owner"]
        A["1 · Issue<br/>Wunsch + Akzeptanzkriterien"]
        F{"6 · Abnahme<br/>passt das?"}
        G["7 · Merge<br/>Confirm merge → main"]
    end
    subgraph DEV["Entwicklung"]
        B["2 · Branch<br/>claude/project-thread-9j0ukl"]
        C["3 · Code + Commit<br/>feat: unify note highlight …"]
        D["4 · Push + Pull Request<br/>PR #11: Diff, Erklärung, Screenshots"]
    end
    subgraph GH["GitHub Actions (automatisch)"]
        E{"5 · CI (ci.yml)<br/>Format, Lint, Typen,<br/>Tests, Build, Audit"}
        H["8 · Deployment (deploy.yml)<br/>Vite baut, GitHub Pages liefert aus"]
    end

    A --> B --> C --> D --> E
    E -- grün --> F
    E -. rot: nachbessern .-> C
    F -- ja --> G
    F -. nein: Feedback .-> C
    G -- Push auf main --> H
    H --> L(["Live: krassertuep.github.io/chromonica-lernen"])
```

| Schritt                 | Was passiert                                                                                                                                   | Wozu                                                                     |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1 · Issue               | Ticket mit Wunsch und Akzeptanzkriterien. PR #11 hatte kein eigenes, das Feedback kam direkt aus der Sprint-1-Abnahme.                         | Der Product Owner legt fest, was gebaut wird und in welcher Reihenfolge. |
| 2 · Branch              | Eigene Arbeitskopie neben `main`.                                                                                                              | `main` ist der Live-Stand und bleibt immer lauffähig.                    |
| 3 · Code + Commit       | Jeder abgeschlossene Schritt wird ein Commit nach [Conventional Commits](https://www.conventionalcommits.org/). Vorher laufen die Tests lokal. | Die Historie zeigt, was sich wann und warum geändert hat.                |
| 4 · Push + Pull Request | Branch hochladen, Änderungsvorschlag mit Diff, Erklärung und Screenshots öffnen.                                                               | Der PR ist der Ort für die Prüfung.                                      |
| 5 · CI                  | [`ci.yml`](../.github/workflows/ci.yml) läuft auf einem frischen Server: Format, Lint, Typprüfung, Tests, Build, `npm audit`.                  | Nichts Kaputtes landet in `main`. Bei PR #11 in 24 Sekunden grün.        |
| 6 · Abnahme             | Der Product Owner prüft fachlich. In größeren Teams kommt ein Code-Review dazu.                                                                | Gebaut wird, was gewünscht war.                                          |
| 7 · Merge               | „Confirm merge“ übernimmt den Branch in `main`, GitHub legt einen Merge-Commit an.                                                             | Jeder Merge lässt sich einzeln rückgängig machen.                        |
| 8 · Deployment          | [`deploy.yml`](../.github/workflows/deploy.yml) baut mit Vite statische Dateien und veröffentlicht sie auf GitHub Pages.                       | Kein eigener Server nötig. Bei PR #11 38 Sekunden nach dem Merge live.   |

**CI/CD:** Continuous Integration heißt, dass jede Änderung automatisch geprüft wird (Schritt 5).
Continuous Deployment heißt, dass jeder gemergte Stand automatisch live geht (Schritt 8). So
entstehen viele kleine, nachvollziehbare Schritte statt seltener großer Releases.
