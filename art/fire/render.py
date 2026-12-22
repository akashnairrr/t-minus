"""Draws the simulated gas from the front: fire that glows by its heat, and soot lit by the fire inside it.

python art/fire/render.py /tmp/fire/air.npz /tmp/fire/air/ 320
"""

import os
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

d = np.load(sys.argv[1])
T = d["t"].astype(np.float32)
S = d["s"].astype(np.float32)
pre = sys.argv[2]
size = int(sys.argv[3])
os.makedirs(os.path.dirname(pre), exist_ok=True)


def ramp(t):
    # heat to colour: deep red, orange, yellow, white (linear light)
    k = np.array([0, 0.10, 0.27, 0.48, 0.74, 1.02, 1.40])
    r = np.array([0, 0.10, 0.60, 1.35, 2.2, 3.2, 4.6])
    g = np.array([0, 0.007, 0.060, 0.26, 0.66, 1.35, 3.0])
    b = np.array([0, 0.003, 0.008, 0.016, 0.045, 0.16, 1.1])
    return np.stack([np.interp(t, k, c) for c in (r, g, b)], -1).astype(np.float32)


def tone(c):
    c = c * 0.95
    c = c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14)
    return np.clip(c, 0, 1) ** (1 / 2.2)


n = T.shape[1]
for f in range(len(T)):
    t, s = T[f], S[f]
    # view along z; axis1 is up
    ex = s * 0.34 * (96 / n) + t * 0.10 * (96 / n)  # how opaque
    glow = gaussian_filter(t, 3.2 * n / 96) + 0.6 * gaussian_filter(t, 7 * n / 96)
    # light from the upper left for the soot
    shade = np.exp(-np.cumsum((s * 0.12 * 96 / n)[:, ::-1], 1)[:, ::-1])
    D = np.zeros((n, n), np.float32)
    C = np.zeros((n, n, 3), np.float32)
    A = np.ones((n, n), np.float32)
    em = ramp(np.clip(t, 0, 1.3))
    for z in range(n - 1, -1, -1):
        a = 1 - np.exp(-ex[:, :, z])
        lit = (
            np.array([0.034, 0.024, 0.030], np.float32) * (0.35 + 1.3 * shade[:, :, z, None])
            + np.clip(glow[:, :, z, None], 0, 1.2) * np.array([0.62, 0.13, 0.022], np.float32) * 0.55
        )
        col = em[:, :, z] * 1.15 + lit
        C += (A * a)[..., None] * col
        D += A * a * z
        A *= 1 - a
    al = 1 - A
    # shape: lit from the upper left by how the surface of the fire faces
    dep = gaussian_filter(D / np.maximum(al, 1e-2), 1.1 * n / 96)
    gx, gy = np.gradient(dep)
    lx = gx * -0.62 + gy * 0.78
    sh = np.clip(0.80 + 0.42 * np.tanh(lx * 0.55), 0.38, 1.22)
    C = C * (sh**1.5)[..., None]
    im = np.concatenate([tone(C / np.maximum(al, 1e-3)[..., None]), al[..., None]], -1)
    im = np.clip(im.transpose(1, 0, 2)[::-1], 0, 1)
    Image.fromarray((im * 255).astype(np.uint8), "RGBA").resize((size, size), Image.LANCZOS).save(f"{pre}{f:03d}.png")
