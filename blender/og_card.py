"""Build assets/og-hero.png: the middle night frame, with the portrait on the input pane.

    python blender/og_card.py out/hero/night-10.png public/portrait.jpg
"""
import math
import os
import sys

import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hero import DIST, ELEV, PANE, VIEW, YAW  # noqa: E402

BORDER, RADIUS, LIFT = 0.09, 0.22, 0.62  # as in .stage-photo (app/globals.css) and HeroStage.tsx


def project(x, y, z, w, h, yaw):
    """Scene point to pixel, matching the Blender camera."""
    e, a = math.radians(ELEV), math.radians(yaw)
    x, y = x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a)
    k = DIST / (DIST + y * math.cos(e) - z * math.sin(e)) * w / VIEW
    return w / 2 + x * k, h / 2 - (y * math.sin(e) + z * math.cos(e)) * k


def main(frame, portrait, out='assets/og-hero.png'):
    base = Image.open(frame).convert('RGBA')
    unit = 200  # pixels per scene unit while the framed photo is still flat
    w, h, b = round(PANE['w'] * unit), round(PANE['h'] * unit), round(BORDER * unit)
    card = Image.new('RGBA', (w, h), '#1b2026')
    card.paste(Image.open(portrait).convert('RGB').resize((w - 2 * b, h - 2 * b), Image.LANCZOS), (b, b))
    mask = Image.new('L', (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), RADIUS * unit, fill=255)
    card.putalpha(mask)

    x0, y0, z0 = PANE['at']
    dst = [project(x0 + sx * PANE['w'] / 2, y0 - LIFT, z0 + sz * PANE['h'] / 2, *base.size, sum(YAW) / 2)
           for sx, sz in ((-1, 1), (1, 1), (1, -1), (-1, -1))]
    src = [(0, 0), (w, 0), (w, h), (0, h)]
    rows, rhs = [], []
    for (u, v), (x, y) in zip(src, dst):
        rows += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        rhs += [u, v]
    coeffs = np.linalg.solve(np.array(rows), np.array(rhs))
    base.alpha_composite(card.transform(base.size, Image.PERSPECTIVE, coeffs, Image.BICUBIC))
    base.resize((590, 472), Image.LANCZOS).save(out, optimize=True)


if __name__ == '__main__':
    main(*sys.argv[1:])
