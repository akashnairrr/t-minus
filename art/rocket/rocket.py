"""T-Minus rocket: low-poly toon model with per-part grades (Blender as a Python module, `pip install bpy`).
Usage: python rocket.py -- OUT SPEC RES [MODE]
SPEC: comma list part:tier (tier 1 taped, 2 ready, 3 starship), e.g. booster:3,fuel:2
      parts not listed are hidden. MODE: full (default) | explode | solo
FINS=back or FINS=front in the environment renders only the fins behind or in front of the hull.
render_layers.py renders every part and grade for the game; pack.py packs them into lib/scene/rocket.webp.
"""
import bpy, math, os, sys, bmesh
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = args[0]
SPEC = dict((p.split(':')[0], int(p.split(':')[1])) for p in args[1].split(',') if p)
RES = int(args[2]) if len(args) > 2 else 1100
MODE = args[3] if len(args) > 3 else 'full'

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
LDIR = (-0.6, -0.62, 0.48)


def hexrgb(h):
    h = h.lstrip('#'); return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


def lin(h):
    return tuple(((x / 255) / 12.92 if x / 255 <= 0.04045 else ((x / 255 + 0.055) / 1.055) ** 2.4) for x in hexrgb(h)) + (1,)


def shade(h, k=1.0, white=0.0, sat=1.0):
    r, g, b = hexrgb(h)
    m = (r + g + b) / 3
    r, g, b = [m + (v - m) * sat for v in (r, g, b)]
    out = [max(0, min(255, int(v * k + (255 - v * k) * white))) for v in (r, g, b)]
    return '#%02X%02X%02X' % tuple(out)


_cache = {}


def toon(col):
    if col in _cache: return _cache[col]
    m = bpy.data.materials.new('t' + col); nt = m.node_tree if m.node_tree else None
    m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    geo = nt.nodes.new('ShaderNodeNewGeometry')
    dot = nt.nodes.new('ShaderNodeVectorMath'); dot.operation = 'DOT_PRODUCT'; dot.inputs[1].default_value = LDIR
    nt.links.new(geo.outputs['Normal'], dot.inputs[0])
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = -1; mr.inputs['From Max'].default_value = 1
    nt.links.new(dot.outputs['Value'], mr.inputs['Value'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); cr = ramp.color_ramp; cr.interpolation = 'CONSTANT'
    stops = [(0.0, shade(col, 0.45)), (0.14, shade(col, 0.7)), (0.45, col), (0.8, shade(col, 1.0, 0.28))]
    cr.elements[0].position, cr.elements[0].color = stops[0][0], lin(stops[0][1])
    cr.elements[1].position, cr.elements[1].color = stops[1][0], lin(stops[1][1])
    for p, c in stops[2:]:
        e = cr.elements.new(p); e.color = lin(c)
    nt.links.new(mr.outputs['Result'], ramp.inputs['Fac'])
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 1.0
    nt.links.new(ramp.outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], out.inputs['Surface'])
    _cache[col] = m
    return m


def glow(col):
    key = 'g' + col
    if key in _cache: return _cache[key]
    m = bpy.data.materials.new(key); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); em = nt.nodes.new('ShaderNodeEmission')
    em.inputs['Color'].default_value = lin(col); em.inputs['Strength'].default_value = 1.0
    nt.links.new(em.outputs[0], out.inputs['Surface']); _cache[key] = m
    return m


# base palette (Flight-ready)
BASE = {'hull': '#FFF1DC', 'tank': '#FF5A1F', 'band': '#2B1407', 'red': '#E5383B', 'gold': '#F0A43A',
        'metal': '#8A7F96', 'dark': '#3A2A40', 'solar': '#5B36A8', 'glass': '#8ED1FC', 'tape': '#C9C2B4'}


def col_for(key, tier):
    c = BASE[key]
    if key == 'band' and tier == 3: return shade(BASE['gold'], 1.0, 0.05, 1.2)
    if key in ('band', 'tape', 'glass'): return c
    if tier == 1: return shade(c, 0.8, 0.0, 0.45)
    if tier == 3: return shade(c, 1.0, 0.04, 1.15)
    return c


PARTS = {}


def put(part, obj, key=None, material=None):
    if part not in SPEC: bpy.data.objects.remove(obj); return None
    tier = SPEC[part]
    obj.data.materials.clear()
    obj.data.materials.append(material if material else toon(col_for(key, tier)))
    for p in obj.data.polygons: p.use_smooth = False
    PARTS.setdefault(part, []).append(obj)
    return obj


def cyl(r, z0, z1, v=10, loc=(0, 0)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=z1 - z0, location=(loc[0], loc[1], (z0 + z1) / 2))
    return bpy.context.object


def cone(r1, r2, z0, z1, loc=(0, 0), v=10):
    bpy.ops.mesh.primitive_cone_add(vertices=v, radius1=r1, radius2=r2, depth=z1 - z0, location=(loc[0], loc[1], (z0 + z1) / 2))
    return bpy.context.object


def box(loc, scale, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.scale = scale
    return o


def lathe(profile, v=10):
    me = bpy.data.meshes.new('lathe'); bm = bmesh.new(); rings = []
    for i in range(v):
        a = 2 * math.pi * i / v
        rings.append([bm.verts.new((r * math.cos(a), r * math.sin(a), z)) for r, z in profile])
    for i in range(v):
        a, b = rings[i], rings[(i + 1) % v]
        for j in range(len(profile) - 1):
            try: bm.faces.new((a[j], b[j], b[j + 1], a[j + 1]))
            except Exception: pass
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('lathe', me); sc.collection.objects.link(o)
    return o


def tape_x(part, z, r, dx=0.0, length=0.9):
    """Two crossed strips of duct tape on the front face."""
    for a in (32, -32):
        put(part, box((dx, -r - 0.02, z), (length, 0.035, 0.17), (0, math.radians(a), 0)), 'tape')


def tape_wrap(part, z, r, tilt=8):
    """A band of tape wrapped around at a slant."""
    o = cyl(r + 0.03, z - 0.1, z + 0.1, 10); o.rotation_euler = (math.radians(tilt), 0, 0)
    put(part, o, 'tape')


def trim(part, z, r, glowing=False):
    o = cyl(r + 0.04, z - 0.045, z + 0.045, 10)
    put(part, o, material=glow('#FFE9A0') if glowing else toon(shade(BASE['gold'], 1.0, 0.05, 1.2)))



def on_cyl(a_deg, r, z):
    a = math.radians(a_deg)
    return (r * math.cos(a), r * math.sin(a), z), a + math.pi / 2


def plate(part, a_deg, r, z, w, h, col, th=0.04, tilt=0.0):
    loc, rz = on_cyl(a_deg, r + th / 2, z)
    return put(part, box(loc, (w, th, h), (0, math.radians(tilt), rz)), material=toon(col))


def rivet(part, a_deg, r, z, col='#5E5866'):
    loc, _ = on_cyl(a_deg, r + 0.04, z)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=6, ring_count=3, radius=0.045, location=loc)
    return put(part, bpy.context.object, material=toon(col))


def wrap(part, r, z, h=0.12, col=None, loc=(0, 0), rot=(0, 0, 0)):
    o = cyl(r, z - h / 2, z + h / 2, 10, loc); o.rotation_euler = rot
    return put(part, o, material=toon(col or BASE['tape']))


def fin_point(a, x, y, z):
    return (x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a), z)

TAPE = '#CFC8B8'; TIN = '#B9B9C2'; CARD = '#C9A36A'; WOOD = '#C29660'; LID = '#9AA0AA'; CONE = '#FF7A1A'


def t(part):
    return SPEC.get(part, 0)


# ---------- booster ----------
if t('booster'):
    put('booster', cone(0.62, 0.3, 0.0, 0.7), 'metal')
    put('booster', cone(0.5, 0.05, 0.02, 0.66), 'dark')
    for k in range(4):
        a = math.radians(45 + 90 * k)
        if t('booster') == 1 and k == 2:
            # a bell fell off: a tin can stands in for it, taped where it meets the skirt
            p = (0.62 * math.cos(a), 0.62 * math.sin(a))
            put('booster', cyl(0.2, 0.12, 0.58, 10, p), material=toon(TIN))
            put('booster', cyl(0.205, 0.3, 0.4, 10, p), material=toon('#C84B3A'))
            wrap('booster', 0.23, 0.56, 0.1, TAPE, p)
            continue
        put('booster', cone(0.24, 0.13, 0.1, 0.55, (0.62 * math.cos(a), 0.62 * math.sin(a)), 6), 'metal')
    put('booster', cyl(0.97, 0.62, 0.85), 'dark')
    if t('booster') == 1:
        # cracked skirt seam sealed with tape
        wrap('booster', 0.99, 0.77, 0.1, TAPE)
    if t('booster') == 3:
        trim('booster', 0.86, 0.97); trim('booster', 0.62, 0.97, True)
        put('booster', cone(0.44, 0.08, 0.03, 0.4), material=glow('#FFB347'))

# ---------- fuel ----------
if t('fuel'):
    put('fuel', cyl(1.0, 0.85, 4.0), 'tank')
    put('fuel', cyl(1.025, 1.35, 1.5), 'band'); put('fuel', cyl(1.025, 3.4, 3.55), 'band')
    if t('fuel') == 1:
        # a leak, covered with a bolted metal patch and taped round its edges, with a drip stain under it
        A = -112
        plate('fuel', A, 1.0, 2.35, 0.62, 0.55, '#9A9AA6', 0.05)
        for da, dz in ((-14, 0.2), (14, 0.2), (-14, -0.2), (14, -0.2)): rivet('fuel', A + da, 1.03, 2.35 + dz)
        plate('fuel', A, 1.06, 2.66, 0.72, 0.1, TAPE, 0.03)
        plate('fuel', A, 1.06, 2.04, 0.72, 0.1, TAPE, 0.03)
        plate('fuel', A + 8, 1.0, 1.72, 0.07, 0.52, shade(BASE['tank'], 0.55, 0, 0.45), 0.02)
    if t('fuel') == 3:
        trim('fuel', 0.88, 1.0); trim('fuel', 3.97, 1.0); trim('fuel', 2.45, 1.0, True)

# ---------- fins ----------
if t('fins'):
    for k in {'back': (0, 1), 'front': (2, 3)}.get(os.environ.get('FINS'), range(4)):
        me = bpy.data.meshes.new('fin'); bm = bmesh.new()
        pts = [(0.9, 0.95), (0.9, 2.6), (2.0, 1.2), (2.0, 0.2)]; th = 0.09
        vs = [bm.verts.new((x, -th, z)) for x, z in pts] + [bm.verts.new((x, th, z)) for x, z in pts]
        bm.faces.new(vs[:4]); bm.faces.new(vs[4:][::-1])
        for i in range(4):
            j = (i + 1) % 4; bm.faces.new((vs[i], vs[4 + i], vs[4 + j], vs[j])[::-1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
        o = bpy.data.objects.new('fin', me); sc.collection.objects.link(o)
        a = math.radians(45 + 90 * k)
        o.rotation_euler = (0, 0, a)
        if t('fins') == 1 and k == 2:
            # a lost fin replaced by a plank, bolted on
            put('fins', o, material=toon(WOOD))
            for zz in (1.15, 1.9):
                bpy.ops.mesh.primitive_uv_sphere_add(segments=6, ring_count=3, radius=0.055, location=fin_point(a, 1.05, -0.1, zz))
                put('fins', bpy.context.object, material=toon('#5E5866'))
        else:
            put('fins', o, 'red')
        if t('fins') == 1 and k == 3:
            # a snapped fin, taped back together across the crack
            put('fins', box(fin_point(a, 1.47, -0.095, 1.25), (1.15, 0.02, 0.04), (0, math.radians(-38), a)), material=toon('#2B1407'))
            for d in (-0.32, 0.0, 0.32):
                x = 1.47 + d * math.cos(math.radians(38)); z = 1.25 + d * math.sin(math.radians(38))
                put('fins', box(fin_point(a, x, 0, z), (0.13, 0.22, 0.42), (0, math.radians(-38), a)), material=toon(TAPE))
        if t('fins') == 3:
            me2 = bpy.data.meshes.new('edge'); bm = bmesh.new()
            e = [(2.0, 0.2), (2.0, 1.2), (2.08, 1.2), (2.08, 0.2)]
            vs = [bm.verts.new((x, -0.11, z)) for x, z in e] + [bm.verts.new((x, 0.11, z)) for x, z in e]
            bm.faces.new(vs[:4]); bm.faces.new(vs[4:][::-1])
            for i in range(4):
                j = (i + 1) % 4; bm.faces.new((vs[i], vs[4 + i], vs[4 + j], vs[j])[::-1])
            bm.to_mesh(me2); bm.free()
            o2 = bpy.data.objects.new('edge', me2); sc.collection.objects.link(o2)
            o2.rotation_euler = o.rotation_euler; put('fins', o2, material=glow('#FFE9A0'))

# ---------- power ----------
if t('power'):
    put('power', cyl(0.86, 4.0, 4.45), 'metal')
    for s in (-1, 1):
        rot = (math.radians(-28), 0, 0)
        put('power', box((s * 2.05, 0, 4.23), (1.7, 0.05, 0.8), rot), 'solar')
        put('power', box((s * 2.05, 0.01, 4.23), (1.8, 0.035, 0.9), rot),
            material=toon(shade(BASE['gold'], 1.0, 0.05, 1.2)) if t('power') == 3 else None, key='dark')
        for gx in (-0.425, 0, 0.425):
            put('power', box((s * 2.05 + gx, -0.04, 4.23), (0.03, 0.03, 0.8), rot),
                material=glow('#B9E8FF') if t('power') == 3 else None, key='dark')
        put('power', cyl(0.07, 0, 0.5, 6), 'metal').location = (s * 1.05, 0, 4.23)
        PARTS['power'][-1].rotation_euler = (0, math.radians(90), 0)
        if t('power') == 1 and s == 1:
            # broken panel swapped for a plank, hanging a bit crooked, strut wrapped in tape
            for o in PARTS['power'][-6:-1]:
                if o.location.x > 1.2: o.hide_render = True
            put('power', box((2.0, 0.0, 4.12), (1.5, 0.08, 0.62), (math.radians(-28), math.radians(-9), 0)), material=toon(WOOD))
            for gx in (-0.45, 0.45):
                bpy.ops.mesh.primitive_uv_sphere_add(segments=6, ring_count=3, radius=0.05, location=(2.0 + gx, -0.12, 4.16 - gx * 0.15))
                put('power', bpy.context.object, material=toon('#5E5866'))
            wrap('power', 0.13, 0, 0.28, TAPE).location = (1.2, 0, 4.23)
            PARTS['power'][-1].rotation_euler = (0, math.radians(90), 0)
    if t('power') == 3: trim('power', 4.22, 0.86, True)

# ---------- life ----------
if t('life'):
    put('life', cyl(1.0, 4.45, 5.95), 'hull')
    bpy.ops.mesh.primitive_torus_add(major_radius=0.33, minor_radius=0.08, major_segments=8, minor_segments=4,
                                     location=(0, -0.99, 5.2), rotation=(math.radians(90), 0, 0))
    put('life', bpy.context.object, 'gold')
    bpy.ops.mesh.primitive_uv_sphere_add(segments=8, ring_count=4, radius=0.3, location=(0, -0.9, 5.2))
    g = bpy.context.object; g.scale = (1, 0.35, 1)
    put('life', g, material=glow('#BDE7FF') if t('life') == 3 else None, key='glass')
    if t('life') == 1:
        # cracked porthole: a square of cardboard taped over it at both sides
        plate('life', -90, 1.12, 5.2, 0.8, 0.78, CARD, 0.03, 6)
        plate('life', -90, 1.15, 5.2, 0.12, 0.98, TAPE, 0.025, 6).location.x -= 0.38
        o = plate('life', -90, 1.15, 5.2, 0.12, 0.98, TAPE, 0.025, 6); o.location.x += 0.38
    if t('life') == 3: trim('life', 4.48, 1.0); trim('life', 5.92, 1.0)

# ---------- nav ----------
if t('nav'):
    put('nav', cyl(1.04, 5.95, 6.3), 'gold')
    o = cyl(0.07, 0, 0.55, 6); o.location = (1.25, 0, 6.3); o.rotation_euler = (0, math.radians(90), 0); put('nav', o, 'metal')
    bpy.ops.mesh.primitive_uv_sphere_add(segments=8, ring_count=4, radius=0.38, location=(1.62, 0, 6.5))
    d = bpy.context.object; d.scale = (0.32, 1, 1); d.rotation_euler = (0, math.radians(-25), 0)
    if t('nav') == 1:
        # the dish is an old pot lid with its knob still on, taped to the mast
        d.scale = (0.18, 1.05, 1.05); put('nav', d, material=toon(LID))
        bpy.ops.mesh.primitive_uv_sphere_add(segments=6, ring_count=3, radius=0.1, location=(1.75, 0, 6.56))
        put('nav', bpy.context.object, material=toon('#3A2A40'))
        wrap('nav', 0.12, 0, 0.22, TAPE).location = (1.45, 0, 6.32)
        PARTS['nav'][-1].rotation_euler = (0, math.radians(90), 0)
    else:
        put('nav', d, 'hull')
    if t('nav') == 3:
        put('nav', cyl(1.06, 6.08, 6.17), material=glow('#FFE9A0'))
        bpy.ops.mesh.primitive_uv_sphere_add(segments=6, ring_count=3, radius=0.09, location=(1.68, -0.05, 6.5))
        put('nav', bpy.context.object, material=glow('#FF8A8A'))

# ---------- nose ----------
if t('nose'):
    prof = [(max(1.0 * math.sqrt(max(0, 1 - (i / 5) ** 1.8)), 0.0001), 6.3 + (i / 5) * 2.4) for i in range(6)]
    put('nose', lathe(prof if t('nose') != 1 else [p for p in prof if p[1] <= 7.6] + [(0.55, 7.62), (0.0001, 7.62)]), 'hull')
    tip = [p for p in prof if p[1] >= 7.8]
    tipcol = None if t('nose') != 3 else toon(shade(BASE['gold'], 1.0, 0.05, 1.2))
    if t('nose') != 1:
        put('nose', lathe([(1.0 * math.sqrt(max(0, 1 - ((7.8 - 6.3) / 2.4) ** 1.8)) * 1.004, 7.8)] + [(r * 1.004, z) for r, z in tip]),
            'red', tipcol)
    else:
        # the tip broke off: a traffic cone is taped on in its place, slightly crooked
        for o in PARTS['nose']: pass
        tc = cone(0.5, 0.06, 7.55, 8.75, (0.04, 0), 10); tc.rotation_euler = (0, math.radians(6), 0); put('nose', tc, material=toon(CONE))
        st = cone(0.33, 0.24, 8.05, 8.25, (0.08, 0), 10); st.rotation_euler = (0, math.radians(6), 0); put('nose', st, material=toon('#FFF4E0'))
        wrap('nose', 0.6, 7.62, 0.16, TAPE)
    put('nose', cyl(1.055, 6.3, 6.42), 'red', tipcol)
    if t('nose') == 3:
        o = cyl(0.84, 7.25, 7.33); put('nose', o, material=glow('#FFE9A0'))

# ---------- layout ----------
if MODE == 'explode':
    off = {'booster': -0.9, 'fuel': 0, 'fins': 0, 'power': 0.7, 'life': 1.4, 'nav': 2.1, 'nose': 2.8}
    for part, objs in PARTS.items():
        for o in objs: o.location.z += off[part]
root = bpy.data.objects.new('root', None); sc.collection.objects.link(root)
for objs in PARTS.values():
    for o in objs: o.parent = root
root.rotation_euler = (0, 0, math.radians(-18))
bpy.context.view_layer.update()

cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'
co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
if MODE == 'solo':
    pts = [o.matrix_world @ Vector(c) for objs in PARTS.values() for o in objs for c in o.bound_box]
    ctr = sum(pts, Vector()) / len(pts)
    size = max(max(p[i] for p in pts) - min(p[i] for p in pts) for i in range(3))
    cam.ortho_scale = size * 1.45
    co.location = ctr + Vector((0, -20, size * 0.35 + 2.5))
    co.rotation_euler = (ctr - co.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.resolution_x = sc.render.resolution_y = RES
else:
    cam.ortho_scale = 10.2 if MODE != 'explode' else 13.5
    co.location = (0, -24, 5.6) if MODE != 'explode' else (0, -30, 6.2)
    co.rotation_euler = (Vector((0, 0, 4.3 if MODE != 'explode' else 5.2)) - co.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.resolution_x = int(RES * 0.66); sc.render.resolution_y = RES

sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 24
sc.cycles.use_denoising = False
sc.render.filter_size = 1.2
sc.render.film_transparent = True
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print('WROTE', OUT)
