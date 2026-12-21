"""Everything around the rocket, modelled and shaded the same way: hills, launch pad, tower, clouds, smoke, fire, planets.
Usage: python backdrop.py OUT_DIR   (Blender as a Python module; then run pack_backdrop.py)

Each item is rendered on its own with a transparent background. items.json records where its image sits
relative to the item's origin, in model units (the rocket's units; the pad's top is z = 0).
"""
import json, math, os, random, sys
import bpy
import bmesh
from mathutils import Euler, Vector, noise

OUT = sys.argv[1]
ONLY = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else None
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
LIGHT = Vector((-0.6, -0.62, 0.48)).normalized()  # the rocket's light


def lin(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1,)


_mats = {}


def flat(col):
    if col not in _mats:
        m = bpy.data.materials.new(col)
        m.use_nodes = True
        nt = m.node_tree
        nt.nodes.clear()
        out, em = nt.nodes.new('ShaderNodeOutputMaterial'), nt.nodes.new('ShaderNodeEmission')
        em.inputs['Color'].default_value = lin(col)
        nt.links.new(em.outputs[0], out.inputs['Surface'])
        _mats[col] = m
    return _mats[col]


def mix(a, b, t):
    a, b = a.lstrip('#'), b.lstrip('#')
    return '#' + ''.join('%02x' % round(int(a[i:i + 2], 16) * (1 - t) + int(b[i:i + 2], 16) * t) for i in (0, 2, 4))


class Model:
    """A mesh whose faces are coloured one by one from a short ramp, dark to light, by how they face the light."""

    def __init__(self, pose=(0, 0, 0)):
        self.verts, self.faces, self.cols = [], [], []
        self.pose = Euler([math.radians(a) for a in pose], 'XYZ').to_matrix()

    def add(self, verts, faces, ramp, at=(0, 0, 0), rot=0.0, scale=(1, 1, 1), light=LIGHT):
        n = len(self.verts)
        c, s = math.cos(rot), math.sin(rot)
        vs = []
        for v in verts:
            x, y, z = v[0] * scale[0], v[1] * scale[1], v[2] * scale[2]
            vs.append(self.pose @ Vector((x * c - y * s + at[0], x * s + y * c + at[1], z + at[2])))
        self.verts += vs
        for f in faces:
            p = [vs[i] for i in f]
            nor = sum((a.cross(b) for a, b in zip(p, p[1:] + p[:1])), Vector())
            if nor.length < 1e-9: continue
            nor.normalize()
            fc = sum(p, Vector()) / len(p)
            if callable(ramp): col = ramp(nor, fc)
            else: col = band(ramp, nor, light)
            self.faces.append([n + i for i in f])
            self.cols.append(col)
        return self

    def box(self, at, size, ramp, rot=0.0):
        x, y, z = (s / 2 for s in size)
        v = [(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)]
        f = [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7), (3, 2, 1, 0)]
        return self.add(v, f, ramp, at, rot)

    def beam(self, a, b, w, ramp):
        """A square bar from a to b."""
        a, b = Vector(a), Vector(b)
        d = (b - a).normalized()
        side = d.cross(Vector((0, 1, 0)))
        if side.length < 1e-3: side = Vector((1, 0, 0))
        side.normalize()
        up = d.cross(side)
        h = w / 2
        q = [(-h, -h), (h, -h), (h, h), (-h, h)]
        v = [tuple(a + side * i + up * j) for i, j in q] + [tuple(b + side * i + up * j) for i, j in q]
        f = [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7), (3, 2, 1, 0)]
        fixed = []
        mid = (a + b) / 2
        for q4 in f:  # make every face look outwards
            p = [Vector(v[i]) for i in q4]
            nor = (p[1] - p[0]).cross(p[2] - p[0])
            fixed.append(q4 if nor.dot(sum(p, Vector()) / 4 - mid) > 0 else q4[::-1])
        return self.add(v, fixed, ramp)

    def tube(self, at, r0, r1, h, ramp, n=12, turn=0.0):
        v, f = [], []
        for i in range(n):
            a = 2 * math.pi * i / n + turn
            v += [(r0 * math.cos(a), r0 * math.sin(a), 0), (r1 * math.cos(a), r1 * math.sin(a), h)]
        for i in range(n):
            j = (i + 1) % n
            f.append((2 * i, 2 * j, 2 * j + 1, 2 * i + 1))
        f.append(tuple(2 * i + 1 for i in range(n)))
        return self.add(v, f, ramp, at)

    def ball(self, at, r, ramp, sub=2, squash=(1, 1, 1), rough=0.0, seed=0):
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
        for v in bm.verts:
            v.co *= 1 + rough * noise.noise(v.co * 1.7 + Vector((seed * 3.1, seed, 0)))
        vs = [tuple(v.co) for v in bm.verts]
        fs = [tuple(v.index for v in f.verts) for f in bm.faces]
        bm.free()
        return self.add(vs, fs, ramp, at, scale=(r * squash[0], r * squash[1], r * squash[2]))

    def build(self):
        me = bpy.data.meshes.new('m')
        me.from_pydata([tuple(v) for v in self.verts], [], self.faces)
        slots = {}
        for col in self.cols:
            if col not in slots:
                slots[col] = len(slots)
                me.materials.append(flat(col))
        for p, col in zip(me.polygons, self.cols): p.material_index = slots[col]
        o = bpy.data.objects.new('m', me)
        sc.collection.objects.link(o)
        return o


def band(ramp, nor, light=LIGHT):
    d = nor.dot(light) * 0.5 + 0.5
    k = 0 if d < 0.3 else 1 if d < 0.52 else 2 if d < 0.78 else 3
    return ramp[min(k, len(ramp) - 1)]


items = {}


def shot(name, model, ppu=110, tilt=3.1, pad=0.12, box=None):
    """Renders a model, `ppu` pixels per model unit, seen from the front and `tilt` degrees above."""
    if ONLY and name not in ONLY: return
    for o in list(sc.collection.objects): bpy.data.objects.remove(o)
    model.build()
    t = math.radians(tilt)
    uv = [(v.x, v.y * math.sin(t) + v.z * math.cos(t)) for v in model.verts]
    u0, u1 = min(p[0] for p in uv) - pad, max(p[0] for p in uv) + pad
    v0, v1 = min(p[1] for p in uv) - pad, max(p[1] for p in uv) + pad
    if box: u0, u1, v0, v1 = max(u0, box[0]), min(u1, box[1]), max(v0, box[2]), min(v1, box[3])
    w, h = round((u1 - u0) * ppu), round((v1 - v0) * ppu)
    cam = bpy.data.cameras.new('c')
    cam.type, cam.ortho_scale, cam.clip_end = 'ORTHO', max(w, h) / ppu, 500
    co = bpy.data.objects.new('c', cam)
    sc.collection.objects.link(co)
    sc.camera = co
    mu, mv = (u0 + u1) / 2, (v0 + v1) / 2
    up, fwd = Vector((0, math.sin(t), math.cos(t))), Vector((0, math.cos(t), -math.sin(t)))
    co.location = Vector((mu, 0, 0)) + up * mv - fwd * 100
    co.rotation_euler = (math.pi / 2 - t, 0, 0)
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.render.filepath = os.path.join(OUT, name + '.png')
    bpy.ops.render.render(write_still=True)
    items[name] = {'x': u0, 'y': -v1, 'w': w / ppu, 'h': h / ppu}
    print('rendered', name, w, h, flush=True)


sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'
sc.cycles.samples = 16
sc.cycles.use_denoising = False
sc.cycles.max_bounces = 0
sc.render.filter_size = 1.2
sc.render.film_transparent = True
sc.view_settings.view_transform = 'Standard'
sc.render.image_settings.file_format = 'PNG'
sc.render.image_settings.color_mode = 'RGBA'

HALF = 11.5  # half the width of the wide layers

# ---------- land ----------


def ridge(seed, y, base, peaks, depth, ramp, step=0.62):
    """A range of low-poly mountains: a strip of terrain whose crest follows `peaks`."""
    rnd = random.Random(seed)
    m = Model()
    nx, ny = round(2 * HALF / step), 6
    grid = []
    for j in range(ny + 1):
        row = []
        f = j / ny  # 0 at the foot in front, 1 at the crest
        for i in range(nx + 1):
            x = -HALF + i * step
            top = peaks(x)
            jx = (rnd.random() - 0.5) * step * 0.7
            z = base + top * f ** 1.25 + (rnd.random() - 0.5) * top * 0.26 * (0.25 + f) * (1 if j else 0)
            row.append((x + jx, y - depth * (1 - f) + (rnd.random() - 0.5) * 0.9, z))
        grid.append(row)
    vs = [p for row in grid for p in row]
    w = nx + 1
    fs = []
    for j in range(ny):
        for i in range(nx):
            a, b, c, d = j * w + i, j * w + i + 1, (j + 1) * w + i + 1, (j + 1) * w + i
            fs += [(a, b, c), (a, c, d)] if rnd.random() < 0.5 else [(a, b, d), (b, c, d)]
    return m.add(vs, fs, ramp)


def bumps(seed, lo, hi, freq):
    def f(x):
        n = noise.noise(Vector((x * freq, seed * 7.7, 0.3))) + 0.45 * noise.noise(Vector((x * freq * 2.3, seed, 4)))
        dip = 1 - 0.45 * math.exp(-(x / 2.6) ** 2)  # a saddle behind the rocket, so the sun shows
        return max(lo * 0.5, (lo + (hi - lo) * (0.5 + n)) * dip)
    return f


def snow(ramp, cap, line):
    def pick(nor, c):
        col = band(ramp, nor)
        return band(cap, nor) if c.z > line + 0.5 * noise.noise(c * 1.3) else col
    return pick


shot('far', ridge(3, 26, 0.6, bumps(5, 1.0, 3.6, 0.42), 5,
     snow(['#5c1c4c', '#7a2450', '#98304f', '#b84453'], ['#94405e', '#c06a74', '#eda188', '#ffcfa8'], 3.0)), 100)
shot('near', ridge(8, 15, 0.25, bumps(11, 0.45, 1.75, 0.6), 4, ['#34102f', '#48153f', '#5f1d4a', '#7f2b52'], 0.5), 100)


def ground():
    rnd = random.Random(4)
    m = Model()
    xs = [-HALF + i * 0.8 for i in range(round(2 * HALF / 0.8) + 1)]
    ys = [-14, -9, -5.5, -3, -1, 1.5, 5, 10, 16]
    vs = []
    for j, y in enumerate(ys):
        for x in xs:
            calm = min(1, max(0, (abs(x) - 2.6) / 2))
            vs.append((x + (rnd.random() - 0.5) * 0.4, y + (rnd.random() - 0.5) * 1.1,
                       -0.42 + (rnd.random() - 0.5) * (0.05 + 0.2 * calm)))
    w = len(xs)
    fs = []
    for j in range(len(ys) - 1):
        for i in range(w - 1):
            a, b, c, d = j * w + i, j * w + i + 1, (j + 1) * w + i + 1, (j + 1) * w + i
            fs += [(a, b, c), (a, c, d)] if rnd.random() < 0.5 else [(a, b, d), (b, c, d)]
    cols = ['#2a0f28', '#32122d', '#3b1633', '#46193a']

    def pick(nor, c):
        return cols[min(3, max(0, int((nor.x * -5 + noise.noise(c * 0.7) * 1.6) + 1.6)))]
    m.add(vs, fs, pick)
    for k in range(26):  # boulders
        x, y = rnd.uniform(-HALF, HALF), rnd.uniform(-9, 9)
        if abs(x) < 3.2: continue
        r = rnd.uniform(0.08, 0.26)
        m.ball((x, y, -0.42 + r * 0.3), r, ['#2a0f28', '#48153f', '#5f1d4a', '#8a3355'], 1, (1.3, 1, 0.8), 0.6, k)
    return m


shot('ground', ground(), 100, box=(-HALF, HALF, -1.25, 1.2))


def cracks():
    rnd = random.Random(12)
    m = Model()
    for k in range(9):
        x, y = rnd.uniform(-HALF, HALF - 3), rnd.uniform(-11, 4)
        w = rnd.uniform(0.9, 1.7)
        left, right = [], []
        for i in range(8):
            f = 1 - abs(i / 7 * 2 - 1)
            left.append((x, y - w * f, -0.27)); right.append((x, y + w * f, -0.27))
            x += rnd.uniform(0.25, 0.65); y += rnd.uniform(-1.5, 1.5)
        for a, b, col in ((1.0, 0, '#ff5a1f'), (0.45, 0.01, '#ffc145')):
            ls = [(p[0], (p[1] + q[1]) / 2 + (p[1] - q[1]) / 2 * a, p[2] + b) for p, q in zip(left, right)]
            rs = [(q[0], (p[1] + q[1]) / 2 - (p[1] - q[1]) / 2 * a, q[2] + b) for p, q in zip(left, right)]
            m.add(ls + rs, [(i, i + 1, 8 + i + 1, 8 + i) for i in range(7)], [col] * 4)
    return m


shot('cracks', cracks(), 100, box=(-HALF, HALF, -1.25, 1.2))

# ---------- launch site ----------
CONC = ['#2f2338', '#473653', '#665070', '#8a7294']
STEEL = ['#3a1022', '#6b1c30', '#a32c3a', '#d84a48']
DARK = ['#1e0f22', '#2c1a33', '#3d2746', '#54395d']
CREAM = ['#8a6a70', '#c79c92', '#f2d3b5', '#fff1dc']
GOLD = ['#8a4a10', '#c97a1c', '#ffb02e', '#ffd56a']


def pad():
    m = Model()
    m.tube((0, 0, -0.42), 3.3, 3.05, 0.2, DARK, 8, math.pi / 8)
    m.tube((0, 0, -0.22), 2.75, 2.65, 0.2, CONC, 8, math.pi / 8)
    n = 32  # a hazard stripe round the deck's edge
    v, f = [], []
    for i in range(n + 1):
        a = -math.pi + math.pi * i / n
        # follow the octagon's edge
        r = 2.75 * math.cos(math.pi / 8) / math.cos((a + math.pi / 8) % (math.pi / 4) - math.pi / 8)
        v += [(r * math.cos(a), r * math.sin(a), -0.17), (r * math.cos(a), r * math.sin(a), -0.05)]
    for i in range(n): f.append((2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1))
    k = {'i': 0}

    def stripes(nor, c):
        k['i'] += 1
        return band(GOLD, nor) if k['i'] % 2 else band(DARK, nor)
    m.add(v, f, stripes)
    m.tube((0, 0, 0.0), 1.15, 1.05, 0.04, DARK, 12)
    for s in (-1, 1):  # hold-down clamps
        m.box((s * 1.35, -0.35, 0.2), (0.34, 0.5, 0.42), CONC)
        m.beam((s * 1.3, -0.35, 0.36), (s * 0.92, -0.35, 0.66), 0.16, GOLD)
        # floodlights
        m.beam((s * 2.35, -1.0, -0.05), (s * 2.35, -1.0, 0.75), 0.08, DARK)
        m.box((s * 2.35, -1.05, 0.82), (0.42, 0.2, 0.2), CREAM)
    return m


shot('pad', pad())


def tower():
    m = Model()
    x0, y0, w, h = 4.05, 1.2, 0.95, 7.4
    legs = [(x0 + sx * w / 2, y0 + sy * w / 2) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    m.box((x0, y0, -0.25), (1.7, 1.7, 0.36), CONC)
    steps = 7
    for j in range(steps):
        z0, z1 = h * j / steps, h * (j + 1) / steps
        for a in range(4):
            p, q = legs[a], legs[(a + 1) % 4]
            m.beam((*p, z1), (*q, z1), 0.075, STEEL)
            m.beam((*p, z0), (*q, z1), 0.055, STEEL) if (j + a) % 2 else m.beam((*q, z0), (*p, z1), 0.055, STEEL)
    for p in legs: m.beam((*p, -0.1), (*p, h), 0.13, STEEL)
    for z in (h * 2 / steps, h * 5 / steps): m.box((x0, y0, z), (w + 0.42, w + 0.42, 0.09), CREAM)
    m.box((x0, y0, h + 0.05), (w + 0.3, w + 0.3, 0.12), CREAM)
    m.box((x0 + 0.05, y0, h + 0.36), (0.55, 0.5, 0.5), CONC)
    m.beam((x0, y0, h + 0.6), (x0, y0, h + 1.25), 0.07, DARK)
    m.beam((x0 - 1.5, y0, h + 0.68), (x0 + 0.75, y0, h + 0.68), 0.11, GOLD)  # crane
    m.beam((x0 - 1.42, y0, h + 0.68), (x0 - 1.42, y0, h + 0.15), 0.03, DARK)
    m.box((x0 - 1.42, y0, h + 0.1), (0.14, 0.14, 0.14), GOLD)
    return m


shot('tower', tower())


def arm():
    m = Model()
    for dz in (0.13, -0.13): m.beam((0, 0, dz), (1.75, 0, dz), 0.07, STEEL)
    for i in range(5):
        s = 1 if i % 2 else -1
        m.beam((0.1 + i * 0.33, 0, 0.13 * s), (0.43 + i * 0.33, 0, -0.13 * s), 0.05, STEEL)
    m.box((-0.06, 0, 0), (0.2, 0.36, 0.42), CREAM)
    return m


shot('arm', arm())


def depot():
    m = Model()
    for x, r in ((0, 0.62), (1.45, 0.5)):  # round fuel tanks on legs
        for a in range(4):
            c, s = math.cos(a * math.pi / 2 + 0.6) * r * 0.75, math.sin(a * math.pi / 2 + 0.6) * r * 0.75
            m.beam((x + c, s, 0), (x + c, s, r * 1.2), 0.07, DARK)
        m.ball((x, 0, r * 1.35), r, CREAM, 2)
        m.tube((x, 0, r * 1.27), r * 1.02, r * 1.02, 0.1, GOLD, 14)
    m.beam((0, -0.2, 0.18), (2.6, -0.2, 0.18), 0.1, STEEL)
    m.box((-1.5, 0.3, 0.32), (1.25, 0.9, 0.64), CONC)
    m.box((-1.5, 0.3, 0.68), (1.4, 1.05, 0.1), DARK)
    for dx in (-0.35, 0, 0.35): m.box((-1.5 + dx, -0.17, 0.4), (0.2, 0.04, 0.16), ['#ffe9a8'] * 4)
    m.beam((-1.95, 0.3, 0.7), (-1.95, 0.3, 1.35), 0.05, DARK)
    return m


shot('depot', depot())

# ---------- clouds, smoke and fire ----------


def lump(seed, n, spread, ramp, r=(0.4, 0.8), flat_base=True, sub=2, light=LIGHT):
    rnd = random.Random(seed)
    m = Model()
    for i in range(n):
        t = (i + 0.5) / n * 2 - 1
        rr = rnd.uniform(*r) * (1.15 - 0.6 * abs(t))
        m.ball((t * spread, rnd.uniform(-0.3, 0.3), rr * (0.55 if flat_base else 0) + rnd.uniform(-0.08, 0.14)), rr, ramp,
               sub, (1.15, 1, 0.9 if flat_base else 1), 0.07, seed + i)
    return m


CLOUD = ['#a34a68', '#cf7078', '#f4a98c', '#ffd9b4']
SMOKE = ['#a88294', '#d3aeb0', '#f3dccb', '#fff6e8']
for i, (n, sp) in enumerate(((6, 1.7), (5, 1.3), (8, 2.4))):
    shot(f'cloud-{i + 1}', lump(20 + i, n, sp, CLOUD), 90, 6)
SOOT = ['#1e0b1c', '#32122d', '#4a1c42', '#6b2f52']
for i in range(5):  # three puffs of steam, two of soot
    m = Model()
    rnd = random.Random(40 + i)
    col = SMOKE if i < 3 else SOOT
    for k in range(6):
        a = k * 1.05 + i
        m.ball((math.cos(a) * 0.42, rnd.uniform(-0.2, 0.2), math.sin(a) * 0.42), rnd.uniform(0.42, 0.62), col, 2, rough=0.05, seed=k + i * 9)
    m.ball((0, -0.35, 0), 0.62, col, 2, rough=0.05, seed=i)
    shot(f'puff-{i + 1}' if i < 3 else f'soot-{i - 2}', m, 110, 8)

FACE = Vector((-0.25, -0.93, 0.27)).normalized()  # fire is hottest where it faces the player


def fireball(seed, ramp):
    rnd = random.Random(seed)
    m = Model()

    def hot(nor, c):
        d = nor.dot(FACE)
        return ramp[0 if d < 0.3 else 1 if d < 0.62 else 2 if d < 0.86 else 3]
    for k in range(7):
        a = k * 0.9 + seed
        m.ball((math.cos(a) * 0.5, rnd.uniform(-0.2, 0.3), math.sin(a) * 0.5), rnd.uniform(0.4, 0.62), hot, 2, rough=0.08, seed=k + seed)
    m.ball((0, -0.4, 0), 0.7, hot, 2, rough=0.08, seed=seed)
    return m


for i in range(3): shot(f'fire-{i + 1}', fireball(60 + i, ['#d13a26', '#ff5a1f', '#ffb02e', '#fff1b8']), 110, 4)
for i in range(2): shot(f'ember-{i + 1}', fireball(70 + i, ['#3a1430', '#7a1f3a', '#c4382c', '#ff7a2a']), 110, 4)


def firestorm():
    """A bank of billowing fire, white-hot at the bottom and cooling to soot at the top."""
    heat = ['#fff1b8', '#ffdf85', '#ffc145', '#ff9a2e', '#ff6a22', '#e2451f', '#b32c2c', '#7f2038', '#561b40', '#3a1434', '#28102a']
    top = 10.4
    rnd = random.Random(7)
    m = Model()

    def pick(nor, c):
        t = (c.z / top) * 8.4 + noise.noise(Vector((c.x * 0.32, c.z * 0.32, 3))) * 2.0
        d = nor.dot(LIGHT)
        return heat[min(10, max(0, round(t + (1.5 if d < -0.15 else 0.6 if d < 0.35 else -0.3 if d < 0.75 else -1.2))))]
    for k in range(330):
        f = rnd.random()
        x = rnd.uniform(-HALF - 0.6, HALF + 0.6)
        crest = top * (0.8 + 0.22 * noise.noise(Vector((x * 0.28, 1.5, 0))) + 0.1 * noise.noise(Vector((x * 0.9, 7, 0))))
        z = crest * f ** 0.8
        r = rnd.uniform(0.55, 1.5) * (1.1 - 0.35 * f)
        m.ball((x, rnd.uniform(-1, 1) - (1 - f) * 2.5, z - r * 0.4), r, pick, 2, (1.1, 1, 0.95), 0.07, k)
    return m


shot('storm', firestorm(), 64, 3.1, box=(-HALF, HALF, 0.2, 13))


def flame(seed, w, h):
    """A low-poly jet: cones inside each other, narrow at the nozzle, pointing down."""
    rnd = random.Random(seed)
    m = Model()
    for size, ramp, dy in ((1, ['#c4321c', '#e8481c', '#ff5a1f', '#ff7a2a'], 0),
                           (0.72, ['#ff8a1f', '#ffa52e', '#ffc145', '#ffd56a'], -1.2),
                           (0.42, ['#ffe08a', '#ffedb0', '#fff6d8', '#ffffff'], -2.4)):
        rings = [(0.62, 0), (1, -0.2), (0.86, -0.45), (0.5, -0.72), (0.0, -1)]
        n = 9
        v, f = [], []
        for r, z in rings:
            jit = 1 + rnd.uniform(-0.12, 0.12)
            for i in range(n):
                a = 2 * math.pi * (i + 0.5 * (rings.index((r, z)) % 2)) / n
                v.append((r * w * size * jit * math.cos(a), r * w * size * jit * math.sin(a) + dy,
                          z * h * (0.35 + 0.65 * size) + rnd.uniform(-0.05, 0.05) * h * (r > 0)))
        for j in range(len(rings) - 1):
            for i in range(n):
                k = (i + 1) % n
                a, b, c, d = j * n + i, j * n + k, (j + 1) * n + k, (j + 1) * n + i
                f += [(d, c, b), (d, b, a)]
        m.add(v, f, ramp)
    return m


for i in range(4): shot(f'flame-{i + 1}', flame(80 + i, 0.78, 2.5 + 0.25 * (i % 2)), 110, 3.1)

# ---------- space ----------


def surface(seed, sea, land, high):
    def pick(nor, c):
        p = c.normalized() * 2.1 + Vector((seed, seed * 2, 0))
        n = noise.noise(p) + 0.5 * noise.noise(p * 2.3)
        return band(high if n > 0.42 else land if n > 0.05 else sea, nor)
    return pick


def globe(r, pick, sub):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    vs = [tuple(v.co) for v in bm.verts]
    fs = [tuple(v.index for v in f.verts) for f in bm.faces]
    bm.free()
    return Model().add(vs, fs, pick)


def dying_earth():
    """The top of a huge planet, with lava between its plates."""
    R = 15.0
    seeds = [Vector((random.Random(i).gauss(0, 1), random.Random(i + 99).gauss(0, 1), random.Random(i + 199).gauss(0, 1))).normalized() for i in range(260)]
    land = ['#43143c', '#6b2350', '#9a3a58', '#cf6a62']
    sea = ['#2c1038', '#40184e', '#5a2562', '#7c3a74']

    def pick(nor, c):
        d = c.normalized()
        near = sorted((d - s).length for s in seeds)[:2]
        gap = near[1] - near[0]
        if gap < 0.007: return '#fff1b8'
        if gap < 0.018: return '#ffb02e'
        if gap < 0.029: return '#ff5a1f'
        n = noise.noise(d * 3.4 + Vector((2, 7, 1)))
        return band(land if n > -0.02 else sea, nor)
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=7, radius=R)
    vs = [tuple(v.co) for v in bm.verts]
    fs = [tuple(v.index for v in f.verts) for f in bm.faces if f.calc_center_median().z > R * 0.62 and f.calc_center_median().y < 4]
    bm.free()
    m = Model().add(vs, fs, pick)
    used = sorted({i for f in m.faces for i in f})
    remap = {v: i for i, v in enumerate(used)}
    m.verts = [m.verts[i] - Vector((0, 0, R)) for i in used]
    m.faces = [[remap[i] for i in f] for f in m.faces]
    return m


shot('earth', dying_earth(), 100, 12, box=(-HALF, HALF, -4.2, 0.45))
shot('home', globe(1.6, surface(4, ['#0f3f7a', '#1c62b0', '#3a8fe0', '#7cc4ff'], ['#1c6a3a', '#2f9a4c', '#66c85c', '#b4ec84'],
                                ['#c9d8e4', '#e6f0f6', '#ffffff', '#ffffff']), 4), 250, 10)
shot('moon', globe(0.62, surface(9, ['#6a4a68', '#94708a', '#c9a3ac', '#f0d3c8'], ['#5a3c5a', '#7c5a78', '#ab8496', '#d8b4b0'],
                                 ['#6a4a68', '#94708a', '#c9a3ac', '#f0d3c8']), 3), 110, 10)

for i in range(4):
    rock = ['#2c1038', '#5a2552', '#9a3a58', '#cf6a62']

    def crust(nor, c, rock=rock):
        # the broken side glows
        return ['#ffb02e', '#ff5a1f', '#fff1b8'][int(abs(c.x * 7 + c.y * 5)) % 3] if nor.z < -0.35 else band(rock, nor)
    m = Model()
    m.ball((0, 0, 0), 1.0, crust, 2, (1.3 - 0.15 * i, 1, 0.62 + 0.1 * i), 0.75, 31 + i)
    shot(f'chunk-{i + 1}', m, 80, -12)

for i in range(2):
    m = Model()
    m.ball((0, 0, 0), 0.3, ['#4a1a2c', '#7a2f36', '#b8563f', '#ffb06a'], 1, rough=0.7, seed=5 + i)
    shot(f'meteor-{i + 1}', m, 130, 5)

# ---------- the part icons ----------
RED = ['#7a1426', '#b3202f', '#e5383b', '#ff7a6b']
ORANGE = ['#8f2a0c', '#cc3f10', '#ff5a1f', '#ff945c']
HULL = ['#a8848a', '#dcb8a4', '#fff1dc', '#ffffff']
VIOLET = ['#2c1660', '#452585', '#6a42c2', '#9a78ea']
METAL = ['#453a52', '#6a5e78', '#988ca8', '#c8bed4']


def slab(m, pts, y0, y1, ramp, inset=0.0, at=(0, 0)):
    """An outline (x, z) given thickness from y0 (back) to y1 (front), its front face pulled in by `inset`."""
    if sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(pts, pts[1:] + pts[:1])) < 0: pts = pts[::-1]
    n = len(pts)
    k = 1 - inset
    v = [(x + at[0], y0, z + at[1]) for x, z in pts] + [(x * k + at[0], y1, z * k + at[1]) for x, z in pts]
    f = [tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    return m.add(v, f, ramp)


def spin(m, prof, ramp, n=10, turn=0.0):
    """A turned shape from (radius, z) points, bottom to top."""
    v = [(r * math.cos(2 * math.pi * i / n + turn), r * math.sin(2 * math.pi * i / n + turn), z) for r, z in prof for i in range(n)]
    f = [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(len(prof) - 1) for i in range(n)]
    return m.add(v, f + [tuple(range((len(prof) - 1) * n, len(prof) * n))], ramp)


def icon_booster():
    m = Model((14, 0, 0))
    spin(m, [(0.05, -1.25), (0.42, -0.62), (0.56, -0.2), (0.4, 0.05)], ORANGE, 8, 0.2)
    m.add([(x * 0.6, y * 0.6 - 0.5, z * 0.78 - 0.05) for x, y, z in
           [(0.05 * c, 0.05 * s, -1.25) for c, s in ((1, 0), (0, 1), (-1, 0), (0, -1))] +
           [(0.55 * c, 0.55 * s, -0.35) for c, s in ((1, 0), (0, 1), (-1, 0), (0, -1))]],
          [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], ['#ffc145', '#ffd56a', '#ffe9a0', '#fff6d8'])
    spin(m, [(0.82, -0.12), (0.62, 0.35), (0.42, 0.72)], METAL)
    spin(m, [(0.62, 0.7), (0.62, 0.98)], GOLD)
    return m


def icon_fuel():
    m = Model((16, 0, 24))
    slab(m, [(-0.72, -1), (0.72, -1), (0.8, -0.9), (0.8, 0.45), (0.45, 0.82), (-0.72, 0.82), (-0.8, 0.72), (-0.8, -0.9)], 0.36, -0.36, ORANGE)
    m.add([(-0.72, -0.36, 0.82), (0.45, -0.36, 0.82), (0.45, 0.36, 0.82), (-0.72, 0.36, 0.82)], [(0, 1, 2, 3)], ORANGE)
    slab(m, [(-0.5, 0.8), (-0.5, 1.12), (0.2, 1.12), (0.2, 0.8), (0.04, 0.8), (0.04, 0.97), (-0.34, 0.97), (-0.34, 0.8)], 0.12, -0.12, METAL)
    m.beam((0.6, 0, 0.6), (0.86, 0, 0.9), 0.3, METAL)
    drop = [(0, 0.42), (0.24, 0.02), (0.27, -0.18), (0.14, -0.38), (-0.14, -0.38), (-0.27, -0.18), (-0.24, 0.02)]
    slab(m, [(x * 1.25, z * 1.25) for x, z in drop], -0.36, -0.46, ['#ffc145', '#ffd56a', '#ffe08a', '#fff1b8'], 0, (0, -0.12))
    return m


def icon_life():
    m = Model((8, 0, 16))
    heart = [(0, -1.02), (0.62, -0.42), (0.98, 0.08), (1.0, 0.5), (0.74, 0.82), (0.36, 0.84), (0, 0.52),
             (-0.36, 0.84), (-0.74, 0.82), (-1.0, 0.5), (-0.98, 0.08), (-0.62, -0.42)]
    slab(m, heart, 0.3, -0.12, RED)
    slab(m, heart, -0.12, -0.42, RED, 0.24)
    a, b = 0.15, 0.42
    slab(m, [(a, b), (a, a), (b, a), (b, -a), (a, -a), (a, -b), (-a, -b), (-a, -a), (-b, -a), (-b, a), (-a, a), (-a, b)],
         -0.42, -0.54, ['#dcb8a4', '#fff1dc', '#fffaf0', '#ffffff'], 0, (0, 0.08))
    return m


def icon_power():
    m = Model((16, 0, 0))
    spin(m, [(0.7, -1), (0.7, 0.72)], VIOLET)
    spin(m, [(0.73, -1.02), (0.73, -0.8)], GOLD)
    spin(m, [(0.73, 0.55), (0.73, 0.77)], GOLD)
    spin(m, [(0.3, 0.75), (0.3, 1.0)], METAL)
    bolt = [(0.16, 0.62), (-0.36, -0.1), (-0.04, -0.1), (-0.16, -0.62), (0.38, 0.12), (0.06, 0.12)]
    slab(m, bolt, -0.6, -0.86, ['#ffb02e', '#ffc145', '#ffe08a', '#fff1b8'], 0, (0, -0.12))
    return m


def icon_nose():
    m = Model((14, 0, 0))
    spin(m, [(0.8, -0.72), (0.74, -0.2), (0.58, 0.32), (0.4, 0.66)], HULL)
    spin(m, [(0.41, 0.64), (0.22, 0.94), (0.02, 1.14)], RED)
    spin(m, [(0.9, -1), (0.9, -0.72)], RED)
    return m


def icon_nav():
    m = Model((0, 0, 14))
    ring = lambda r, n=12: [(r * math.cos(2 * math.pi * (i + 0.5) / n), r * math.sin(2 * math.pi * (i + 0.5) / n)) for i in range(n)]
    slab(m, ring(1.0), 0.28, -0.1, GOLD)
    slab(m, ring(1.0), -0.1, -0.24, GOLD, 0.16)
    slab(m, ring(0.72), -0.24, -0.26, ['#dcb8a4', '#fff1dc', '#fff6e8', '#ffffff'])
    c, s = math.cos(math.radians(-32)), math.sin(math.radians(-32))
    tw = lambda pts: [(x * c - z * s, x * s + z * c) for x, z in pts]
    for pts, dark, light in (([(-0.2, 0), (0, 0.62), (0, 0)], RED[2], None), ([(0, 0), (0, 0.62), (0.2, 0)], RED[1], None),
                             ([(-0.2, 0), (0, 0), (0, -0.62)], '#7a6d8a', None), ([(0, 0), (0.2, 0), (0, -0.62)], '#54475f', None)):
        slab(m, tw(pts), -0.27, -0.34, [dark] * 4)
    return m


def icon_fins():
    m = Model((12, 0, 0))
    for a in (180, 0, -62, -118):
        c, s = math.cos(math.radians(a)), math.sin(math.radians(a))
        if a not in (0, 180): continue
        fin = [(0.4, 0.55), (1.12, -0.35), (1.12, -1.0), (0.4, -0.62)]
        slab(m, [(x * c, z) for x, z in fin], 0.12, -0.12, RED)
        m.add([(0.4 * c, -0.12, 0.55), (1.12 * c, -0.12, -0.35), (1.12 * c, 0.12, -0.35), (0.4 * c, 0.12, 0.55)],
              [(0, 1, 2, 3) if c > 0 else (3, 2, 1, 0)], [RED[3]] * 4)
    spin(m, [(0.52, -0.72), (0.52, 1.0)], HULL)
    spin(m, [(0.55, 0.52), (0.55, 0.74)], ORANGE)
    slab(m, [(0, 0.35), (0.1, -0.3), (0.1, -1.05), (-0.1, -1.05), (-0.1, -0.3)], -0.45, -0.85, RED)
    return m


for name in ('booster', 'fuel', 'life', 'power', 'nose', 'nav', 'fins'):
    shot('icon-' + name, globals()['icon_' + name](), 190, 0)

path = os.path.join(OUT, 'items.json')
old = json.load(open(path)) if ONLY and os.path.exists(path) else {}
json.dump({**old, **items}, open(path, 'w'), indent=1)
