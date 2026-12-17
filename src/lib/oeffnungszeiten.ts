// Öffnungsstatus in der Zeitzone Europe/Berlin.
// Zeiten über Mitternacht: { von: "08:30", bis: "03:00" } heißt offen bis 3 Uhr am Folgetag.

export type Tag = "mo" | "di" | "mi" | "do" | "fr" | "sa" | "so";
export type Zeitraum = { von: string; bis: string };
export type Tageszeit = Zeitraum | "zu";
export type Woche = Record<Tag, Tageszeit>;
export type Sonderzeit = {
  datum: string; // YYYY-MM-DD
  zu?: boolean;
  von?: string;
  bis?: string;
  hinweis?: string;
};
export type Plan = { woche: Woche; sonderzeiten?: Sonderzeit[] };

export const TAGE: Tag[] = ["mo", "di", "mi", "do", "fr", "sa", "so"];
export const TAG_NAME: Record<Tag, string> = {
  mo: "Montag",
  di: "Dienstag",
  mi: "Mittwoch",
  do: "Donnerstag",
  fr: "Freitag",
  sa: "Samstag",
  so: "Sonntag",
};

const ZEITZONE = "Europe/Berlin";
const WOCHENTAG_EN: Record<string, Tag> = {
  Mon: "mo",
  Tue: "di",
  Wed: "mi",
  Thu: "do",
  Fri: "fr",
  Sat: "sa",
  Sun: "so",
};

export function minuten(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Uhrzeit für Menschen: "03:00" -> "3 Uhr", "08:30" -> "8:30 Uhr" */
export function uhrzeit(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  return m === 0 ? `${h} Uhr` : `${h}:${String(m).padStart(2, "0")} Uhr`;
}

export type Ortszeit = { datum: string; tag: Tag; minuten: number };

/** Datum, Wochentag und Minuten seit Mitternacht in Berlin. */
export function berlin(jetzt: Date): Ortszeit {
  const teile = new Intl.DateTimeFormat("en-GB", {
    timeZone: ZEITZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(jetzt);
  const t = (typ: string) => teile.find((p) => p.type === typ)!.value;
  return {
    datum: `${t("year")}-${t("month")}-${t("day")}`,
    tag: WOCHENTAG_EN[t("weekday")],
    minuten: Number(t("hour")) * 60 + Number(t("minute")),
  };
}

/** Kalendertag verschieben (unabhängig von Zeitzonen, rechnet nur mit dem Datum). */
export function verschiebe(datum: string, tage: number): { datum: string; tag: Tag } {
  const [j, m, d] = datum.split("-").map(Number);
  const x = new Date(Date.UTC(j, m - 1, d + tage));
  const iso = x.toISOString().slice(0, 10);
  const tag = TAGE[(x.getUTCDay() + 6) % 7];
  return { datum: iso, tag };
}

/** Zeiten eines Kalendertags, Sonderzeiten gehen vor. null = zu. */
export function zeitenAm(plan: Plan, datum: string, tag: Tag): Zeitraum | null {
  const sonder = plan.sonderzeiten?.find((s) => s.datum === datum);
  if (sonder) {
    if (sonder.zu) return null;
    if (sonder.von && sonder.bis) return { von: sonder.von, bis: sonder.bis };
  }
  const regel = plan.woche[tag];
  return regel === "zu" || !regel ? null : regel;
}

const ueberNacht = (z: Zeitraum) => minuten(z.bis) <= minuten(z.von);

export type Status =
  | { offen: true; bis: string; hinweis?: string }
  | {
      offen: false;
      naechste: { datum: string; tag: Tag; von: string; heute: boolean; morgen: boolean } | null;
    };

export function status(plan: Plan, jetzt: Date): Status {
  const t = berlin(jetzt);

  // 1. Läuft der Abend von gestern noch (nach Mitternacht)?
  const gestern = verschiebe(t.datum, -1);
  const zg = zeitenAm(plan, gestern.datum, gestern.tag);
  if (zg && ueberNacht(zg) && t.minuten < minuten(zg.bis)) {
    return { offen: true, bis: zg.bis, hinweis: hinweisAm(plan, gestern.datum) };
  }

  // 2. Heute offen?
  const zh = zeitenAm(plan, t.datum, t.tag);
  if (zh) {
    const von = minuten(zh.von);
    const bis = minuten(zh.bis);
    if (t.minuten >= von && (ueberNacht(zh) || t.minuten < bis)) {
      return { offen: true, bis: zh.bis, hinweis: hinweisAm(plan, t.datum) };
    }
    if (t.minuten < von) {
      return {
        offen: false,
        naechste: { datum: t.datum, tag: t.tag, von: zh.von, heute: true, morgen: false },
      };
    }
  }

  // 3. Nächste Öffnung in den kommenden 14 Tagen suchen
  for (let i = 1; i <= 14; i++) {
    const d = verschiebe(t.datum, i);
    const z = zeitenAm(plan, d.datum, d.tag);
    if (z) return { offen: false, naechste: { ...d, von: z.von, heute: false, morgen: i === 1 } };
  }
  return { offen: false, naechste: null };
}

function hinweisAm(plan: Plan, datum: string): string | undefined {
  return plan.sonderzeiten?.find((s) => s.datum === datum)?.hinweis;
}

/** Die zwei Zeilen der großen Statusanzeige. */
export function statusText(s: Status): [string, string] {
  if (s.offen) return ["Jetzt offen.", `Bis ${uhrzeit(s.bis)}.`];
  if (!s.naechste) return ["Gerade zu.", "Neue Zeiten folgen."];
  const { heute, morgen, tag, von } = s.naechste;
  if (heute) return ["Gerade zu.", `Ab ${uhrzeit(von)} wieder offen.`];
  if (morgen) return ["Heute zu.", `Morgen ab ${uhrzeit(von)} offen.`];
  return ["Heute zu.", `${TAG_NAME[tag]} ab ${uhrzeit(von)} offen.`];
}

/**
 * Offene Abschnitte eines Kalendertags auf einer Skala von 0 bis 24 Stunden,
 * für den Tagesfahrplan. Werte in Minuten [start, ende).
 */
export function abschnitteAm(plan: Plan, datum: string, tag: Tag): [number, number][] {
  const teile: [number, number][] = [];
  const gestern = verschiebe(datum, -1);
  const zg = zeitenAm(plan, gestern.datum, gestern.tag);
  if (zg && ueberNacht(zg) && minuten(zg.bis) > 0) teile.push([0, minuten(zg.bis)]);
  const zh = zeitenAm(plan, datum, tag);
  if (zh) teile.push([minuten(zh.von), ueberNacht(zh) ? 1440 : minuten(zh.bis)]);
  return teile;
}
