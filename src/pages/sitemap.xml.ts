// sitemap.xml aus der Seitenliste in src/lib/seo.ts
import { absolut, seiten } from "../lib/seo";

export function GET() {
  const heute = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());
  const eintraege = seiten
    .map((p) => `  <url>\n    <loc>${absolut(p)}</loc>\n    <lastmod>${heute}</lastmod>\n  </url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${eintraege}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
