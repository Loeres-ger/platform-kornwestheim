"""Bereitet die Fotos für die Website vor.

- liest die Originale aus dem Projektordner (die werden nie verändert)
- setzt Bildschirme mit Fernsehübertragung dunkel (Bildrechte)
- gleiche, zurückhaltende Farbkorrektur für alle Bilder
- speichert ohne Metadaten unter src/assets/bilder/ mit sprechenden Namen

Aufruf:  python tools/bilder_vorbereiten.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
ZIEL = ROOT / "src" / "assets" / "bilder"

# Ecken der Bildschirme (oben links, oben rechts, unten rechts, unten links),
# von Hand aus vergrößerten Ausschnitten abgelesen.
BILDER = [
    {
        "quelle": "WhatsApp Image 2026-12-17 at 19.26.47.jpeg",
        "ziel": "platform-bar-kornwestheim-tresen-abends.jpg",
        "bildschirme": [
            [(573, 606), (806, 618), (806, 743), (573, 741)],
            [(1035, 565), (1124, 539), (1146, 657), (1053, 666)],
            [(1602, 399), (1929, 320), (1956, 545), (1621, 586)],
        ],
    },
    {
        "quelle": "WhatsApp Image 2026-12-17 at 19.28.13.jpeg",
        "ziel": "platform-bar-kornwestheim-tresen-hochkant.jpg",
        "bildschirme": [
            [(497, 979), (626, 979), (626, 1050), (497, 1050)],
            [(765, 951), (809, 928), (824, 986), (780, 999)],
            [(1090, 841), (1279, 787), (1303, 912), (1102, 941)],
        ],
    },
    {
        # Hoher Streifen durch den Raum: goldene Drahtleuchte oben, Tresen mit
        # Lichtleiste, Holzstühle. Für den Rand der Eichenfläche (Startseite).
        "quelle": "WhatsApp Image 2026-12-17 at 19.28.13.jpeg",
        "ziel": "platform-bar-kornwestheim-gastraum-drahtleuchte.jpg",
        "bildschirme": [
            [(497, 979), (626, 979), (626, 1050), (497, 1050)],
            [(765, 951), (809, 928), (824, 986), (780, 999)],
            [(1090, 841), (1279, 787), (1303, 912), (1102, 941)],
        ],
        "ausschnitt": (400, 180, 1240, 2048),
    },
    {
        # Panorama über die ganze Breite: Glastür zur Unterführung, Fensterfront
        # mit Lichterketten, die Bilder an der Wand nur nebenbei. Gast an der Tür
        # (Einwilligung liegt vor), fremdes Plakat weich, Automaten bleiben draußen.
        "quelle": "WhatsApp Image 2026-12-17 at 19.28.14.jpeg",
        "ziel": "platform-bar-kornwestheim-gastraum-fensterfront.jpg",
        "bildschirme": [],
        "weich": [(245, 605, 400, 740)],
        "ausschnitt": (190, 420, 1500, 900),
    },
    {
        # Für /anfahrt: Glastür zur Unterführung, Fenster, Tresen. Fremdes Werbeplakat
        # mit Gesicht hinter der Tür wird weichgezeichnet. Automaten liegen außerhalb.
        "quelle": "WhatsApp Image 2026-12-17 at 19.28.14.jpeg",
        "ziel": "platform-bar-kornwestheim-glastuer-unterfuehrung.jpg",
        "bildschirme": [],
        "weich": [(245, 605, 400, 740)],
        "ausschnitt": (150, 250, 1150, 1150),
    },
]

AUS_FARBE = np.array([22, 20, 24], dtype=float)  # ausgeschalteter Bildschirm


def bildschirm_aus(im: Image.Image, ecken) -> Image.Image:
    """Füllt die Fläche dunkel, mit leichtem Glanz und Rauschen wie im Foto."""
    w, h = im.size
    # um 4 px nach außen schieben, damit kein heller Rand des Bildinhalts bleibt
    cx = sum(p[0] for p in ecken) / 4
    cy = sum(p[1] for p in ecken) / 4
    ecken = [
        (x + (4 if x > cx else -4), y + (4 if y > cy else -4)) for x, y in ecken
    ]
    maske = Image.new("L", (w, h), 0)
    ImageDraw.Draw(maske).polygon(ecken, fill=255)
    maske = maske.filter(ImageFilter.GaussianBlur(0.8))

    xs = [p[0] for p in ecken]
    ys = [p[1] for p in ecken]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    yy, xx = np.mgrid[0:h, 0:w]
    # schwacher Glanz von oben links, wie Glas im Raumlicht
    t = ((xx - x0) / max(1, x1 - x0) + (yy - y0) / max(1, y1 - y0)) / 2
    glanz = np.clip(1 - t, 0, 1) ** 2 * 10
    rausch = np.random.default_rng(7).normal(0, 2.2, (h, w))
    flaeche = AUS_FARBE[None, None, :] + (glanz + rausch)[:, :, None]
    flaeche = flaeche + np.array([6, 0, 0])[None, None, :] * np.clip(1 - t, 0, 1)[:, :, None]  # etwas Rotlicht
    flaeche = Image.fromarray(np.clip(flaeche, 0, 255).astype(np.uint8), "RGB")
    return Image.composite(flaeche, im, maske)


def farbkorrektur(im: Image.Image) -> Image.Image:
    """Rotstich leicht zurück, Schatten minimal heben. Für alle Bilder gleich."""
    a = np.asarray(im).astype(float) / 255.0
    grau = a.mean(axis=2, keepdims=True)
    a = grau + (a - grau) * 0.94  # Sättigung -6 %
    a = a + 0.035 * (1 - a) ** 3  # Schatten anheben
    return Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8), "RGB")


def main() -> None:
    ZIEL.mkdir(parents=True, exist_ok=True)
    for b in BILDER:
        im = Image.open(ROOT / b["quelle"]).convert("RGB")
        for ecken in b["bildschirme"]:
            im = bildschirm_aus(im, ecken)
        for kasten in b.get("weich", []):
            # stark weichzeichnen, Rand weich auslaufen lassen
            teil = im.crop(kasten).filter(ImageFilter.GaussianBlur(14))
            maske = Image.new("L", teil.size, 0)
            ImageDraw.Draw(maske).rectangle((6, 6, teil.width - 6, teil.height - 6), fill=255)
            im.paste(teil, kasten[:2], maske.filter(ImageFilter.GaussianBlur(4)))
        if "ausschnitt" in b:
            im = im.crop(b["ausschnitt"])
        im = farbkorrektur(im)
        # neu speichern ohne EXIF/GPS
        sauber = Image.new("RGB", im.size)
        sauber.paste(im)
        sauber.save(ZIEL / b["ziel"], quality=92, optimize=True)
        print("gespeichert:", b["ziel"], im.size)


if __name__ == "__main__":
    main()
