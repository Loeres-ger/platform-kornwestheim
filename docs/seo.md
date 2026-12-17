# SEO-Plan – PLATFORM Café & Bar (Phase 2)

## Ausgangslage
- **Ort:** Bahnhofsunterführung Kornwestheim. Die genaue Adresse fehlt noch.
- **Das Lokal:** Café am Morgen, Bar am Abend, Live-Sport, Raucherbereich, nur Getränke.
- **Online:** Noch keine Domain, kein Google-Profil, keine alte Website. Es gibt also keine Weiterleitungen und keine Altlasten.
- **Was die Bar nicht ist:** Eine Cocktailbar. Die Karte hat Spritz und Longdrinks, aber keine Cocktails. „Cocktailbar Kornwestheim“ wird deshalb erst Thema, wenn die Cocktailkarte da ist.

## Schwerpunkt auf der Startseite
Laut Auftrag steht „Bar und Kneipe in [Stadt]“ vorn. Ich schlage vor, **„Bar“ und „Café“** nach vorn zu stellen, weil die Bar sich selbst so nennt (Logo F2). „Kneipe“ und „Sportsbar“ kommen natürlich im Text vor, dazu der Bahnhof als Ortsangabe, weil man so nach ihr sucht („Bar am Bahnhof Kornwestheim“). **Bitte bestätigen** (siehe Frage in STOPP 2).

## Seiten, Suchbegriffe, Title, Beschreibung, H1

Längen sind nachgezählt. Title bis ca. 60 Zeichen, Beschreibung bis ca. 155.

### `/` Startseite
- **Suchbegriffe:** Bar Kornwestheim, Kneipe Kornwestheim, Café Bahnhof Kornwestheim, Sportsbar Kornwestheim, Bar am Bahnhof Kornwestheim
- **Title (45):** `PLATFORM | Café & Bar am Bahnhof Kornwestheim`
- **Beschreibung (151):** `Café und Bar in der Bahnhofsunterführung Kornwestheim. Täglich ab 8:30 offen, Fr und Sa bis 5 Uhr. Bier vom Fass, Kaffee, Longdrinks, Fußball live.`
- **H1:** `Café & Bar am Bahnhof Kornwestheim`

### `/karte`
- **Suchbegriffe:** Getränkekarte PLATFORM, PLATFORM Kornwestheim Preise, Bier vom Fass Kornwestheim
- **Title (49):** `Getränkekarte | PLATFORM Café & Bar Kornwestheim`
- **Beschreibung (148):** `Die ganze Getränkekarte vom PLATFORM in Kornwestheim: Spaten und Franziskaner vom Fass, Spritz, Longdrinks, Kaffee und Getränke to go. Mit Preisen.`
- **H1:** `Getränkekarte` mit zweiter Zeile `PLATFORM Café & Bar am Bahnhof Kornwestheim`
- Es gibt keine Speisekarte, weil die Bar kein Essen hat. Deshalb wird nicht auf „Speisekarte“ optimiert.

### `/anfahrt`
- **Suchbegriffe:** PLATFORM Kornwestheim Adresse, PLATFORM Kornwestheim Öffnungszeiten, Bar Bahnhof Kornwestheim
- **Title (52):** `Anfahrt und Öffnungszeiten | PLATFORM Kornwestheim`
- **Beschreibung (147):** `So findest du das PLATFORM: in der Unterführung am Bahnhof Kornwestheim, mit S4 und S5 erreichbar. Täglich ab 8:30 offen, Fr und Sa bis 5 Uhr.`
- **H1:** `So findest du uns` mit zweiter Zeile `PLATFORM Café & Bar am Bahnhof Kornwestheim` (eine H1, zwei Zeilen)
- **S-Bahn geprüft (Dezember 2026):** S4 und S5 halten am Bahnhof Kornwestheim, Haltestelle „Kornwestheim Pbf“. Regionalzüge sind in den Quellen widersprüchlich, deshalb nicht genannt.
- **Adresse:** Bahnhofstraße 14, 70806 Kornwestheim. Parken bleibt bewusst weg, ein Außenfoto ist laut Bar nicht nötig.

### `/cocktails` (später)
- **Suchbegriffe:** Cocktails Kornwestheim, Cocktailbar Kornwestheim
- Wird erst gebaut, wenn die Cocktailkarte da ist. Title, Beschreibung und H1 schreibe ich dann.

### Vorschlag: `/fussball` (nur wenn ihr wollt)
- **Suchbegriffe:** Fußball schauen Kornwestheim, Sportsbar Kornwestheim, Bundesliga / Champions League Kornwestheim
- **Bedingung:** Ihr nennt, was ihr zeigt (Wettbewerbe, Sender). Ohne echte Angaben gibt es diese Seite nicht.

### `/impressum`, `/datenschutz`
- **Title:** `Impressum – PLATFORM Kornwestheim`, `Datenschutz – PLATFORM Kornwestheim`
- Werden indexiert, sind aber nicht in der Hauptnavigation. Sie sind aus dem Fuß jeder Seite verlinkt.

## Strukturierte Daten (JSON-LD `BarOrPub`)
Alles kommt aus `content/bar.yaml`.

```
@type: BarOrPub
name: PLATFORM Café & Bar
address: PLATZHALTER (Straße, Hausnummer, PLZ) Kornwestheim, DE
geo: PLATZHALTER (Koordinaten des Eingangs)
telephone: PLATZHALTER
url: PLATZHALTER (Domain)
image: Fotos F3, F4
priceRange: €
servesCuisine: –   (kein Essen, Feld entfällt)
paymentAccepted: Bargeld, EC-Karte, Kreditkarte, Apple Pay, Google Pay   (Bargeld bestätigt am 18.12.)
openingHoursSpecification:
  - Mo, Di, Mi, Do, So   opens 08:30   closes 03:00
  - Fr, Sa               opens 08:30   closes 05:00
menu: /karte
sameAs: Instagram/Facebook, sobald genannt
amenityFeature: WLAN, stufenloser Zugang, barrierefreies WC, Raucherbereich
```

- Auf den Unterseiten kommt zusätzlich `BreadcrumbList` dazu.
- Es gibt keine Bewertungen und keine Sterne.

## Lokale Signale (nur bestätigte)
- **Bestätigt:** Kornwestheim, Bahnhof, Unterführung.
- **Geprüft und im Text:** S-Bahn S4 und S5.
- **Noch nicht bestätigt, deshalb nicht im Text:** Ausgang, Parkplätze, bekannte Orte in Laufweite.

## Technik
- `sitemap.xml`, `robots.txt`, Canonicals auf die künftige Domain
- Open-Graph-Bild aus F3, eine H1 pro Seite, 404-Seite
- **Die Vorschau hat `noindex`.** Die Live-Version bekommt es nicht, das schaltet ein einziger Schalter in `content/bar.yaml` um.
- **Hosting bei ALL-INKL:** Die Seite wird statisch hochgeladen, Weiterleitungen (z. B. von `www` auf ohne oder umgekehrt) laufen über `.htaccess`.

## Umgesetzt in Phase 3
- **JSON-LD** aus `src/lib/seo.ts`: `BarOrPub` auf Startseite und Anfahrt, nur mit bekannten Feldern. Adresse, Telefon und Koordinaten kommen automatisch dazu, sobald sie in `content/bar.yaml` stehen. Zahlungsarten nur die bestätigten, Bargeld seit 18.12. dabei.
- **Häufige Fragen** (Startseite): neun Fragen, Antworten direkt aus `bar.yaml` und der Karte. Das `FAQPage`-JSON-LD nimmt denselben Text, ein Test beim Bauen hat bestätigt, dass jede Frage wortgleich auf der Seite steht. Seit 18.12. lassen sich die Fragen aufklappen (`<details>`). Die Antworten stehen trotzdem im HTML, Google liest zugeklappte Inhalte mit, und die Suche im Browser klappt sie von selbst auf.
  - Ehrlich gesagt: Google zeigt die aufklappbaren FAQ-Ergebnisse seit 2023 nur noch für Behörden- und Gesundheitsseiten. Die Fragen helfen trotzdem: Sie beantworten typische Suchen („hat … offen“, „kann man dort Fußball schauen“) im Text, und KI-Suchen und Bing lesen sie gut.
- **BreadcrumbList** auf allen Unterseiten.
- **sitemap.xml** und **robots.txt** werden beim Bauen erzeugt. In der Vorschau sperrt robots.txt alles, live verweist sie auf die Sitemap.
- **Teilbild** 1200 × 630 aus F3 (`public/bilder/platform-bar-kornwestheim-teilen.jpg`), Favicon: rotes P in Tilt Neon.
- **Saubere Adressen:** `build.format: file` und `.htaccess`, damit `/karte` ohne Schrägstrich am Ende läuft, so wie die Canonicals. Die `.htaccess` ist auf dem Apache bei ALL-INKL noch nicht getestet.
- **`npm run pruefen`** listet alle PLATZHALTER, fehlende Koordinaten und die fehlende Legende. Vor dem Start muss die Liste leer sein.

## Testseite (GitHub Pages)

- Adresse: https://loeres-ger.github.io/platform-kornwestheim/. Der Workflow setzt `SITE_URL` und `BASE_PATH`, daraus entstehen OG-Bild, JSON-LD und Sitemap mit dieser Adresse.
- `vorschau: true` bleibt: `noindex, nofollow` auf jeder Seite und kein Canonical, damit die Testadresse nicht bei Google landet.
- Sobald die eigene Domain da ist: `domain` in `content/bar.yaml` setzen, dann gilt sie überall statt der Testadresse.
