# PLATFORM Café & Bar, Kornwestheim (Testseite)

Website für die PLATFORM Café & Bar in der Unterführung am Bahnhof Kornwestheim.

**Das ist zurzeit nur eine Testseite.** Sie stammt nicht vom Betreiber der Bar. Elias Zarga
hat sie mit Einverständnis des Inhabers zum Testen online gestellt. Angaben ohne Gewähr.

## Bauen

```sh
npm ci
npm test        # Öffnungszeiten, auch über Mitternacht und bei Zeitumstellung
npm run build   # fertige Seite in dist/
npm run preview
```

`npm run pruefen` listet alles, was vor dem echten Start noch fehlt.

## Inhalte

- Daten der Bar: `content/bar.yaml`
- Getränkekarte: `content/karte.yaml`

## Veröffentlichung

Jeder Push auf `main` baut die Seite und stellt sie auf GitHub Pages
(`.github/workflows/veroeffentlichen.yml`). Suchmaschinen sind ausgesperrt (`vorschau: true`).

Astro, eigenes CSS, keine Tracker, keine Cookies, Schriften liegen auf demselben Server.
