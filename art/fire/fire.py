"""A 3D gas simulation of a fireball: hot gas that swells, rolls, burns out and leaves soot.

    python art/fire/fire.py /tmp/fire/air.npz [CELLS] [STEPS] [SEED] [KIND]

KIND is air (hangs and rolls) or ground (rises in a column).
"""

import sys, time
import numpy as np
from numba import njit, prange
import scipy.fft as sf

out = sys.argv[1]
N = int(sys.argv[2]) if len(sys.argv) > 2 else 96
STEPS = int(sys.argv[3]) if len(sys.argv) > 3 else 60
SEED = int(sys.argv[4]) if len(sys.argv) > 4 else 1
KIND = sys.argv[5] if len(sys.argv) > 5 else "air"
rng = np.random.default_rng(SEED)
F = np.float32


@njit(parallel=True, fastmath=True, cache=True)
def sample(f, X, Y, Z):
    n = f.shape[0]
    o = np.empty_like(f)
    for i in prange(n):
        for j in range(n):
            for k in range(n):
                x = min(max(X[i, j, k], 0.0), n - 1.001)
                y = min(max(Y[i, j, k], 0.0), n - 1.001)
                z = min(max(Z[i, j, k], 0.0), n - 1.001)
                a = int(x)
                b = int(y)
                c = int(z)
                u = x - a
                v = y - b
                w = z - c
                o[i, j, k] = (
                    (f[a, b, c] * (1 - u) + f[a + 1, b, c] * u) * (1 - v)
                    + (f[a, b + 1, c] * (1 - u) + f[a + 1, b + 1, c] * u) * v
                ) * (1 - w) + (
                    (f[a, b, c + 1] * (1 - u) + f[a + 1, b, c + 1] * u) * (1 - v)
                    + (f[a, b + 1, c + 1] * (1 - u) + f[a + 1, b + 1, c + 1] * u) * v
                ) * w
    return o


def noise(n, octaves, power=1.0, rng=rng):
    """Smooth random field, about -1..1."""
    from scipy.ndimage import zoom

    f = np.zeros((n, n, n), F)
    amp = 1.0
    for o in octaves:
        g = rng.standard_normal((o + 3,) * 3).astype(F)
        z = zoom(g, n / o, order=3)[:n, :n, :n]
        f += amp * z[:n, :n, :n].astype(F)
        amp *= 0.55
    return f / f.std() / 2


I, J, K = np.meshgrid(*(np.arange(N, dtype=F),) * 3, indexing="ij")
k = [np.fft.fftfreq(N).astype(F) * 2 * np.pi for _ in range(2)] + [np.fft.rfftfreq(N).astype(F) * 2 * np.pi]
KX, KY, KZ = np.meshgrid(*k, indexing="ij")
K2 = KX**2 + KY**2 + KZ**2
K2[0, 0, 0] = 1

c = N / 2
cy = N * (0.47 if KIND == "air" else 0.16)
lump = noise(N, [5, 11, 22, 40])
temp = np.zeros((N, N, N), F)
# several charges close together, so the ball gets lobes
M = 26
for q in range(M):
    ph = np.arccos(1 - 2 * (q + 0.5) / M)
    th = np.pi * (1 + 5**0.5) * q
    d = np.array([np.cos(th) * np.sin(ph), np.cos(ph), np.sin(th) * np.sin(ph)])
    if KIND != "air":
        d[1] = abs(d[1]) * 0.5
    off = d * N * rng.uniform(0.05, 0.125)
    rad = N * rng.uniform(0.035, 0.062)
    r = np.sqrt((I - c - off[0]) ** 2 + (J - cy - off[1]) ** 2 + (K - c - off[2]) ** 2)
    temp = np.maximum(temp, np.clip((rad * (1 + 0.45 * lump) - r) / (0.02 * N), 0, 1))
r = np.sqrt((I - c) ** 2 + (J - cy) ** 2 + (K - c) ** 2)
temp = np.maximum(temp, np.clip((0.07 * N - r) / (0.02 * N), 0, 1))
temp = temp.astype(F)
fuel = temp.copy()
soot = temp * 0.5
vel = np.zeros((3, N, N, N), F)
turb = [noise(N, [15, 27, 43]) for _ in range(3)]


def project(v, div):
    h = [sf.rfftn(v[i], workers=4) for i in range(3)]
    d = 1j * (KX * h[0] + KY * h[1] + KZ * h[2]) - sf.rfftn(div, workers=4)
    p = d / -K2
    p[0, 0, 0] = 0
    g = [KX, KY, KZ]
    return np.stack([sf.irfftn(h[i] - 1j * g[i] * p, s=(N,) * 3, workers=4).astype(F) for i in range(3)])


def grad(f):
    return np.stack([np.roll(f, -1, a) - np.roll(f, 1, a) for a in range(3)]) * 0.5


def confine(v, eps):
    gx, gy, gz = grad(v[0]), grad(v[1]), grad(v[2])
    w = np.stack([gz[1] - gy[2], gx[2] - gz[0], gy[0] - gx[1]])
    m = np.sqrt((w**2).sum(0))
    n = grad(m)
    n /= np.sqrt((n**2).sum(0)) + 1e-4
    return eps * np.stack([n[1] * w[2] - n[2] * w[1], n[2] * w[0] - n[0] * w[2], n[0] * w[1] - n[1] * w[0]])


S = N / 96
GROW = float(sys.argv[6]) if len(sys.argv) > 6 else 0.6
frames_t, frames_s, frames_f = [], [], []
t0 = time.time()
for step in range(STEPS):
    q = step / STEPS
    burn = fuel * 0.16
    fuel = fuel - burn
    # the burning gas swells fast, then only a little
    swell = np.clip(temp, 0, 1) * GROW * np.exp(-((step / 9.0) ** 2)) * (1 + 0.35 * lump)
    vel = vel + confine(vel, (0.55 if step < 26 else 0.3) * S)
    if step < 22:
        hot = np.clip(temp, 0, 1)
        for a in range(3):
            push = np.roll(turb[a], step * 3, a)
            push = push - (push * hot).sum() / hot.sum()  # no net shove, so the ball stays put
            vel[a] += push * np.clip(temp, 0, 1) * (0.9 if step < 7 else 1.9) * S
    vel[1] += (temp * 0.055 + soot * 0.006) * S * (1.0 if KIND == "air" else 2.6)
    vel = project(vel, swell)
    if KIND == "air" and step < 30:
        w = np.clip(temp + soot * 0.3, 0, 1)
        w = w / w.sum()
        for a, (g, want) in enumerate(((I, c), (J, cy + step * 0.12 * S), (K, c))):
            vel[a] -= (vel[a] * w).sum() * 0.8 + ((g * w).sum() - want) * 0.06
    if KIND == "air":
        # keeps the ball roundish: gas that runs ahead of the rest is held back
        lim = N * (0.08 + 0.27 * (1 - np.exp(-step / 7)))
        dx, dy, dz = I - c, J - cy - step * 0.12 * S, K - c
        rr = np.sqrt(dx * dx + dy * dy + dz * dz) + 1e-3
        hold = np.clip((rr - lim) / (0.05 * N), 0, 1) * 0.7
        out_v = np.clip((vel[0] * dx + vel[1] * dy + vel[2] * dz) / rr, 0, None) * hold
        vel[0] -= out_v * dx / rr
        vel[1] -= out_v * dy / rr
        vel[2] -= out_v * dz / rr
    X, Y, Z = I - vel[0], J - vel[1], K - vel[2]

    # sharp advection (MacCormack) for the heat and soot
    def adv(f, sharp):
        a = sample(f, X, Y, Z)
        if not sharp:
            return a
        b = sample(a, I + vel[0], J + vel[1], K + vel[2])
        m = np.clip(a + 0.38 * (f - b), 0, None)
        return np.minimum(m, a * 1.12 + 0.01)

    temp = adv(temp, True)
    soot = adv(soot, True)
    fuel = adv(fuel, True)
    vel = np.stack([sample(vel[a], X, Y, Z) for a in range(3)]) * 0.94
    temp = np.clip(temp + burn * 0.25, 0, 1.15)
    # thin gas cools first, and some lobes burn out before others
    cool = 0.021 * (1 + 0.45 * lump) + 0.035 * np.clip(0.6 - temp, 0, 1)
    temp = np.clip(temp - np.clip(cool, 0.007, 1) * (0.3 if step < 6 else 1.0), 0, None)
    soot = np.clip(soot + burn * 1.4 + 0.05 * np.clip(0.75 - temp, 0, 1) * (temp > 0.03), 0, 1.8)
    soot = soot * (1.0 if step < 30 else 0.985)
    frames_t.append(temp.astype(np.float16))
    frames_s.append(soot.astype(np.float16))
    if step % 10 == 0:
        print(step, round(time.time() - t0, 1), "T", temp.max(), "v", np.abs(vel).max(), flush=True)
np.savez(out, t=np.stack(frames_t), s=np.stack(frames_s))
