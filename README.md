# Herzecho-Trainer

`index.html` ist die App, die Inhalte liegen als Text in `inhalt/`, die Loops in `v/`.

- `inhalt/befunde.txt`: Befunde, Kriterien, Quellen, falsche Antworten, Suchbegriffe
- `inhalt/schnitte.txt`: Schnitte und Anlotung
- `inhalt/loops.txt`: ein Block pro Video, inkl. Urheber und Lizenz

In der App unter „Daten“ lassen sich die drei Dateien bearbeiten, laden und herunterladen. Das gilt nur im jeweiligen Browser.

## Eigene Bilder

Unter „Daten“, „.txt einfügen“ lässt sich eine Textdatei mit eigenen Bildern auswählen. Sie bleibt im Browser (IndexedDB), wird nicht hochgeladen und gehört nicht in dieses Repo. Aufbau:

```
#=== bilder.txt
[quelle]
name: Autor, Titel, Jahr

[bild_1]
titel: Pleuraerguss
kapitel: Thorax
seite: 12
text: Bildunterschrift
suche: weitere Suchbegriffe
bild: data:image/webp;base64,...
```

Pflicht ist nur `bild` (jpeg, png, webp oder gif). Dieselbe Datei darf auch die Abschnitte `#=== loops.txt`, `#=== befunde.txt` und `#=== schnitte.txt` enthalten, dann alle drei.

`sw.js` hält App und Texte offline bereit, die Loops in `v/` brauchen Netz.

Lokal testen: `python3 -m http.server`, dann http://localhost:8000 (per Doppelklick geöffnet lädt der Browser die Textdateien nicht).

Die Videos stehen unter den je Loop genannten Creative-Commons-Lizenzen (teils nur nicht-kommerziell) und sind gekürzt, teils zugeschnitten oder geschwärzt (Namen, IDs, Daten) und neu komprimiert. Urheber, Quelle, Lizenz und Änderungen je Video: [CREDITS.md](CREDITS.md). Lernhilfe, kein Befundungswerkzeug, nicht fachärztlich geprüft.
