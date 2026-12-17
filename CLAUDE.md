# PLATFORM Café & Bar – Website

Vollständiger Auftrag: `docs/masterprompt.md` (gilt weiter, bei Zweifeln dort nachlesen).
Bestandsaufnahme: `docs/material.md`.
Beide liegen nur lokal (in `.gitignore`), genau wie die Originalfotos.

## Stand
- Phase 1 erledigt, STOPP 1 beantwortet (Antworten oben in `docs/material.md`).
- Phase 2 fertig, STOPP 2 freigegeben (Wunsch: schönere, flüssigere Übergänge, SEO-tauglicher Text mit Sitemap und Fragen).
- Phase 3 fertig: alle Seiten (`/`, `/karte`, `/anfahrt`, `/impressum`, `/datenschutz`, 404), JSON-LD, Sitemap, robots.txt, `.htaccess`. Screenshots in `docs/vorschau/phase-3/`.
- Runde am 18.12.: Fotos bündig in den Flächen, Geschichte als Familienbetrieb, Fragen zum Aufklappen, Adresse, Bargeld, Feiertage normal, Parken leer.
- Testseite seit 18.12. auf GitHub Pages: Repository `Loeres-ger/platform-kornwestheim`, Adresse https://loeres-ger.github.io/platform-kornwestheim/ (Okay des Nutzers für diese Testseite).
  - Jeder Push auf `main` veröffentlicht sofort. Pushen nur nach Okay.
  - `testseite.aktiv: true` in `content/bar.yaml`: Impressum und Datenschutz nennen Elias Zarga als Testbetreiber, Fußzeile sagt „Testseite“. Zum echten Start auf `false`.
  - Ohne Nummer öffnen „Anrufen“ und „WhatsApp“ nur das Fenster „Noch keine Nummer hinterlegt“ (`Kontakt.astro`, `KeineNummer.astro`). Keine private Nummer eintragen.
  - Links und Dateien immer über `url()` aus `src/lib/pfad.ts`, weil die Seite in einem Unterordner liegt.
  - Der lokale Branch `verlauf-lokal` enthält die Originalfotos und das Video. Nie pushen.
- Als Nächstes Phase 4 (Abnahmeliste Abschnitt 8, Tablet-Anordnung, Lighthouse), dann Phase 5.
- Offene Daten listet `npm run pruefen`.
- Vorschau ansehen: `npx astro build`, dann `npx astro preview`. Screenshots neu: `GERAETE=handy-360,tablet-768,desktop-1440 node tools/screenshots.mjs http://localhost:4321 docs/vorschau/phase-3` (nutzt das installierte Edge; `SEITEN=` grenzt Seiten ein).
- Tests: `npm test` (Öffnungszeiten, auch Zeitumstellung).
- Nichts veröffentlichen ohne ausdrückliches Okay.

## Grundregeln
- Nichts erfinden. Nur Fakten aus Eckdaten und Material. Unklares markieren und fragen.
- Fehlende Daten (Adresse, Telefon, E-Mail, Impressum, Social, Domain, Legende der Kennzeichnungen) stehen als `PLATZHALTER` in `content/bar.yaml`. Vor dem Start muss keiner mehr übrig sein.
- Originalfotos (`WhatsApp …` im Projektordner) nie verändern, nur Kopien bearbeiten.
- `/cocktails` erst bauen, wenn die Cocktailkarte der Bar da ist.
- Kein Essen auf der Karte, nur Getränke. Geldspielgeräte nicht bewerben und nicht zeigen.
- Hosting voraussichtlich ALL-INKL (Apache): Weiterleitungen über `.htaccess`.

## Design (Kurzform Abschnitt 3)
- Look aus dieser Bar ableiten (Neonrot, Eiche, Anthrazit, goldene Drahtleuchten, Bahn-Thema). Zu jeder Entscheidung das Quellfoto in `docs/design.md` nennen.
- Keine Inhalte in Karten, Kacheln oder Boxen mit Rahmen, runden Ecken, Schatten. Rahmen nur für Bedienbares.
- Verboten: drei gleiche Spalten mit Icon, Bento-Raster, Glas-Effekt, Deko-Verläufe, leuchtende Ränder, Versal-Zeile über Überschriften, einzelnes Wort kursiv/farbig, 01/02/03 ohne echte Reihenfolge, Emojis/Icon-Sammlungen, Pfeile hinter Links, gleiches Einblenden beim Scrollen, Zähler, Logo-Leisten, erfundene Zitate/Bewertungen, Stock- und KI-Bilder.
- Verbotene Schriften: Inter, Roboto, Poppins, Montserrat, Playfair Display, Cormorant, Fraunces, DM Serif, Instrument Serif, Space Grotesk.
- Kein Klischee: kein Creme + Serif + Terrakotta, keine Holz-/Kreidetextur, keine Fake-Stempel/„Est.“, kein Schwarz mit Gold (Logo bleibt, Seitenfarben kommen aus dem Raum).
- Trennung durch Abstand, Schriftgröße, vollflächige Farbflächen, Bildkanten. Bilder groß und unterschiedlich, nie ein gleichförmiges Raster. Asymmetrisch auf gemeinsamem Raster, aufeinanderfolgende Abschnitte verschieden gebaut.
- Eine Überschriftenschrift mit Charakter + ruhige Textschrift, freie Lizenz, lokal. Fließtext ≥ 17 px, Zeilen ≤ ca. 70 Zeichen.
- Genau ein Bewegungsmoment, `prefers-reduced-motion` beachten.
- Texte: Deutsch, per Du, kurze Sätze, konkret. Nicht: „Willkommen bei“, „Genuss trifft“, „mehr als nur eine Bar“, „Ambiente“, „Erlebnis“, „einzigartig“, „unvergesslich“, „Tauche ein“, „im Herzen von“. Buttons sagen, was passiert („Anrufen“, „Per WhatsApp schreiben“, „Karte ansehen“, „Route öffnen“).

## Seiten (Kurzform Abschnitt 4)
- `/` Öffnungsstatus, Foto, Anrufen/WhatsApp, was die Bar ausmacht, Kartenauszug, Geschichte, Zeiten, Anfahrt
- `/karte` komplette Karte als Text, gesetzt wie auf Papier, Sprungmarken, Preise sauber ausgerichtet, kein PDF als Hauptversion
- `/anfahrt` Adresse, Zeiten, ÖPNV, Parken, Außenfoto
- `/impressum`, `/datenschutz`
- Jede Seite eigener Inhalt, keine Seiten für Nachbarorte.
- Handy: schlanke Leiste unten mit „Anrufen“, „WhatsApp“, „Karte“, verdeckt nichts.
- Öffnungsstatus: Europe/Berlin, Zeiten über Mitternacht korrekt, Ruhetage und Sonderzeiten, ohne JS bleibt die Tabelle sichtbar, automatische Tests (auch Zeitumstellung).

## SEO (Kurzform Abschnitt 5)
- Title (≤ ca. 60 Z.) und H1 nennen Art der Bar und Stadt, Beschreibung ≤ ca. 155 Z., jede Seite eigene.
- Name, Adresse, Telefon aus einer einzigen Datei (`content/bar.yaml`), überall identisch mit dem Google-Profil.
- JSON-LD `BarOrPub` (Adresse, Geo, Telefon, URL, Bilder, priceRange, openingHoursSpecification mit Zeiten über Mitternacht in einem Eintrag, menu, sameAs), Unterseiten mit `BreadcrumbList`. Keine eigenen Sternebewertungen.
- Lokale Signale nur geprüft. Bilder: sprechende Dateinamen, ehrliche Alt-Texte, AVIF/WebP in mehreren Größen, feste Maße, keine Standortdaten.
- sitemap.xml, robots.txt, Canonicals, OG-Bild, eine H1 pro Seite, 404-Seite, Vorschau `noindex`, Live ohne. Alte URLs per 301.
- Nicht: Keyword-Wiederholung, versteckter Text, gekaufte Links, Fake-Bewertungen, KI-Füllartikel.

## Technik
Astro statisch, TypeScript, eigenes CSS mit Variablen, kein UI-Baukasten. JS nur für Öffnungsstatus und Kartenansicht. Inhalte in `content/bar.yaml` und `content/karte.yaml`. Keine fremden Server beim Laden, keine Tracker, kein Cookie-Banner. WCAG 2.1 AA.
