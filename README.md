# Herzecho-Trainer

`index.html` ist die App, die Inhalte liegen als Text in `inhalt/`, die Loops in `v/`.

- `inhalt/befunde.txt`: Befunde, Kriterien, Quellen, falsche Antworten, Suchbegriffe
- `inhalt/schnitte.txt`: Schnitte und Anlotung
- `inhalt/loops.txt`: ein Block pro Video, inkl. Urheber und Lizenz

Lokal testen: `python3 -m http.server`, dann http://localhost:8000 (per Doppelklick geöffnet lädt der Browser die Textdateien nicht).

Die Videos stehen unter den je Loop genannten Creative-Commons-Lizenzen (teils nur nicht-kommerziell) und sind gekürzt, teils zugeschnitten oder geschwärzt (Namen, IDs, Daten) und neu komprimiert. Urheber, Quelle, Lizenz und Änderungen je Video: [CREDITS.md](CREDITS.md). Lernhilfe, kein Befundungswerkzeug, nicht fachärztlich geprüft.
