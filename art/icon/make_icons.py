"""Draws the site icon in every size: browser tabs, iPhone and Android home screens.

    pip install pillow numpy
    python art/icon/make_icons.py

rocket.png is the finished rocket on a clear background, rendered from a shorter version of the game's model.
rocket-round.png is the same rocket with a fin on each side, for logo-round.png: the logo for round profile pictures.
Its line of symmetry runs through the middle, and its fins and nose end equally far from the edge, so it looks centred.
Tabs get a redrawn, simpler rocket at 16 and 32 px, because the full one blurs there.
"""

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
S = 2048  # everything is drawn at this size, then scaled down
# colours by distance from the middle: burnt black around a burning disc
SKY = [(0, "#4A160A"), (620, "#34100A"), (1000, "#150A09"), (1450, "#0B0808")]
FIRE = [(0, "#FFD36A"), (0.47, "#FFB03A"), (0.8, "#FF7A1C"), (1, "#F04A10")]
GLOW = "#FF4B14"
INK = "#170703"
EMBERS = [(470, 440, 16), (850, 180, 13), (215, 880, 12), (1810, 1240, 13), (1560, 1690, 11)]


def rgb(h):
    return np.array([int(h[i : i + 2], 16) for i in (1, 3, 5)], float)


def radial(stops, scale=1.0):
    """A square coloured by the distance from its middle."""
    y, x = np.mgrid[0:S, 0:S] + 0.5 - S / 2
    r = np.hypot(x, y)
    at, colours = [p * scale for p, _ in stops], np.array([rgb(c) for _, c in stops])
    rgbs = np.stack([np.interp(r, at, colours[:, i]) for i in range(3)], 2)
    return Image.fromarray(rgbs.round().astype("uint8")).convert("RGBA")


def backdrop(r=720, embers=EMBERS):
    """Burnt black, with a burning disc and its glow in the middle."""
    c = S // 2
    im = radial(SKY, r / 720)
    d = ImageDraw.Draw(im)
    for x, y, er in embers:
        d.ellipse((x - er, y - er, x + er, y + er), fill="#FFB347")
    mask = Image.new("L", (S, S))
    ImageDraw.Draw(mask).ellipse((c - r, c - r, c + r, c + r), fill=255)
    glow = Image.new("RGBA", (S, S), GLOW)
    glow.putalpha(mask.filter(ImageFilter.GaussianBlur(120)).point(lambda v: int(v * 0.75)))
    im.alpha_composite(glow)
    fire = radial(FIRE, r)
    fire.putalpha(mask)
    im.alpha_composite(fire)
    return im


def full(scale=1.0):
    """The launch logo. A scale under 1 pulls the rocket, the fire and the embers in and leaves the dark full-bleed."""
    at = lambda v: S / 2 + (v - S / 2) * scale
    im = backdrop(720 * scale, [(at(x), at(y), r * scale) for x, y, r in EMBERS])
    size = round(S * scale)
    rocket = Image.open(HERE / "rocket.png").resize((size, size), Image.LANCZOS)
    im.alpha_composite(rocket, ((S - size) // 2, (S - size) // 2))
    return im


def simple(outline):
    """The same rocket, pose and fire with fewer, bigger shapes, for 16 and 32 px."""
    im = backdrop(800, [])
    a = math.radians(45)

    def turn(points):  # upright rocket around (0, 0) -> tilted, in the middle of the icon
        k, cos, sin = 0.86, math.cos(a), math.sin(a)
        return [(1069 + k * (x * cos - y * sin), 979 + k * (x * sin + y * cos)) for x, y in points]

    nose = [(330 * math.cos(t), -480 - 480 * math.sin(t)) for t in np.linspace(0, math.pi, 48)]
    shapes = [
        ([(-230, 520), (230, 520), (0, 1010)], "#FFC145"),
        ([(-300, 60), (-760, 420), (-760, 760), (-300, 560)], "#E5383B"),
        ([(300, 60), (760, 420), (760, 760), (300, 560)], "#E5383B"),
        ([(-330, 60), (330, 60), (330, 580), (-330, 580)], "#FF6B35"),
        ([(-330, -480), (330, -480), (330, 130), (-330, 130)], "#FFF1DC"),
        (nose, "#E5383B"),
    ]
    d = ImageDraw.Draw(im)
    for pts, _ in shapes:  # one thick outline around the whole rocket
        p = turn(pts)
        d.polygon(p, fill=INK)
        d.line(p + p[:2], fill=INK, width=outline * 2, joint="curve")
        for x, y in p:
            d.ellipse((x - outline, y - outline, x + outline, y + outline), fill=INK)
    for pts, colour in shapes:
        d.polygon(turn(pts), fill=colour)
    ((x, y),) = turn([(0, -190)])
    d.ellipse((x - 165, y - 165, x + 165, y + 165), fill="#5CB8F0")
    return im


def round_logo():
    """The logo for round profile pictures: the rocket is balanced around the middle and fits the circle."""
    im = backdrop(790, [])
    im.alpha_composite(Image.open(HERE / "rocket-round.png").resize((S, S), Image.LANCZOS))
    return im


def rounded(im):
    mask = Image.new("L", (S, S))
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, S - 1, S - 1), round(S * 0.22), fill=255)
    im = im.copy()
    im.putalpha(mask)
    return im


def save(im, size, path, opaque=False):
    im = im.resize((size, size), Image.LANCZOS)
    (im.convert("RGB") if opaque else im).save(ROOT / path, optimize=True)


if __name__ == "__main__":
    (ROOT / "public/icons").mkdir(exist_ok=True)
    # Browser tabs and bookmarks: Next.js links every app/icon*.png with its size
    save(rounded(simple(84)), 16, "app/icon1.png")
    save(rounded(simple(70)), 32, "app/icon2.png")
    save(rounded(full()), 48, "app/icon3.png")
    save(rounded(full()), 192, "app/icon4.png")
    # iPhone and iPad: a full square, which iOS rounds itself
    save(full(), 180, "app/apple-icon.png", opaque=True)
    # Android and installed desktop apps, listed in public/manifest.webmanifest
    save(rounded(full()), 192, "public/icons/icon-192.png")
    save(rounded(full()), 512, "public/icons/icon-512.png")
    # Android crops these to its own shape, so the rocket stays inside the middle 80% circle
    save(full(0.9), 192, "public/icons/maskable-192.png", opaque=True)
    save(full(0.9), 512, "public/icons/maskable-512.png", opaque=True)
    # For round profile pictures elsewhere; the site doesn't use it
    save(round_logo(), 1024, "art/icon/logo-round.png", opaque=True)
