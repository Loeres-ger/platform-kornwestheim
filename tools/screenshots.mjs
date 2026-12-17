// Screenshots der Vorschau mit dem installierten Edge (keine Browser-Downloads).
// Aufruf: node tools/screenshots.mjs [basis-url] [zielordner]
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const basis = process.argv[2] ?? "http://localhost:4321";
const ziel = process.argv[3] ?? "docs/vorschau";
mkdirSync(ziel, { recursive: true });

const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const seiten = [
  { name: "startseite", pfad: "/" },
  { name: "karte", pfad: "/karte" },
  { name: "anfahrt", pfad: "/anfahrt" },
  { name: "impressum", pfad: "/impressum" },
  { name: "datenschutz", pfad: "/datenschutz" },
  { name: "nicht-gefunden", pfad: "/gibt-es-nicht" },
];
const alleGeraete = {
  "handy-360": { viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  "handy-390": { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  "tablet-768": { viewport: { width: 768, height: 1024 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  "desktop-1440": { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
};
// Auswahl per Umgebungsvariable, z. B. GERAETE=handy-360,desktop-1440
const auswahl = (process.env.GERAETE ?? "handy-390,desktop-1440").split(",");
const geraete = auswahl.map((name) => ({ name, ...alleGeraete[name] }));
const seitenAuswahl = process.env.SEITEN?.split(",");

const browser = await chromium.launch({ executablePath: EDGE });
for (const g of geraete) {
  const { name: gName, ...optionen } = g;
  const kontext = await browser.newContext({ ...optionen, locale: "de-DE", timezoneId: "Europe/Berlin" });
  const seite = await kontext.newPage();
  for (const s of seiten.filter((x) => !seitenAuswahl || seitenAuswahl.includes(x.name))) {
    await seite.goto(basis + s.pfad, { waitUntil: "load" });
    // Lazy-Bilder sofort laden, dann auf alle sichtbaren Bilder warten (höchstens 8 s).
    // Ausgeblendete Bilder (display:none) laden nie, auf die wird nicht gewartet.
    await seite.evaluate(async () => {
      for (const i of document.images) i.loading = "eager";
      const sichtbar = [...document.images].filter((i) => i.getClientRects().length > 0);
      const fertig = Promise.all(sichtbar.map((i) => (i.complete ? Promise.resolve() : i.decode().catch(() => {}))));
      await Promise.race([fertig, new Promise((r) => setTimeout(r, 8000))]);
    });
    await seite.waitForTimeout(1500); // Zeichen-Animation des Fahrplans durchlaufen lassen
    await seite.screenshot({ path: `${ziel}/${s.name}-${gName}-erster-blick.png` });
    // ganze Seite: feste Leiste ausblenden, sonst klebt sie mitten im Bild
    await seite.addStyleTag({ content: ".leiste{display:none!important}" });
    await seite.screenshot({ path: `${ziel}/${s.name}-${gName}-ganz.png`, fullPage: true });
    console.log("fertig:", s.name, gName);
  }
  await kontext.close();
}
await browser.close();
