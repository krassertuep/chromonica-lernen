# 0004 – Hosting auf GitHub Pages mit Hash-Routing

Datum: 2026-12-10 · Status: angenommen

## Kontext

Die App ist statisch. Sie braucht HTTPS, weil Browser das Mikrofon nur auf sicheren Seiten freigeben.
Das Repository ist öffentlich.

## Entscheidung

Jeder Push auf `main` wird per GitHub Actions gebaut und auf GitHub Pages veröffentlicht.
Wir verwenden Hash-Routing (`/#/lernplan`), weil GitHub Pages unbekannte Pfade sonst mit 404 beantwortet.

## Konsequenzen

Kostenlos, HTTPS inklusive, alles an einem Ort. URLs enthalten ein `#`. Keine Vorschau-Seiten pro
Pull Request; falls gewünscht, wäre Cloudflare Pages oder Netlify die Alternative.
