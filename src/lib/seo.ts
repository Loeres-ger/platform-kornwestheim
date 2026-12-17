// Strukturierte Daten (JSON-LD), Sitemap und absolute Adressen.
// Alles kommt aus content/bar.yaml, content/karte.yaml und src/lib/fragen.ts,
// damit die Daten für Google immer genau dem entsprechen, was auf der Seite steht.
import { adresseBekannt, bar, istPlatzhalter, telefonBekannt } from "./daten";
import { basisPfad } from "./pfad";
import { fragen } from "./fragen";
import { plan } from "./plan";
import type { Tag } from "./oeffnungszeiten";

/** Basis-Adresse der Website: die eigene Domain, sonst die Testadresse (GitHub Pages),
 *  sonst ein Platzhalter, den die Prüfung findet. */
const testAdresse = import.meta.env.SITE ? `${String(import.meta.env.SITE).replace(/\/$/, "")}${basisPfad}` : null;
export const basis = !istPlatzhalter(bar.domain)
  ? bar.domain.replace(/\/$/, "")
  : (testAdresse ?? "https://PLATZHALTER-DOMAIN.invalid");
export const basisBekannt = !basis.includes("PLATZHALTER");
export const absolut = (pfad: string) => `${basis}${pfad === "/" ? "/" : pfad}`;

export const teilbild = {
  pfad: "/bilder/platform-bar-kornwestheim-teilen.jpg",
  breite: 1200,
  hoehe: 630,
  alt: "Der Tresen vom PLATFORM in Kornwestheim mit roter Lichtleiste, Barhockern und der Leuchtschrift PLATFORM an der Wand.",
};

/** Alle Seiten für die Sitemap (ohne 404). */
export const seiten = ["/", "/karte", "/anfahrt", "/impressum", "/datenschutz"];

const ENGLISCH: Record<Tag, string> = {
  mo: "Monday", di: "Tuesday", mi: "Wednesday", do: "Thursday", fr: "Friday", sa: "Saturday", so: "Sunday",
};

/** Gleiche Zeiten zusammenfassen. Über Mitternacht bleibt ein Eintrag (closes vor opens). */
function oeffnungszeiten() {
  const gruppen = new Map<string, Tag[]>();
  for (const [tag, z] of Object.entries(plan.woche) as [Tag, (typeof plan.woche)[Tag]][]) {
    if (z === "zu") continue;
    const k = `${z.von}-${z.bis}`;
    gruppen.set(k, [...(gruppen.get(k) ?? []), tag]);
  }
  return [...gruppen.entries()].map(([k, tage]) => {
    const [opens, closes] = k.split("-");
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: tage.map((t) => ENGLISCH[t]),
      opens,
      closes,
    };
  });
}

function sonderzeiten() {
  return (plan.sonderzeiten ?? []).map((s) => ({
    "@type": "OpeningHoursSpecification",
    validFrom: s.datum,
    validThrough: s.datum,
    ...(s.zu ? { opens: "00:00", closes: "00:00" } : { opens: s.von, closes: s.bis }),
  }));
}

export function barDaten() {
  const ausstattung = [
    bar.wlan && "WLAN für Gäste",
    bar.raucherbereich && "Raucherbereich",
    bar.stufenloser_zugang && "Stufenloser Zugang",
    bar.barrierefreies_wc && "Barrierefreies WC",
    bar.live_sport.length > 0 && `Sport live auf ${bar.live_sport.join(" und ")}`,
  ].filter(Boolean) as string[];
  const sonder = sonderzeiten();

  return {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    "@id": `${basis}/#bar`,
    name: bar.name,
    description: `Café und Bar ${bar.lage.charAt(0).toLowerCase()}${bar.lage.slice(1)}. Kaffee ab morgens, Bier vom Fass, Longdrinks und Sport live.`,
    url: absolut("/"),
    image: [absolut(teilbild.pfad)],
    address: {
      "@type": "PostalAddress",
      ...(adresseBekannt ? { streetAddress: bar.adresse.strasse, postalCode: bar.adresse.plz } : {}),
      addressLocality: bar.adresse.ort,
      addressCountry: bar.adresse.land,
    },
    ...(bar.geo.breite != null && bar.geo.laenge != null
      ? { geo: { "@type": "GeoCoordinates", latitude: bar.geo.breite, longitude: bar.geo.laenge } }
      : {}),
    ...(telefonBekannt ? { telephone: bar.telefon.international } : {}),
    ...(!istPlatzhalter(bar.email) && bar.email ? { email: bar.email } : {}),
    priceRange: "€",
    openingHoursSpecification: oeffnungszeiten(),
    ...(sonder.length ? { specialOpeningHoursSpecification: sonder } : {}),
    hasMenu: absolut("/karte"),
    menu: absolut("/karte"),
    paymentAccepted: [...(bar.bargeld ? ["Bargeld"] : []), ...bar.zahlung].join(", "),
    amenityFeature: ausstattung.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    ...(bar.social.length ? { sameAs: bar.social } : {}),
  };
}

/** Häufige Fragen: genau die Fragen und Antworten, die sichtbar auf der Startseite stehen. */
export function fragenDaten() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: fragen().map((f) => ({
      "@type": "Question",
      name: f.frage,
      acceptedAnswer: { "@type": "Answer", text: f.antwort },
    })),
  };
}

export function brotkrumen(krumen: { name: string; pfad: string }[]) {
  const alle = [{ name: "Startseite", pfad: "/" }, ...krumen];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: alle.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k.name, item: absolut(k.pfad) })),
  };
}

/** JSON sicher in ein <script> schreiben (kein vorzeitiges </script>). */
export const alsSkript = (daten: unknown) => JSON.stringify(daten).replace(/</g, "\\u003c");
