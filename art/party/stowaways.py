"""The Stowaways: twenty 3D animals in glasses, moustaches and hats, each in a space suit and a glass helmet.
Usage: blender -b --factory-startup -P art/party/stowaways.py -- [only these names] [--size 192] [--to FILE]
Writes components/party/stowaways.webp: everyone, then everyone knocked out, five a row.

Low-poly and lit in steps, with dark outlines, like the rocket (art/rocket/rocket.py) and in its colours.
x is the viewer's right, y runs away from the viewer and z is up. A head is built from simple pieces, about one unit
in radius round the origin. `fit` sizes it, with its ears, horns and hat, to the helmet and stops if a point pokes
out. `flesh` then melts the pieces marked `Skin` into one faceted body.
"""
import math
import os
import sys
import tempfile

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

ARGS = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []


def option(name, default):
    if name not in ARGS:
        return default
    i = ARGS.index(name)
    value = ARGS[i + 1]
    del ARGS[i : i + 2]
    return value


HERE = os.path.dirname(os.path.abspath(__file__))
SIZE = int(option("--size", 192))
TO = os.path.abspath(option("--to", os.path.join(HERE, "..", "..", "components", "party", "stowaways.webp")))
COLUMNS = 5
INK = "#241b22"
OUTLINE = "#1a1014"
LIGHT = (-0.6, -0.62, 0.48)  # where the rocket's light comes from

R = 1.55  # the helmet's glass
ROOM = 0.1  # the least gap between a head and the glass
COLLAR = -1.2  # chins and beards stay above this
BIGGEST = 1.2
FACETS = 0.03  # how many of a body's facets are kept

# ---------------------------------------------------------------- materials


def rgb(h):
    c = [int(h[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c) + (1,)


_made = {}


def nodes(key):
    m = bpy.data.materials.new(str(key))
    m.use_nodes = True
    t = m.node_tree
    t.nodes.clear()
    _made[key] = m
    return m, t, t.nodes.new("ShaderNodeOutputMaterial")


def paint(colour):
    """The rocket's surface: four flat tones, by how far a facet turns from the light. Without a colour it takes the
    mesh's own."""
    if colour in _made:
        return _made[colour]
    m, t, out = nodes(colour)
    geometry = t.nodes.new("ShaderNodeNewGeometry")
    dot = t.nodes.new("ShaderNodeVectorMath")
    dot.operation, dot.inputs[1].default_value = "DOT_PRODUCT", LIGHT
    span = t.nodes.new("ShaderNodeMapRange")
    span.inputs["From Min"].default_value = -1
    steps = t.nodes.new("ShaderNodeValToRGB")
    ramp = steps.color_ramp
    ramp.interpolation = "CONSTANT"
    ramp.elements[0].color = (0.17, 0.15, 0.2, 1)
    ramp.elements[1].position, ramp.elements[1].color = 0.2, (0.42, 0.38, 0.44, 1)
    for at, tone in ((0.47, (0.72, 0.69, 0.72, 1)), (0.66, (1, 1, 1, 1)), (0.88, (1.25, 1.22, 1.15, 1))):
        ramp.elements.new(at).color = tone
    tint = t.nodes.new("ShaderNodeMixRGB")
    tint.blend_type, tint.inputs["Fac"].default_value = "MULTIPLY", 1
    shine = t.nodes.new("ShaderNodeEmission")
    t.links.new(geometry.outputs["Normal"], dot.inputs[0])
    t.links.new(dot.outputs["Value"], span.inputs["Value"])
    t.links.new(span.outputs["Result"], steps.inputs["Fac"])
    t.links.new(steps.outputs[0], tint.inputs["Color1"])
    if colour:
        tint.inputs["Color2"].default_value = rgb(colour)
    else:
        own = t.nodes.new("ShaderNodeVertexColor")
        own.layer_name = "paint"
        t.links.new(own.outputs["Color"], tint.inputs["Color2"])
    t.links.new(tint.outputs[0], shine.inputs["Color"])
    t.links.new(shine.outputs[0], out.inputs["Surface"])
    return m


def outline():
    """Seen only from inside, so a slightly bigger shell of it draws a line round whatever it wraps."""
    if "outline" in _made:
        return _made["outline"]
    m, t, out = nodes("outline")
    line = t.nodes.new("ShaderNodeEmission")
    line.inputs["Color"].default_value = rgb(OUTLINE)
    clear = t.nodes.new("ShaderNodeBsdfTransparent")
    side = t.nodes.new("ShaderNodeNewGeometry")
    mix = t.nodes.new("ShaderNodeMixShader")
    t.links.new(side.outputs["Backfacing"], mix.inputs["Fac"])
    t.links.new(clear.outputs[0], mix.inputs[1])
    t.links.new(line.outputs[0], mix.inputs[2])
    t.links.new(mix.outputs[0], out.inputs["Surface"])
    return m


def wrap(o, thick=0.045):
    """Gives an object its dark outline."""
    graph = bpy.context.evaluated_depsgraph_get()
    mesh = bpy.data.meshes.new_from_object(o.evaluated_get(graph))
    b = bmesh.new()
    b.from_mesh(mesh)
    b.transform(o.matrix_world)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=0.002)
    bmesh.ops.recalc_face_normals(b, faces=b.faces)
    b.normal_update()
    for v in b.verts:
        v.co += v.normal * thick
    b.to_mesh(mesh)
    b.free()
    mesh.materials.clear()
    mesh.materials.append(outline())
    shell = bpy.data.objects.new("outline", mesh)
    bpy.context.collection.objects.link(shell)
    return shell


def glow(colour, strength=1.0):
    key = f"glow{colour}{strength}"
    if key in _made:
        return _made[key]
    m, t, out = nodes(key)
    e = t.nodes.new("ShaderNodeEmission")
    e.inputs["Color"].default_value = rgb(colour)
    e.inputs["Strength"].default_value = strength
    t.links.new(e.outputs[0], out.inputs["Surface"])
    return m


def glass(key, middle, edge):
    """Clear, and milkier towards its rim."""
    if key in _made:
        return _made[key]
    m, t, out = nodes(key)
    m.surface_render_method = "BLENDED"  # the other way leaves it grainy
    clear = t.nodes.new("ShaderNodeBsdfTransparent")
    milk = t.nodes.new("ShaderNodeEmission")
    milk.inputs["Color"].default_value = rgb("#ffe9d2")
    facing = t.nodes.new("ShaderNodeLayerWeight")
    facing.inputs["Blend"].default_value = 0.25
    span = t.nodes.new("ShaderNodeMapRange")
    span.inputs["To Min"].default_value, span.inputs["To Max"].default_value = middle, edge
    mix = t.nodes.new("ShaderNodeMixShader")
    t.links.new(facing.outputs["Facing"], span.inputs["Value"])
    t.links.new(span.outputs["Result"], mix.inputs["Fac"])
    t.links.new(clear.outputs[0], mix.inputs[1])
    t.links.new(milk.outputs[0], mix.inputs[2])
    t.links.new(mix.outputs[0], out.inputs["Surface"])
    return m


# ---------------------------------------------------------------- shapes


class Skin(str):
    """The colour of a piece of the body: these melt together."""


def keep(o, colour):
    if isinstance(colour, Skin):
        o["tone"] = str(colour)
    o.data.materials.clear()
    o.data.materials.append(paint(colour) if isinstance(colour, str) else colour)
    if o.type == "MESH":
        o.data.polygons.foreach_set("use_smooth", [False] * len(o.data.polygons))
    return o


def turn(rot):
    return tuple(math.radians(v) for v in rot)


def ball(at, size, colour, rot=(0, 0, 0), fine=None):
    # a body is faceted once it has melted together
    fine = fine or (40 if isinstance(colour, Skin) else 14)
    size = (size,) * 3 if isinstance(size, (int, float)) else size
    bpy.ops.mesh.primitive_uv_sphere_add(segments=fine, ring_count=fine // 2, location=at, rotation=turn(rot))
    bpy.context.object.scale = size
    return keep(bpy.context.object, colour)


def rounded(o, width):
    bevel = o.modifiers.new("round", "BEVEL")
    bevel.width, bevel.segments = width, 1
    return o


def cone(at, wide, tall, colour, rot=(0, 0, 0), flat=1.0, tip=0.04):
    """Stands on `at`, pointing up before it is turned. `flat` squashes it front to back."""
    bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=wide, radius2=tip, depth=tall)
    o = bpy.context.object
    o.data.transform(Matrix.Translation((0, 0, tall / 2)))
    o.location, o.rotation_euler, o.scale = at, turn(rot), (1, flat, 1)
    return keep(rounded(o, min(wide, tall) * 0.16), colour)


def drum(at, r1, r2, tall, colour, rot=(0, 0, 0), soft=0.04):
    bpy.ops.mesh.primitive_cone_add(vertices=20, radius1=r1, radius2=r2, depth=tall, location=at, rotation=turn(rot))
    return keep(rounded(bpy.context.object, soft), colour)


def block(at, size, colour, rot=(0, 0, 0), soft=0.06):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at, rotation=turn(rot))
    o = bpy.context.object
    o.data.transform(Matrix.Diagonal((*size, 1)))
    return keep(rounded(o, soft), colour)


def hoop(at, wide, thick, colour, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=wide, minor_radius=thick, major_segments=48, minor_segments=8, location=at, rotation=turn(rot)
    )
    return keep(bpy.context.object, colour)


def tube(points, colour, closed=False):
    """A rounded tube through points of (x, y, z, radius)."""
    c = bpy.data.curves.new("tube", "CURVE")
    c.dimensions, c.bevel_depth, c.bevel_resolution, c.resolution_u, c.use_fill_caps = "3D", 1, 2, 4, True
    s = c.splines.new("BEZIER")
    s.bezier_points.add(len(points) - 1)
    for b, (x, y, z, r) in zip(s.bezier_points, points):
        b.co, b.radius, b.handle_left_type, b.handle_right_type = (x, y, z), r, "AUTO", "AUTO"
    s.use_cyclic_u = closed
    o = bpy.data.objects.new("tube", c)
    bpy.context.collection.objects.link(o)
    return keep(o, colour)


def both(make):
    """Builds the same thing on each side: `make` gets 1, then -1, to multiply x by."""
    for s in (1, -1):
        make(s)


MARKS = {}


def head(size, colour, marks=None):
    """The skull. `marks(x, f, z)` may name another colour for a spot on the body; f is 1 at the front."""
    o = ball((0, 0, 0), size, colour)
    MARKS["head"] = marks
    return o


# ---------------------------------------------------------------- faces


class Face:
    """Where a face's parts go: eyes `dx` from the middle at height `z`, on a skull of this `size`."""

    def __init__(self, size, lid, dx=0.36, z=0.12, eye=0.13, iris="#5a3517"):
        self.size, self.dx, self.z, self.eye, self.iris = size, dx, z, eye, iris
        # crosses for the knocked out have to show up on dark fur too
        self.cross = "#e8e0d2" if max(rgb(lid)[:3]) < 0.3 else "#0c0a0a"
        w, d, h = size
        self.front = -d * math.sqrt(max(0.05, 1 - (dx / w) ** 2 - (z / h) ** 2))
        # a brow over each eye, and the rim under it
        both(lambda s: ball((s * dx, self.front + eye * 0.35, z + eye * 0.42), eye * 1.38, lid))
        both(lambda s: ball((s * dx, self.front + eye * 0.45, z - eye * 0.5), eye * 1.2, lid))

    def eyes(self, out):
        r = self.eye * 1.3

        def one(s):
            at = (s * self.dx, self.front + r * 0.05, self.z)
            if out:
                for a in (45, -45):
                    block((at[0], at[1] - r * 1.15, at[2]), (r * 2.7, 0.06, 0.07), paint(self.cross), (0, a, 0), 0.02)
                return
            o = ball(at, r * 1.08, paint(None), fine=96)
            o["eye"] = r
            a = o.data.color_attributes.new("paint", "FLOAT_COLOR", "CORNER")
            ring, iris = rgb(INK), np.array(rgb(self.iris))
            # they look a little towards the camera
            look = Vector((0.16, -1, 0.06)).normalized()
            for p in o.data.polygons:
                turned = math.degrees(look.angle(p.center))
                if turned < 23:
                    c = (0.002, 0.002, 0.002, 1)
                elif turned < 50:
                    c = tuple(iris * (0.9 + 1.5 * (turned - 23) / 27))
                elif turned < 58:
                    c = ring
                else:
                    c = rgb("#cfc4b6")
                for i in p.loop_indices:
                    a.data[i].color = c

            # the light caught in it
            ball(Vector(at) + look * r * 1.05 + Vector((-r * 0.34, 0, r * 0.36)), r * 0.24, glow("#ffffff"))["eye"] = r

        both(one)

    def frames(self, stuff, shape, wide, thick, only=None):
        y = min(self.front - self.eye * 1.2 - 0.05, -self.size[1] * 0.92)
        tall = 0.8 if shape == "square" else 0.98

        def one(s):
            if only and s != only:
                return
            at = Vector((s * self.dx, y, self.z))
            lean = Matrix.Rotation(math.radians(s * 10), 4, "Z")
            ring = []
            for i in range(24):
                a = i / 24 * math.tau
                c, d = math.cos(a), math.sin(a)
                if shape == "square":
                    k = (abs(c) ** 4 + abs(d) ** 4) ** (-1 / 4)
                    # wider along the top, like a real pair
                    c, d = c * k * (1.0 + 0.08 * d * k) * 1.1, d * k * 0.82
                ring.append((*(at + lean @ Vector((c * wide, 0, d * wide))), thick))
            tube(ring, stuff, True)["plain"] = True
            lens = ball(at, (wide * 1.02, 0.012, wide * tall), glass("lens", 0.02, 0.01))
            lens["plain"] = True
            lens.rotation_euler = (0, 0, math.radians(s * 10))
            if not only:
                w = self.size[0]
                side = s * (self.dx + wide * 1.05)
                tube([(side, y + 0.06, self.z + 0.08, thick * 0.7), (s * w * 1.04, y * 0.35, self.z + 0.1, thick * 0.7), (s * w * 1.0, 0.1, self.z + 0.05, thick * 0.6)], stuff)

        both(one)
        if not only:
            inner = self.dx - wide * 0.95
            tube([(-inner, y, self.z + 0.05, thick), (0, y - 0.05, self.z + 0.11, thick), (inner, y, self.z + 0.05, thick)], stuff)
        return y

    def round(self, colour, wide=0.29, thick=0.04):
        self.frames(paint(colour), "round", wide, thick)

    def square(self, colour=INK, wide=0.28, thick=0.05):
        self.frames(paint(colour), "square", wide, thick)

    def monocle(self):
        gold = paint("#f0a43a")
        y = self.frames(gold, "round", 0.27, 0.028, 1)
        tube([(self.dx + 0.27, y, self.z - 0.06, 0.01), (self.dx + 0.42, y + 0.1, self.z - 0.45, 0.01), (self.dx + 0.3, y + 0.15, self.z - 0.75, 0.01)], gold)


def moustache(y, z, k=1.0):
    both(lambda s: tube([(0, y, z, 0.06 * k), (s * 0.18 * k, y - 0.02, z - 0.06 * k, 0.12 * k), (s * 0.38 * k, y + 0.07, z - 0.05 * k, 0.085 * k), (s * 0.58 * k, y + 0.18, z + 0.12 * k, 0.012)], paint(INK)))


def whiskers(y, z, x=0.2, colour="#e9e2d6"):
    for s in (1, -1):
        for i, (rise, far) in enumerate(((0.14, 0.62), (0.02, 0.7), (-0.1, 0.6))):
            tube([(s * x, y, z - i * 0.05, 0.01), (s * (x + far * 0.5), y + 0.06, z + rise * 0.8 - i * 0.03, 0.009), (s * (x + far), y + 0.24, z + rise * 0.6 - i * 0.05, 0.006)], paint(colour))


def smile(y, z, wide=0.16, colour=INK):
    tube([(-wide, y + 0.06, z + 0.04, 0.012), (0, y, z, 0.016), (wide, y + 0.06, z + 0.04, 0.012)], paint(colour))


def nostrils(x, y, z, size, colour="#2a1512"):
    both(lambda s: ball((s * x, y, z), size, paint(colour), (0, s * 20, 0)))


def muzzle(colour, at, size, tip, tip_size, rot=8):
    """A snout: thick where it leaves the face, narrower at the nose."""
    ball(at, size, colour, (rot, 0, 0))
    ball([(a + b) / 2 for a, b in zip(at, tip)], [(a + b) / 2 for a, b in zip(size, tip_size)], colour, (rot, 0, 0))
    ball(tip, tip_size, colour)


def pointed_ears(colour, inner, x=0.56, z=0.52, wide=0.34, tall=0.82, lean=16):
    def one(s):
        cone((s * x, 0.05, z), wide, tall, colour, (4, s * lean, s * -14), 0.42)
        cone((s * (x - 0.01), -0.09, z + 0.1), wide * 0.58, tall * 0.66, Skin(inner), (4, s * lean, s * -14), 0.3)

    both(one)


def round_ears(colour, inner, x=0.72, z=0.66, r=0.3):
    def one(s):
        ball((s * x, 0.08, z), (r, r * 0.5, r), colour)
        ball((s * x, -0.06, z - 0.02), (r * 0.6, r * 0.32, r * 0.62), Skin(inner))

    both(one)


def leaf_ears(colour, inner, x=0.56, z=0.34, k=1.0, drop=14):
    def one(s):
        ball((s * (x + 0.3 * k), 0.1, z), (0.44 * k, 0.11, 0.18 * k), colour, (0, s * drop, s * 14))
        ball((s * (x + 0.32 * k), 0.01, z), (0.33 * k, 0.07, 0.1 * k), Skin(inner), (0, s * drop, s * 14))

    both(one)


# hats sit on `z`, a little to one side
def top_hat(z, band, k=1.0, colour="#1c1a1d"):
    drum((0.04, 0, z), 0.64 * k, 0.64 * k, 0.05, paint(colour), (0, 5, 0), 0.02)
    drum((0.07, 0, z + 0.33 * k), 0.4 * k, 0.44 * k, 0.64 * k, paint(colour), (0, 5, 0), 0.03)
    drum((0.05, 0, z + 0.12 * k), 0.415 * k, 0.42 * k, 0.15 * k, paint(band), (0, 5, 0), 0.01)


def bowler(z, colour, band):
    drum((0.03, 0, z), 0.64, 0.64, 0.05, paint(colour), (0, 5, 0), 0.02)
    ball((0.05, 0, z + 0.06), (0.46, 0.46, 0.45), paint(colour))
    drum((0.04, 0, z + 0.09), 0.475, 0.465, 0.12, paint(band), (0, 5, 0), 0.01)


def fedora(z, colour, band):
    brim = drum((0.04, -0.02, z), 0.78, 0.78, 0.045, paint(colour), (4, 6, 0), 0.02)
    brim.scale = (1, 0.9, 1)
    drum((0.07, 0, z + 0.22), 0.47, 0.36, 0.42, paint(colour), (0, 6, 0), 0.09)
    drum((0.05, 0, z + 0.08), 0.48, 0.465, 0.12, paint(band), (0, 6, 0), 0.01)


def cap(z, colour, dark):
    ball((0, 0.04, z), (0.66, 0.66, 0.42), paint(colour), (0, 4, 0))
    ball((-0.1, -0.64, z + 0.02), (0.48, 0.4, 0.045), paint(dark), (14, 0, -10))
    ball((0, 0.04, z + 0.42), 0.06, paint(dark))


# ---------------------------------------------------------------- the animals: each builds a head, and returns its face


def cat():
    size = (0.9, 0.84, 0.82)
    base, dark, pale = Skin("#c98238"), "#8a4a18", Skin("#ecd6b0")

    def marks(x, f, z):
        if f > -0.3 and z > 0.42 and (x < 0.05 or 0.17 < x < 0.26 or 0.4 < x < 0.47):
            return dark
        if x > 0.6 and f > -0.3 and (0.02 < z < 0.1 or -0.2 < z < -0.1 or -0.42 < z < -0.33):
            return dark

    head(size, base, marks)
    both(lambda s: ball((s * 0.46, -0.3, -0.28), (0.42, 0.44, 0.36), base))
    pointed_ears(base, "#d99a86")
    ball((0, -0.66, -0.1), (0.2, 0.3, 0.3), base)
    both(lambda s: ball((s * 0.15, -0.82, -0.36), (0.21, 0.18, 0.16), pale))
    ball((0, -0.68, -0.52), (0.22, 0.2, 0.16), pale)
    ball((0, -0.98, -0.25), (0.085, 0.06, 0.055), paint("#b8625a"))
    face = Face(size, base, iris="#8f9a2e")
    face.square()
    moustache(-1.02, -0.37, 0.95)
    whiskers(-0.94, -0.36, 0.26)
    return face


def dog():
    size = (0.78, 0.82, 0.84)
    base, pale = Skin("#b57a3a"), Skin("#ead9bd")
    head(size, base, lambda x, f, z: "#ead9bd" if f > 0 and x < 0.09 + max(0, z - 0.2) * 0.12 and z > -0.1 else None)
    both(lambda s: ball((s * 0.84, 0.08, 0.16), (0.14, 0.34, 0.6), Skin("#7a4a20"), (0, s * -12, 0)))
    both(lambda s: ball((s * 0.66, 0.06, 0.56), (0.24, 0.3, 0.2), Skin("#7a4a20")))
    muzzle(pale, (0, -0.58, -0.32), (0.4, 0.4, 0.34), (0, -0.98, -0.34), (0.29, 0.22, 0.23))
    both(lambda s: ball((s * 0.17, -0.86, -0.46), (0.19, 0.26, 0.22), pale))
    ball((0, -1.18, -0.2), (0.15, 0.1, 0.11), paint("#1b1514"))
    face = Face(size, base, 0.33, 0.16)
    face.round("#8a6a3a")
    moustache(-1.2, -0.38, 0.95)
    return face


def fox():
    size = (0.88, 0.8, 0.78)
    base, pale = Skin("#b9541d"), Skin("#eee3d2")
    head(size, base, lambda x, f, z: "#eee3d2" if f > -0.25 and x > 0.26 and z < -0.02 - (0.9 - x) * 0.25 else None)
    both(lambda s: ball((s * 0.44, -0.16, -0.24), (0.44, 0.42, 0.32), pale))
    pointed_ears(base, "#3a2a26", tall=0.95)
    muzzle(base, (0, -0.62, -0.2), (0.32, 0.42, 0.26), (0, -1.1, -0.32), (0.15, 0.2, 0.12), 14)
    ball((0, -0.82, -0.42), (0.22, 0.42, 0.13), Skin("#eee3d2"), (10, 0, 0))
    ball((0, -1.3, -0.29), (0.095, 0.08, 0.08), paint("#161213"))
    face = Face(size, base, 0.34, iris="#a8681e")
    face.square()
    return face


def bear():
    size = (0.94, 0.86, 0.88)
    base, pale = Skin("#5f3c24"), Skin("#a67c55")
    head(size, base)
    both(lambda s: ball((s * 0.5, -0.16, -0.34), (0.46, 0.46, 0.4), base))
    round_ears(base, "#8f6a48")
    muzzle(pale, (0, -0.62, -0.32), (0.4, 0.38, 0.33), (0, -0.98, -0.34), (0.28, 0.2, 0.22))
    ball((0, -1.15, -0.22), (0.16, 0.1, 0.1), paint("#171213"))
    smile(-1.18, -0.44, 0.15, "#2a1a12")
    face = Face(size, base, 0.34, 0.14, 0.11)
    face.square()
    return face


def giraffe():
    size = (0.6, 0.66, 0.72)
    base, spot = Skin("#d8ab66"), "#7b4519"

    def marks(x, f, z):
        for a, b, r in ((0.0, 0.58, 0.2), (0.4, 0.5, 0.17), (0.62, 0.1, 0.2), (0.5, -0.32, 0.17), (0.3, -0.75, 0.18), (0.62, -0.8, 0.18)):
            if f > -0.9 and z > -1.3 and abs(x - a) + abs(z - b) * 1.1 < r * 1.25 and (f < 0.75 or z > 0.3):
                return spot

    head(size, base, marks)
    both(lambda s: tube([(s * 0.22, 0.04, 0.55, 0.1), (s * 0.27, 0.06, 0.98, 0.075)], Skin("#c08a48")))
    both(lambda s: ball((s * 0.275, 0.06, 1.03), (0.11, 0.11, 0.09), Skin("#2c1a12")))
    leaf_ears(base, "#e6cfae", z=0.34, x=0.48, k=0.85)
    muzzle(Skin("#e3c08a"), (0, -0.5, -0.34), (0.38, 0.42, 0.36), (0, -0.96, -0.62), (0.34, 0.26, 0.24), 24)
    nostrils(0.15, -1.17, -0.52, (0.06, 0.04, 0.035))
    smile(-1.2, -0.72, 0.18, "#5a3a22")
    face = Face(size, base, 0.34, 0.14, 0.12, "#3a2212")
    face.square(wide=0.26)
    return face


def tiger():
    size = (0.94, 0.86, 0.86)
    base, pale = Skin("#c9701f"), Skin("#efe6d6")

    def marks(x, f, z):
        if f < -0.4:
            return None
        wave = math.sin(x * 9) * 0.03
        if z > 0.36 and any(a < x + (z - 0.4) * 0.1 < a + w for a, w in ((-0.05, 0.1), (0.2, 0.08), (0.42, 0.08))):
            return INK
        if x > 0.52 and any(a < z + wave - (x - 0.5) * 0.25 < a + 0.08 for a in (0.18, -0.06, -0.3, -0.52)):
            return INK
        if f > 0.3 and z < -0.24 or (f > 0.3 and 0.26 < z < 0.4 and 0.26 < x < 0.5):
            return "#efe6d6"

    head(size, base, marks)
    both(lambda s: ball((s * 0.54, -0.1, -0.34), (0.46, 0.44, 0.42), pale))
    round_ears(base, "#efe6d6", r=0.27)
    ball((0, -0.66, -0.1), (0.24, 0.36, 0.3), base)
    both(lambda s: ball((s * 0.17, -0.86, -0.38), (0.25, 0.22, 0.19), pale))
    ball((0, -0.68, -0.58), (0.27, 0.26, 0.18), pale)
    ball((0, -1.05, -0.22), (0.13, 0.07, 0.075), paint("#b4665c"))
    face = Face(size, base, iris="#b8862a", eye=0.12)
    face.round("#f0a43a")
    moustache(-1.09, -0.37)
    whiskers(-0.98, -0.38, 0.3)
    return face


def wolf():
    size = (0.86, 0.8, 0.8)
    base, pale = Skin("#4d5158"), Skin("#b3afa6")
    head(size, base, lambda x, f, z: "#23252a" if f > 0.1 and z > 0.05 and x < 0.1 else "#b3afa6" if f > 0 and x > 0.2 and (z < -0.12 or 0.24 < z < 0.34 and x < 0.48) else None)
    both(lambda s: ball((s * 0.6, 0.0, -0.3), (0.46, 0.36, 0.42), Skin("#6e7178")))
    pointed_ears(base, "#8c8a88", tall=0.9, lean=10)
    muzzle(Skin("#4d5158"), (0, -0.62, -0.22), (0.33, 0.42, 0.27), (0, -1.08, -0.32), (0.18, 0.2, 0.14), 12)
    ball((0, -0.8, -0.44), (0.25, 0.42, 0.14), Skin("#b3afa6"), (10, 0, 0))
    ball((0, -1.28, -0.26), (0.115, 0.085, 0.09), paint("#121113"))
    face = Face(size, base, 0.34, iris="#c99a2e", eye=0.115)
    face.round("#f0a43a")
    return face


def monkey():
    size = (0.84, 0.84, 0.9)
    base, skin = Skin("#4a2e1d"), Skin("#c0906c")
    head(size, base)
    both(lambda s: ball((s * 0.3, -0.5, 0.12), (0.34, 0.36, 0.32), skin))
    both(lambda s: ball((s * 0.9, 0.05, 0.0), (0.26, 0.1, 0.3), skin, (0, 0, s * -20)))
    ball((0, -0.56, -0.44), (0.48, 0.44, 0.34), skin)
    ball((0, -0.74, -0.16), (0.16, 0.22, 0.2), skin)
    nostrils(0.06, -0.96, -0.22, (0.035, 0.03, 0.03))
    smile(-1.0, -0.56, 0.2, "#5a3020")
    face = Face((0.84, 0.88, 0.9), skin, 0.32, 0.14, 0.12)
    face.round("#e5383b", 0.29, 0.042)
    moustache(-1.01, -0.37, 0.95)
    return face


def raccoon():
    size = (0.94, 0.8, 0.8)
    base, pale = Skin("#7c7872"), "#e8e4da"

    def marks(x, f, z):
        if f < -0.2:
            return None
        if x < 0.07 and z > -0.05:
            return "#2a2828"
        top = 0.24 - max(0, x - 0.35) * 0.5
        low = -0.12 - x * 0.35
        if low < z < top and x > 0.1:
            return "#1f1d1e"
        if z <= low or (z < top + 0.15 and x > 0.1):
            return pale

    head(size, base, marks)
    both(lambda s: ball((s * 0.56, -0.02, -0.28), (0.46, 0.4, 0.38), Skin(pale)))
    round_ears(base, pale, x=0.68, r=0.26)
    muzzle(Skin(pale), (0, -0.62, -0.26), (0.28, 0.38, 0.23), (0, -1.02, -0.32), (0.15, 0.18, 0.13))
    ball((0, -1.19, -0.25), (0.11, 0.08, 0.08), paint("#141213"))
    face = Face(size, Skin("#1f1d1e"), 0.35, iris="#6a4520", eye=0.115)
    face.round("#f0a43a")
    moustache(-1.16, -0.38, 0.85)
    return face


def goat():
    size = (0.58, 0.66, 0.72)
    base = Skin("#e4dac4")
    head(size, base)
    both(lambda s: tube([(s * 0.2, 0.0, 0.58, 0.14), (s * 0.3, 0.1, 0.96, 0.11), (s * 0.5, 0.24, 1.2, 0.07), (s * 0.72, 0.34, 1.26, 0.02)], paint("#7d6a50")))
    for i in range(7):
        t = i / 7
        both(lambda s: hoop((s * (0.205 + t * 0.12), 0.01 + t * 0.12, 0.66 + t * 0.36), 0.128 - t * 0.03, 0.014, paint("#6a583f"), (-16, s * 14, 0)))
    leaf_ears(base, "#d9a594", z=0.2, x=0.48, k=0.9, drop=24)
    muzzle(Skin("#e9e1cf"), (0, -0.48, -0.3), (0.34, 0.42, 0.34), (0, -0.92, -0.54), (0.25, 0.24, 0.2), 24)
    nostrils(0.1, -1.12, -0.46, (0.05, 0.035, 0.03), "#6a3a34")
    smile(-1.13, -0.62, 0.13, "#6a4a3a")
    ball((0, -0.78, -0.78), (0.1, 0.1, 0.16), Skin("#d8ccb0"))
    both(lambda s: ball((s * 0.12, -0.34, 0.62), (0.16, 0.18, 0.12), Skin("#d8ccb0")))
    face = Face(size, base, 0.33, 0.14, 0.115, "#b08a3a")
    face.square(wide=0.26)
    return face


def pig():
    size = (0.92, 0.86, 0.86)
    base = Skin("#dca294")
    head(size, base)
    both(lambda s: ball((s * 0.46, -0.3, -0.38), (0.44, 0.42, 0.36), base))
    both(lambda s: cone((s * 0.6, -0.06, 0.42), 0.34, 0.66, base, (-34, s * 46, 0), 0.3))
    both(lambda s: cone((s * 0.61, -0.14, 0.44), 0.2, 0.46, Skin("#b86a60"), (-34, s * 46, 0), 0.25))
    drum((0, -0.8, -0.22), 0.34, 0.28, 0.5, base, (94, 0, 0), 0.08)
    drum((0, -1.06, -0.2), 0.28, 0.27, 0.1, paint("#c9827a"), (94, 0, 0), 0.04)
    nostrils(0.1, -1.1, -0.2, (0.05, 0.03, 0.08), "#4a1f1c")
    smile(-0.86, -0.6, 0.2, "#7a3a34")
    cap(0.58, "#5b36a8", "#3f2478")
    face = Face(size, base, 0.36, 0.14, 0.1, "#4a6a7a")
    face.round("#4a3526", thick=0.032)
    return face


def panda():
    size = (1.0, 0.88, 0.88)
    base, black = Skin("#ebe5d8"), Skin("#1d1b1c")
    head(size, base, lambda x, f, z: "#1d1b1c" if f > 0 and math.hypot((x - 0.36 + (z - 0.1) * 0.45) / 0.22, (z - 0.05) / 0.28) < 1 else None)
    both(lambda s: ball((s * 0.54, -0.14, -0.34), (0.48, 0.46, 0.42), base))
    round_ears(black, "#2c2829", x=0.8, z=0.56, r=0.29)
    muzzle(Skin("#ebe5d8"), (0, -0.64, -0.34), (0.34, 0.34, 0.27), (0, -0.92, -0.36), (0.24, 0.18, 0.19))
    ball((0, -1.08, -0.25), (0.13, 0.08, 0.08), paint("#171213"))
    fedora(0.72, "#7a5233", "#33201a")
    face = Face(size, Skin("#1d1b1c"), iris="#4a2c16", eye=0.105)
    moustache(-1.1, -0.38)
    return face


def lion():
    size = (0.76, 0.8, 0.8)
    base, pale = Skin("#c4924c"), Skin("#ead9bb")
    for n, r, y, k, c in ((15, 0.74, 0.12, 0.3, "#9a5a22"), (17, 0.86, 0.36, 0.32, "#5f3214")):
        for i in range(n):
            a = i / n * math.tau
            ball((math.sin(a) * r, y, math.cos(a) * r - 0.06), k, Skin(c), fine=20)
    head(size, base)
    both(lambda s: ball((s * 0.56, -0.2, 0.56), (0.18, 0.11, 0.18), base))
    ball((0, -0.66, -0.06), (0.2, 0.36, 0.34), base)
    both(lambda s: ball((s * 0.15, -0.86, -0.34), (0.22, 0.22, 0.18), pale))
    ball((0, -0.72, -0.56), (0.24, 0.24, 0.2), Skin("#ead9bb"))
    ball((0, -1.05, -0.2), (0.13, 0.07, 0.075), paint("#6a3a30"))
    smile(-1.07, -0.4, 0.12, "#4a2a1a")
    whiskers(-0.98, -0.34, 0.28)
    top_hat(0.78, "#e5383b", 0.84)
    face = Face(size, base, 0.33, 0.14, 0.115, "#b07a26")
    face.monocle()
    return face


def koala():
    size = (0.88, 0.84, 0.86)
    base, pale = Skin("#85878c"), "#c9c8c6"
    head(size, base, lambda x, f, z: pale if f > 0 and z < -0.5 else None)

    def ear(s):
        ball((s * 0.9, 0.06, 0.34), (0.36, 0.18, 0.36), Skin("#85878c"))
        ball((s * 0.9, -0.08, 0.34), (0.24, 0.12, 0.24), Skin("#dcd3cf"))

    both(ear)
    both(lambda s: ball((s * 0.3, -0.52, -0.38), (0.32, 0.32, 0.26), base))
    ball((0, -0.86, -0.14), (0.17, 0.15, 0.29), paint("#1f1b1d"), (-8, 0, 0))
    bowler(0.74, "#5b36a8", "#f0a43a")
    face = Face(size, base, 0.37, 0.14, 0.11, "#6a4020")
    face.square(wide=0.27)
    moustache(-0.96, -0.5)
    return face


def deer():
    size = (0.58, 0.66, 0.72)
    base = Skin("#85552f")
    head(size, base)
    bone = paint("#6b4c33")

    def antler(s):
        tube([(s * 0.2, 0.06, 0.58, 0.075), (s * 0.3, 0.1, 0.9, 0.06), (s * 0.62, 0.14, 1.12, 0.05), (s * 0.72, 0.1, 1.42, 0.014)], bone)
        tube([(s * 0.28, 0.1, 0.86, 0.05), (s * 0.24, 0.0, 1.1, 0.04), (s * 0.3, -0.04, 1.34, 0.012)], bone)
        tube([(s * 0.54, 0.13, 1.07, 0.045), (s * 0.82, 0.14, 1.12, 0.035), (s * 0.96, 0.1, 1.3, 0.012)], bone)

    both(antler)
    leaf_ears(base, "#d9bfa4", z=0.32, x=0.46, k=0.9, drop=-4)
    muzzle(base, (0, -0.5, -0.28), (0.32, 0.42, 0.33), (0, -0.98, -0.52), (0.19, 0.22, 0.17), 24)
    ball((0, -0.84, -0.64), (0.2, 0.34, 0.13), Skin("#dccbb2"), (24, 0, 0))
    ball((0, -1.16, -0.44), (0.14, 0.08, 0.1), paint("#141112"))
    face = Face(size, base, 0.33, 0.14, 0.125, "#2c180c")
    face.round("#e5383b", 0.27, 0.034)
    return face


def cow():
    size = (0.62, 0.68, 0.76)
    base = Skin("#ebe5d9")
    head(size, base, lambda x, f, z: "#231f20" if x > 0.13 + abs(z) * 0.1 and -0.4 < z < 0.62 and f > -1 else None)
    both(lambda s: tube([(s * 0.42, 0.08, 0.52, 0.12), (s * 0.78, 0.06, 0.62, 0.095), (s * 0.94, 0.0, 0.92, 0.02)], paint("#cbb894")))
    leaf_ears(Skin("#231f20"), "#c98f84", z=0.24, x=0.52, k=0.9, drop=18)
    muzzle(base, (0, -0.5, -0.3), (0.38, 0.42, 0.36), (0, -0.84, -0.5), (0.34, 0.26, 0.26), 20)
    ball((0, -0.98, -0.54), (0.38, 0.2, 0.25), paint("#c48f86"))
    nostrils(0.17, -1.15, -0.45, (0.065, 0.035, 0.045))
    smile(-1.14, -0.68, 0.2, "#6a3a36")
    fedora(0.68, "#6f4427", "#2c1a12")
    face = Face(size, Skin("#231f20"), 0.34, 0.14, 0.12, "#2c180c")
    face.square("#ff5a1f", 0.27)
    return face


def elephant():
    size = (0.78, 0.8, 0.84)
    skin = Skin("#85807c")
    head(size, skin)
    both(lambda s: ball((s * 0.36, -0.1, 0.46), (0.36, 0.4, 0.36), skin))
    both(lambda s: ball((s * 1.0, 0.24, 0.02), (0.5, 0.07, 0.62), skin, (0, s * 8, s * 20)))
    both(lambda s: ball((s * 0.99, 0.16, 0.0), (0.36, 0.05, 0.47), Skin("#a07f78"), (0, s * 8, s * 20)))
    trunk = [(0, -0.6, -0.08, 0.3), (0, -0.9, -0.4, 0.23), (0, -0.96, -0.78, 0.18), (0.06, -1.06, -1.02, 0.15), (0.2, -1.22, -1.0, 0.13)]
    tube(trunk, skin)
    for i in range(9):
        t = i / 9
        hoop((0, -0.86 - t * 0.1, -0.34 - t * 0.5), 0.235 - t * 0.05, 0.02, skin, (30 - t * 26, 0, 0))
    both(lambda s: tube([(s * 0.3, -0.6, -0.42, 0.085), (s * 0.4, -0.86, -0.64, 0.07), (s * 0.44, -1.08, -0.6, 0.016)], paint("#e4d9c2")))
    top_hat(0.78, "#33302f", 0.8, "#4a4a4e")
    face = Face(size, skin, 0.37, 0.14, 0.1, "#7a5a2a")
    face.square("#5b36a8", 0.27)
    return face


def owl():
    size = (0.94, 0.84, 0.9)
    base = Skin("#4c4f56")
    head(size, base, lambda x, f, z: "#2b2d33" if (math.sin(x * 23) * math.sin(z * 21 + x * 6)) > 0.55 else None)
    both(lambda s: cone((s * 0.54, -0.2, 0.52), 0.26, 0.74, Skin("#2f3238"), (0, s * 34, 0), 0.45))
    both(lambda s: ball((s * 0.34, -0.62, 0.08), (0.42, 0.2, 0.44), Skin("#d8c9aa")))
    both(lambda s: tube([(s * 0.05, -0.86, 0.3, 0.07), (s * 0.34, -0.8, 0.5, 0.08), (s * 0.7, -0.52, 0.62, 0.03)], Skin("#2b2d33")))
    tube([(0, -0.84, 0.0, 0.13), (0, -1.1, -0.12, 0.1), (0, -1.1, -0.36, 0.012)], paint("#b9853a"))
    face = Face(size, Skin("#2b2d33"), 0.35, 0.1, 0.16, iris="#e0a21c")
    face.front -= 0.14
    face.round("#f0a43a", 0.32, 0.036)
    return face


def rabbit():
    size = (0.78, 0.82, 0.8)
    base, pale = Skin("#cfa698"), Skin("#eee0d6")
    head(size, base)
    both(lambda s: ball((s * 0.4, -0.3, -0.3), (0.4, 0.42, 0.34), base))

    def ear(s):
        ball((s * 0.32, 0.1, 1.1), (0.2, 0.11, 0.66), base, (0, s * 9, s * -12))
        ball((s * 0.32, 0.01, 1.1), (0.12, 0.07, 0.52), Skin("#c98478"), (0, s * 9, s * -12))

    both(ear)
    ball((0, -0.64, -0.12), (0.26, 0.32, 0.32), base)
    both(lambda s: ball((s * 0.13, -0.82, -0.34), (0.19, 0.18, 0.16), pale))
    both(lambda s: block((s * 0.045, -0.9, -0.54), (0.08, 0.04, 0.18), paint("#efe9dc"), soft=0.02))
    ball((0, -0.99, -0.23), (0.085, 0.05, 0.055), paint("#b0635c"))
    whiskers(-0.94, -0.32, 0.24)
    face = Face(size, base, 0.36, 0.14, 0.125, "#3a1f12")
    face.square(wide=0.27)
    return face


def rooster():
    size = (0.72, 0.76, 0.82)
    base, red = Skin("#ece7dc"), paint("#a8231c")
    head(size, base)
    for i in range(13):
        a = (i / 12 - 0.5) * 4.2
        ball((math.sin(a) * 0.5, -math.cos(a) * 0.4, -0.72), (0.24, 0.24, 0.36), Skin("#e4dac6"), fine=20)
    for y, z, r in ((-0.5, 0.78, 0.17), (-0.26, 0.98, 0.21), (0.02, 1.06, 0.22), (0.3, 0.96, 0.2), (0.52, 0.76, 0.16)):
        ball((0.02, y, z), (0.075, r * 0.72, r * 1.35), red, (y * -50, 0, 6))
    ball((0.01, 0, 0.72), (0.09, 0.62, 0.2), red)
    both(lambda s: ball((s * 0.37, -0.52, 0.1), (0.24, 0.17, 0.26), red))
    tube([(0, -0.66, 0.0, 0.17), (0, -0.92, -0.08, 0.11), (0, -1.1, -0.2, 0.014)], paint("#c48a2c"))
    both(lambda s: ball((s * 0.1, -0.76, -0.42), (0.1, 0.07, 0.24), red))
    face = Face(size, Skin("#a8231c"), 0.36, 0.13, 0.115, "#c9701a")
    face.round(INK, 0.28, 0.032)
    return face


# name, head, the neck, the suit's colour, what's at the neck and its colour
STOWAWAYS = [
    ("Cat", cat, Skin("#c98238"), "#f0a43a", "bow", "#5b36a8"),
    ("Dog", dog, Skin("#a86f34"), "#5b36a8", "tie", "#e5383b"),
    ("Fox", fox, Skin("#eee3d2"), "#7e57c2", "straps", "#3a2a40"),
    ("Bear", bear, Skin("#573620"), "#5b36a8", "scarf", "#f0a43a"),
    ("Giraffe", giraffe, Skin("#d8ab66"), "#8a7f96", "bow", INK),
    ("Tiger", tiger, Skin("#c9701f"), "#6a5f7a", "tie", INK),
    ("Wolf", wolf, Skin("#6e7178"), "#e5383b", "bow", "#f0a43a"),
    ("Monkey", monkey, Skin("#4a2e1d"), "#5b36a8", "bow", "#e5383b"),
    ("Raccoon", raccoon, Skin("#7c7872"), "#ff5a1f", "collar", "#a83410"),
    ("Goat", goat, Skin("#e4dac4"), "#ff5a1f", "straps", "#3a2a40"),
    ("Pig", pig, Skin("#d4988a"), "#f0a43a", "bow", "#5b36a8"),
    ("Panda", panda, Skin("#1d1b1c"), "#7e57c2", "hood", "#5b36a8"),
    ("Lion", lion, Skin("#7d4417"), "#5b36a8", "bow", "#e5383b"),
    ("Koala", koala, Skin("#85878c"), "#f0a43a", "chain", "#f0a43a"),
    ("Deer", deer, Skin("#85552f"), "#5b36a8", "scarf", "#7e57c2"),
    ("Cow", cow, Skin("#ebe5d9"), "#ff5a1f", "bow", "#5b36a8"),
    ("Elephant", elephant, Skin("#85807c"), "#e5383b", "collar", "#5b36a8"),
    ("Owl", owl, Skin("#4c4f56"), "#ff5a1f", "bow", "#e5383b"),
    ("Rabbit", rabbit, Skin("#cfa698"), "#e5383b", "stripes", "#3a2a40"),
    ("Rooster", rooster, Skin("#e4dac6"), "#7e57c2", "bow", "#5b36a8"),
]

# ---------------------------------------------------------------- the suit


def suit(colour, kind, trim):
    chest = -0.86  # how far forward the chest's front is, just under the collar
    white, cover, trim_cloth = paint("#fff1dc"), paint(colour), paint(trim)
    block((0, 0.85, -1.75), (1.9, 0.6, 1.5), paint("#8a7f96"), soft=0.2)
    ball((0, 0, -2.3), (1.2, 0.92, 1.15), white)
    both(lambda s: ball((s * 1.06, 0, -2.2), (0.5, 0.56, 0.84), cover, (0, s * -18, 0)))
    drum((0, 0, COLLAR - 0.15), 1.12, 1.03, 0.2, cover, soft=0.07)
    # the metal ring the helmet locks into
    drum((0, 0, COLLAR - 0.03), 1.1, 1.08, 0.14, paint("#8a7f96"), soft=0.03)
    block((0.62, chest + 0.1, -2.02), (0.34, 0.14, 0.24), paint("#2c2f36"), (-14, 0, 24), 0.03)
    ball((0.55, chest - 0.01, -1.99), 0.05, glow("#ff5a1f"))
    ball((0.68, chest + 0.05, -1.99), 0.05, glow("#ffc145"))
    if kind == "bow":
        both(lambda s: cone((0, chest - 0.1, -1.72), 0.07, 0.42, trim_cloth, (0, s * 90, 0), 0.6, 0.21))
        ball((0, chest - 0.15, -1.72), (0.09, 0.08, 0.11), trim_cloth)
    if kind == "tie":
        ball((0, chest - 0.08, -1.64), (0.13, 0.1, 0.11), trim_cloth)
        block((0, chest - 0.1, -2.05), (0.34, 0.07, 0.74), trim_cloth, (4, 0, 0), 0.02)
    if kind == "scarf":
        hoop((0, 0, COLLAR - 0.36), 1.0, 0.18, trim_cloth, (4, 0, 0))
        block((-0.45, chest - 0.16, -1.98), (0.36, 0.12, 0.8), trim_cloth, (0, 6, -14), 0.04)
    if kind == "straps":
        both(lambda s: tube([(s * 0.62, -0.5, -1.42, 0.075), (s * 0.56, chest - 0.04, -1.9, 0.075), (s * 0.5, chest - 0.1, -2.5, 0.075)], trim_cloth))
        both(lambda s: block((s * 0.56, chest - 0.12, -1.86), (0.2, 0.05, 0.13), paint("#a8a49a"), (-10, 0, s * 18), 0.02))
    if kind == "collar":
        both(lambda s: cone((s * 0.06, chest - 0.08, -1.66), 0.1, 0.52, trim_cloth, (0, s * 102, 0), 0.4, 0.2))
    if kind == "hood":
        hoop((0, 0.05, COLLAR - 0.34), 1.02, 0.22, trim_cloth, (4, 0, 0))
        both(lambda s: tube([(s * 0.2, chest - 0.28, -1.66, 0.026), (s * 0.22, chest - 0.14, -2.1, 0.026)], white))
    if kind == "chain":
        for i in range(25):
            x = -0.8 + i / 24 * 1.6
            hoop((x, -0.94 + abs(x) * 0.28, -1.5 - 0.5 * math.cos(x * 1.7)), 0.045, 0.016, paint(trim), (90 if i % 2 else 30, 0, 90 * x))
        drum((0, chest - 0.14, -2.08), 0.12, 0.12, 0.05, paint(trim), (90, 0, 0), 0.015)
    if kind == "stripes":
        for z in (-1.66, -1.84, -2.02):
            w = 0.34 if z > -1.7 else 0.4
            tube([(-w, chest + 0.1, z, 0.045), (0, chest - 0.04, z, 0.045), (w, chest + 0.1, z, 0.045)], trim_cloth)


def on(az, el, r=R * 1.005):
    """A point on the glass, by degrees round from the front and up."""
    a, e = math.radians(az), math.radians(el)
    return (r * math.sin(a) * math.cos(e), -r * math.cos(a) * math.cos(e), r * math.sin(e))


def helmet():
    shell = ball((0, 0, 0), R * 0.985, glow("#4b3a66"), fine=64)
    # only its back half: the front is the glass
    b = bmesh.new()
    b.from_mesh(shell.data)
    bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.y < -0.01], context="VERTS")
    b.to_mesh(shell.data)
    b.free()
    hoop((0, 0, 0), R, 0.085, paint("#fff1dc"), (90, 0, 0))
    visor = ball((0, 0, 0), R, glass("visor", 0.03, 0.22), fine=64)
    visor.data.polygons.foreach_set("use_smooth", [True] * len(visor.data.polygons))
    shine = glass("shine", 0.8, 0.8)
    tube([(*on(-46, 2), 0.035), (*on(-47, 18), 0.06), (*on(-42, 34), 0.035)], shine)
    ball(on(-34, 46), 0.05, shine)


def crack():
    for path in ([(22, 66), (30, 48), (20, 38), (34, 24), (28, 12)], [(30, 48), (46, 42), (54, 30)], [(20, 38), (8, 34)]):
        pts = [on(*p) for p in path]
        for p, q in zip(pts, pts[1:]):
            tube([(*p, 0.013), (*q, 0.013)], glow("#ffffff"))


# ---------------------------------------------------------------- body and hair


def solid(o):
    """An object's points and triangles in the world, as it will be rendered."""
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get())
    m = np.array(o.matrix_world)
    mesh = e.to_mesh()
    mesh.calc_loop_triangles()
    co, tri = np.empty(len(mesh.vertices) * 3), np.empty(len(mesh.loop_triangles) * 3, int)
    mesh.vertices.foreach_get("co", co)
    mesh.loop_triangles.foreach_get("vertices", tri)
    e.to_mesh_clear()
    return co.reshape(-1, 3) @ m[:3, :3].T + m[:3, 3], tri.reshape(-1, 3)


def flesh(parts, place):
    """Melts the body's pieces into one, cut down to a few hundred facets and painted."""
    bpy.context.view_layer.update()
    co, tri, owner, n = [], [], [], 0
    for i, o in enumerate(parts):
        c, t = solid(o)
        co.append(c)
        tri.append(t + n)
        owner += [i] * len(t)
        n += len(c)
    co, tri = np.concatenate(co), np.concatenate(tri)
    tree = BVHTree.FromPolygons(co.tolist(), tri.tolist())
    mesh = bpy.data.meshes.new("body")
    mesh.from_pydata(co.tolist(), [], tri.tolist())
    o = bpy.data.objects.new("body", mesh)
    bpy.context.collection.objects.link(o)
    melt = o.modifiers.new("melt", "REMESH")
    melt.mode, melt.voxel_size = "VOXEL", 0.035
    smooth = o.modifiers.new("smooth", "SMOOTH")
    smooth.factor, smooth.iterations = 0.5, 4
    few = o.modifiers.new("few", "DECIMATE")
    few.ratio, few.use_symmetry = FACETS, True
    # each facet is cut up again, still flat, so a stripe's edge can cross it cleanly
    fine = o.modifiers.new("fine", "SUBSURF")
    fine.subdivision_type, fine.levels = "SIMPLE", 3
    bpy.context.view_layer.update()
    body = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    o.modifiers.clear()
    o.data = body
    body.polygons.foreach_set("use_smooth", [False] * len(body.polygons))
    back, marks = place.inverted(), MARKS["head"]
    tones = {}
    colours = []
    for f in body.polygons:
        h = back @ f.center
        tone = (marks and h.z > -1 and marks(abs(h.x), -h.y, h.z)) or parts[owner[tree.find_nearest(f.center)[2]]]["tone"]
        colours += tones.setdefault(tone, rgb(tone)) * f.loop_total
    body.color_attributes.new("paint", "FLOAT_COLOR", "CORNER").data.foreach_set("color", colours)
    body.materials.clear()
    body.materials.append(paint(None))
    for p in parts:
        bpy.data.objects.remove(p)
    return o


# ---------------------------------------------------------------- fitting, lighting and the camera


def points(objects):
    bpy.context.view_layer.update()
    return np.concatenate([solid(o)[0] for o in objects])


def fit(name, objects):
    """Sizes and places a finished head so all of it is inside the glass and above the collar."""
    p = points(objects)
    c = p.mean(0)
    for k in range(1, 1500):
        c += (p[np.argmax(((p - c) ** 2).sum(1))] - c) / (k + 1)
    r = math.sqrt(((p - c) ** 2).sum(1).max())
    inside, below, chin = R - ROOM, -COLLAR, c[2] - p[:, 2].min()
    k = min(BIGGEST, inside / r, (inside + below) / (r + chin))
    up = max(0, k * chin - below)
    place = Matrix.Translation((0, 0, up)) @ Matrix.Scale(k, 4) @ Matrix.Translation(-Vector(c))
    for o in objects:
        o.matrix_world = place @ o.matrix_world
    far = check(name, objects)
    print(f"{name:9} scale {k:.2f}, farthest point {far:.2f} of {R}", flush=True)
    return place


def check(name, objects):
    p = points(objects)
    far, low = math.sqrt((p**2).sum(1).max()), p[:, 2].min()
    if far > R - 0.05 or low < COLLAR - 0.01:
        raise SystemExit(f"{name} pokes out of the helmet: {far:.3f} from the middle, lowest {low:.3f}")
    return far


def stage():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _made.clear()
    s = bpy.context.scene
    # nothing is lit, every surface already knows its tone, so the quick renderer is enough
    s.render.engine = "BLENDER_EEVEE"
    s.eevee.taa_render_samples = 64
    s.render.film_transparent = True
    s.render.resolution_x = s.render.resolution_y = SIZE * 2
    s.view_settings.view_transform, s.view_settings.look = "Standard", "None"
    s.render.image_settings.file_format, s.render.image_settings.color_mode = "PNG", "RGBA"
    c = bpy.data.cameras.new("camera")
    c.type, c.ortho_scale = "ORTHO", 4.06
    o = bpy.data.objects.new("camera", c)
    pitch = math.radians(7)
    o.location = (0, -12 * math.cos(pitch), 12 * math.sin(pitch) - 0.28)
    o.rotation_euler = (math.radians(90) - pitch, 0, 0)
    bpy.context.collection.objects.link(o)
    s.camera = o
    return s


def draw(entry, folder):
    """Renders one of them twice: in play, then knocked out, with crosses for eyes and a cracked helmet."""
    name, build, skin, colour, kind, trim = entry
    s = stage()
    seen = set(bpy.data.objects)

    def new():
        found = [o for o in bpy.data.objects if o not in seen]
        seen.update(found)
        return found

    def pose(objects, move):
        bpy.context.view_layer.update()
        for o in objects:
            o.matrix_world = move @ o.matrix_world

    def shoot(out):
        s.render.filepath = os.path.join(folder, f"{name}-{out}.png")
        bpy.ops.render.render(write_still=True)

    # everyone is turned a little to the side, so they read as solid
    yaw = Matrix.Rotation(math.radians(-17), 4, "Z")
    face = build()
    made = new()
    face.eyes(False)
    eyes = new()
    place = fit(name, made + eyes)
    drum((0, 0.12, -0.95), 0.62, 0.46, 1.1, skin, soft=0.1)
    parts = [o for o in made + new() if "tone" in o]
    worn = [o for o in made if "tone" not in o]
    body = flesh(parts, place)
    new()
    suit(colour, kind, trim)
    helmet()
    around = new()
    bpy.context.view_layer.update()
    for o in [body, *worn, *around]:
        surface = o.data.materials[0].name
        if "plain" not in o and max(o.dimensions) > 0.3 and not surface.startswith(("glow", "visor", "shine")):
            wrap(o, 0.05 if o in around else 0.03)
    pose([body, *worn, *eyes, *around, *new()], yaw)
    shoot(False)
    for o in eyes:
        bpy.data.objects.remove(o)
    face.eyes(True)
    crosses = new()
    pose(crosses, place)
    check(name, crosses)
    crack()
    pose(crosses + new(), yaw)
    shoot(True)


def load(path, out):
    """One render at the sheet's size, colours weighted by how solid they are so edges stay clean."""
    im = bpy.data.images.load(path)
    px = np.empty(SIZE * SIZE * 16, np.float32)
    im.pixels.foreach_get(px)
    px = px.reshape(SIZE * 2, SIZE * 2, 4)
    px[..., :3] *= px[..., 3:]
    px = px.reshape(SIZE, 2, SIZE, 2, 4).mean((1, 3))
    solid = px[..., 3:]
    px[..., :3] = np.divide(px[..., :3], solid, out=np.zeros_like(px[..., :3]), where=solid > 0)
    if out:
        grey = px[..., :3] @ np.array([0.3, 0.59, 0.11], np.float32)
        px[..., :3] = (grey[..., None] * 0.75 + px[..., :3] * 0.25) * 0.62
    return px


chosen = [e for e in STOWAWAYS if not ARGS or e[0] in ARGS]
with tempfile.TemporaryDirectory() as folder:
    for entry in chosen:
        draw(entry, folder)
    cells = [load(os.path.join(folder, f"{e[0]}-{out}.png"), out) for out in (False, True) for e in chosen]
rows = math.ceil(len(chosen) / COLUMNS) * 2
sheet = np.zeros((rows * SIZE, COLUMNS * SIZE, 4), np.float32)
for i, cell in enumerate(cells):
    k = i if i < len(chosen) else i - len(chosen) + rows // 2 * COLUMNS
    top = (rows - 1 - k // COLUMNS) * SIZE  # Blender counts rows from the bottom
    sheet[top : top + SIZE, k % COLUMNS * SIZE : (k % COLUMNS + 1) * SIZE] = cell
im = bpy.data.images.new("sheet", COLUMNS * SIZE, rows * SIZE, alpha=True)
im.pixels.foreach_set(sheet.ravel())
im.filepath_raw, im.file_format = TO, "WEBP"
im.save(filepath=TO, quality=90)
print(f"{os.path.basename(TO)} {COLUMNS * SIZE}x{rows * SIZE}, {os.path.getsize(TO) // 1024} KB")
