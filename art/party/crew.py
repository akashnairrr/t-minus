"""Party mode's art: the twelve crew faces and the leaking fuel cell, low-poly like the rocket and lit from
the same side with the same colour steps (art/rocket/rocket.py). A small renderer in numpy and Pillow, so
it needs no Blender.
Usage: python art/party/crew.py        (writes components/party/crew.webp and cell.webp)
"""
import math
import os

import numpy as np
from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'components', 'party')
FACE = 192  # pixels each way in the sheet; six faces a row, in the order of CREW in Avatar.tsx

LIGHT = np.array((-0.6, -0.62, 0.48)); LIGHT /= np.linalg.norm(LIGHT)

def hexrgb(h): return np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], float)
def toon(col, n):
    v = (float(n @ LIGHT) + 1) / 2
    c = hexrgb(col)
    if v < 0.14: return c * 0.45
    if v < 0.45: return c * 0.7
    if v < 0.8: return c
    return c + (255 - c) * 0.28

def rot(rx=0, ry=0, rz=0):
    a, b, c = (math.radians(x) for x in (rx, ry, rz))
    X = np.array([[1,0,0],[0,math.cos(a),-math.sin(a)],[0,math.sin(a),math.cos(a)]])
    Y = np.array([[math.cos(b),0,math.sin(b)],[0,1,0],[-math.sin(b),0,math.cos(b)]])
    Z = np.array([[math.cos(c),-math.sin(c),0],[math.sin(c),math.cos(c),0],[0,0,1]])
    return Z @ Y @ X

class Model:
    def __init__(self): self.faces = []  # (points, colour, unlit)
    def poly(self, pts, col, center=None, unlit=False):
        self.faces.append((np.array(pts, float), col, center, unlit))
    def _solid(self, verts, faces, col, at, r, unlit=False, colf=None):
        V = (np.array(verts, float) @ r.T) + np.array(at, float)
        ctr = V.mean(0)
        for f in faces:
            c = col
            if colf: c = colf(V[list(f)].mean(0) - ctr) or col
            self.poly(V[list(f)], c, ctr, unlit)
    def frustum(self, at, h, r0, r1, col, n=8, sy=1.0, r=None, unlit=False):
        r = np.eye(3) if r is None else r
        vs = []
        for z, rad in ((-h/2, r0), (h/2, r1)):
            for i in range(n):
                a = 2*math.pi*(i+0.5)/n
                vs.append((rad*math.cos(a), rad*math.sin(a)*sy, z))
        fs = [(i, (i+1)%n, n+(i+1)%n, n+i) for i in range(n)]
        fs += [tuple(range(n))[::-1], tuple(range(n, 2*n))]
        self._solid(vs, fs, col, at, r, unlit)
    def ball(self, at, rad, col, sub=1, scale=(1,1,1), r=None, colf=None, unlit=False):
        t = (1+5**0.5)/2
        v = [(-1,t,0),(1,t,0),(-1,-t,0),(1,-t,0),(0,-1,t),(0,1,t),(0,-1,-t),(0,1,-t),(t,0,-1),(t,0,1),(-t,0,-1),(-t,0,1)]
        v = [np.array(p, float)/np.linalg.norm(p) for p in v]
        f = [(0,11,5),(0,5,1),(0,1,7),(0,7,10),(0,10,11),(1,5,9),(5,11,4),(11,10,2),(10,7,6),(7,1,8),
             (3,9,4),(3,4,2),(3,2,6),(3,6,8),(3,8,9),(4,9,5),(2,4,11),(6,2,10),(8,6,7),(9,8,1)]
        for _ in range(sub):
            mid = {}; nf = []
            def m(a, b):
                k = (min(a,b), max(a,b))
                if k not in mid:
                    p = v[a]+v[b]; v.append(p/np.linalg.norm(p)); mid[k] = len(v)-1
                return mid[k]
            for a,b,c in f:
                ab, bc, ca = m(a,b), m(b,c), m(c,a)
                nf += [(a,ab,ca),(b,bc,ab),(c,ca,bc),(ab,bc,ca)]
            f = nf
        vs = [p*rad*np.array(scale) for p in v]
        self._solid(vs, f, col, at, np.eye(3) if r is None else r, unlit, colf)
    def box(self, at, size, col, r=None, unlit=False):
        x,y,z = (s/2 for s in size)
        vs = [(sx*x, sy*y, sz*z) for sx in (-1,1) for sy in (-1,1) for sz in (-1,1)]
        fs = [(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
        self._solid(vs, fs, col, at, np.eye(3) if r is None else r, unlit)
    def plate(self, at, pts, col, unlit=True):
        """A flat shape facing the camera: pts are (x, z) around `at`."""
        self.poly([(at[0]+x, at[1], at[2]+z) for x, z in pts], col, None, unlit)

def render(model, W, H, scale, origin, yaw=-14, pitch=12, ss=3):
    R = rot(pitch, 0, 0) @ rot(0, 0, yaw)
    W2, H2 = W*ss, H*ss
    img = np.zeros((H2, W2, 4), np.uint8); zbuf = np.full((H2, W2), np.inf)
    for pts, col, center, unlit in model.faces:
        P = pts @ R.T
        n = np.cross(P[1]-P[0], P[2]-P[0]); ln = np.linalg.norm(n)
        if ln < 1e-9: continue
        n /= ln
        if center is not None:
            if n @ (P.mean(0) - R @ center) < 0: n = -n
        elif n[1] > 0: n = -n
        c = hexrgb(col) if unlit else toon(col, n)
        sx = origin[0]*ss + P[:,0]*scale*ss; sy = origin[1]*ss - P[:,2]*scale*ss; d = P[:,1]
        for i in range(1, len(P)-1):
            tri = (0, i, i+1)
            x = sx[list(tri)]; y = sy[list(tri)]; z = d[list(tri)]
            x0, x1 = max(int(x.min()), 0), min(int(math.ceil(x.max()))+1, W2)
            y0, y1 = max(int(y.min()), 0), min(int(math.ceil(y.max()))+1, H2)
            if x0 >= x1 or y0 >= y1: continue
            den = (y[1]-y[2])*(x[0]-x[2]) + (x[2]-x[1])*(y[0]-y[2])
            if abs(den) < 1e-9: continue
            gx, gy = np.meshgrid(np.arange(x0, x1)+0.5, np.arange(y0, y1)+0.5)
            a = ((y[1]-y[2])*(gx-x[2]) + (x[2]-x[1])*(gy-y[2]))/den
            b = ((y[2]-y[0])*(gx-x[2]) + (x[0]-x[2])*(gy-y[2]))/den
            cc = 1-a-b
            zz = a*z[0]+b*z[1]+cc*z[2]
            inside = (a >= -1e-6) & (b >= -1e-6) & (cc >= -1e-6) & (zz < zbuf[y0:y1, x0:x1])
            zbuf[y0:y1, x0:x1][inside] = zz[inside]
            img[y0:y1, x0:x1][inside] = (*np.clip(c, 0, 255).astype(np.uint8), 255)
    return Image.fromarray(img, 'RGBA').resize((W, H), Image.LANCZOS)

INK = '#170703'
SKIN = ['#f0bd92', '#d99a6c', '#a86c45', '#8a5638']
CREW = [('captain', '#ffc145'), ('pilot', '#ff5a3c'), ('engineer', '#ff8f2e'), ('medic', '#f4eadf'),
        ('botanist', '#5fbf6c'), ('cook', '#7cc6de'), ('robot', '#a9b4bd'), ('cat', '#e9dccd'),
        ('dog', '#5c83c4'), ('alien', '#8f6ad8'), ('scientist', '#b58cff'), ('rookie', '#4f93f5')]
METAL, DARK = '#8A7F96', '#3A2A40'

def eyes(m, y, z, dx=0.17, w=0.09, h=0.13):
    for s in (-1, 1):
        m.plate((s*dx, y, z), [(-w/2, -h/2), (w/2, -h/2), (w/2, h/2), (-w/2, h/2)], INK)

def star(m, at, r, col):
    pts = [((r if i % 2 == 0 else r*0.45)*math.sin(i*math.pi/5), (r if i % 2 == 0 else r*0.45)*math.cos(i*math.pi/5)) for i in range(10)]
    for i in range(10):
        m.plate(at, [(0, 0), pts[i], pts[(i+1) % 10]], col)

def hexagon(rx, rz): return [(rx*math.cos(math.pi*i/3), rz*math.sin(math.pi*i/3)) for i in range(6)]

def head(kind, suit, i):
    m = Model()
    hz = 2.62
    if kind == 'robot':
        m.box((0, 0, hz), (1.22, 0.9, 1.02), suit)
        m.box((0, -0.46, hz), (0.98, 0.04, 0.72), '#2a1f1d')
        for s in (-1, 1):
            m.plate((s*0.24, -0.5, hz+0.08), [(-0.13, -0.11), (0.13, -0.11), (0.13, 0.11), (-0.13, 0.11)], '#7ef0ff')
            m.frustum((s*0.68, 0, hz), 0.14, 0.17, 0.17, DARK, r=rot(0, 90, 0))
        m.plate((0, -0.5, hz-0.2), [(-0.24, -0.04), (0.24, -0.04), (0.2, 0.04), (-0.2, 0.04)], '#7ef0ff')
        m.frustum((0, 0, hz+0.68), 0.36, 0.04, 0.04, METAL)
        m.ball((0, 0, hz+0.9), 0.13, '#ff4b14', unlit=False)
        return m
    if kind == 'alien':
        m.ball((0, 0, hz+0.08), 0.74, '#a8d94f', sub=1, scale=(1.05, 0.9, 1.12))
        for s in (-1, 1):
            m.plate((s*0.27, -0.76, hz+0.04), [(-0.2*s, -0.04), (0.2*s, 0.17), (0.17*s, -0.1), (-0.06*s, -0.18)], INK)
        m.plate((0, -0.76, hz-0.36), [(-0.1, 0), (0.1, 0), (0, -0.06)], INK)
        return m
    if kind in ('cat', 'dog'):
        fur = '#f2a35e' if kind == 'cat' else '#c99a6b'
        m.ball((0, 0, hz), 0.66, fur, sub=1, scale=(1.08, 0.95, 0.96))
        m.ball((0, -0.52, hz-0.2), 0.3, '#f4eadf', sub=1, scale=(1.15, 0.9, 0.8))
        m.plate((0, -0.86, hz-0.1), [(-0.1, 0.05), (0.1, 0.05), (0, -0.07)], INK)
        eyes(m, -0.8, hz+0.13, dx=0.25, w=0.1, h=0.15)
        for s in (-1, 1):
            if kind == 'cat':
                m.frustum((s*0.45, 0, hz+0.66), 0.52, 0.28, 0.01, fur, n=4, r=rot(0, s*22, 0))
                m.plate((s*0.45, -0.3, hz+0.64), [(-0.1, -0.1), (0.1, -0.1), (s*0.04, 0.16)], '#f7b7b0')
            else:
                m.box((s*0.72, 0, hz-0.02), (0.22, 0.4, 0.82), '#8a5a36', r=rot(0, -s*16, 0))
        return m
    helmet = suit
    visor = lambda d: '#2a1f1d' if (d/np.linalg.norm(d)) @ np.array((0, -0.99, -0.06)) > 0.66 else None
    m.ball((0, 0, hz), 0.78, helmet, sub=2, colf=visor)
    m.plate((0, -0.8, hz-0.04), hexagon(0.42, 0.34), SKIN[i % 4])
    eyes(m, -0.83, hz+0.0, dx=0.16)
    m.plate((0, -0.83, hz-0.2), [(-0.11, 0.015), (0.11, 0.015), (0.05, -0.05), (-0.05, -0.05)], INK)
    m.plate((-0.3, -0.81, hz+0.2), [(-0.05, -0.08), (0.06, 0.03), (0.02, 0.07), (-0.09, -0.04)], '#fff4e0')
    for s in (-1, 1):
        m.frustum((s*0.77, 0, hz-0.06), 0.14, 0.2, 0.2, METAL, r=rot(0, 90, 0))
    if kind == 'captain':
        star(m, (0, -0.7, hz+0.52), 0.24, '#fffbe6')
    if kind == 'pilot':
        for s in (-1, 1):
            m.plate((s*0.21, -0.79, hz+0.43), hexagon(0.2, 0.15), INK)
            m.plate((s*0.21, -0.81, hz+0.43), hexagon(0.14, 0.095), '#8fd3e8')
        m.box((0, -0.7, hz+0.43), (0.14, 0.06, 0.05), INK)
    if kind == 'engineer':
        m.ball((0, 0.02, hz+0.4), 0.66, '#ffd23f', sub=1, scale=(1.08, 1.08, 0.8))
        m.frustum((0, -0.06, hz+0.42), 0.09, 0.86, 0.86, '#ffd23f', n=12)
    if kind == 'medic':
        m.plate((0, -0.72, hz+0.5), [(-0.07, -0.2), (0.07, -0.2), (0.07, 0.2), (-0.07, 0.2)], '#e5352b')
        m.plate((0, -0.72, hz+0.5), [(-0.2, -0.07), (0.2, -0.07), (0.2, 0.07), (-0.2, 0.07)], '#e5352b')
    if kind == 'botanist':
        m.frustum((0, 0, hz+0.86), 0.24, 0.045, 0.045, '#2f7d3f')
        m.ball((-0.22, 0, hz+0.98), 0.2, '#8be08f', sub=0, scale=(1.5, 0.5, 0.75), r=rot(0, 28, 0))
        m.ball((0.24, 0, hz+1.03), 0.2, '#4fb35e', sub=0, scale=(1.5, 0.5, 0.75), r=rot(0, -32, 0))
    if kind == 'cook':
        m.frustum((0, 0.04, hz+0.74), 0.26, 0.46, 0.5, '#fbf6ef', n=10)
        for x, z, r in ((-0.32, 0.94, 0.26), (0, 1.02, 0.31), (0.32, 0.94, 0.26)):
            m.ball((x, 0.04, hz+z), r, '#fbf6ef', sub=1)
    if kind == 'scientist':
        for s in (-1, 1):
            m.plate((s*0.17, -0.85, hz+0.0), hexagon(0.15, 0.13), '#f4eadf')
            m.plate((s*0.17, -0.87, hz+0.0), hexagon(0.11, 0.095), '#bfe6f4')
        eyes(m, -0.89, hz+0.0, dx=0.17, w=0.07, h=0.09)
        m.plate((0, -0.87, hz+0.02), [(-0.04, -0.015), (0.04, -0.015), (0.04, 0.015), (-0.04, 0.015)], '#f4eadf')
    if kind == 'rookie':
        m.frustum((0.34, 0, hz+0.86), 0.46, 0.035, 0.035, '#f4eadf', r=rot(0, 24, 0))
        m.ball((0.44, 0, hz+1.1), 0.14, '#ffc145')
    return m

def cell():
    m = Model()
    m.frustum((0, 0, 0.14), 0.28, 0.9, 0.86, '#c9beb5', n=10)
    m.frustum((0, 0, 1.15), 1.74, 0.78, 0.78, '#6a5e59', n=10)
    m.frustum((0, 0, 2.16), 0.28, 0.86, 0.9, '#c9beb5', n=10)
    m.frustum((0, 0, 2.42), 0.24, 0.62, 0.5, '#8d837d', n=10)
    m.frustum((0, 0, 2.66), 0.24, 0.2, 0.2, '#c9beb5', n=8)
    for s in (-1, 1):
        m.box((s*0.72, -0.3, 1.15), (0.14, 0.14, 1.74), '#8d837d')
    w = -0.80
    m.plate((0, w, 1.15), [(-0.44, -0.66), (0.44, -0.66), (0.44, 0.66), (-0.44, 0.66)], '#170703')
    m.plate((0, w-0.02, 1.15), [(-0.36, -0.58), (0.36, -0.58), (0.36, 0.14), (0.12, 0.3), (-0.08, 0.1), (-0.36, 0.26)], '#ff4b14')
    m.plate((0, w-0.04, 1.15), [(-0.36, -0.58), (0.36, -0.58), (0.36, -0.22), (0.1, -0.06), (-0.16, -0.26), (-0.36, -0.16)], '#ffc145')
    m.plate((0, w-0.06, 1.15), [(0.36, 0.02), (0.08, -0.14), (0.2, -0.24), (-0.14, -0.54), (0.0, -0.3), (-0.1, -0.2), (0.14, -0.04)], '#fffbe6')
    return m

def main():
    sheet = Image.new('RGBA', (FACE * 6, FACE * 2))
    for i, (kind, suit) in enumerate(CREW):
        k = FACE / 256
        face = render(head(kind, suit, i), FACE, FACE, 116 * k, (128 * k, 462 * k))
        sheet.paste(face, ((i % 6) * FACE, (i // 6) * FACE))
    sheet.save(os.path.join(OUT, 'crew.webp'), quality=90, method=6)
    render(cell(), 200, 256, 82, (100, 242), yaw=-12, pitch=16).save(
        os.path.join(OUT, 'cell.webp'), quality=90, method=6)


if __name__ == '__main__':
    main()
