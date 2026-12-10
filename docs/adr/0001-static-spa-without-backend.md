# 0001 – Statische Single-Page-App ohne Backend

Datum: 2026-12-10 · Status: angenommen

## Kontext

Die App braucht für den MVP keine Konten, keinen Austausch zwischen Nutzern und keine geheimen Daten.
Audioanalyse und Notendarstellung laufen im Browser. Der Product Owner hat begrenzt Zeit für Betrieb.

## Entscheidung

Wir bauen eine statische Single-Page-App. Inhalte liegen als Dateien im Repository, der Fortschritt
im `localStorage` des Browsers. Es gibt keinen eigenen Server.

## Konsequenzen

- Kein Server, der gewartet, bezahlt oder abgesichert werden muss. Kleine Angriffsfläche.
- Mikrofon-Audio verlässt den Browser nie. Einfacher Datenschutz, keine Cookies, kein Tracking.
- Fortschritt ist an einen Browser gebunden. Sync zwischen Geräten bräuchte später ein Backend
  (z. B. Supabase); die Speicher-Schicht wird dafür austauschbar gehalten.
