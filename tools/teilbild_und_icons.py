"""Erzeugt das Vorschaubild für geteilte Links (Open Graph) und die Favicons.

- Vorschaubild 1200 x 630 aus dem bearbeiteten Tresenfoto (Bildschirme schon dunkel)
- Favicon: ein rotes P in der Überschriftenschrift auf dem Anthrazit der Decke

Aufruf:  python tools/teilbild_und_icons.py
"""
from io import BytesIO
from pathlib import Path

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
DECKE = (34, 25, 24)
NEON = (227, 20, 28)

# Vorschaubild
foto = Image.open(ROOT / "src/assets/bilder/platform-bar-kornwestheim-tresen-abends.jpg").convert("RGB")
w, h = foto.size
ziel_h = round(w * 630 / 1200)
oben = round((h - ziel_h) * 0.55)
teil = foto.crop((0, oben, w, oben + ziel_h)).resize((1200, 630), Image.LANCZOS)
(PUBLIC / "bilder").mkdir(parents=True, exist_ok=True)
teil.save(PUBLIC / "bilder/platform-bar-kornwestheim-teilen.jpg", quality=85, optimize=True, progressive=True)

# Schrift aus woff2 lesen
f = TTFont(ROOT / "public/fonts/tilt-neon-latin.woff2")
f.flavor = None
puffer = BytesIO()
f.save(puffer)


def icon(groesse: int, rand: float) -> Image.Image:
    bild = Image.new("RGB", (groesse, groesse), DECKE)
    zeichnen = ImageDraw.Draw(bild)
    puffer.seek(0)
    schrift = ImageFont.truetype(puffer, round(groesse * (1 - 2 * rand) * 1.1))
    x0, y0, x1, y1 = zeichnen.textbbox((0, 0), "P", font=schrift)
    zeichnen.text(((groesse - (x1 - x0)) / 2 - x0, (groesse - (y1 - y0)) / 2 - y0), "P", font=schrift, fill=NEON)
    return bild


icon(180, 0.2).save(PUBLIC / "apple-touch-icon.png", optimize=True)
icon(32, 0.12).save(PUBLIC / "favicon-32.png", optimize=True)
icon(64, 0.12).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
print("fertig")
