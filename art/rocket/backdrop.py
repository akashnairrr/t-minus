"""Everything around the rocket, lit from the same side: hills, launch pad, tower, clouds, smoke, fire, planets.
Nature is smooth, with soft shading; the launch site and the part icons are low-poly like the rocket.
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

# ---------- smooth surfaces ----------


def soft(stops, ao=0.55, reach=0.8, bump=None, grain=None, haze=None, light=LIGHT, by=None):
    """Smooth shading along a colour ramp (dark to light), darker in creases.

    bump: (scale, strength) of fine relief; grain: (scale, amount) of uneven colour;
    haze: (z where it's full, z where it's gone, colour); by(nt) -> socket replaces the light as what drives the ramp.
    """
    m = bpy.data.materials.new('soft')
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    new, link = nt.nodes.new, nt.links.new
    geo = new('ShaderNodeNewGeometry')
    normal = geo.outputs['Normal']

    def math(op, x, y):
        n = new('ShaderNodeMath')
        n.operation = op
        for k, v in enumerate((x, y)):
            if isinstance(v, (int, float)): n.inputs[k].default_value = v
            else: link(v, n.inputs[k])
        return n.outputs[0]

    def noise_of(scale, detail=6.0):
        n = new('ShaderNodeTexNoise')
        n.inputs['Scale'].default_value, n.inputs['Detail'].default_value = scale, detail
        link(geo.outputs['Position'], n.inputs['Vector'])
        return n.outputs[0]

    if bump:
        bp = new('ShaderNodeBump')
        bp.inputs['Strength'].default_value, bp.inputs['Distance'].default_value = bump[1], 0.1
        link(noise_of(bump[0], 8), bp.inputs['Height'])
        normal = bp.outputs[0]
    dot = new('ShaderNodeVectorMath')
    dot.operation = 'DOT_PRODUCT'
    dot.inputs[1].default_value = light
    link(normal, dot.inputs[0])
    lit = math('ADD', math('MULTIPLY', dot.outputs['Value'], 0.5), 0.5)
    fac = by(nt, geo, lit, noise_of, math) if by else lit
    if ao:
        occ = new('ShaderNodeAmbientOcclusion')
        occ.inputs['Distance'].default_value = reach
        fac = math('MULTIPLY', fac, math('ADD', 1 - ao, math('MULTIPLY', occ.outputs['AO'], ao)))
    if grain: fac = math('ADD', fac, math('MULTIPLY', math('SUBTRACT', noise_of(grain[0]), 0.5), grain[1]))
    ramp = new('ShaderNodeValToRGB')
    cr = ramp.color_ramp
    cr.interpolation = 'EASE'
    for k, (at, col) in enumerate(stops):
        e = cr.elements[k] if k < 2 else cr.elements.new(at)
        e.position, e.color = at, lin(col)
    link(fac, ramp.inputs['Fac'])
    colour = ramp.outputs['Color']
    if haze:
        z0, z1, col = haze
        xyz = new('ShaderNodeSeparateXYZ')
        link(geo.outputs['Position'], xyz.inputs[0])
        rng = new('ShaderNodeMapRange')
        rng.inputs['From Min'].default_value, rng.inputs['From Max'].default_value = z0, z1
        rng.inputs['To Min'].default_value, rng.inputs['To Max'].default_value = 0.85, 0
        link(xyz.outputs['Z'], rng.inputs['Value'])
        mx = new('ShaderNodeMix')
        mx.data_type = 'RGBA'
        link(rng.outputs[0], mx.inputs['Factor'])
        link(colour, mx.inputs[6])
        mx.inputs[7].default_value = lin(col)
        colour = mx.outputs[2]
    em, out = new('ShaderNodeEmission'), new('ShaderNodeOutputMaterial')
    link(colour, em.inputs['Color'])
    link(em.outputs[0], out.inputs['Surface'])
    return m


def ramp4(a, b, c, d): return [(0.12, a), (0.4, b), (0.66, c), (0.92, d)]


class Smooth:
    """A smooth mesh with one material, for shot()."""

    def __init__(self, verts, faces, mat, melt=None):
        self.verts, self.faces, self.mat, self.melt = [Vector(v) for v in verts], faces, mat, melt

    def build(self):
        me = bpy.data.meshes.new('s')
        me.from_pydata([tuple(v) for v in self.verts], [], self.faces)
        me.materials.append(self.mat)
        o = bpy.data.objects.new('s', me)
        sc.collection.objects.link(o)
        if self.melt:  # fuse overlapping balls into one lump and round off the seams
            size, rounds = self.melt
            r = o.modifiers.new('r', 'REMESH')
            r.mode, r.voxel_size, r.use_smooth_shade = 'VOXEL', size, True
            sm = o.modifiers.new('s', 'SMOOTH')
            sm.factor, sm.iterations = 0.5, rounds
        for p in me.polygons: p.use_smooth = True
        return o


def ico(sub, r=1.0):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    out = [v.co.copy() for v in bm.verts], [tuple(v.index for v in f.verts) for f in bm.faces]
    bm.free()
    return out


def balls(spots, mat, melt, rough=0.0, sub=3):
    """Many (x, y, z, radius) balls fused into one soft lump."""
    v0, f0 = ico(sub)
    vs, fs = [], []
    for k, (x, y, z, r) in enumerate(spots):
        n = len(vs)
        for v in v0:
            q = v * (1 + rough * noise.noise(v * 1.8 + Vector((k * 3.1, 0, 0))))
            vs.append((x + q.x * r, y + q.y * r, z + q.z * r))
        fs += [tuple(i + n for i in f) for f in f0]
    return Smooth(vs, fs, mat, melt)


def puffed(spots, rnd, n, size=(0.28, 0.5)):
    """Grows smaller balls on the outside of big ones, like the head of a cauliflower."""
    out = list(spots)
    for _ in range(n):
        x, y, z, r = rnd.choice(spots)
        d = Vector((rnd.gauss(0, 1), -abs(rnd.gauss(0, 0.8)), rnd.gauss(0.2, 1))).normalized()
        out.append((x + d.x * r * 0.86, y + d.y * r * 0.86, z + d.z * r * 0.86, r * rnd.uniform(*size)))
    return out


# ---------- land ----------


def field(x0, x1, y0, y1, nx, ny, height, mat):
    vs = []
    for j in range(ny + 1):
        y = y0 + (y1 - y0) * j / ny
        for i in range(nx + 1):
            x = x0 + (x1 - x0) * i / nx
            vs.append((x, y, height(x, y)))
    w = nx + 1
    fs = [(j * w + i, j * w + i + 1, (j + 1) * w + i + 1, (j + 1) * w + i) for j in range(ny) for i in range(nx)]
    return Smooth(vs, fs, mat)


def range_of_hills(seed, y, base, top, depth, rug, mat, nx=520, ny=110):
    """Mountains cut by valleys: a crest line `top(x)`, worn down by ridged noise."""
    def height(x, yy):
        f = (yy - (y - depth)) / depth  # 0 at the foot, 1 at the crest, then down again
        rise = max(0.0, 1 - abs(f - 1) ** 1.35) if f < 1 else max(0.0, 1 - (f - 1) * 2.2)
        p = Vector((x * 0.34, yy * 0.34, seed * 5.3))
        r = noise.ridged_multi_fractal(p, 0.9, 2.1, 6, 1.0, 2.0) / 2.6
        fine = noise.fractal(Vector((x * 1.3, yy * 1.3, seed)), 1.0, 2.0, 5)
        return base + top(x) * rise * (1 - rug + rug * 1.25 * r) + fine * 0.05 * rise
    return field(-HALF - 0.3, HALF + 0.3, y - depth, y + depth * 0.35, nx, ny, height, mat)


def bumps(seed, lo, hi, freq):
    def f(x):
        n = noise.noise(Vector((x * freq, seed * 7.7, 0.3))) + 0.35 * noise.noise(Vector((x * freq * 2.3, seed, 4)))
        dip = 1 - 0.45 * math.exp(-(x / 2.6) ** 2)  # a saddle behind the rocket, so the sun shows
        return max(lo * 0.5, (lo + (hi - lo) * (0.5 + n)) * dip)
    return f


def snowy(line):
    """Light falling on rock, with snow above a ragged line pushing the ramp to its bright end."""
    def by(nt, geo, lit, noise_of, math):
        xyz = nt.nodes.new('ShaderNodeSeparateXYZ')
        nt.links.new(geo.outputs['Position'], xyz.inputs[0])
        z = math('ADD', xyz.outputs['Z'], math('MULTIPLY', math('SUBTRACT', noise_of(1.6), 0.5), 1.5))
        rng = nt.nodes.new('ShaderNodeMapRange')
        rng.interpolation_type = 'SMOOTHSTEP'
        rng.inputs['From Min'].default_value, rng.inputs['From Max'].default_value = line - 0.12, line + 0.3
        nt.links.new(z, rng.inputs['Value'])
        return math('ADD', math('MULTIPLY', lit, 0.56), math('MULTIPLY', rng.outputs[0], 0.42))
    return by


shot('far', range_of_hills(3, 26, 0.6, bumps(5, 1.1, 4.1, 0.42), 6, 0.62,
     soft([(0.05, '#4a1746'), (0.2, '#7a2450'), (0.36, '#b0435a'), (0.5, '#d8685c'), (0.66, '#d98a86'), (0.8, '#f3b79a'), (0.94, '#ffe3c4')],
          ao=0.4, reach=1.2, bump=(5, 0.35), haze=(0.4, 2.6, '#d9603f'), by=snowy(3.1))), 100)
shot('near', range_of_hills(8, 15, 0.25, bumps(11, 0.6, 2.1, 0.55), 4.5, 0.6,
     soft([(0.1, '#260a26'), (0.35, '#47153f'), (0.6, '#74264f'), (0.85, '#ad4456')], ao=0.45, reach=0.9, bump=(6, 0.4),
          haze=(0.2, 1.0, '#5a1c48'))), 100)


def ground():
    def height(x, y):
        calm = min(1, max(0, (abs(x) - 2.8) / 2))
        n = noise.fractal(Vector((x * 0.5, y * 0.5, 2)), 1.0, 2.0, 5)
        lumps = max(0.0, noise.noise(Vector((x * 1.1, y * 0.8, 9))) - 0.25) * 0.7
        return -0.44 + (0.03 + 0.09 * calm) * n + lumps * calm
    return field(-HALF - 0.2, HALF + 0.2, -15, 16, 520, 260, height,
                 soft([(0.2, '#170819'), (0.55, '#2a1029'), (0.8, '#431a37'), (0.98, '#7c3449')], ao=0.35, reach=0.5, bump=(7, 0.5),
                      grain=(1.2, 0.16)))


shot('ground', ground(), 100, box=(-HALF, HALF, -1.25, 1.2))


def lava(only_cracks):
    """Glowing cracks between the plates of a crust, as (glow 0..1) for a shader."""
    def by(nt, geo, lit, noise_of, math):
        new, link = nt.nodes.new, nt.links.new
        warp = new('ShaderNodeTexNoise')
        warp.inputs['Scale'].default_value = 1.4
        link(geo.outputs['Position'], warp.inputs['Vector'])
        add = new('ShaderNodeVectorMath')
        add.operation = 'MULTIPLY_ADD'
        link(warp.outputs['Color'], add.inputs[0])
        add.inputs[1].default_value = (0.9, 0.9, 0.9)
        link(geo.outputs['Position'], add.inputs[2])
        vor = new('ShaderNodeTexVoronoi')
        vor.feature = 'DISTANCE_TO_EDGE'
        vor.inputs['Scale'].default_value = only_cracks
        link(add.outputs[0], vor.inputs['Vector'])
        return vor.outputs['Distance']
    return by


def cracks():
    """Strips of lava lying on the ground, white-hot along the middle and fading out at the edges."""
    rnd = random.Random(12)
    vs, fs, heat = [], [], []
    for k in range(10):
        x, y = rnd.uniform(-HALF, HALF - 4), rnd.uniform(-11, 4)
        wide = rnd.uniform(1.5, 2.7)
        n = 90
        length = rnd.uniform(3, 6)
        for i in range(n + 1):
            f = i / n
            xx = x + f * length
            yy = y + 2.6 * noise.fractal(Vector((xx * 0.55, k * 9.1, 0)), 1.0, 2.0, 4)
            w = wide * math.sin(f * math.pi) ** 0.7 * (0.75 + 0.5 * noise.noise(Vector((xx * 2.2, k, 3))))
            for j in range(9):
                g = j / 8 * 2 - 1
                vs.append((xx, yy + g * w, -0.2))
                heat.append(1 - abs(g))
            if i:
                a = len(vs) - 18
                fs += [(a + j, a + j + 1, a + j + 10, a + j + 9) for j in range(8)]
    m = bpy.data.materials.new('lava')
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    new, link = nt.nodes.new, nt.links.new
    at = new('ShaderNodeAttribute')
    at.attribute_name = 'heat'
    ramp = new('ShaderNodeValToRGB')
    ramp.color_ramp.elements.new(0.6)  # elements are kept in order of position
    for e, (p, c) in zip(ramp.color_ramp.elements, ((0.0, '#b8240f'), (0.6, '#ff6418'), (1.0, '#ffc85a'))):
        e.position, e.color = p, lin(c)
    link(at.outputs['Fac'], ramp.inputs['Fac'])
    em, clear, mx, out = (new(t) for t in ('ShaderNodeEmission', 'ShaderNodeBsdfTransparent', 'ShaderNodeMixShader', 'ShaderNodeOutputMaterial'))
    link(ramp.outputs[0], em.inputs['Color'])
    fade = new('ShaderNodeMapRange')
    fade.interpolation_type = 'SMOOTHSTEP'
    fade.inputs['From Max'].default_value = 0.8
    link(at.outputs['Fac'], fade.inputs['Value'])
    link(fade.outputs[0], mx.inputs[0])
    link(clear.outputs[0], mx.inputs[1])
    link(em.outputs[0], mx.inputs[2])
    link(mx.outputs[0], out.inputs['Surface'])
    model = Smooth(vs, fs, m)
    build = model.build

    def with_heat():
        o = build()
        a = o.data.attributes.new('heat', 'FLOAT', 'POINT')
        a.data.foreach_set('value', heat)
        return o
    model.build = with_heat
    return model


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

# ---------- fire (clouds, smoke and flames are painted by pack_backdrop.py) ----------
FACE = Vector((-0.25, -0.93, 0.27)).normalized()  # fire is hottest where it faces the player


def burning(shift):
    """Heat: strongest facing the player, broken up by rolling darker folds."""
    def by(nt, geo, lit, noise_of, math):
        return math('ADD', math('ADD', math('MULTIPLY', lit, 0.8), math('MULTIPLY', math('SUBTRACT', noise_of(2.1, 7), 0.5), 0.75)), shift)
    return by


FIRE = [(0.2, '#7a1a1c'), (0.38, '#d2401c'), (0.55, '#ff8a26'), (0.72, '#ffc64a'), (0.92, '#fff6cf')]
def billow(seed, mat, rough=0.0):
    rnd = random.Random(seed)
    core = [(0, 0, 0, 0.72)] + [(math.cos(k * 1.26 + seed) * 0.42, rnd.uniform(-0.2, 0.2), math.sin(k * 1.26 + seed) * 0.42,
                                 rnd.uniform(0.42, 0.58)) for k in range(5)]
    return balls(puffed(core, rnd, 40), mat, (0.045, 9), rough)


for i in range(3): shot(f'fire-{i + 1}', billow(60 + i, soft(FIRE, ao=0.35, reach=0.5, bump=(4, 0.5), light=FACE, by=burning(-0.1))), 110, 4)
for i in range(2): shot(f'ember-{i + 1}', billow(70 + i, soft(
    [(0.2, '#1d0a1a'), (0.4, '#5c1626'), (0.6, '#c23a1e'), (0.8, '#ff8a2a'), (0.96, '#ffd36a')], ao=0.4, reach=0.5, bump=(4, 0.5),
    light=FACE, by=burning(-0.14))), 110, 4)


def firestorm():
    """A bank of billowing fire, white-hot at the bottom and cooling to soot at the top."""
    top = 10.4
    rnd = random.Random(7)

    def by(nt, geo, lit, noise_of, math):
        xyz = nt.nodes.new('ShaderNodeSeparateXYZ')
        nt.links.new(geo.outputs['Position'], xyz.inputs[0])
        cool = math('SUBTRACT', 0.86, math('MULTIPLY', xyz.outputs['Z'], 1 / (top * 1.12)))
        cool = math('ADD', cool, math('MULTIPLY', math('SUBTRACT', noise_of(0.42, 4), 0.5), 0.75))
        cool = math('ADD', cool, math('MULTIPLY', math('SUBTRACT', noise_of(2.0, 7), 0.5), 0.2))
        return math('ADD', cool, math('MULTIPLY', math('SUBTRACT', lit, 0.62), 0.42))
    mat = soft([(0.02, '#1a0919'), (0.16, '#3a1230'), (0.3, '#6e1c30'), (0.44, '#c23a1e'), (0.6, '#ff7a22'), (0.76, '#ffb43a'), (0.96, '#fff0b4')],
               ao=0.4, reach=1.0, bump=(3, 0.45), by=by)
    core = []
    for k in range(260):
        f = rnd.random() ** 0.85
        x = rnd.uniform(-HALF - 0.6, HALF + 0.6)
        crest = top * (0.8 + 0.22 * noise.noise(Vector((x * 0.28, 1.5, 0))) + 0.1 * noise.noise(Vector((x * 0.9, 7, 0))))
        r = rnd.uniform(0.7, 1.5) * (1.1 - 0.35 * f)
        core.append((x, rnd.uniform(-0.8, 0.8) - (1 - f) * 2.5, crest * f ** 0.8 - r * 0.4, r))
    return balls(puffed(core, rnd, 800, (0.3, 0.55)), mat, (0.1, 4), sub=2)


shot('storm', firestorm(), 64, 3.1, box=(-HALF, HALF, 0.2, 13))

# ---------- space ----------


def sphere(r, sub, mat, bumpy=0.0):
    vs, fs = ico(sub, r)
    if bumpy: vs = [v * (1 + bumpy * noise.fractal(v / r * 3, 1.0, 2.0, 5)) for v in vs]
    return Smooth(vs, fs, mat)


def painted(paint, shade=(0.3, 0.75), rim=None):
    """A planet: `paint(tools)` gives its colours, darkened towards the night side, with a rim of lit air."""
    m = bpy.data.materials.new('planet')
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    new, link = nt.nodes.new, nt.links.new
    geo = new('ShaderNodeNewGeometry')

    class T:
        @staticmethod
        def noise(scale, detail=8.0, rough=0.55, at=(0, 0, 0), warp=0.0):
            mp = new('ShaderNodeMapping')
            mp.inputs['Location'].default_value = at
            link(geo.outputs['Position'], mp.inputs[0])
            n = new('ShaderNodeTexNoise')
            for k, v in (('Scale', scale), ('Detail', detail), ('Roughness', rough), ('Distortion', warp)): n.inputs[k].default_value = v
            link(mp.outputs[0], n.inputs['Vector'])
            return n.outputs[0]

        @staticmethod
        def edges(scale, warp):
            n = new('ShaderNodeTexNoise')
            n.inputs['Scale'].default_value, n.inputs['Detail'].default_value = 0.7, 6
            link(geo.outputs['Position'], n.inputs['Vector'])
            add = new('ShaderNodeVectorMath')
            add.operation = 'MULTIPLY_ADD'
            link(n.outputs['Color'], add.inputs[0])
            add.inputs[1].default_value = (warp,) * 3
            link(geo.outputs['Position'], add.inputs[2])
            v = new('ShaderNodeTexVoronoi')
            v.feature = 'DISTANCE_TO_EDGE'
            v.inputs['Scale'].default_value = scale
            link(add.outputs[0], v.inputs['Vector'])
            return v.outputs['Distance']

        @staticmethod
        def ramp(fac, stops):
            r = new('ShaderNodeValToRGB')
            for k, (p, c) in enumerate(stops):
                e = r.color_ramp.elements[k] if k < 2 else r.color_ramp.elements.new(p)
                e.position, e.color = p, lin(c)
            link(fac, r.inputs['Fac'])
            return r.outputs['Color']

        @staticmethod
        def mix(fac, a, b, blend='MIX'):
            x = new('ShaderNodeMix')
            x.data_type, x.blend_type = 'RGBA', blend
            if isinstance(fac, (int, float)): x.inputs['Factor'].default_value = fac
            else: link(fac, x.inputs['Factor'])
            for k, v in ((6, a), (7, b)):
                if isinstance(v, str): x.inputs[k].default_value = lin(v)
                else: link(v, x.inputs[k])
            return x.outputs[2]

    colour, glow = paint(T)
    dot = new('ShaderNodeVectorMath')
    dot.operation = 'DOT_PRODUCT'
    dot.inputs[1].default_value = LIGHT
    link(geo.outputs['Normal'], dot.inputs[0])
    day = new('ShaderNodeMapRange')
    day.interpolation_type = 'SMOOTHSTEP'
    day.inputs['From Min'].default_value, day.inputs['From Max'].default_value = -0.45, 0.75
    day.inputs['To Min'].default_value, day.inputs['To Max'].default_value = shade[0], 1.08
    link(dot.outputs['Value'], day.inputs['Value'])
    colour = T.mix(1.0, colour, T.ramp(day.outputs[0], [(0, '#000000'), (1, '#ffffff')]), 'MULTIPLY')
    if glow: colour = T.mix(glow[0], colour, glow[1])
    if rim:
        lw = new('ShaderNodeLayerWeight')
        lw.inputs['Blend'].default_value = 0.32
        colour = T.mix(T.ramp(lw.outputs['Facing'], [(0.55, '#000000'), (1.0, '#e0e0e0')]), colour, rim)
    em, out = new('ShaderNodeEmission'), new('ShaderNodeOutputMaterial')
    link(colour, em.inputs['Color'])
    link(em.outputs[0], out.inputs['Surface'])
    return m


def dying(t):
    crust = t.ramp(t.noise(0.35, 10, 0.6), [(0.3, '#1d0b24'), (0.48, '#4a1c48'), (0.62, '#8a3a55'), (0.8, '#d07a68')])
    edge = t.edges(0.42, 1.5)
    hot = t.ramp(edge, [(0.0, '#fff3c0'), (0.018, '#ffb63c'), (0.05, '#ee4a1a'), (0.11, '#7a1c24')])
    return crust, (t.ramp(edge, [(0.03, '#ffffff'), (0.12, '#000000')]), hot)


def earth():
    """The top of a huge planet, with lava between its plates."""
    R = 15.0
    n, vs, fs = 260, [], []
    for j in range(91):
        a = math.radians(j * 0.62)
        for i in range(n):
            b = 2 * math.pi * i / n
            vs.append((R * math.sin(a) * math.cos(b), R * math.sin(a) * math.sin(b), R * math.cos(a) - R))
    for j in range(90):
        for i in range(n): fs.append((j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n))
    return Smooth(vs, fs, painted(dying, (0.55, 1)))


shot('earth', earth(), 100, 12, box=(-HALF, HALF, -4.2, 0.45))


def living(t):
    at = (4, 8, 1)
    height = t.noise(0.62, 10, 0.55, at, 0.3)
    sea = t.ramp(height, [(0.3, '#0c3f86'), (0.46, '#1f78c8'), (0.505, '#5cc0e6')])
    land = t.ramp(height, [(0.515, '#e2cf8e'), (0.54, '#6fb552'), (0.62, '#2f8246'), (0.72, '#8a8a5c'), (0.8, '#f2efe6')])
    colour = t.mix(t.ramp(height, [(0.507, '#000000'), (0.515, '#ffffff')]), sea, land)
    clouds = t.ramp(t.noise(0.9, 11, 0.6, (9, 2, 5), 1.1), [(0.52, '#000000'), (0.68, '#ffffff')])
    return t.mix(clouds, colour, '#ffffff'), None


shot('home', sphere(1.6, 6, painted(living, (0.1, 1), '#a8dcff')), 250, 10)


def sulphur(t):
    # Venus: thick bands of cream and yellow cloud
    streaks = t.noise(0.55, 9, 0.6, (3, 3, 3), 2.2)
    return t.ramp(streaks, [(0.3, '#a8602a'), (0.43, '#d99a44'), (0.55, '#f3cd7c'), (0.7, '#fff0c4')]), None


shot('venus', sphere(1.6, 6, painted(sulphur, (0.08, 1), '#ffe2a0')), 200, 10)


def dusty(t):
    return t.ramp(t.noise(1.9, 9, 0.6), [(0.35, '#8a6480'), (0.5, '#c39aa6'), (0.62, '#eacdc4'), (0.75, '#fff0e2')]), None


shot('moon', sphere(0.62, 6, painted(dusty, (0.22, 1)), 0.012), 110, 10)


def rock(seed, r, squash, mat, sub=5):
    vs, _ = ico(sub)
    fs = _
    out = []
    for v in vs:
        q = v * (1 + 0.5 * noise.noise(v * 1.1 + Vector((seed * 3.3, 0, 0))) + 0.22 * noise.fractal(v * 2.6 + Vector((0, seed, 0)), 1.0, 2.0, 5))
        out.append((q.x * r * squash[0], q.y * r * squash[1], q.z * r * squash[2]))
    return Smooth(out, fs, mat)


def molten(nt, geo, lit, noise_of, math):
    # the broken underside glows
    xyz = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(geo.outputs['Normal'], xyz.inputs[0])
    under = math('MAXIMUM', 0.0, math('SUBTRACT', math('MULTIPLY', xyz.outputs['Z'], -1.0), 0.1))
    under = math('MULTIPLY', under, math('ADD', 0.35, noise_of(2.6)))
    return math('ADD', math('MULTIPLY', lit, 0.5), math('MULTIPLY', under, 1.0))


for i in range(4):
    shot(f'chunk-{i + 1}', rock(31 + i, 1.0, (1.3 - 0.15 * i, 1, 0.62 + 0.1 * i), soft(
        [(0.05, '#1f0b26'), (0.25, '#5a2552'), (0.46, '#c46a62'), (0.56, '#e2401c'), (0.75, '#ff9a30'), (0.95, '#fff0b4')],
        ao=0.3, reach=0.5, bump=(4, 0.6), by=molten)), 80, -12)
for i in range(2):
    shot(f'meteor-{i + 1}', rock(5 + i, 0.3, (1, 1, 1), soft(ramp4('#3a1424', '#7a2f36', '#c46a45', '#ffd08a'), bump=(9, 0.5)), 4), 130, 5)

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
