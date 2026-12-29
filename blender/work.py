"""One small still per project, for the work cards and case-study headers.

    python blender/work.py --theme night --out out/work                 # every scene
    python blender/work.py --theme day --only mot-tracker --size 480    # one preview

These are illustrations of what each project does. They carry no data and are not screenshots.
"""
import argparse
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import Kit, mix  # noqa: E402

VIEW, ASPECT = 11.5, 0.5


def person(k, x, y, col, s=1.0):
    k.cyl('body', (x, y, 0.62 * s), 0.27 * s, 0.95 * s, col, axis='z', bevel=0.09, r2=0.2 * s)
    k.ball('head', (x, y, 1.36 * s), 0.21 * s, col)


def box3d(k, x, y, w, d, h, col, glow):
    """A wireframe detection box standing on the floor."""
    X, Y, r = (x - w / 2, x + w / 2), (y - d / 2, y + d / 2), 0.022
    for a in X:
        for b in Y:
            k.tube('e', [(a, b, 0.05), (a, b, h)], r, col, glow)
    for z in (0.05, h):
        for a in X:
            k.tube('e', [(a, Y[0], z), (a, Y[1], z)], r, col, glow)
        for b in Y:
            k.tube('e', [(X[0], b, z), (X[1], b, z)], r, col, glow)


def floor(k, w, d):
    """The low plinth every table-top scene stands on."""
    c = k.c
    k.boxes('floor', [(0, 0, -0.12, w, d, 0.24, c['body'])], bevel=0.09, segs=4)


def trail(k, pts, col, glow):
    n = len(pts) - 1
    items = []
    for i in range(n):
        (x0, y0), (x1, y1) = pts[i], pts[i + 1]
        steps = max(2, int(math.hypot(x1 - x0, y1 - y0) / 0.24))
        items += [(x0 + (x1 - x0) * t / steps, y0 + (y1 - y0) * t / steps, 0.04, 0.11, 0.11, 0.06, col, glow) for t in range(steps)]
    k.boxes('trail', items, bevel=0.02)


def enset(k):
    """A leaf relief under a scanner bar."""
    from hero import leaf
    c, g, rnd = k.c, k.t['glow'], random.Random(4)
    floor(k, 9.4, 4.6)
    nx, ny, s, items = 58, 27, 0.155, []
    for i in range(nx):
        for j in range(ny):
            u, v = (i + .5) / nx * 2 - 1, (j + .5) / ny * 2 - 1
            a = math.radians(38)  # undo the hero leaf's tilt so it lies along the table
            uu, vv = u * 1.08, v * 0.52
            inside, d, along = leaf(uu * math.cos(a) - vv * math.sin(a), uu * math.sin(a) + vv * math.cos(a))
            x, y = u * nx * s / 2, v * ny * s / 2
            sick = math.hypot((x - 1.5) / 1.0, y - 0.15)
            if inside:
                vein = abs(d) < 0.03 or ((along * 6 - abs(d) * 3) % 1) < 0.16
                col, h, e = mix(c['accent_dim'], c['accent'], (.35 + .5 * rnd.random()) * (1.15 if vein else .7)), .12 + .12 * rnd.random() + (.1 if vein else 0), 0
                if sick < .42:
                    col, h, e = c['coral'], .36 + .1 * rnd.random(), .3 * g
                elif sick < .72 and rnd.random() < .6:
                    col = mix(col, c['amber'], .75)
            else:
                col, h, e = mix(c['body2'], c['body'], rnd.random() * .8), .03 + .04 * rnd.random(), 0
            items.append((x, y, h / 2, s * .86, s * .86, h, col, e))
    k.boxes('px', items, bevel=0.012)
    k.boxes('scan', [(-0.55, 0, .78, .07, 4.9, .07, c['accent'] if g else c['ink'], 1.6 * g), (-.55, -2.45, .36, .16, .16, .95, c['raise']), (-.55, 2.45, .36, .16, .16, .95, c['raise'])], bevel=.02)
    for sx in (-1, 1):
        for sy in (-1, 1):
            x, y = 1.5 + sx * .95, .15 + sy * .85
            k.boxes('br', [(x - sx * .15, y, .72, .36, .06, .06, c['ink'], .4 * g), (x, y - sy * .15, .72, .06, .36, .06, c['ink'], .4 * g)], bevel=.01)


def tracker(k):
    c, g = k.c, k.t['glow']
    floor(k, 9.4, 4.6)
    k.boxes('line', [(-.35, -2.1 + i * .47, .02, .09, .3, .04, c['ink'], .5 * g) for i in range(10)], bevel=.01)
    for x, y, col, pts in ((-1.5, 1.25, c['accent'], [(-4.3, 1.5), (-3.0, .95), (-1.95, 1.25)]), (2.9, .95, c['blue'], [(.3, 1.5), (1.3, .8), (2.4, .95)]), (-2.7, -1.0, c['accent'], [(-4.4, -.35), (-3.9, -1.15), (-3.15, -1.0)])):
        person(k, x, y, c['figure'])
        box3d(k, x, y, .85, .75, 1.75, col, 1.0 * g)
        k.boxes('id', [(x - .22, y - .38, 1.88, .42, .05, .16, col, .8 * g)], bevel=.02)
        trail(k, pts, col, .6 * g)
    x, y = 1.75, -1.05
    k.boxes('car', [(x, y, .36, 1.9, .86, .36, c['figure']), (x - .08, y, .68, 1.05, .74, .34, c['raise'])], bevel=.1, segs=4)
    for dx in (-.58, .58):
        for dy in (-.42, .42):
            k.cyl('wheel', (x + dx, y + dy, .2), .2, .14, c['ink'] if g == 0 else c['body'], axis='y', bevel=.03)
    box3d(k, x, y, 2.3, 1.2, 1.08, c['coral'], 1.0 * g)
    k.boxes('id', [(x - .92, y - .6, 1.21, .42, .05, .16, c['coral'], .8 * g)], bevel=.02)
    trail(k, [(-1.5, -1.05), (.5, -1.05)], c['coral'], .6 * g)


def parts(k):
    c, g = k.c, k.t['glow']
    k.boxes('belt', [(0, 0, -.14, 9.6, 2.7, .24, c['body']), (0, -1.42, -.08, 9.6, .14, .42, c['raise']), (0, 1.42, -.08, 9.6, .14, .42, c['raise'])], bevel=.06, segs=3)
    k.boxes('ribs', [(-4.6 + i * .4, 0, -.01, .05, 2.6, .03, c['body2']) for i in range(24)], bevel=.008)
    for i, x in enumerate((-3.5, -1.2, 1.1, 3.4)):
        bad = i == 2
        k.cyl('gear', (x, 0, .22), .78, .34, c['figure'], axis='z', bevel=.05, n=64)
        for t in range(14):
            a = 2 * math.pi * t / 14
            if bad and t in (12, 13):
                continue
            b = k.boxes('tooth', [(0, 0, 0, .24, .2, .3, c['figure'])], bevel=.03)
            b.location, b.rotation_euler = (x + .84 * math.cos(a), .84 * math.sin(a), .22), (0, 0, a)
        k.cyl('hub', (x, 0, .44), .4, .16, c['raise'], axis='z', bevel=.03)
        k.cyl('bore', (x, 0, .53), .2, .06, c['coral'] if bad else c['accent'], .9 * g, axis='z', bevel=.01)
    hx, hy = 1.1 + .84 * math.cos(math.radians(-38)), .84 * math.sin(math.radians(-38))
    rnd = random.Random(2)
    heat = []
    for i in range(9):
        for j in range(9):
            u, v = (i - 4) / 4, (j - 4) / 4
            a = math.exp(-(u * u + v * v) * 2.4)
            if a > .2:
                heat.append((hx + u * .5, hy + v * .5, .62 + a * .16, .095, .095, .05 + a * .3, mix(c['amber'], c['coral'], min(1, a * 1.3)), .5 * a * g))
    k.boxes('heat', heat, bevel=.01)
    for sx in (-1, 1):
        for sy in (-1, 1):
            x, y = 1.1 + sx * 1.12, sy * 1.12
            k.boxes('br', [(x - sx * .16, y, .95, .38, .06, .06, c['ink'], .5 * g), (x, y - sy * .16, .95, .06, .38, .06, c['ink'], .5 * g)], bevel=.01)


def qr(k):
    c, g, rnd = k.c, k.t['glow'], random.Random(21)
    floor(k, 9.4, 4.6)
    n, s = 21, .175
    fin = lambda r, q: (r < 8 and q < 8) or (r < 8 and q > n - 9) or (r > n - 9 and q < 8)
    items, ox, oy = [], -4.2, 1.85
    k.boxes('tile', [(ox + n * s / 2, oy - n * s / 2, .06, n * s + .45, n * s + .45, .14, c['raise'])], bevel=.05, segs=3)
    for r in range(n):
        for q in range(n):
            if not fin(r, q) and rnd.random() < .46:
                h = .1 + .16 * rnd.random()
                items.append((ox + (q + .5) * s, oy - (r + .5) * s, .13 + h / 2, s * .92, s * .92, h, c['ink'] if rnd.random() < .85 else c['accent'], .06 * g))
    for r0, q0 in ((0, 0), (0, n - 7), (n - 7, 0)):
        for r in range(7):
            for q in range(7):
                if r in (0, 6) or q in (0, 6) or (2 <= r <= 4 and 2 <= q <= 4):
                    items.append((ox + (q0 + q + .5) * s, oy - (r0 + r + .5) * s, .29, s, s, .32, c['accent'], .3 * g))
    k.boxes('qr', items, bevel=.012)
    for i, col in enumerate((c['accent'], c['amber'], c['raise'])):
        x, y, z = 2.35 + i * .28, -1.25 + i * 1.3, .1
        k.boxes('order', [(x, y, z, 3.3, 1.05, .2, c['body2']), (x - 1.25, y, z + .16, .55, .62, .14, c['raise']),
                          (x + .05, y + .2, z + .13, 1.5, .13, .07, c['ink']), (x - .2, y - .16, z + .13, 1.0, .1, .06, c['raise']),
                          (x + 1.25, y, z + .15, .52, .36, .12, col, .5 * g if i < 2 else 0)], bevel=.04, segs=3)
    trail(k, [(-.28, .1), (.72, .1)], c['accent'], .8 * g)


def dashboard(k):
    c, g, rnd = k.c, k.t['glow'], random.Random(14)
    floor(k, 9.4, 4.6)
    bars, tops, n = [], [], 13
    for i in range(n):
        h = .55 + i * .11 + rnd.random() * .75
        x = -4 + i * .667
        bars.append((x, .55, h / 2, .4, .7, h, mix(c['accent_dim'], c['accent'], .3 + .7 * i / n), .12 * g))
        bars.append((x, .55, h + .03, .4, .7, .06, c['accent'], .8 * g))
        tops.append((x, -.35, .5 + h * .72))
    k.boxes('bars', bars, bevel=.03)
    k.tube('trend', tops, .035, c['coral'], .9 * g)
    for t in tops[::3]:
        k.ball('pt', t, .1, c['coral'], .7 * g)
    k.boxes('ticks', [(-4 + i * .667, -1.0, .02, .2, .08, .04, c['raise']) for i in range(n)], bevel=.01)
    k.boxes('tiles', [v for i, col in enumerate((c['accent'], c['blue'], c['amber'])) for v in
                      ((-2.9 + i * 2.9, -1.65, .06, 2.6, .72, .12, c['body2']), (-3.85 + i * 2.9, -1.65, .15, .36, .36, .1, col, .6 * g), (-2.7 + i * 2.9, -1.65, .14, 1.4, .13, .06, c['raise']))], bevel=.03)


def hub(k):
    c, g = k.c, k.t['glow']
    floor(k, 9.4, 4.6)
    k.cyl('core', (0, 0, .3), .85, .6, c['body2'], axis='z', bevel=.08, n=64)
    k.cyl('core2', (0, 0, .68), .55, .2, c['accent'], .55 * g, axis='z', bevel=.05, n=64)
    for i, a in enumerate((90, 162, 234, 306, 18)):
        x, y = 3.55 * math.cos(math.radians(a)), 1.62 * math.sin(math.radians(a))
        col = (c['accent'], c['blue'], c['amber'], c['coral'], c['blue'])[i]
        k.cyl('pad', (x, y, .08), .6, .16, c['raise'], axis='z', bevel=.04, n=48)
        person(k, x, y, col if k.t['glow'] == 0 else mix(col, c['body2'], .25), .8)
        d = math.hypot(x, y)
        trail(k, [(x * .95 / d, y * .95 / d), (x * (d - .7) / d, y * (d - .7) / d)], c['accent'], .7 * g)


def tenants(k):
    c, g = k.c, k.t['glow']
    floor(k, 9.4, 4.6)
    for i, x in enumerate((-3.1, 0, 3.1)):
        on = i == 1
        col = c['accent'] if on else c['raise']
        for lv in range(4):
            z = .24 + lv * .42
            k.boxes('rack', [(x, .35, z, 2.1, 1.7, .32, c['raise'])], bevel=.05, segs=3)
            k.boxes('led', [(x - .75, -.52, z, .34, .05, .1, col, .9 * g if on else 0)] + [(x + .1 + j * .24, -.52, z, .12, .05, .1, c['accent_dim'] if on else c['raise'], .3 * g if on else 0) for j in range(4)], bevel=.012)
        k.boxes('lid', [(x, .35, 1.9, 2.1, 1.7, .1, col if on else c['figure'], .35 * g if on else 0)], bevel=.03)
        k.boxes('req', [(x, -1.65, .1, .5, .5, .2, col, .6 * g if on else 0)], bevel=.05)
        trail(k, [(x, -1.3), (x, -.65)], col, .8 * g if on else 0)
    for x in (-1.55, 1.55):
        k.boxes('wall', [(x, -.1, .55, .07, 4.1, 1.1, c['raise']), (x, -.1, 1.12, .09, 4.1, .05, c['ink'], .5 * g)], bevel=.015)


def kanban(k):
    c, g = k.c, k.t['glow']
    floor(k, 9.4, 4.6)
    cols = ((-3.05, (1.05, -.1, -1.25)), (0, (1.05, -1.25)), (3.05, (1.05, -.1)))
    tones = (c['raise'], c['amber'], c['accent'])
    for i, (x, ys) in enumerate(cols):
        k.boxes('col', [(x, 0, .03, 2.8, 4.2, .08, c['body2']), (x - .55, 1.83, .1, 1.3, .14, .07, tones[i], .5 * g if i else 0)], bevel=.03)
        for y in ys:
            k.boxes('card', [(x, y, .17, 2.45, .95, .18, c['body']), (x - .2, y + .18, .28, 1.6, .12, .05, c['ink']), (x - .65, y - .18, .28, .7, .12, .05, tones[i], .5 * g if i else 0)], bevel=.035, segs=3)
    lift = k.boxes('lift', [(0, 0, 0, 2.45, .95, .18, c['body']), (-.2, .18, .11, 1.6, .12, .05, c['ink']), (-.65, -.18, .11, .7, .12, .05, c['accent'], .8 * g),
                            (0, -.49, 0, 2.45, .04, .2, c['accent'], .9 * g), (0, .49, 0, 2.45, .04, .2, c['accent'], .9 * g), (-1.24, 0, 0, .04, 1.0, .2, c['accent'], .9 * g), (1.24, 0, 0, .04, 1.0, .2, c['accent'], .9 * g)], bevel=.02)
    lift.location, lift.rotation_euler = (-.75, -.25, .95), (math.radians(6), math.radians(-7), math.radians(9))


def validation(k):
    """Rows of records passing a gate; the bad cells light up."""
    c, g, rnd = k.c, k.t['glow'], random.Random(5)
    floor(k, 9.4, 4.6)
    items = []
    for i in range(15):
        for j in range(7):
            x, y = -4.2 + i * .6, -1.8 + j * .6
            if abs(x - .6) < .35:
                continue
            seen, bad = x > .6, rnd.random() < .09
            col, h, e = (c['figure'] if (i + j) % 3 else c['raise']), .16, 0
            if seen:
                col, h, e = (c['coral'], .5, .45 * g) if bad or (i, j) in ((10, 2), (12, 5)) else (mix(c['accent_dim'], c['accent'], .3 + .6 * rnd.random()), .2, .1 * g)
            items.append((x, y, h / 2, .5, .5, h, col, e))
    k.boxes('records', items, bevel=.04, segs=3)
    k.boxes('gate', [(.6, -2.2, .75, .16, .2, 1.5, c['figure']), (.6, 2.2, .75, .16, .2, 1.5, c['figure']), (.6, 0, 1.5, .16, 4.6, .16, c['figure']), (.6, 0, 1.39, .06, 4.2, .05, c['accent'], 1.6 * g)], bevel=.03)


def password(k):
    """Keycaps, a padlock and a strength meter."""
    c, g, rnd = k.c, k.t['glow'], random.Random(8)
    floor(k, 9.4, 4.6)
    keys = []
    for i in range(8):
        for j in range(3):
            x, y, lit = -3.95 + i * .82, 1.15 - j * .85, rnd.random() < .34
            col = (c['accent'], c['blue'], c['amber'])[(i + j) % 3] if lit else c['figure']
            keys += [(x, y, .14, .7, .7, .3, c['raise']), (x, y, .34, .54, .54, .16, col, .35 * g if lit else 0)]
    k.boxes('keys', keys, bevel=.05, segs=3)
    k.boxes('meter', [(-3.83 + i * 1.22, -1.75, .1, 1.05, .22, .14, c['accent'] if i < 4 else c['raise'], .6 * g if i < 4 else 0) for i in range(5)], bevel=.04, segs=3)
    x, y = 3.45, -.1
    k.slab('lock', (x, y, .82), 1.55, 1.25, .7, .2, c['accent'], .12 * g, bevel=.06, segs=4)
    k.tube('shackle', [(x + .48 * math.cos(a), y, 1.75 + .48 * math.sin(a)) for a in (math.pi * t / 16 for t in range(17))], .11, c['figure'])
    k.tube('leg', [(x - .48, y, 1.4), (x - .48, y, 1.76)], .11, c['figure'])
    k.tube('leg', [(x + .48, y, 1.4), (x + .48, y, 1.76)], .11, c['figure'])
    k.cyl('hole', (x, y - .36, .9), .15, .06, c['body'], axis='y', bevel=.01)
    k.boxes('slot', [(x, y - .36, .72, .11, .06, .3, c['body'])], bevel=.01)


SCENES = {
    'enset': enset, 'mot-tracker': tracker, 'edge-anomaly-inspector': parts, 'hope-lounge': qr,
    'evaluation-dashboard': dashboard, 'internship-hub': hub, 'saasforge': tenants, 'taskflow': kanban,
    'data-validation-toolkit': validation, 'password-generator': password,
}

if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--theme', choices=('night', 'day'), default='night')
    p.add_argument('--out', default='out/work')
    p.add_argument('--only', nargs='*', choices=sorted(SCENES))
    p.add_argument('--size', type=int, default=1200)
    p.add_argument('--samples', type=int, default=48)
    a = p.parse_args()
    os.makedirs(a.out, exist_ok=True)
    for name in a.only or SCENES:
        kit = Kit(a.theme, (a.size, round(a.size * ASPECT)), VIEW, 30.0, 38.0, a.samples, key=1.55 if a.theme == 'night' else 0.72, rim=0.3, look_z=0.3)
        SCENES[name](kit)
        kit.root.rotation_euler[2] = math.radians(-14)
        kit.render(os.path.abspath(f'{a.out}/{name}-{a.theme}.png'))
