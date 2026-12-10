# 0003 – ABC-Notation und abcjs für Noten und Wiedergabe

Datum: 2026-12-10 · Status: angenommen (Umsetzung ab Sprint 1)

## Kontext

Übungen und Lieder müssen als Noten angezeigt, abgespielt und mit der gerade klingenden Note
markiert werden. Die Inhalte sollen versioniert und per Pull Request änderbar sein.

## Entscheidung

Noten werden in **ABC-Notation** (kurzes Textformat) gespeichert und mit **abcjs** gerendert und
abgespielt. Die Griffschrift (Kanal, blasen/ziehen, Schieber) erzeugen wir aus dem Harmonika-Modell
und zeigen sie unter den Noten.

Alternativen: VexFlow (mehr Kontrolle, aber Wiedergabe selbst bauen), OpenSheetMusicDisplay mit
MusicXML (schwergewichtig, schwer von Hand zu schreiben; später für Import denkbar).

## Konsequenzen

Inhalte sind gut lesbare Textdateien. Der Klang der eingebauten Wiedergabe ist synthetisch; eigene
Aufnahmen der Chromonica können ihn später ersetzen.
