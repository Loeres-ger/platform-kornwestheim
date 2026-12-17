// Prüft vor dem Start, ob noch etwas fehlt.
//   npm run pruefen          (nach npm run build, dann wird auch dist/ geprüft)
// Meldet: PLATZHALTER in content/*.yaml und in der fertigen Website, fehlende Koordinaten,
// fehlende Legende der Kennzeichnungen, Vorschau-Modus (noindex) noch an.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const funde = [];
const hinweise = [];

// 1. Inhaltsdateien, Kommentare zählen nicht
for (const datei of ["content/bar.yaml", "content/karte.yaml"]) {
  readFileSync(datei, "utf8")
    .split(/\r?\n/)
    .forEach((zeile, i) => {
      const ohneKommentar = zeile.replace(/\s+#.*$/, "").replace(/^\s*#.*$/, "");
      if (ohneKommentar.includes("PLATZHALTER")) funde.push(`${datei}:${i + 1}  ${zeile.trim()}`);
    });
}

const bar = readFileSync("content/bar.yaml", "utf8");
if (/breite:\s*null/.test(bar) || /laenge:\s*null/.test(bar)) funde.push("content/bar.yaml  geo: Koordinaten fehlen (breite/laenge)");
if (/^testseite:\s*\n\s+aktiv:\s*true/m.test(bar)) hinweise.push("content/bar.yaml  testseite.aktiv: true  -> Impressum und Datenschutz zeigen den Testbetreiber. Zum Start auf false stellen.");
if (/^vorschau:\s*true/m.test(bar)) hinweise.push("content/bar.yaml  vorschau: true  -> Suchmaschinen sind noch ausgesperrt (noindex, robots.txt). Zum Start auf false stellen.");

const karte = readFileSync("content/karte.yaml", "utf8");
if (/^legende:\s*\[\]/m.test(karte) && /kennz:/.test(karte)) funde.push("content/karte.yaml  legende: leer, aber die Karte hat Kennzeichnungen");

// 2. Fertige Website
function dateien(ordner) {
  return readdirSync(ordner).flatMap((n) => {
    const p = join(ordner, n);
    return statSync(p).isDirectory() ? dateien(p) : [p];
  });
}
if (existsSync("dist")) {
  for (const p of dateien("dist").filter((p) => /\.(html|xml|txt)$/.test(p))) {
    const n = (readFileSync(p, "utf8").match(/PLATZHALTER/g) ?? []).length;
    if (n) funde.push(`${p}  ${n}x PLATZHALTER`);
  }
} else {
  hinweise.push("dist/ fehlt. Erst npm run build, dann wird auch die fertige Website geprüft.");
}

if (funde.length) {
  console.log(`Noch offen (${funde.length}):\n  ` + funde.join("\n  "));
}
if (hinweise.length) console.log("\nHinweise:\n  " + hinweise.join("\n  "));
if (!funde.length && !hinweise.length) console.log("Alles ausgefüllt. Bereit für den Start.");
process.exit(funde.length ? 1 : 0);
