# 0005 – Klang-Samples selbst ausliefern

Datum: 2026-12-10 · Status: angenommen

## Kontext

abcjs lädt seine Klänge standardmäßig von einem fremden Server (paulrosen.github.io). Dabei sieht
dieser Server die IP-Adresse jedes Nutzers, und die App hängt von seiner Verfügbarkeit ab. Das
widerspricht unserem Ziel „keine Anfragen an Dritte“ (Datenschutz, siehe Konzept).

## Entscheidung

Wir legen die benötigten Samples (Mundharmonika C4 bis D7, zwei Woodblock-Klänge fürs Metronom)
aus dem FluidR3-GM-Soundfont unter `public/soundfont/` ab und geben abcjs diese Adresse. Lizenz
CC BY 3.0, Namensnennung im Fußbereich der App und in `public/soundfont/README.md`.

## Konsequenzen

- Etwa 1 MB zusätzliche Dateien im Repository; sie werden nur bei Bedarf geladen.
- Kein Drittanbieter-Request, App funktioniert auch, wenn der fremde Server ausfällt.
- Eigene Aufnahmen der Chromonica können später dieselben Dateinamen verwenden und einfach
  die Samples ersetzen.
