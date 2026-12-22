"""The dying Earth as a whole globe, and the plates it breaks into, made with Blender as a Python module.

    python art/fire/earth.py /tmp/fire/earth

Radius 1, seen from the front. The plates are rendered where they sit, so together they are the globe.
"""

import json, math, os, sys
import numpy as np
import bpy, bmesh
from mathutils import Vector, noise

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
PPU = int(sys.argv[2]) if len(sys.argv) > 2 else 420
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
r = sc.render
r.engine = "CYCLES"
sc.cycles.samples = 24
sc.cycles.use_denoising = False
sc.cycles.max_bounces = 0
r.film_transparent = True
sc.view_settings.view_transform = "Standard"
r.image_settings.file_format = "PNG"
r.image_settings.color_mode = "RGBA"
L = Vector((-0.6, -0.62, 0.48)).normalized()


def lin(h):
    c = [int(h[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1,)


def nodes(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    return m, nt


class G:
    def __init__(s, nt):
        s.nt = nt
        s.geo = s.n("ShaderNodeNewGeometry")

    def n(s, t, **k):
        x = s.nt.nodes.new(t)
        for a, v in k.items():
            setattr(x, a, v)
        return x

    def l(s, a, b):
        s.nt.links.new(a, b)

    def m(s, op, *v, clamp=False):
        x = s.n("ShaderNodeMath", operation=op, use_clamp=clamp)
        for i, q in enumerate(v):
            if isinstance(q, (int, float)):
                x.inputs[i].default_value = q
            else:
                s.l(q, x.inputs[i])
        return x.outputs[0]

    def noise(s, scale, detail=9, rough=0.58, dist=0.0, vec=None):
        x = s.n("ShaderNodeTexNoise")
        x.inputs["Scale"].default_value = scale
        x.inputs["Detail"].default_value = detail
        x.inputs["Roughness"].default_value = rough
        x.inputs["Distortion"].default_value = dist
        s.l(vec or s.geo.outputs["Position"], x.inputs["Vector"])
        return x

    def ramp(s, f, stops):
        x = s.n("ShaderNodeValToRGB")
        for k, (p, c) in enumerate(stops):
            e = x.color_ramp.elements[k] if k < 2 else x.color_ramp.elements.new(p)
            e.position = p
            e.color = lin(c)
        s.l(f, x.inputs["Fac"])
        return x.outputs["Color"]

    def mix(s, f, a, b, bl="MIX"):
        x = s.n("ShaderNodeMix", data_type="RGBA", blend_type=bl)
        if isinstance(f, (int, float)):
            x.inputs["Factor"].default_value = f
        else:
            s.l(f, x.inputs["Factor"])
        for k, v in ((6, a), (7, b)):
            if isinstance(v, str):
                x.inputs[k].default_value = lin(v)
            else:
                s.l(v, x.inputs[k])
        return x.outputs[2]

    def out(s, c):
        e, o = s.n("ShaderNodeEmission"), s.n("ShaderNodeOutputMaterial")
        s.l(c, e.inputs["Color"])
        s.l(e.outputs[0], o.inputs["Surface"])


def crust(burn=1.0):
    m, nt = nodes("crust")
    g = G(nt)
    h = g.noise(2.1, 12, 0.6, 0.5).outputs[0]
    # dead oceans, scorched land
    col = g.ramp(h, [(0.36, "#17161c"), (0.485, "#2b2a33"), (0.51, "#4a3b36"), (0.60, "#75584a"), (0.70, "#a78a72")])
    # relief
    b = g.n("ShaderNodeBump")
    b.inputs["Strength"].default_value = 0.55
    b.inputs["Distance"].default_value = 0.05
    g.l(g.noise(5, 12, 0.65).outputs[0], b.inputs["Height"])
    d = g.n("ShaderNodeVectorMath", operation="DOT_PRODUCT")
    d.inputs[1].default_value = L
    g.l(b.outputs[0], d.inputs[0])
    lit = g.m("MULTIPLY_ADD", d.outputs["Value"], 0.95, 0.22, clamp=True)
    col = g.mix(1.0, col, g.ramp(lit, [(0, "#0b090d"), (0.5, "#9a8a86"), (1, "#ffffff")]), "MULTIPLY")
    # smoke in the air
    cl = g.noise(1.7, 11, 0.62, 1.4).outputs[0]
    sm = g.mix(1.0, "#5b4c4c", g.ramp(lit, [(0, "#120d10"), (1, "#ffffff")]), "MULTIPLY")
    col = g.mix(g.m("MULTIPLY", g.m("SUBTRACT", cl, 0.52), 4.0, clamp=True), col, sm)
    # veins of lava
    wp = g.n("ShaderNodeVectorMath", operation="MULTIPLY_ADD")
    g.l(g.noise(2.6, 7).outputs["Color"], wp.inputs[0])
    wp.inputs[1].default_value = (0.5,) * 3
    g.l(g.geo.outputs["Position"], wp.inputs[2])
    v = g.n("ShaderNodeTexVoronoi", feature="DISTANCE_TO_EDGE")
    v.inputs["Scale"].default_value = 3.4
    g.l(wp.outputs[0], v.inputs["Vector"])
    e = v.outputs["Distance"]
    gate = g.m("MULTIPLY", g.m("SUBTRACT", g.noise(1.3, 3).outputs[0], 0.40), 6.0, clamp=True)
    hot = g.m("MULTIPLY", g.m("SUBTRACT", 1.0, g.m("DIVIDE", e, 0.055), clamp=True), gate)
    col = g.mix(
        g.m("MULTIPLY", hot, 1.6, clamp=True),
        col,
        g.ramp(hot, [(0, "#5a0f08"), (0.35, "#d8330c"), (0.7, "#ff8a22"), (1, "#ffe6a0")]),
    )
    # lit air at the rim
    lw = g.n("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.22
    rim = g.m("MULTIPLY", g.m("POWER", lw.outputs["Facing"], 2.2), lit, clamp=True)
    g.out(g.mix(g.m("MULTIPLY", rim, 0.85), col, "#ff7a3a"))
    return m


def lava():
    m, nt = nodes("lava")
    g = G(nt)
    # white-hot deep inside, crusting over towards the outside
    ln = g.n("ShaderNodeVectorMath", operation="LENGTH")
    g.l(g.geo.outputs["Position"], ln.inputs[0])
    depth = g.m("DIVIDE", g.m("SUBTRACT", 1.0, ln.outputs["Value"]), 0.3, clamp=True)
    f = g.m("ADD", g.m("MULTIPLY", depth, 0.55), g.m("MULTIPLY", g.noise(7, 8, 0.65).outputs[0], 0.75))
    g.out(
        g.ramp(
            f,
            [
                (0.28, "#1c0a0a"),
                (0.42, "#6b140a"),
                (0.55, "#d93a0c"),
                (0.70, "#ff8c1e"),
                (0.85, "#ffd25a"),
                (1, "#fff6d8"),
            ],
        )
    )
    return m


def core():
    m, nt = nodes("core")
    g = G(nt)
    f = g.noise(3.2, 10, 0.62, 1.2).outputs[0]
    lw = g.n("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.4
    f = g.m("SUBTRACT", g.m("MULTIPLY_ADD", f, 1.5, -0.05), g.m("MULTIPLY", lw.outputs["Facing"], 0.35))
    g.out(g.ramp(f, [(0.15, "#7a1408"), (0.35, "#e2420e"), (0.52, "#ff9a26"), (0.68, "#ffdc70"), (0.85, "#fffbe8")]))
    return m


MC, ML, MK = crust(), lava(), core()
bm = bmesh.new()
bmesh.ops.create_icosphere(bm, subdivisions=8, radius=1)
V = np.array([v.co[:] for v in bm.verts])
FV = np.array([[v.index for v in f.verts] for f in bm.faces])
bm.free()
rng = np.random.default_rng(11)
# seeds spread over the ball, bigger and smaller plates
N = 34
i = np.arange(N) + 0.5
ph = np.arccos(1 - 2 * i / N)
th = np.pi * (1 + 5**0.5) * i
seeds = np.stack([np.cos(th) * np.sin(ph), np.sin(th) * np.sin(ph), np.cos(ph)], 1) + rng.normal(0, 0.17, (N, 3))
seeds /= np.linalg.norm(seeds, axis=1)[:, None]
W = (
    np.array([noise.turbulence_vector(Vector(v) * 2.4, 4, False)[:] for v in V]) * 0.22
    + np.array([noise.turbulence_vector(Vector(v) * 9, 3, False)[:] for v in V]) * 0.05
)
P = V + W
bias = rng.uniform(-0.06, 0.06, N)
C = np.argmax(P @ seeds.T + bias, 1)
FC = np.array([np.bincount(C[f], minlength=N).argmax() for f in FV])
# scraps cut off from their plate join the plate around them
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

eg = np.sort(np.concatenate([FV[:, [0, 1]], FV[:, [1, 2]], FV[:, [2, 0]]]), 1)
fi = np.tile(np.arange(len(FV)), 3)
key = eg[:, 0].astype(np.int64) * len(V) + eg[:, 1]
od = np.argsort(key, kind="stable")
A, B = fi[od][::2], fi[od][1::2]
for _ in range(4):
    same = FC[A] == FC[B]
    nc, lab = connected_components(
        coo_matrix((np.ones(same.sum()), (A[same], B[same])), shape=(len(FV),) * 2), directed=False
    )
    size = np.bincount(lab, minlength=nc)
    best = {}
    for q in range(N):
        l = np.unique(lab[FC == q])
        if len(l):
            best[q] = l[np.argmax(size[l])]
    keep = np.array([best[c] for c in FC]) == lab
    if keep.all():
        break
    for a, b in ((A, B), (B, A)):
        m = ~keep[a] & keep[b]
        for f, g in zip(a[m], b[m]):
            FC[lab == lab[f]] = FC[g]
            keep[lab == lab[f]] = True


def show(o_list, name, box=(-1.12, 1.12, -1.12, 1.12), ppu=PPU):
    u0, u1, v0, v1 = box
    w, h = round((u1 - u0) * ppu), round((v1 - v0) * ppu)
    c = bpy.data.cameras.new("c")
    c.type = "ORTHO"
    c.ortho_scale = max(w, h) / ppu
    co = bpy.data.objects.new("c", c)
    sc.collection.objects.link(co)
    sc.camera = co
    co.location = ((u0 + u1) / 2, -50, (v0 + v1) / 2)
    co.rotation_euler = (math.pi / 2, 0, 0)
    r.resolution_x, r.resolution_y = w, h
    r.filepath = f"{OUT}/{name}.png"
    bpy.ops.render.render(write_still=True)
    items[name] = dict(x=u0, y=-v1, w=w / ppu, h=h / ppu)
    bpy.data.objects.remove(co)


def obj(vs, fs, mats, mi=None):
    me = bpy.data.meshes.new("p")
    me.from_pydata(vs.tolist(), [], fs)
    [me.materials.append(m) for m in mats]
    if mi is not None:
        me.polygons.foreach_set("material_index", mi)
    me.polygons.foreach_set("use_smooth", [k == 0 for k in (mi if mi is not None else [0] * len(fs))])
    o = bpy.data.objects.new("p", me)
    sc.collection.objects.link(o)
    return o


items = {}
plates = []
objs = []
for p in range(N):
    fs = FV[FC == p]
    ids = np.unique(fs)
    mp = {int(a): k for k, a in enumerate(ids)}
    n = len(ids)
    if len(ids) < 30:
        continue
    c = V[ids].mean(0)
    c /= np.linalg.norm(c)
    thick = 0.26
    deep = np.array([noise.noise(Vector(v) * 6) * 0.05 for v in V[ids]])
    top = V[ids]
    bot = c * 0 + top * (1 - thick + deep)[:, None]
    bot = bot * 0.93 + c * (1 - thick) * 0.07
    F = [[mp[int(a)] for a in f] for f in fs]
    mi = [0] * len(F)
    # the rim, where the plate broke
    ed = {}
    for f in F:
        for a, b in zip(f, f[1:] + f[:1]):
            ed[(a, b)] = 1
    rim = [(a, b) for a, b in ed if (b, a) not in ed]
    allf = F + [[a + n for a in f][::-1] for f in F]
    mi += [1] * len(F)
    for a, b in rim:
        allf.append([b, a, a + n, b + n])
        mi.append(1)
    objs.append(obj(np.vstack([top, bot]), allf, [MC, ML], mi))
    plates.append(c)
for o in objs:
    o.hide_render = False
show(objs, "globe")
meta = []
for p, o in enumerate(objs):
    for q in objs:
        q.hide_render = q is not o
    c = plates[p]
    if c[1] > 0.35:
        continue  # far side: never seen before it's in pieces
    vs = np.array([v.co[:] for v in o.data.vertices])
    b = (vs[:, 0].min() - 0.02, vs[:, 0].max() + 0.02, vs[:, 2].min() - 0.02, vs[:, 2].max() + 0.02)
    show([o], f"plate-{p}", b)
    meta.append(dict(n=f"plate-{p}", c=[round(float(c[0]), 3), round(float(-c[1]), 3), round(float(-c[2]), 3)]))
# the same plates turned over, broken side to the player, for pieces from the far side
k = 0
for p, o in enumerate(objs):
    if plates[p][1] <= 0.35:
        continue
    for q in objs:
        q.hide_render = q is not o
    vs = np.array([v.co[:] for v in o.data.vertices])
    b = (vs[:, 0].min() - 0.02, vs[:, 0].max() + 0.02, vs[:, 2].min() - 0.02, vs[:, 2].max() + 0.02)
    if k < 8:
        show([o], f"inner-{k}", b)
        c = plates[p]
        meta.append(dict(n=f"inner-{k}", c=[round(float(c[0]), 3), round(float(-c[1]), 3), round(float(-c[2]), 3)]))
        k += 1
for q in objs:
    q.hide_render = True
o = obj(V * 0.8, FV.tolist(), [MK])
show([o], "core", (-0.86, 0.86, -0.86, 0.86))
json.dump(dict(items=items, plates=meta), open(OUT + "/earth.json", "w"), indent=1)
print("ok", len(meta))
