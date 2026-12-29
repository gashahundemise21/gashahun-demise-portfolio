# 3D artwork

Every render on the site is built from code here, so there are no `.blend` files to keep in sync.
Colours repeat the Day / Night tokens in `app/globals.css`.

- `kit.py`: palettes, lights, camera and the shared shapes.
- `hero.py`: the hero sculpture, a turntable of 21 frames per theme. Its camera numbers are repeated in `lib/stage.ts`, which is how the portrait stays attached to the input pane.
- `work.py`: one scene per project. The scene name is the project's `slug`; a new project needs a new scene.
- `to_webp.py`: converts the PNG renders for the site.

Blender runs as a Python package, so no desktop install is needed (Python 3.13):

    python -m venv .venv && .venv/bin/pip install bpy==5.2.6 pillow
    .venv/bin/python blender/hero.py --theme night --out out/hero
    .venv/bin/python blender/hero.py --theme day --out out/hero
    .venv/bin/python blender/work.py --theme night --out out/work
    .venv/bin/python blender/work.py --theme day --out out/work
    .venv/bin/python blender/to_webp.py out public/art

A full render takes about 30 minutes on a 4-core CPU. For a quick look, add `--size 500 --samples 10`, and `--frames 10` (hero) or `--only mot-tracker` (projects).

The social card uses `assets/og-hero.png`: the middle night frame with the portrait on its pane. Rebuild it when either changes:

    .venv/bin/python blender/og_card.py out/hero/night-10.png public/portrait.jpg
