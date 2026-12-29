"""Hero sculpture: an input image, the feature maps read from it, and the evaluation at the end.

    python blender/hero.py --theme night --out out/hero            # all frames
    python blender/hero.py --theme day --frames 12 --size 600      # one preview frame

The sculpture is rendered as a turntable: frame 0 is the far left of the swing, the last frame the
far right. components/HeroStage.tsx scrubs through the frames, and lays the portrait over the input
pane with the same camera (STAGE in lib/stage.ts repeats the numbers below).
"""
import argparse
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import Kit, mix  # noqa: E402

VIEW, DIST, ELEV = 11.6, 30.0, 9.0   # scene units across the image, camera distance, camera height in degrees
FRAMES, YAW = 21, (-29.0, -9.0)      # turntable: number of stills and the yaw range in degrees
PANE = dict(at=(-2.55, -1.2, 0.0), w=4.6, h=5.75)
ASPECT = 0.8


def leaf(u, v):
    """Leaf silhouette on u, v in -1..1. Returns (inside, distance to midrib, along)."""
    a = math.radians(38)
    x, y = u * math.cos(a) + v * math.sin(a), -u * math.sin(a) + v * math.cos(a)
    x /= 1.16
    if abs(x) >= 1:
        return False, 0, 0
    half = 0.47 * (1 - x * x) ** 0.95 * (1 - 0.35 * x)
    mid = 0.07 * math.sin(x * 2.2)
    return abs(y - mid) < half, (y - mid), x


def input_pane(k):
    """The input image: a leaf drawn as a relief of pixels, with one patch under the detector."""
    c, (x0, y0, z0), w, h = k.c, PANE['at'], PANE['w'], PANE['h']
    rnd = random.Random(4)
    k.slab('pane', (x0, y0, z0), w, h, 0.22, 0.22, c['body'])
    k.frame('pane-edge', (x0, y0 - 0.12, z0), w, h, 0.1, 0.22, 0.09, c['raise'])
    nx, nz = 30, 38
    s = (w - 0.5) / nx
    items = []
    for i in range(nx):
        for j in range(nz):
            u, v = (i + 0.5) / nx * 2 - 1, ((j + 0.5) / nz * 2 - 1) * nz / nx
            inside, d, along = leaf(u * 1.02, v * 0.98)
            px, pz = x0 + u * nx * s / 2, z0 + v * nx * s / 2
            if inside:
                vein = abs(d) < 0.035 or (abs((along * 5.2 - abs(d) * 3.0) % 1) < 0.17)
                sick = math.hypot(u - 0.30, v - 0.16)
                t = 0.35 + 0.5 * rnd.random()
                col = mix(c['accent_dim'], c['accent'], t * (1.15 if vein else 0.7))
                hgt = 0.10 + 0.16 * rnd.random() + (0.10 if vein else 0)
                g = 0.10 * k.t['glow'] if vein else 0.0
                if sick < 0.17:
                    col, hgt, g = c['coral'], 0.34 + 0.1 * rnd.random(), 0.30 * k.t['glow']
                elif sick < 0.29 and rnd.random() < 0.6:
                    col = mix(col, c['amber'], 0.75)
            else:
                col, hgt, g = mix(c['body2'], c['body'], rnd.random() * 0.8), 0.03 + 0.05 * rnd.random(), 0.0
            items.append((px, y0 - 0.11 - hgt / 2, pz, s * 0.86, hgt, s * 0.86, col, g))
    k.boxes('pixels', items, bevel=0.014)
    half = (w - 0.5) / 2
    return x0 + 0.30 * half, y0 - 0.78, z0 + 0.16 * half


def feature_maps(k, cx, cy, cz, w, count, cells, step, seed, tone):
    """A bank of thin plates; the front one carries its activations as raised cells."""
    c = k.c
    rnd = random.Random(seed)
    for n in range(count - 1, -1, -1):
        at = (cx + n * step[0], cy + n * step[1], cz + n * step[2])
        k.slab(f'map{seed}-{n}', at, w, w, 0.07, 0.12, mix(c['body2'], c['raise'], 0.25 if n else 0), bevel=0.012)
        k.frame(f'rim{seed}-{n}', (at[0], at[1] - 0.045, at[2]), w, w, 0.03, 0.12, 0.028, tone, 0.55 * k.t['glow'] if n == 0 else 0.22 * k.t['glow'], bevel=0.006)
    s = (w - 0.26) / cells
    blobs = [(rnd.uniform(-.6, .6), rnd.uniform(-.6, .6), rnd.uniform(.28, .5)) for _ in range(3)]
    items = []
    for i in range(cells):
        for j in range(cells):
            u, v = (i + .5) / cells * 2 - 1, (j + .5) / cells * 2 - 1
            a = max(math.exp(-((u - bx) ** 2 + (v - bz) ** 2) / (br * br)) for bx, bz, br in blobs)
            a = min(1, a * 0.95 + rnd.random() * 0.12)
            hgt = 0.05 + a * 0.24
            items.append((cx + u * cells * s / 2, cy - 0.035 - hgt / 2, cz + v * cells * s / 2, s * 0.8, hgt, s * 0.8,
                          mix(mix(c['body2'], c['raise'], 0.4), tone, a ** 1.2), (0.5 * a ** 2) * k.t['glow']))
    k.boxes(f'cells{seed}', items, bevel=0.014)


def cone(k, a, b, half_a, half_b, col):
    """Receptive field: four lines from a patch in one layer to a cell in the next."""
    for sx in (-1, 1):
        for sz in (-1, 1):
            k.tube('ray', [(a[0] + sx * half_a, a[1], a[2] + sz * half_a), (b[0] + sx * half_b, b[1], b[2] + sz * half_b)], 0.012, col, 0.9 * k.t['glow'])


MATRIX = [[1, .16, 0, .08], [.1, .9, .2, 0], [0, 'miss', .96, .12], [.06, 0, .15, .84]]


def confusion(k, at, size):
    """The evaluation: a 4 x 4 confusion matrix with one honest miss."""
    c, (x, y, z) = k.c, at
    k.slab('board', at, size, size, 0.2, 0.18, c['body'])
    k.frame('board-edge', (x, y - 0.11, z), size, size, 0.08, 0.18, 0.06, c['raise'])
    s = (size - 0.36) / 4
    items = []
    for r, row in enumerate(MATRIX):
        for q, v in enumerate(row):
            miss = v == 'miss'
            a = 0.62 if miss else v
            hgt = 0.08 + a * 0.75
            col = c['coral'] if miss else mix(c['body2'], c['accent'], min(1, a * 1.05))
            items.append((x - size / 2 + 0.18 + (q + .5) * s, y - 0.1 - hgt / 2, z + size / 2 - 0.18 - (r + .5) * s, s * 0.84, hgt, s * 0.84, col,
                          (0.35 if miss else 0.22 * a) * k.t['glow']))
    k.boxes('matrix', items, bevel=0.035)


def build(theme, size, samples):
    k = Kit(theme, (size, round(size * ASPECT)), VIEW, DIST, ELEV, samples)
    c, g = k.c, k.t['glow']
    hx, hy, hz = input_pane(k)
    k.brackets('finder', (hx, hy, hz), 1.16, 1.16, 0.3, 0.06, c['ink'], 0.35 * g)
    feature_maps(k, 1.3, -0.85, 1.45, 3.0, 5, 14, (0.17, 0.30, 0.05), 11, c['accent'])
    feature_maps(k, 3.0, 1.35, 0.75, 2.1, 7, 8, (0.13, 0.24, 0.035), 7, c['blue'])
    confusion(k, (3.3, -0.9, -1.95), 2.45)
    cone(k, (hx, hy, hz), (1.15, -1.22, 1.72), 0.55, 0.09, c['ink'])
    k.tube('to-matrix', [(3.6, 1.2, -0.32), (3.75, 0.2, -0.42), (3.7, -0.75, -0.7)], 0.02, c['blue'], 0.9 * g, smooth_path=True)
    return k


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--theme', choices=('night', 'day'), default='night')
    p.add_argument('--out', default='out/hero')
    p.add_argument('--size', type=int, default=1000)
    p.add_argument('--samples', type=int, default=40)
    p.add_argument('--frames', help='frame or range, e.g. 12 or 0-12')
    a = p.parse_args()
    lo, hi = (int(v) for v in (a.frames.split('-') * 2)[:2]) if a.frames else (0, FRAMES - 1)
    kit = build(a.theme, a.size, a.samples)
    os.makedirs(a.out, exist_ok=True)
    for f in range(lo, hi + 1):
        kit.root.rotation_euler[2] = math.radians(YAW[0] + (YAW[1] - YAW[0]) * f / (FRAMES - 1))
        kit.render(os.path.abspath(f'{a.out}/{a.theme}-{f:02d}.png'))
