# Design: PLATFORM Café & Bar (Phase 2, ergänzt in Phase 3)

Grundlage: die Fotos F1–F5 (siehe `docs/material.md`). Jede Entscheidung nennt ihr Quellfoto.

**Einordnung:** Website einer Café-Bar in der Bahnhofsunterführung Kornwestheim, für Leute aus der Stadt und Pendler. Ehrlich, warm, abends rot beleuchtet. Kein Luxus, keine Cocktail-Lounge: Bier vom Fass, Kaffee ab halb neun, Fußball auf vier Bildschirmen.

---

## 1. Farben

Die Fotos sind abends unter warmem Licht entstanden und haben einen deutlichen Rot-Orange-Stich. Gemessen wurde der Median einer Fläche. Danach wurde der Wert so weit ausgeglichen, wie der Raum bei normalem Licht aussehen würde.

| Name | Hex | Gemessen | Quelle | Verwendung |
|---|---|---|---|---|
| **Decke** | `#221918` | `#27120f` / `#221518` | F3, F4: dunkle Decke mit offenem Lüftungskanal | Grundfläche oben und unten, Text auf hellen Flächen |
| **Neonrot** | `#e3141c` | `#e61118` | F3, F4: Leuchtschrift „PLATFORM“ an der Wand | Name im Kopf, große Statuszeile, Knöpfe, die offene Zeit im Tagesfahrplan |
| **Eiche** | `#c08550` | `#bd814b` | F3: Eichenboden links vorn, Latten an der Wand | Farbfläche über die ganze Breite für „Was dich erwartet“ |
| **Kartenweiß** | `#e7e5e0` | `#aca89d` (Papier im Schatten) | F1: Papier der laminierten Getränkekarte | Fläche der Getränkekarte, Text auf dunklem Grund |
| **Edelstahl** | `#8f8985` | `#5f4b4b` (unter Rotlicht) | F5: Kühlschubladen und Zapfsäule hinter dem Tresen | Trennlinien, Nebentext |

**Kontraste (WCAG 2.1 AA), nachgerechnet:**
- Kartenweiß auf Decke: 13,6 : 1
- Decke auf Eiche: 5,5 : 1
- Decke auf Kartenweiß: 13,6 : 1
- Weiß `#fffaf7` auf Neonrot (Knöpfe): 4,7 : 1
- Neonrot auf Decke: 3,6 : 1. **Nur für große Schrift ab 24 px**, nie für Fließtext oder kleine Links.
- Für kleinen roten Text auf Kartenweiß gibt es ein dunkleres Rot `#b3121a` (5,5 : 1).

**Bewusst nicht verwendet:**
- **Gold auf Schwarz** aus dem Logo (F2), weil es auf der Verbotsliste steht.
- **Bernstein der Lichterketten** (F3 `#f9d096`), weil es auf Dunkel sofort wie Gold auf Schwarz aussieht.
- **Grün der Spielautomaten** (F5).
- **Budweiser-Rot** der Kühlschränke. Das ist Werbung, nicht die Bar.

---

## 2. Schriften

| Rolle | Schrift | Lizenz | Begründung |
|---|---|---|---|
| Überschriften, Statuszeile, Name | **Tilt Neon** | SIL OFL | Die Leuchtschrift „PLATFORM“ an der Wand (F3, F4) ist aus gleichmäßig dicken, runden Röhren gebogen. Tilt Neon ist genau so gebaut. Sie wird flach gesetzt, ohne Leuchteffekt. |
| Fließtext, Karte, Zeiten | **Barlow** (Normal 400, Halbfett 600) | SIL OFL | Ruhige Grotesk mit leicht gerundeten Ecken, angelehnt an Schilder im Verkehr. Das passt zur Unterführung am Bahnhof und zu den runden Röhren der Leuchtschrift. Schlichte Null ohne Strich, Ziffern gleicher Breite für Preise. |

- Beide Schriften liegen als WOFF2 (nur lateinischer Zeichensatz) in `public/fonts`, mit Lizenzdatei. Es geht keine Anfrage an Google.
- Verworfen: Atkinson Hyperlegible Next. Ihre Null ist immer durchgestrichen, auf der Karte stand dann „3,ØØ €“.
- Fließtext ist 18 px groß, Zeilen sind höchstens 66 Zeichen lang (`max-width: 66ch`).
- Preise stehen in Ziffern gleicher Breite (`tabular-nums`) und rechtsbündig.

---

## 3. Das eine Element, das man sich merkt: der Tagesfahrplan

Der Vorschlag aus dem Auftrag war: Der Öffnungsstatus ist die große Aussage ganz oben. Den übernehme ich und ergänze ihn um etwas, das nur diese Bar hat.

**PLATFORM ist an jedem Tag rund 20 Stunden offen.** Morgens ab 8:30 Café, nachts Bar bis 3 Uhr, am Wochenende bis 5 Uhr. Zu ist nur in den frühen Morgenstunden. Das kann sonst kaum ein Lokal in Kornwestheim sagen, und es passt zum Bahnhof.

Deshalb steht ganz oben:

```
Jetzt offen.
Bis 3 Uhr.
```

Darunter ein schmaler **Fahrplan über 24 Stunden**, wie eine Zeitleiste am Gleis: Stundenstriche von 0 bis 24 Uhr, die offene Zeit als dicke neonrote Linie, die Zeit, in der zu ist, als dünne gestrichelte Linie. Eine kleine Markierung zeigt, wo „jetzt“ ist.

- **Woher:** runde Wanduhr (F5, zu unscharf für „Bahnhofsuhr“), Uhr im Logo (F2), „Am Gleis“ (F2), die Öffnungszeiten-Grafik (F2), die Leuchtschrift (F3).
- **Bewegung, der einzige Moment der Seite:** Beim Laden zieht die rote Linie in rund 0,8 Sekunden von 8:30 Uhr bis zur aktuellen Uhrzeit. Bei `prefers-reduced-motion` steht sie sofort.
- **Ohne JavaScript:** Statt „Jetzt offen“ steht „Täglich ab 8:30 offen“. Der Fahrplan zeigt die Zeiten ohne Markierung, die normale Zeitentabelle bleibt sichtbar.
- **Kein Fortschrittsbalken:** Es gibt keine graue Hintergrundspur und keine Prozentangabe. Das ist ein Zeitstrahl mit Strichen.

---

## 4. Bilder

- **F3** quer ist das Hauptbild am Desktop, **F4** hochkant das Hauptbild am Handy (`<picture>` mit eigenem Ausschnitt).
- **Bildschirme mit Fußballübertragung** werden in den Kopien dunkel gesetzt, als wären sie aus. Die zwei Bildschirme mit der Getränkekarte der Bar bleiben.
- **F5** nur als Ausschnitt: Fenster mit Lichterketten, Lok-Zeichnung, Straßenbahn-Gemälde. Spielautomaten und Kühltheke liegen außerhalb des Ausschnitts.
- **Farbkorrektur für alle Bilder gleich:** Rotstich leicht zurücknehmen (−6 % Sättigung im Rot), Schatten minimal anheben. So wirken alle Bilder wie aus einem Raum, ohne den roten Abend zu verlieren.
- **Größen** gezielt unterschiedlich: Hauptbild randlos über die volle Breite, später ein schmaler hochkanter Ausschnitt neben Text, ein Detail (Gemälde und Fenster) quer über die Kante zweier Flächen. Kein Raster aus gleich großen Bildern.
- **Ausschnitte aus Phase 3** (alle in `tools/bilder_vorbereiten.py`, Originale unberührt):
  - `gastraum-drahtleuchte` aus F4: hoher Streifen durch den Raum, oben die goldene Drahtleuchte, darunter Tresen mit Lichtleiste und Holzstühle. Am Desktop links in „Morgens Café, abends Bar“.
  - `gastraum-fensterfront` aus F5: Panorama von der Glastür bis zum Fenster mit Lichterketten, die Bilder an der Wand nur nebenbei. Für die Geschichte. Gast an der Tür mit Einwilligung, fremdes Plakat weich, Spielautomaten außerhalb.
  - `glastuer-unterfuehrung` aus F5: fast quadratisch, Glastür, Gast, Tresen, Fenster. Für `/anfahrt` (ein Außenfoto ist laut Bar nicht nötig).
- **Dateinamen** sprechen für sich, z. B. `platform-bar-kornwestheim-tresen-abends.jpg`. Die Originale bleiben unberührt.

---

## 5. Raster und Aufbau

Desktop: 12 Spalten, Rand 5 vw. Handy: eine Spalte, Rand 20 px. Abschnitte trennen sich durch Farbflächen über die ganze Breite, nie durch Kästen.

### Startseite, Handy (360–430 px)

```
┌──────────────────────────────┐
│ PLATFORM            Karte    │  Kopf: Name in Tilt Neon, neonrot
│                              │  (wie die Leuchtschrift), Decke
│ Café & Bar am Bahnhof        │  H1, 20 px, Kartenweiß
│ Kornwestheim                 │
│                              │
│ Jetzt offen.                 │  Statuszeile Tilt Neon ca. 64 px
│ Bis 3 Uhr.                   │  neonrot
│                              │
│ 0   6  ▏  12    18    24     │  Tagesfahrplan
│ ┄┄┄┄┄━━━━━━━━━━━━━━━━━━━━━━  │  rot = offen, ┄ = zu
│ So–Do 8:30–3, Fr+Sa 8:30–5   │
│                              │
│                              │  (Knöpfe Anrufen/WhatsApp nur am
│                              │  Desktop, am Handy steht beides in
│                              │  der festen Leiste unten)
├──────────────────────────────┤
│██████████████████████████████│  Foto F4 hochkant, randlos
│██████████████████████████████│
│██████████████████████████████│
├──────────────────────────────┤
│ EICHE-Fläche                 │  „Was dich erwartet“: kurze Absätze
│ Kaffee ab halb neun …        │  Text, keine Icons, kein Raster
│ Fußball auf Sky und DAZN …   │
├──────────────────────────────┤
│ KARTENWEISS-Fläche           │  Auszug der Karte
│ Vom Fass                     │  gesetzt wie Papier
│ Spaten Münchner Hell 0,5 l  4,20 €
│ …                            │
│ Ganze Karte ansehen          │
├──────────────────────────────┤
│ … Geschichte, Zeiten, Anfahrt│  (Phase 3)
├──────────────────────────────┤
│ Anrufen │ WhatsApp │ Karte   │  feste Leiste unten, 56 px,
└──────────────────────────────┘  Seite hat unten gleich viel Abstand
```

### Startseite, Desktop (1440 px)

```
┌───────────────────────────────────────────────────────────────────────┐
│ PLATFORM                               Karte   Anfahrt   Anrufen      │
├───────────────────────────────┬───────────────────────────────────────┤
│ Café & Bar am Bahnhof         │                                       │
│ Kornwestheim                  │                                       │
│                               │         Foto F3 quer, läuft bis       │
│ Jetzt offen.                  │         an den rechten Rand,          │
│ Bis 3 Uhr.                    │         oben bündig mit dem Kopf      │
│                               │                                       │
│ [Anrufen] [Per WhatsApp]      │                                       │
│  Spalten 1–5                  │  Spalten 6–12, randlos rechts         │
├───────────────────────────────┴───────────────────────────────────────┤
│ 0    3    6    9    12    15    18    21    24                        │  Fahrplan über
│ ━━━━━┄┄┄┄┄┄━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │  die ganze Breite
├───────────────────────────────────────────────────────────────────────┤
│ EICHE   Spalten 2–7: Text „Was dich erwartet“  │ Spalten 9–12: Detail │
├───────────────────────────────────────────────────────────────────────┤
│ KARTENWEISS  Spalte 1–3: Sprungmarken │ Spalten 4–10: Liste mit Preisen│
└───────────────────────────────────────────────────────────────────────┘
```

### Karte (`/karte`)
Kartenweiße Seite. Oben die Kategorien als Sprungmarken in einer Zeile, die auf dem Handy waagerecht scrollt. Darunter jede Kategorie als Überschrift in Tilt Neon. Die Positionen stehen links, Menge und Preis rechtsbündig in festen Spalten. Pünktchenlinien gibt es keine, die Zeilen trennt nur Luft. Kennzeichnungen wie (1,J) stehen klein hinter dem Namen. Die Legende kommt ans Ende, sobald die Bar sie geliefert hat.

---

## 6. Regeln für Bedienelemente
- **Rahmen** nur für Bedienbares: Knöpfe und Sprungmarken.
- **Knöpfe:** eckig (Radius 2 px), Neonrot mit weißem Text oder ein 2 px Rahmen in Kartenweiß. Überall dieselbe Form.
- **Fokus:** 3 px Linie in Kartenweiß bzw. Decke mit 3 px Abstand, auf jeder Fläche sichtbar.
- **Links im Text:** unterstrichen, kein Pfeil dahinter.
- **Feste Leiste unten (Handy):** „Anrufen“, „WhatsApp“, „Karte“. Sie ist 56 px hoch und hat einen Rand gegen die Leiste am iPhone. Der Seitenfuß bekommt unten 56 px mehr Abstand, damit nichts verdeckt wird.

---

## 7. Selbsttest: Könnte das Design auch für ein Café, eine Agentur oder eine andere Bar durchgehen?

**Erster Entwurf (verworfen):** Dunkle Seite, rote Überschriften in Leuchtschrift-Optik, Foto vom Tresen, Karte als Liste. **Ergebnis:** Das könnte jede Sportsbar mit Neonschild sein. Mit hellem Grund wäre es jedes Café.

**Was ich geändert habe:**
1. **Ein Bild-Motiv aus der Bar, statt einer Schrift in Leuchtoptik:** Der Tagesfahrplan zeigt die echten Zeiten dieser Bar (8:30 bis 3 Uhr bzw. 5 Uhr). Dieselben Linien hätte keine andere Bar.
2. **Ort als Inhalt:** „Unterführung“, „am Gleis“ und „Bahnhof Kornwestheim“ stehen in H1, Statuszeile und Text. Das ist kein Deko-Ortsstreifen.
3. **Der echte Schriftzug der Bar:** Der Name im Kopf folgt der Leuchtschrift an der Wand (F3), nicht einer erfundenen Marke.
4. **Eichenfläche statt Creme:** Die helle Fläche kommt vom Boden (F3), die Kartenfläche vom Papier der echten Karte (F1). Das schließt die Kombination Creme, Serif und Terrakotta aus.
5. **Karte in der Reihenfolge der gedruckten Karte:** Bud-Bier-Aktion, Bier, Prosecco & Spritz, Champagner, Wein, Weinschorle, Spirituosen, Longdrinks, Kaffee & Tee, To Go. Die Nummern 02–08 lasse ich weg, weil 01 fehlt.
6. **Kein Logo-Nachbau, keine Fake-Abzeichen.** Ohne Logo bleibt die Bar erkennbar an Rot, Eiche, Fahrplan, Lok- und Straßenbahn-Gemälde.

---

## 8. Phase 3: Übergänge und neue Abschnitte

Wunsch nach der Vorschau: schöner, flüssigere Übergänge. Umgesetzt, ohne die Regel „genau ein Bewegungsmoment“ zu brechen. Der Tagesfahrplan bleibt der einzige Moment, der von selbst läuft.

- **Seitenwechsel:** Die Seiten blenden in 0,28 s ineinander (View Transitions, nur CSS, kein JavaScript). Kopf und Leiste unten bleiben dabei stehen. Bei „weniger Bewegung“ ist das aus.
- **Fotos bündig in der Fläche (geändert am 18.12.):** Die erste Fassung ließ die Fotos über die Kante zweier Flächen ragen. Das wirkte wie aufgeklebt. Jetzt ist jedes Foto ein Teil seiner Fläche: Es geht bis an den Bildschirmrand, und seine Kanten sind die Kanten der Fläche.
  - Startseite oben: rechts über die ganze Höhe der dunklen Fläche, vom Kopf bis zur Eiche.
  - „Morgens Café, abends Bar“: hoher Streifen am linken Rand, von Kante zu Kante der Eichenfläche.
  - Geschichte: Panorama über die ganze Breite, seine Oberkante ist die Kante zur Karte.
  - Anfahrt: wie die Startseite oben.
  - Am Handy liegen alle Fotos randlos über die ganze Breite und enden genau an der nächsten Fläche.
- **Häufige Fragen zum Aufklappen:** eingebautes `<details>`, also ohne JavaScript und mit Tastatur bedienbar. Linien zwischen den Fragen sind erlaubt, weil jede Zeile bedienbar ist. Ein Plus wird beim Öffnen zum Minus, die Antwort gleitet in 0,32 s auf (bei „weniger Bewegung“ sofort).
- **Hover und Fokus:** Knöpfe wechseln die Farbe in 0,2 s. Der Unterstrich im Menü wächst von links. Links werden beim Zeigen kräftiger.
- **Karte:** Die Sprungleiste markiert die Kategorie, die gerade im Bild ist. Am Handy bleibt sie oben stehen und zieht die Markierung in die Mitte.
- **Rote Fläche (Öffnungszeiten):** einmal pro Seite, Rot der Leuchtschrift (F3). Weiß darauf hat 4,6 : 1, der Knopf ist dunkel mit hellem Text.

**Reihenfolge der Flächen auf der Startseite:** dunkel (Status, Fahrplan, Foto), Eiche (Morgens Café, abends Bar), Papier (Auszug aus der Karte), dunkel (Panorama, Familienbetrieb am Bahnhof), Rot (Öffnungszeiten, Route), Eiche (Häufige Fragen), dunkel (Fuß). Keine zwei Abschnitte nacheinander sind gleich gebaut.

**Noch offen für Phase 4:** Am Tablet (768 px) gilt noch die Handy-Anordnung in einer Spalte. Sie ist sauber, lässt aber rechts viel Platz.

