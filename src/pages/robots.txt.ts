// robots.txt: in der Vorschau alles gesperrt, live alles erlaubt mit Verweis auf die Sitemap.
import { bar } from "../lib/daten";
import { absolut } from "../lib/seo";

export function GET() {
  const text = bar.vorschau
    ? "# Vorschau: noch nicht für Suchmaschinen freigegeben\nUser-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n\nSitemap: ${absolut("/sitemap.xml")}\n`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
