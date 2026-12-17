import { describe, expect, it } from "vitest";
import { abschnitteAm, berlin, status, statusText, type Plan } from "./oeffnungszeiten";

// Zeiten wie in content/bar.yaml
const PLAN: Plan = {
  woche: {
    mo: { von: "08:30", bis: "03:00" },
    di: { von: "08:30", bis: "03:00" },
    mi: { von: "08:30", bis: "03:00" },
    do: { von: "08:30", bis: "03:00" },
    fr: { von: "08:30", bis: "05:00" },
    sa: { von: "08:30", bis: "05:00" },
    so: { von: "08:30", bis: "03:00" },
  },
};

// Hilfsfunktion: Berliner Ortszeit als UTC-Zeitpunkt (Winterzeit = UTC+1, Sommerzeit = UTC+2)
const winter = (iso: string) => new Date(`${iso}+01:00`);
const sommer = (iso: string) => new Date(`${iso}+02:00`);

describe("Berliner Ortszeit", () => {
  it("rechnet UTC in Berliner Zeit um", () => {
    // 2026-12-18 ist ein Freitag
    expect(berlin(new Date("2026-12-18T23:30:00Z"))).toEqual({
      datum: "2026-12-19",
      tag: "sa",
      minuten: 30,
    });
  });
});

describe("Öffnungsstatus", () => {
  it("Montagmittag offen bis 3 Uhr", () => {
    const s = status(PLAN, winter("2026-12-14T12:00:00"));
    expect(s).toEqual({ offen: true, bis: "03:00", hinweis: undefined });
    expect(statusText(s)).toEqual(["Jetzt offen.", "Bis 3 Uhr."]);
  });

  it("Samstag 1 Uhr: Freitagabend läuft noch, offen bis 5 Uhr", () => {
    const s = status(PLAN, winter("2026-12-19T01:00:00"));
    expect(s.offen).toBe(true);
    expect(s.offen && s.bis).toBe("05:00");
  });

  it("Samstag 4:59 noch offen, 5:00 zu", () => {
    expect(status(PLAN, winter("2026-12-19T04:59:00")).offen).toBe(true);
    const zu = status(PLAN, winter("2026-12-19T05:00:00"));
    expect(zu.offen).toBe(false);
    expect(statusText(zu)).toEqual(["Gerade zu.", "Ab 8:30 Uhr wieder offen."]);
  });

  it("Freitag 3:30: Donnerstagabend war bis 3 Uhr, jetzt zu", () => {
    const s = status(PLAN, winter("2026-12-18T03:30:00"));
    expect(s.offen).toBe(false);
  });

  it("Freitag 2:59: Donnerstagabend noch offen bis 3 Uhr", () => {
    const s = status(PLAN, winter("2026-12-18T02:59:00"));
    expect(s.offen && s.bis).toBe("03:00");
  });

  it("Montag 4 Uhr: Sonntag war nur bis 3 Uhr, also zu", () => {
    expect(status(PLAN, winter("2026-12-21T04:00:00")).offen).toBe(false);
  });

  it("Sonntag 4:30: Samstagabend läuft noch bis 5 Uhr", () => {
    const s = status(PLAN, winter("2026-12-20T04:30:00"));
    expect(s.offen && s.bis).toBe("05:00");
  });

  it("um 8:30 geht es los", () => {
    expect(status(PLAN, winter("2026-12-16T08:29:00")).offen).toBe(false);
    expect(status(PLAN, winter("2026-12-16T08:30:00")).offen).toBe(true);
  });

  it("23:59 ist offen, Mitternacht auch", () => {
    expect(status(PLAN, winter("2026-12-16T23:59:00")).offen).toBe(true);
    expect(status(PLAN, winter("2026-12-17T00:00:00")).offen).toBe(true);
  });
});

describe("Ruhetag und Sonderzeiten", () => {
  const mitRuhetag: Plan = { woche: { ...PLAN.woche, mo: "zu" } };

  it("Montag Ruhetag: Sonntagabend läuft trotzdem bis 3 Uhr in den Montag", () => {
    const s = status(mitRuhetag, winter("2026-12-21T02:00:00"));
    expect(s.offen && s.bis).toBe("03:00");
  });

  it("Montag Ruhetag: mittags zu, nächste Öffnung Dienstag", () => {
    const s = status(mitRuhetag, winter("2026-12-21T12:00:00"));
    expect(s.offen).toBe(false);
    expect(statusText(s)).toEqual(["Heute zu.", "Morgen ab 8:30 Uhr offen."]);
  });

  it("Heiligabend zu, 1. Weihnachtstag wieder offen", () => {
    const plan: Plan = {
      ...PLAN,
      sonderzeiten: [{ datum: "2026-12-24", zu: true, hinweis: "Heiligabend zu" }],
    };
    // 24.12. 1 Uhr: Abend vom 23. läuft noch
    expect(status(plan, winter("2026-12-24T01:00:00")).offen).toBe(true);
    // 24.12. mittags zu
    const s = status(plan, winter("2026-12-24T12:00:00"));
    expect(s.offen).toBe(false);
    expect(statusText(s)).toEqual(["Heute zu.", "Morgen ab 8:30 Uhr offen."]);
    // 25.12. 1 Uhr: zu, weil der 24. zu war
    expect(status(plan, winter("2026-12-25T01:00:00")).offen).toBe(false);
  });

  it("Silvester länger offen", () => {
    const plan: Plan = {
      ...PLAN,
      sonderzeiten: [{ datum: "2026-12-31", von: "08:30", bis: "06:00" }],
    };
    const s = status(plan, winter("2027-01-01T05:30:00"));
    expect(s.offen && s.bis).toBe("06:00");
  });

  it("mehrere Ruhetage: nennt den Wochentag", () => {
    const plan: Plan = { woche: { ...PLAN.woche, mo: "zu", di: "zu" } };
    const s = status(plan, winter("2026-12-21T12:00:00")); // Montag
    expect(statusText(s)).toEqual(["Heute zu.", "Mittwoch ab 8:30 Uhr offen."]);
  });
});

describe("Zeitumstellung", () => {
  it("Sommerzeit (29.03.2026): Samstagabend bis 5 Uhr, 3:30 Sommerzeit ist noch offen", () => {
    // Sonntag 29.03.2026, 01:30 UTC = 03:30 MESZ
    const s = status(PLAN, new Date("2026-03-29T01:30:00Z"));
    expect(s.offen && s.bis).toBe("05:00");
  });

  it("Sommerzeit: um 5:00 MESZ ist zu", () => {
    expect(status(PLAN, sommer("2026-03-29T05:00:00")).offen).toBe(false);
  });

  it("Winterzeit (25.10.2026): doppelte Stunde 2 bis 3 Uhr ist beide Male offen", () => {
    // 00:30 UTC = 02:30 MESZ, 01:30 UTC = 02:30 MEZ
    expect(status(PLAN, new Date("2026-10-25T00:30:00Z")).offen).toBe(true);
    expect(status(PLAN, new Date("2026-10-25T01:30:00Z")).offen).toBe(true);
    // 04:30 UTC = 05:30 MEZ: zu
    expect(status(PLAN, new Date("2026-10-25T04:30:00Z")).offen).toBe(false);
  });
});

describe("Tagesfahrplan", () => {
  it("Samstag: 0 bis 5 Uhr vom Freitag, ab 8:30 bis Mitternacht", () => {
    expect(abschnitteAm(PLAN, "2026-12-19", "sa")).toEqual([
      [0, 300],
      [510, 1440],
    ]);
  });

  it("Montag: 0 bis 3 Uhr vom Sonntag", () => {
    expect(abschnitteAm(PLAN, "2026-12-21", "mo")).toEqual([
      [0, 180],
      [510, 1440],
    ]);
  });
});
