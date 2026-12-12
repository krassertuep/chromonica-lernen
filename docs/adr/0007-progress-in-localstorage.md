# 0007 – Lernfortschritt im localStorage

Datum: 2026-12-12 · Status: angenommen

## Kontext

Der Fortschritt (welche Lektionen erledigt sind) soll das Schließen des Browsers überstehen. Es gibt
kein Backend und keine Konten (ADR 0001), und wir wollen keine personenbezogenen Daten auf einem
Server.

## Entscheidung

- Gespeichert wird im `localStorage` des Browsers unter dem Schlüssel `chromonica-lernen:progress`
  als JSON: `{ "version": 1, "completed": ["halten-und-atmen", ...] }`.
- Die **Versionsnummer** erlaubt später eine Umstellung des Formats, ohne den Fortschritt zu
  verlieren (Migration).
- Fehlende, kaputte oder unbekannte Daten führen zu einem leeren Fortschritt statt zu einem Absturz.
- Die Regeln (was ist freigeschaltet, was ist als Nächstes dran) liegen getrennt davon als reine
  Funktionen in `src/domain/progress.ts`. Der Speicher in `src/services/progressStore.ts` kennt nur
  Lesen und Schreiben. So lässt sich der Speicher später austauschen, z. B. gegen eine Synchronisation.
- Freischaltung: Eine Lektion ist offen, sobald die vorige erledigt ist.

## Konsequenzen

- Kein Konto nötig, keine Daten verlassen den Browser.
- Der Fortschritt gilt nur für diesen Browser auf diesem Gerät. Löscht man die Websitedaten, ist er
  weg. Für Gerätewechsel bräuchte es Export/Import oder ein Backend (später).
- Öffnet man die App in zwei Tabs, gleichen sie sich über das `storage`-Ereignis des Browsers ab.
