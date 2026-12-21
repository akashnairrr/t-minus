"""Packs the layers from render_layers.py into lib/scene/rocket.webp and lib/scene/rocketAtlas.ts,
and draws art/rocket/rocket.png for the share image.
Usage: python pack.py LAYERS_DIR   (needs pillow and numpy)

For each part and grade:
  <part>-<grade>        the part itself (Starship-grade lights get a soft bloom)
  <part>-<grade>-under  its thick dark outline and the glow behind it. The game draws every "under" image
                        first and the parts on top, so the outline only shows around the whole rocket.
For each part, whatever its grade:
  <part>-ring           the gold outline and halo of the part that's being built
"""
import math, os, sys
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
layers = sys.argv[1]
OUTLINE, WIDTH = 9, 2048
PARTS = ['fins-back', 'booster', 'fuel', 'fins-front', 'power', 'life', 'nav', 'nose']


def dilate(a, r):
    """Grows an alpha mask by a round brush."""
    src, out = np.pad(a, r), np.pad(a, r)
    for i in range(72):
        t = math.tau * i / 72
        out = np.maximum(out, np.roll(src, (round(r * math.sin(t)), round(r * math.cos(t))), (0, 1)))
    return out[r:-r, r:-r]


def soften(a, r=0.8):
    return Image.fromarray(a).filter(ImageFilter.GaussianBlur(r))


def tint(size, rgb, mask):
    im = Image.new('RGBA', size, rgb + (0,))
    im.putalpha(mask)
    return im


frames = {}


def keep(name, im):
    # drop the invisible fringe so frames crop tightly
    a = np.asarray(im).copy()
    a[a[..., 3] < 3] = 0
    im = Image.fromarray(a)
    box = im.getbbox()
    frames[name] = (im.crop(box), box)


for part in PARTS:
    for grade in (1, 2, 3):
        im = Image.open(os.path.join(layers, f'{part}-{grade}.png')).convert('RGBA')
        px = np.asarray(im).astype(int)
        r, g, b, al = (px[..., i] for i in range(4))
        lit = ((al > 200) & (r > 235) & (g > 200) & (g - b > 55)).astype('uint8') * 255
        under = tint(im.size, (43, 20, 7), soften(dilate(np.asarray(im)[..., 3], OUTLINE)))
        top = im
        if lit.any():
            bloom = Image.fromarray(lit).filter(ImageFilter.GaussianBlur(13)).point(lambda v: min(255, int(v * 1.6)))
            back = tint(im.size, (255, 214, 102), bloom)
            back.alpha_composite(under)
            under = back
            top = im.copy()
            top.alpha_composite(tint(im.size, (255, 230, 150), bloom.point(lambda v: int(v * 0.35))))
        keep(f'{part}-{grade}', top)
        keep(f'{part}-{grade}-under', under)

for part in ['booster', 'fuel', 'fins', 'power', 'life', 'nav', 'nose']:
    names = ['fins-back', 'fins-front'] if part == 'fins' else [part]
    alphas = [np.asarray(Image.open(os.path.join(layers, f'{n}-2.png')).convert('RGBA'))[..., 3] for n in names]
    a = np.where(np.maximum.reduce(alphas) > 100, 255, 0).astype('uint8')
    size = (a.shape[1], a.shape[0])
    outer = dilate(a, 11)
    ring = np.clip(outer.astype(int) - a, 0, 255).astype('uint8')
    halo = Image.fromarray(outer).filter(ImageFilter.GaussianBlur(26)).point(lambda v: min(255, int(v * 1.1)))
    im = tint(size, (255, 193, 69), halo)
    # a dark edge keeps the gold readable in front of the sun
    im.alpha_composite(tint(size, (43, 20, 7), soften(dilate(a, 17)).point(lambda v: int(v * 0.9))))
    im.alpha_composite(tint(size, (107, 35, 80), soften(a)))
    im.alpha_composite(tint(size, (255, 225, 140), Image.fromarray(a).point(lambda v: int(v * 0.1))))
    im.alpha_composite(tint(size, (255, 224, 110), soften(ring)))
    keep(f'{part}-ring', im)

# a finished rocket for the share image (scripts/og-image.tsx)
MIX = {'booster': 3, 'fuel': 2, 'fins-back': 2, 'fins-front': 2, 'power': 2, 'life': 2, 'nav': 3, 'nose': 3}
full = Image.new('RGBA', Image.open(os.path.join(layers, 'booster-2.png')).size, (0, 0, 0, 0))
for suffix in ('-under', ''):
    for part in PARTS:
        im, box = frames[f'{part}-{MIX[part]}{suffix}']
        full.alpha_composite(im, box[:2])
full = full.crop(full.getbbox())
full.resize((round(full.width / 2), round(full.height / 2)), Image.LANCZOS).save(
    os.path.join(ROOT, 'art', 'rocket', 'rocket.png'), optimize=True
)

# shelf packing, tallest first
PAD = 2
x = y = shelf = 0
spots = {}
for name in sorted(frames, key=lambda n: -frames[n][0].height):
    im, _ = frames[name]
    if x + im.width + PAD > WIDTH:
        x, y, shelf = 0, y + shelf, 0
    spots[name] = (x, y)
    x += im.width + PAD
    shelf = max(shelf, im.height + PAD)
sheet = Image.new('RGBA', (WIDTH, y + shelf), (0, 0, 0, 0))
for name, (im, _) in frames.items():
    sheet.paste(im, spots[name])
webp = os.path.join(ROOT, 'lib', 'scene', 'rocket.webp')
sheet.save(webp, quality=88, alpha_quality=92, method=6)

# The camera in rocket.py: orthographic, 10.2 units tall, looking at z = 4.3 from slightly above.
res = Image.open(os.path.join(layers, 'booster-2.png')).size
unit = res[1] / 10.2 * math.cos(math.atan2(5.6 - 4.3, 24))
base = res[1] / 2 + 4.3 * unit
rows = '\n'.join(
    f'  "{n}": [{spots[n][0]}, {spots[n][1]}, {im.width}, {im.height}, {box[0] - res[0] // 2}, {round(box[1] - base)}],'
    for n, (im, box) in sorted(frames.items())
)
with open(os.path.join(ROOT, 'lib', 'scene', 'rocketAtlas.ts'), 'w') as f:
    f.write(f'''// Generated by art/rocket/pack.py. Where each rocket image sits in rocket.webp.

/** Image pixels per unit of the 3D model, whose parts are stacked along a vertical axis. */
export const UNIT = {unit:.2f};

/** [x, y, width, height] in the sheet, then the offset from the rocket's base (centre line, z = 0). */
export type Frame = readonly [number, number, number, number, number, number];

export const FRAMES: Readonly<Record<string, Frame>> = {{
{rows}
}};
''')
print(sheet.size, os.path.getsize(webp) // 1024, 'KB', len(frames), 'frames')
