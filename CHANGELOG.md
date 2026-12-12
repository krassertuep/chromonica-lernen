# Changelog

Alle nennenswerten Änderungen. Format nach [Keep a Changelog](https://keepachangelog.com/de/1.1.0/),
Versionen nach [Semantic Versioning](https://semver.org/lang/de/).

## [Unveröffentlicht]

## [0.3.0] – Sprint 2

### Hinzugefügt

- Lernplan mit 4 Modulen und 12 Lektionen: vom Halten der Mundharmonika bis zur C-Dur-Tonleiter
  und der Ode an die Freude, Notenlesen inklusive
- Jede Lektion mit Ziel, Theorie, anklickbaren Notenbeispielen, einer Zeichnung der Mundharmonika,
  Übungen und einem Abschlussstück
- Lektion als erledigt markieren, danach wird die nächste freigeschaltet; Fortschrittsbalken und
  „Weiterlernen“
- Fortschritt bleibt im Browser gespeichert (localStorage), kein Konto, kein Server; zurücksetzbar
- Option „Ton stumm“: Nur das Metronom ist zu hören, die Markierung zeigt weiter, wo du gerade bist

### Geändert

- Die Übungen aus Sprint 1 sind in die Lektionen umgezogen; die Seite „Übungen“ leitet zum
  Lernplan weiter
- Angeklickte Noten werden nur so lange markiert, wie der Ton klingt
- Angeklickte Noten haben dieselbe orange Markierung wie beim Abspielen (statt Rot)

## [0.2.0] – Sprint 1

### Hinzugefügt

- Seite „Übungen“ mit drei ersten Übungen auf den Kanälen 5 bis 7
- Noten mit Griffschrift (5 = blasen, -5 = ziehen, < = Schieber) und optional deutschen Notennamen
- Abspielen mit mitlaufender Markierung, Tempo-Regler und Metronom mit Vorzähler
- Einzelne Töne anhören: Klick auf eine Note oder auf einen Ton in „Deine Mundharmonika“
- Mundharmonika-Klänge (FluidR3 GM, CC BY 3.0) liegen auf der eigenen Seite, keine Anfragen an Dritte

## [0.1.0] – Sprint 0

### Hinzugefügt

- Projektgerüst mit Vite, React und TypeScript
- Harmonika-Modell der Chromonica 270 (Kanal, blasen/ziehen, Schieber → Ton) mit Tests
- Notenrechnung: Frequenz ↔ Note mit Abweichung in Cent, deutsche Notennamen
- Seite „Deine Mundharmonika“ mit der Tonbelegung aller 12 Kanäle
- CI (Formatierung, Lint, Typen, Tests, Build, Sicherheitsprüfung) und Deployment auf GitHub Pages
