# 3-Zimmer-Eigentumswohnung · Siegfriedstraße 3, 4300 St. Valentin

Statische One-Pager-Website (**v10**) — Privatverkauf, ready für GitHub Pages.

## Was neu ist in v10

**Roter Faden im Aufbau**

Die Sektionen folgen jetzt einer klaren Verkaufs-Dramaturgie:

1. **Headline & Slideshow** — emotionaler Einstieg
2. **Eckdaten-Strip** — die vier Zahlen, die hängen bleiben
3. **Überblick** — *Warum* diese Wohnung (sofort bezugsfertig, privat, flexibel)
4. **Highlights** — sechs Features, die sie von Standardwohnungen abheben
5. **Spotlight Laubengang** — das einzigartige Verkaufsargument inszeniert
6. **Galerie** — Einblicke
7. **Lage** — zwei Gruppen: *Im Viertel* + *Schnell weg*
8. **Eckdaten-Tabelle** — für die Detail-Hungrigen
9. **Kontakt**

**Doppelungen entfernt**

- Eigene Postbox-Sektion entfällt → wird zum 6. Highlight
- Laubengang erscheint nicht mehr in Highlights *und* Spotlight, nur noch im Spotlight
- Eckdaten-Tabelle: Postbox-Zeile raus (jetzt im Highlights), HWB ergänzt (war nur in Quickfacts)

**Lage komplett neu strukturiert**

Zwei klare Gruppen statt einer langen Liste:

*Im Viertel — alles fußläufig*
- Bank gegenüber
- Besucherparkplätze direkt vor dem Haus, kostenlos
- Freibad 150 m, direkter Nachbar
- Valentinum 200 m (mit Link zu valentinum.at)
- Apotheke 200 m
- Supermarkt 400 m
- Bäckerei 400 m
- Schule & Kindergarten 800 m
- Ärztezentrum 800 m

*Mit Bahn & Auto schnell weg*
- ÖBB-Hauptbahnhof St. Valentin · 10 Min. zu Fuß
  → Linz in 15 Min · Wien in 1 h 10 Min
- Steyr · 20 Min mit dem Auto
- Ennstal · idyllische Ausflugsregion
- A1 Westautobahn · 3 km

**Bilder formatfüllend ohne Beschnitt**

Galerie-Bilder werden jetzt mit `object-fit: contain` dargestellt — egal ob
Quer- oder Hochformat, das ganze Bild ist sichtbar. Lücken werden von einem
dezenten Sand-Gradient als Karten-Hintergrund elegant aufgefangen.

**Texte gestrafft & schärfer**

- Topbar-Lead: prägnante Vorteilsformulierung
- Highlights-Lead: kündigt Laubengang-Spotlight narrativ an
- Lage-Lead: Bank, Apotheke, Freibad, Linz-Reichweite in einem Satz
- Eckdaten-Tabelle: kombinierte Zeilen statt Wiederholungen

**Bahnhof-Bezeichnung**

Zurück zu **„ÖBB-Hauptbahnhof St. Valentin"** mit dem Hinweis: „Fernverkehr
hält." Reichweiten direkt im Eintrag: *Linz 15 Min · Wien 1 h 10 Min*.

## Was bereits in v9 enthalten war

- 10 Galerie-Platzhalter mit Smart-Fallback (JPG → SVG)
- Lage-Icons als SVG (statt Emojis), 9 individuelle Akzentfarben
- Drei neue Akzentfarben (Rose, Sky, Plum)
- Postbox-Icons als SVG
- Quickfacts mit Farb-Akzenten

## Was bereits in v8 enthalten war

- Geo-Position auf 48.172245 / 14.519771 korrigiert
- JSON-LD `hasMap` für besseres Google-Snippet
- Quickfacts-Layout perfektioniert

## Dateien

| Datei                  | Zweck                                          |
|------------------------|------------------------------------------------|
| `index.html`           | Die Hauptseite                                 |
| `styles.css`           | Aussehen + Apple-Style-Effekte                 |
| `script.js`            | Slideshow, Lightbox, Counter, Tilt, Spotlight  |
| `README.md`            | Diese Datei                                    |
| `images/gallery-*.svg` | 10 schöne Platzhalter (bereits enthalten)      |
| `images/hero*.svg`     | 4 Slideshow-Platzhalter (bereits enthalten)    |

## Eigene Fotos einfügen

Lege deine Fotos einfach in den `images/`-Ordner mit folgenden Namen — die
Platzhalter werden automatisch ersetzt, kein HTML-Edit nötig:

- Hero-Slideshow: `hero.jpg`, `hero-2.jpg`, `hero-3.jpg`, `hero-4.jpg`
- Galerie: `gallery-1.jpg` … `gallery-10.jpg`

**Bildformate**: dank `object-fit: contain` in der Galerie sind sowohl
Querformat- als auch Hochformat-Fotos vollständig sichtbar. Es gibt keinen
Beschnitt. Bei stark unterschiedlichen Aspektverhältnissen entstehen leichte
Lücken am Rand, die der Sand-Gradient des Karten-Hintergrunds elegant
auffängt.

Empfohlen: ca. 1600 × 1067 px (3:2), JPEG, 70–80 % Qualität, < 350 KB pro
Bild.

Galerie-Reihenfolge (anhand der Platzhalter-Beschriftung):

1. Wohnzimmer (Hochformat-Card)
2. Küche
3. Schlafzimmer
4. Terrasse (Querformat-Card)
5. 2. Schlafzimmer
6. Eingangsbereich
7. Laubengang
8. Außenansicht
9. Badezimmer
10. Tiefgarage / Keller

## Daten

- Daniel Penzendorfer · 0664 / 190 20 24 · Daniel.Penzendorfer@icloud.com
- Instagram: @penzmann
- Adresse: Siegfriedstraße 3, 4300 St. Valentin (3. Stock)
- Map-Pin: 48.172245° N / 14.519771° E
- OSM-Link: https://www.openstreetmap.org/#map=19/48.172245/14.519771

## Schnellstart

1. (Optional) Eigene Fotos in `images/` legen — Platzhalter sind bereits da
2. Auf GitHub hochladen, Pages aktivieren
3. Fertig — Link teilen

## Lokal testen

Doppelklick auf `index.html` — funktioniert sofort, mit Platzhaltern.

## DSGVO / ECG

Impressum-Modal (Footer) enthält die nach § 5 ECG / § 25 MedienG
vorgeschriebenen Daten. Kein Tracking, kein Analytics. Google Fonts und
OpenStreetMap werden extern geladen (im Impressum erwähnt).

---

Privater Verkauf, keine kommerzielle Nutzung.
