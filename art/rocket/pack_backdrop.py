"""Packs the images from backdrop.py into lib/scene/backdrop.webp and lib/scene/backdropAtlas.ts,
the part icons into components/part-icons.webp, and the share image's scenery into scenery.png beside this script.
Usage: python pack_backdrop.py BACKDROP_DIR   (needs pillow and numpy)
"""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
src = sys.argv[1]
items = json.load(open(os.path.join(src, 'items.json')))
load = lambda n: Image.open(os.path.join(src, n + '.png')).convert('RGBA')

# ---------- the scene's sheet ----------
SCALE = 0.86  # of the rendered size
WIDTH, PAD = 2048, 2
def dilate(a, r):
    """Grows an alpha mask by a round brush."""
    src, out = np.pad(a, r), np.pad(a, r)
    for i in range(48):
        t = math.tau * i / 48
        out = np.maximum(out, np.roll(src, (round(r * math.sin(t)), round(r * math.cos(t))), (0, 1)))
    return out[r:-r, r:-r]


def outline(im, r, ink=(43, 20, 7)):
    back = Image.new('RGBA', im.size, ink + (0,))
    back.putalpha(Image.fromarray(dilate(np.asarray(im)[..., 3], r)).filter(ImageFilter.GaussianBlur(0.6)))
    back.alpha_composite(im)
    return back


def smooth_noise(rng, h, w, cell):
    """Soft random waves, from -1 to 1."""
    grid = rng.uniform(-1, 1, (h // cell + 3, w // cell + 3))
    im = Image.fromarray(grid.astype('float32')).resize(((w // cell + 3) * cell, (h // cell + 3) * cell), Image.BICUBIC)
    return np.asarray(im)[:h, :w]


def fbm(rng, h, w, cell, octaves=6, gain=0.55):
    out, amp, total = np.zeros((h, w), 'float32'), 1.0, 0.0
    for _ in range(octaves):
        if cell < 2: break
        out += amp * smooth_noise(rng, h, w, cell)
        total += amp
        amp *= gain
        cell //= 2
    return out / total


def vapour(seed, width, height, spots, stops, unit=100, rag=0.55, flat=None, thick=1.0):
    """A cloud or a puff of smoke: soft lumps worn away by noise, lit by marching towards the light through its own haze.

    spots: (x, y (down), radius) in model units from the middle; flat: height below which it's cut off softly.
    """
    rng = np.random.default_rng(seed)
    w, h = round(width * unit), round(height * unit)
    y, x = np.mgrid[0:h, 0:w].astype('float32')
    x, y = (x - w / 2) / unit, (y - h / 2) / unit
    wx, wy = fbm(rng, h, w, 40) * 0.2, fbm(rng, h, w, 40) * 0.2
    body = np.zeros((h, w), 'float32')
    for sx, sy, r in spots:
        d = np.hypot(x + wx - sx, y + wy - sy) / r
        lump = np.clip(1 - d * d, 0, 1)
        body = np.maximum(body, lump) + np.minimum(body, lump) * 0.25  # a soft union
    # billows: noise folded so that it bulges outwards
    billow = 1 - np.abs(fbm(rng, h, w, 44, 5)) * 2.6
    fine = fbm(rng, h, w, 14, 3)
    dens = body * (1 + 0.5 * billow) - rag * (0.42 - 0.3 * billow - 0.22 * fine)
    if flat is not None: dens -= np.clip((y - flat) / 0.22, 0, 2)
    dens = np.clip(dens * 1.5, 0, 1)
    # how much haze lies between each point and the light, up and to the left
    shade = np.zeros_like(dens)
    for i in range(1, 15):
        dy, dx = round(i * unit * 0.034), round(i * unit * 0.026)
        shade[dy:, dx:] += dens[:h - dy, :w - dx]
    lit = np.exp(-shade * 0.24 * thick) * 0.72 + 0.28 * np.clip(0.5 + 0.5 * billow, 0, 1) + 0.05 * fine
    at = [p for p, _ in stops]
    cols = np.array([[int(c[i:i + 2], 16) for i in (1, 3, 5)] for _, c in stops], float)
    rgb = np.stack([np.interp(lit, at, cols[:, c]) for c in range(3)], -1)
    a = np.clip(dens / 0.42, 0, 1)
    alpha = a * a * (3 - 2 * a) * 255
    return Image.fromarray(np.dstack([rgb, alpha]).astype('uint8')), {'x': -width / 2, 'y': -height / 2, 'w': width, 'h': height}


CLOUD = [(0.08, '#6a2f5c'), (0.24, '#a8566f'), (0.44, '#e38d80'), (0.66, '#fbc3a0'), (0.92, '#ffeed6')]
SMOKE = [(0.08, '#7d6078'), (0.24, '#ab909c'), (0.44, '#d8c2be'), (0.68, '#f4e6da'), (0.95, '#fffbf4')]


def painted():
    """Everything that's painted here instead of rendered in Blender."""
    out = {f'flame-{i + 1}': flame(80 + i) for i in range(4)}
    for i, (n, spread) in enumerate(((5, 1.55), (4, 1.15), (7, 2.3))):
        rng = np.random.default_rng(20 + i)
        spots = []
        for k in range(n):
            t = (k + 0.5) / n * 2 - 1
            r = rng.uniform(0.62, 0.86) * (1.15 - 0.5 * abs(t))
            spots.append((t * spread, 0.3 - r * 0.42 - rng.uniform(0, 0.12), r))
        out[f'cloud-{i + 1}'] = vapour(20 + i, spread * 2 + 2.4, 2.3, spots, CLOUD, flat=0.42, thick=0.62)
    for i in range(3):
        rng = np.random.default_rng(40 + i)
        spots = [(0, 0, 0.86)] + [(np.cos(k * 1.05 + i) * 0.5, np.sin(k * 1.05 + i) * 0.5, rng.uniform(0.5, 0.68)) for k in range(6)]
        out[f'puff-{i + 1}'] = vapour(40 + i, 2.9, 2.9, spots, SMOKE, 90, thick=0.4)
    return out


def flame(seed, unit=110):
    """A jet of burning gas: white at the nozzle, gold, then orange, fading away at its edges."""
    rng = np.random.default_rng(seed)
    w, h = round(2.6 * unit), round(3.5 * unit)
    y, x = np.mgrid[0:h, 0:w].astype('float32')
    t = y / h
    x = (x - w / 2) / unit + smooth_noise(rng, h, w, 46) * 0.16 * t + smooth_noise(rng, h, w, 18) * 0.05 * t
    half = 0.56 * np.minimum(1, (t / 0.09 + 0.62) ** 0.8) * np.clip(1 - t, 0, 1) ** 0.62 * 1.35
    heat = 1 - (np.abs(x) / np.maximum(half, 1e-3)) ** 1.7
    heat = np.clip(heat, 0, 1) * (1.12 - 0.72 * t) + smooth_noise(rng, h, w, 24) * 0.05 * t
    stops = [0, 0.12, 0.34, 0.58, 0.82, 1.0]
    cols = np.array([(150, 24, 20), (222, 58, 22), (255, 122, 30), (255, 186, 62), (255, 238, 176), (255, 255, 250)], float)
    rgb = np.stack([np.interp(heat, stops, cols[:, c]) for c in range(3)], -1)
    alpha = np.clip(heat / 0.3, 0, 1) ** 1.2 * np.clip(t / 0.02, 0, 1) * 255
    return Image.fromarray(np.dstack([rgb, alpha]).astype('uint8')), {'x': -1.3, 'y': 0.0, 'w': 2.6, 'h': 3.5}


frames = {}
for name, it in items.items():
    if name.startswith(('icon-', 'flame-', 'cloud-', 'puff-')): continue
    im = load(name)
    unit = im.width / it['w']
    im = im.resize((round(im.width * SCALE), round(im.height * SCALE)), Image.LANCZOS)
    box = im.getbbox()
    u = unit * SCALE
    frames[name] = (im.crop(box), it['x'] + box[0] / u, it['y'] + box[1] / u, (box[2] - box[0]) / u, (box[3] - box[1]) / u)

for name, (im, it) in painted().items():
    box = im.getbbox()
    u = im.width / it['w']
    frames[name] = (im.crop(box), it['x'] + box[0] / u, it['y'] + box[1] / u, (box[2] - box[0]) / u, (box[3] - box[1]) / u)

# Last light: everything is burnt. Each kind of scenery is repainted along its own ramp, from its darkest to its lightest.
BURNT = {
    'far': ('#0f0909', '#33190f', '#6e3a24', '#a8623c'),
    'near': ('#0b0707', '#1d0f0c', '#3d1e15', '#6b3523'),
    'ground': ('#090707', '#1a110f', '#38241d', '#6a4636'),
    'cloud': ('#0b0808', '#231917', '#4a3029', '#85563f'),
    'moon': ('#1d1615', '#5a4a44', '#94827a', '#c2b2a6'),
    'tower': ('#120a09', '#4a1f15', '#8e4226', '#c98a5e'),
    'pad': ('#0c0a0a', '#38302e', '#776a64', '#d8c4a6'),
    'puff': ('#2a2422', '#6e625c', '#aa9d94', '#ded3c8'),
}
SAME = {'arm': 'tower', 'depot': 'pad'}


def burn(im, ramp):
    a = np.asarray(im).astype(float)
    lum = (a[..., 0] * 0.3 + a[..., 1] * 0.55 + a[..., 2] * 0.15) / 255
    lo, hi = np.percentile(lum[a[..., 3] > 40], [1, 99.5])
    t = np.clip((lum - lo) / (hi - lo + 1e-6), 0, 1)
    cols = np.array([[int(c[i:i + 2], 16) for i in (1, 3, 5)] for c in ramp], float)
    rgb = np.stack([np.interp(t, [0, 0.33, 0.68, 1], cols[:, c]) for c in range(3)], -1)
    return Image.fromarray(np.dstack([rgb, a[..., 3]]).astype('uint8'))


for name, f in frames.items():
    kind = SAME.get(name, name.split('-')[0])
    if kind in BURNT: frames[name] = (burn(f[0], BURNT[kind]), *f[1:])

x = y = shelf = 0
spots = {}
for name in sorted(frames, key=lambda n: -frames[n][0].height):
    im = frames[name][0]
    if x + im.width + PAD > WIDTH: x, y, shelf = 0, y + shelf, 0
    spots[name] = (x, y)
    x += im.width + PAD
    shelf = max(shelf, im.height + PAD)
sheet = Image.new('RGBA', (WIDTH, y + shelf), (0, 0, 0, 0))
for name, f in frames.items(): sheet.paste(f[0], spots[name])
webp = os.path.join(ROOT, 'lib', 'scene', 'backdrop.webp')
sheet.save(webp, quality=86, alpha_quality=90, method=6)

rows = '\n'.join(
    f'  "{n}": [{spots[n][0]}, {spots[n][1]}, {im.width}, {im.height}, {fx:.3f}, {fy:.3f}, {fw:.3f}, {fh:.3f}],'
    for n, (im, fx, fy, fw, fh) in sorted(frames.items())
)
with open(os.path.join(ROOT, 'lib', 'scene', 'backdropAtlas.ts'), 'w') as f:
    f.write(f'''// Generated by art/rocket/pack_backdrop.py. Where each piece of scenery sits in backdrop.webp.

/** [x, y, width, height] in the sheet, then the same box in the scene, in model units from the piece's origin. */
export type Piece = readonly [number, number, number, number, number, number, number, number];

export const PIECES: Readonly<Record<string, Piece>> = {{
{rows}
}};
''')
print(sheet.size, os.path.getsize(webp) // 1024, 'KB')

# ---------- the part icons ----------
# One column per part; rows: in colour, still to come (grey), missed (dark red).
CELL, EDGE = 144, 5
ORDER = ['booster', 'fuel', 'life', 'power', 'nose', 'nav', 'fins']  # as in lib/parts.ts


def duotone(im, dark, light):
    a = np.asarray(im).astype(float)
    lum = (a[..., 0] * 0.3 + a[..., 1] * 0.55 + a[..., 2] * 0.15) / 255
    lum = np.clip((lum - 0.1) / 0.85, 0, 1)[..., None]
    rgb = np.array(dark) * (1 - lum) + np.array(light) * lum
    return Image.fromarray(np.dstack([rgb, a[..., 3]]).astype('uint8'))


icons = Image.new('RGBA', (CELL * 7, CELL * 3), (0, 0, 0, 0))
for col, part in enumerate(ORDER):
    im = load('icon-' + part)
    im = im.crop(im.getbbox())
    s = (CELL - 2 * EDGE - 4) / max(im.size)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    cell = Image.new('RGBA', (CELL, CELL), (0, 0, 0, 0))
    cell.paste(im, ((CELL - im.width) // 2, (CELL - im.height) // 2))
    for row, (top, ink) in enumerate((
        (cell, (43, 20, 7)),
        (duotone(cell, (44, 36, 33), (150, 134, 124)), (16, 12, 11)),
        (duotone(cell, (92, 18, 38), (222, 104, 104)), (16, 12, 11)),
    )):
        icons.paste(outline(top, EDGE, ink), (col * CELL, row * CELL))
path = os.path.join(ROOT, 'components', 'part-icons.webp')
icons.save(path, quality=90, alpha_quality=95, method=6)
print(icons.size, os.path.getsize(path) // 1024, 'KB')

# ---------- scenery for the share image (scripts/og-image.tsx) ----------
scene = Image.new('RGBA', (1200, 630), (0, 0, 0, 0))
for name, x, y, unit in (('moon', 640, 60, 62), ('cloud-1', 690, 232, 38), ('cloud-2', 1140, 180, 44),
                         ('far', 640, 706, 64), ('near', 560, 660, 64), ('ground', 600, 634, 60)):
    im, fx, fy, fw, fh = frames[name]
    layer = Image.new('RGBA', scene.size, (0, 0, 0, 0))
    im = im.resize((round(fw * unit), round(fh * unit)), Image.LANCZOS)
    layer.paste(im, (round(x + fx * unit), round(y + fy * unit)))
    scene.alpha_composite(layer)
scene.save(os.path.join(ROOT, 'art', 'rocket', 'scenery.png'), optimize=True)
