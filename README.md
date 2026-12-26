# Herzecho-Trainer

Leere App-Hülle. Loops, Bilder, Zeichnungen und Texte liegen nicht im Repo, sondern werden in der App unter „Daten“, „.txt oder .zip einfügen“ aus einer Datei geladen. Sie bleiben im Browser (IndexedDB) und werden nicht hochgeladen. `sw.js` macht die App offline nutzbar.

Aufbau der Datei, jeder Abschnitt darf fehlen und ersetzt beim Einfügen den alten (beim ersten Mal gehören `befunde`, `schnitte` und `loops` zusammen):

```
#=== zeichnung.txt
[thorax]
svg: <defs>...</defs>

#=== befunde.txt
[normal]
name: ...
thema: ...
kriterien: ...
quelle: ...
falsch: kürzel, kürzel, kürzel

#=== schnitte.txt
[plax]
name: ...
skizze: x, y, Marker-Uhrzeit, Strahl-Uhrzeit, Kippung
position: ...

#=== loops.txt
[loop_1]
schnitt: plax
befund: normal
autor: ...
lizenz: ...
video: data:video/mp4;base64,...

#=== bilder.txt
[quelle]
name: Autor, Titel, Jahr
[bild_1]
titel: ...
kapitel: ...
seite: 12
text: ...
bild: data:image/webp;base64,...
```

Als ZIP: die .txt und die Medien in einer Datei, `video:` und `bild:` nennen dann den Pfad relativ zur .txt, z. B. `video: v/loop_1.mp4`. Die App entpackt sie selbst.

Statt `video` geht auch `datei: https://...`. Fehlt beim erneuten Einfügen das Video, bleibt das gespeicherte erhalten.

Lokal testen: `python3 -m http.server`, dann http://localhost:8000. Lernhilfe, kein Befundungswerkzeug, nicht fachärztlich geprüft.
