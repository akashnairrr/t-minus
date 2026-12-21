"""Draws the site icon in every size: browser tabs, iPhone and Android home screens.

    pip install pillow numpy
    python art/icon/make_icons.py

rocket.png is the finished rocket on a clear background, rendered from a shorter version of the game's model.
Tabs get a redrawn, simpler rocket at 16 and 32 px, because the full one blurs there.
"""

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
S = 2048  # everything is drawn at this size, then scaled down
SKY = [(0, "#2A0F2E"), (0.28, "#4A1442"), (0.5, "#7A1F4B"), (0.68, "#B8323F"), (0.84, "#E8572A"), (1, "#FF8A3D")]
SUN = ("#FFE39A", "#FF9A3D")
INK = "#2B1407"
STARS = [(470, 470, 16), (820, 210, 13), (300, 900, 12), (1760, 1250, 13), (1500, 1720, 11)]


def rgb(h):
    return np.array([int(h[i : i + 2], 16) for i in (1, 3, 5)], float)


def backdrop(cx=1060, cy=1010, r=720, stars=STARS):
    """The sunset sky with the sun and its halo."""
    y = np.linspace(0, 1, S)
    stops = np.array([rgb(c) for _, c in SKY])
    col = np.stack([np.interp(y, [p for p, _ in SKY], stops[:, i]) for i in range(3)], 1)
    im = Image.fromarray(np.repeat(col[:, None], S, 1).round().astype("uint8")).convert("RGBA")
    d = ImageDraw.Draw(im)
    for x, sy, sr in stars:
        d.ellipse((x - sr, sy - sr, x + sr, sy + sr), fill="#FFF4E0")
    mask = Image.new("L", (S, S))
    ImageDraw.Draw(mask).ellipse((cx - r, cy - r, cx + r, cy + r), fill=255)
    halo = Image.new("RGBA", (S, S), "#FFC145")
    halo.putalpha(mask.filter(ImageFilter.GaussianBlur(90)).point(lambda v: int(v * 0.45)))
    im.alpha_composite(halo)
    t = np.clip((np.arange(S) - (cy - r)) / (2 * r), 0, 1)[:, None]
    col = rgb(SUN[0]) * (1 - t) + rgb(SUN[1]) * t
    sun = Image.fromarray(np.repeat(col[:, None], S, 1).round().astype("uint8")).convert("RGBA")
    sun.putalpha(mask)
    im.alpha_composite(sun)
    return im


def full(scale=1.0):
    """The launch logo. A scale under 1 pulls the rocket, the sun and the stars in and leaves the sky full-bleed."""
    at = lambda v: S / 2 + (v - S / 2) * scale
    im = backdrop(at(1060), at(1010), 720 * scale, [(at(x), at(y), r * scale) for x, y, r in STARS])
    size = round(S * scale)
    rocket = Image.open(HERE / "rocket.png").resize((size, size), Image.LANCZOS)
    im.alpha_composite(rocket, ((S - size) // 2, (S - size) // 2))
    return im


def simple(outline):
    """The same rocket, pose and sunset with fewer, bigger shapes, for 16 and 32 px."""
    im = backdrop(1024, 1024, 800, [])
    a = math.radians(40)

    def turn(points):  # upright rocket around (0, 0) -> tilted, in the middle of the icon
        k, cos, sin = 0.9, math.cos(a), math.sin(a)
        return [(1040 + k * (x * cos - y * sin), 1010 + k * (x * sin + y * cos)) for x, y in points]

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
    save(full(0.8), 192, "public/icons/maskable-192.png", opaque=True)
    save(full(0.8), 512, "public/icons/maskable-512.png", opaque=True)
