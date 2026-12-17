// Nur die Öffnungszeiten, damit das Skript im Browser klein bleibt.
import barRoh from "../../content/bar.yaml";
import { TAG_NAME, uhrzeit, type Plan, type Tag, type Woche } from "./oeffnungszeiten";

export const plan: Plan = {
  woche: barRoh.oeffnungszeiten as Woche,
  sonderzeiten: barRoh.sonderzeiten ?? [],
};

const KURZ: Record<Tag, string> = { mo: "Mo", di: "Di", mi: "Mi", do: "Do", fr: "Fr", sa: "Sa", so: "So" };
// Reihenfolge wie auf der Grafik der Bar (F2): ab Sonntag
const REIHE: Tag[] = ["so", "mo", "di", "mi", "do", "fr", "sa"];

export type Zeile = { tage: string; tageLang: string; zeit: string };

/** Fasst Tage mit gleichen Zeiten zusammen: "So bis Do  8:30 bis 3 Uhr". */
export function zeilen(woche: Woche): Zeile[] {
  const text = (t: Tag) => {
    const z = woche[t];
    return z === "zu" ? "zu" : `${uhrzeit(z.von).replace(" Uhr", "")} bis ${uhrzeit(z.bis)}`;
  };
  const gruppen: Tag[][] = [];
  for (const t of REIHE) {
    const letzte = gruppen.at(-1);
    if (letzte && text(letzte[0]) === text(t)) letzte.push(t);
    else gruppen.push([t]);
  }
  return gruppen.map((g) => {
    const a = g[0];
    const b = g[g.length - 1];
    const kurz = g.length === 1 ? KURZ[a] : g.length === 2 ? `${KURZ[a]} und ${KURZ[b]}` : `${KURZ[a]} bis ${KURZ[b]}`;
    const lang = g.length === 1 ? TAG_NAME[a] : g.length === 2 ? `${TAG_NAME[a]} und ${TAG_NAME[b]}` : `${TAG_NAME[a]} bis ${TAG_NAME[b]}`;
    return { tage: kurz, tageLang: lang, zeit: text(a) };
  });
}
