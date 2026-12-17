// Liest content/bar.yaml und content/karte.yaml und stellt sie typisiert bereit.
import barRoh from "../../content/bar.yaml";
import karteRoh from "../../content/karte.yaml";
import type { Sonderzeit, Woche } from "./oeffnungszeiten";

export type Bar = {
  name: string;
  kurzname: string;
  spruch: string;
  stadt: string;
  lage: string;
  adresse: { strasse: string; plz: string; ort: string; land: string };
  geo: { breite: number | null; laenge: number | null };
  anfahrt: { bahn_linien: string[]; haltestelle: string; parken: string };
  telefon: { anzeige: string; international: string };
  whatsapp: { nummer: string; text: string };
  email: string;
  oeffnungszeiten: Woche;
  sonderzeiten: Sonderzeit[];
  feiertage_normal: boolean;
  eroeffnet: string;
  live_sport: string[];
  raucherbereich: boolean;
  bargeld: boolean;
  zahlung: string[];
  wlan: boolean;
  stufenloser_zugang: boolean;
  barrierefreies_wc: boolean;
  domain: string;
  social: string[];
  impressum: { inhaber: string; rechtsform: string; vertreten: string; ust_id: string; register: string };
  hosting: { name: string; adresse: string };
  vorschau: boolean;
  testseite: { aktiv: boolean; name: string; strasse: string; plz: string; ort: string; email: string };
};

export type Position = { name: string; kennz?: string; menge?: string; preis: string };
export type Gruppe = { titel: string; positionen: Position[] };
export type Kategorie = {
  id: string;
  titel: string;
  hinweis?: string;
  positionen?: Position[];
  gruppen?: Gruppe[];
};
export type Karte = { legende: { zeichen: string; text: string }[]; kategorien: Kategorie[] };

export const bar = barRoh as Bar;
export const karte = karteRoh as Karte;

export { plan } from "./plan";

export const istPlatzhalter = (wert: unknown) =>
  typeof wert !== "string" || wert.trim() === "" || wert.includes("PLATZHALTER");

export const telLink = `tel:${bar.telefon.international.replace(/[^\d+]/g, "") || "PLATZHALTER"}`;
export const whatsappLink = `https://wa.me/${bar.whatsapp.nummer.replace(/\D/g, "") || "PLATZHALTER"}?text=${encodeURIComponent(bar.whatsapp.text)}`;

export const adresseBekannt = !istPlatzhalter(bar.adresse.strasse) && !istPlatzhalter(bar.adresse.plz);
export const telefonBekannt = !istPlatzhalter(bar.telefon.international);
export const whatsappBekannt = !istPlatzhalter(bar.whatsapp.nummer);

/** Lage klein geschrieben für den Satzanfang danach: „in der Unterführung …“ */
export const lageImSatz = bar.lage.charAt(0).toLowerCase() + bar.lage.slice(1);

/** Ziel für „Route öffnen“: genaue Adresse, sobald sie bekannt ist. */
const routenZiel = adresseBekannt
  ? `${bar.name}, ${bar.adresse.strasse}, ${bar.adresse.plz} ${bar.adresse.ort}`
  : `${bar.name}, Bahnhof ${bar.stadt}`;
export const routeLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(routenZiel)}`;

export const kategorie = (id: string) => {
  const k = karte.kategorien.find((x) => x.id === id);
  if (!k) throw new Error(`Kategorie ${id} fehlt in content/karte.yaml`);
  return k;
};
