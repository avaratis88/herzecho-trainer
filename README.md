# Sono-Trainer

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
bilder: bild_1, bild_2
zeigen: bild_3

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

#=== lesen.txt
[kapitel_1]
name: Leber
gruppe: Organe
thema: Leber
buch: 82–102
== Abschnitt | 86–88
Absatz
- Stichpunkt
1. Schritt
| Kopf | Kopf
| Zelle | Zelle
! Merksatz
b: bild_1 bild_2
f: normal
? Frage | Antwort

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

`lesen` füllt den Reiter „Lesen“: `==` beginnt einen Abschnitt (mit Seitenangabe), `b:` nennt Bilder, `f:` Befunde im Atlas, `?` eine Frage mit aufklappbarer Antwort. `thema` (auch mehrere, mit Komma) ergibt die Quiz-Knöpfe, `quelle` ersetzt den Buchhinweis.

`thema` ist das Modul, z. B. ein Organ. `bilder` (optional) nennt Blöcke aus `bilder.txt`; jedes davon wird im Atlas beim Befund gezeigt und im Quiz abgefragt. `zeigen` zeigt Bilder nur im Atlas, z. B. weil die Beschriftung die Lösung verrät. Ohne `falsch` kommen die falschen Antworten aus demselben Thema. `schnitt` darf bei Loops fehlen, dann entfallen Schnittfrage und Anlotung.

Statt `video` geht auch `datei: https://...`. Fehlt beim erneuten Einfügen das Video, bleibt das gespeicherte erhalten.

Lokal testen: `python3 -m http.server`, dann http://localhost:8000. Lernhilfe, kein Befundungswerkzeug, nicht fachärztlich geprüft.

Bei jeder Änderung an `index.html` die Nummer in `<meta name="version">` erhöhen. Daran erkennt eine schon geöffnete App die neue Fassung.
