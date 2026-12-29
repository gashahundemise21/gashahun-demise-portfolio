"""Convert rendered PNGs to the WebP files the site serves.

    python blender/to_webp.py out public/art
"""
import os
import sys

from PIL import Image

src, dst = sys.argv[1:3]
for kind, width, quality in (('hero', 1000, 80), ('work', 1000, 82)):
    folder = os.path.join(src, kind)
    if not os.path.isdir(folder):
        continue
    os.makedirs(os.path.join(dst, kind), exist_ok=True)
    total = 0
    for name in sorted(os.listdir(folder)):
        if not name.endswith('.png'):
            continue
        im = Image.open(os.path.join(folder, name)).convert('RGBA')
        if im.width != width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        out = os.path.join(dst, kind, name[:-4] + '.webp')
        im.save(out, quality=quality, alpha_quality=90, method=6)
        total += os.path.getsize(out)
    print(f'{kind}: {total / 1024:.0f} KB')
