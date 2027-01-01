"""Outlines the renders the way the rocket's are, and packs them into the game's sheets.
Usage: python art/party/pack.py        (after shoot.mjs; writes components/party/*.webp)
"""
import os

from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "components", "party")
INK = (29, 15, 11)


def finish(name, size, line):
    im = Image.open(os.path.join(HERE, "raw", f"{name}.png")).convert("RGBA")
    if line:
        a = im.getchannel("A").point(lambda v: 255 if v > 140 else 0)
        grow = a.filter(ImageFilter.MaxFilter(2 * max(3, round(im.width * 0.014)) + 1))
        base = Image.new("RGBA", im.size, INK + (0,))
        base.putalpha(grow)
        base.alpha_composite(im)
        im = base
    # premultiply before shrinking, so clear pixels don't darken the edges
    return im.convert("RGBa").resize((size, size), Image.LANCZOS).convert("RGBA")


def sheet(names, size, cols, out, line=True, quality=90):
    rows = (len(names) + cols - 1) // cols
    c = Image.new("RGBA", (cols * size, rows * size))
    for k, name in enumerate(names):
        c.paste(finish(name, size, line), ((k % cols) * size, (k // cols) * size))
    path = os.path.join(OUT, out)
    c.save(path, quality=quality, method=6)
    print(out, c.size, os.path.getsize(path) // 1024, "KB")


sheet([f"bot-{i}" for i in range(12)] + [f"bot-{i}-out" for i in range(12)], 192, 6, "bots.webp")
sheet([f"cell-{i}" for i in range(3)], 256, 3, "cell.webp")
sheet([f"boom-{f}" for f in range(20)], 256, 5, "boom.webp", line=False, quality=84)
sheet(["heart-0", "heart-1"], 64, 2, "hearts.webp")
