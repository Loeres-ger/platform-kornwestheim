// Häufige Fragen. Alle Antworten kommen aus content/bar.yaml und content/karte.yaml,
// damit sie nie von den echten Daten abweichen. Dieselben Texte gehen ins JSON-LD.
import { adresseBekannt, bar, kategorie } from "./daten";
import { plan, zeilen } from "./plan";

export type Frage = { frage: string; antwort: string };

const liste = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} und ${xs.at(-1)}` : xs[0] ?? "");

function zeitenSatz(): string {
  const saetze = zeilen(plan.woche).map((z) => {
    if (z.zeit === "zu") return `${z.tageLang} geschlossen`;
    const nachts = /bis [0-5] Uhr$/.test(z.zeit) ? " nachts" : "";
    return `${z.tageLang} von ${z.zeit}${nachts}`;
  });
  const feiertage = bar.feiertage_normal ? " An Feiertagen haben wir ganz normal geöffnet." : "";
  return saetze.join(", ") + "." + feiertage;
}

export function fragen(): Frage[] {
  const toGo = kategorie("to-go").positionen ?? [];
  const kaffeeToGo = toGo.find((p) => p.name === "Kaffee zum Mitnehmen");
  const teeToGo = toGo.find((p) => p.name === "Verschiedene Sorten Tee");
  const drinnen = [bar.wlan && "WLAN für Gäste"].filter(Boolean) as string[];

  const f: (Frage | false)[] = [
    {
      frage: `Wann hat das ${bar.kurzname} geöffnet?`,
      antwort: zeitenSatz(),
    },
    {
      frage: `Wo ist das ${bar.kurzname} in ${bar.stadt}?`,
      antwort: adresseBekannt
        ? `${bar.lage}: ${bar.adresse.strasse}, ${bar.adresse.plz} ${bar.adresse.ort}.`
        : `${bar.lage}.`,
    },
    bar.live_sport.length > 0 && {
      frage: "Kann man bei euch Fußball schauen?",
      antwort: `Ja. Wir zeigen Sport live auf ${liste(bar.live_sport)}, auf mehreren Bildschirmen über dem Tresen.`,
    },
    bar.zahlung.length > 0 && {
      frage: "Kann ich mit Karte zahlen?",
      antwort: `Ja, mit ${liste(bar.zahlung)}.${bar.bargeld ? " Bar geht natürlich auch." : ""}`,
    },
    bar.raucherbereich && {
      frage: "Darf man im PLATFORM rauchen?",
      antwort: "Ja, in unserem Raucherbereich. Im restlichen Raum wird nicht geraucht.",
    },
    {
      frage: "Gibt es bei euch Essen?",
      antwort: "Nein, bei uns gibt es nur Getränke: Kaffee, Bier, Wein, Spritz, Longdrinks und mehr.",
    },
    kaffeeToGo && {
      frage: "Gibt es Kaffee zum Mitnehmen?",
      antwort: `Ja. Kaffee zum Mitnehmen kostet ${kaffeeToGo.preis} €${teeToGo ? `, Tee ebenfalls ${teeToGo.preis} €` : ""}. Dazu gibt es Wasser, Cola und Durstlöscher to go.`,
    },
    (bar.stufenloser_zugang || bar.barrierefreies_wc) && {
      frage: `Ist das ${bar.kurzname} barrierefrei?`,
      antwort: [
        bar.stufenloser_zugang && "Der Zugang ist stufenlos",
        bar.barrierefreies_wc && "es gibt ein barrierefreies WC",
      ]
        .filter(Boolean)
        .join(" und ") + ".",
    },
    drinnen.length > 0 && {
      frage: "Gibt es WLAN?",
      antwort: "Ja, es gibt WLAN für Gäste.",
    },
  ];
  return f.filter(Boolean) as Frage[];
}

