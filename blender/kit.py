"""Shared Blender building blocks for the site's 3D artwork.

Everything is procedural: palettes mirror the Day / Night tokens in app/globals.css, and each
scene is made of bevelled boxes, slabs, frames and lines. See blender/README.md for how to render.
"""
import math

import bpy
from mathutils import Matrix, Vector

THEMES = {
    'night': {
        'body': '#1b2128', 'body2': '#2a323b', 'raise': '#39434e', 'figure': '#7d8b98', 'ink': '#c9d3db', 'accent': '#3dd6b0',
        'accent_dim': '#17564a', 'coral': '#ff8f73', 'amber': '#f2b950', 'blue': '#6cb6ff',
        'glow': 1.0, 'world': ('#8fa3b5', 0.32), 'key': 620, 'fill': 160, 'rim': ('#3dd6b0', 1300),
    },
    'day': {
        'body': '#ffffff', 'body2': '#e3ebee', 'raise': '#c9d4da', 'figure': '#a3b3bd', 'ink': '#2c363f', 'accent': '#078f6c',
        'accent_dim': '#63bfa5', 'coral': '#e0421c', 'amber': '#dd9410', 'blue': '#2f74dc',
        'glow': 0.0, 'world': ('#f4fbff', 0.78), 'key': 560, 'fill': 150, 'rim': ('#c9fff0', 420),
    },
}


def lin(hex_, a=1.0):
    """sRGB hex to the linear RGBA Blender works in."""
    c = [int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (a,)


def mix(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


class Kit:
    def __init__(self, theme, size, view, dist=26.0, elev=0.0, samples=64, key=1.0, rim=1.0, look_z=0.0):
        """`view` is the width in scene units that fills the image at the origin's depth; `key` and
        `rim` scale the theme's lights, `look_z` raises the point the camera looks at."""
        bpy.ops.wm.read_factory_settings(use_empty=True)
        self.t = THEMES[theme]
        self.c = {k: lin(v) for k, v in self.t.items() if isinstance(v, str)}
        self.scene = bpy.context.scene
        self.root = bpy.data.objects.new('root', None)
        self.scene.collection.objects.link(self.root)
        self._render(size, samples)
        self._camera(size, view, dist, elev, look_z)
        self._lights(key, rim)
        self.solid = self._material('solid')

    # ---------- Set-up ----------
    def _render(self, size, samples):
        r = self.scene.render
        r.engine = 'CYCLES'
        r.resolution_x, r.resolution_y = size
        r.film_transparent = True
        r.image_settings.file_format = 'PNG'
        r.image_settings.color_mode = 'RGBA'
        r.use_persistent_data = True
        cy = self.scene.cycles
        cy.device = 'CPU'
        cy.samples = samples
        cy.use_adaptive_sampling = True
        cy.adaptive_threshold = 0.03
        cy.use_denoising = True
        cy.denoiser = 'OPENIMAGEDENOISE'
        cy.max_bounces = 4
        cy.caustics_reflective = cy.caustics_refractive = False
        # Standard keeps the brand colours as they are in CSS; the lights stay below clipping.
        self.scene.view_settings.view_transform = 'Standard'

    def _camera(self, size, view, dist, elev, look_z):
        cam = bpy.data.cameras.new('cam')
        cam.sensor_fit = 'HORIZONTAL'
        cam.angle = 2 * math.atan(view / 2 / dist)
        ob = bpy.data.objects.new('cam', cam)
        e = math.radians(elev)
        ob.location = (0, -dist * math.cos(e), dist * math.sin(e) + look_z)
        ob.rotation_euler = (math.pi / 2 - e, 0, 0)
        self.scene.collection.objects.link(ob)
        self.scene.camera = ob

    def _area(self, name, loc, size, power, color=(1, 1, 1)):
        d = bpy.data.lights.new(name, 'AREA')
        d.shape, d.size, d.energy, d.color = 'DISK', size, power, color[:3]
        o = bpy.data.objects.new(name, d)
        o.location = loc
        o.rotation_euler = (-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        o.visible_camera = False
        self.scene.collection.objects.link(o)

    def _lights(self, key, rim):
        col, power = self.t['world']
        w = bpy.data.worlds.new('w')
        w.use_nodes = True
        bg = w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
        bg.inputs[0].default_value, bg.inputs[1].default_value = lin(col), power
        self.scene.world = w
        self._area('key', (-6, -9, 9), 6, self.t['key'] * key)
        self._area('fill', (8, -10, 1), 9, self.t['fill'])
        self._area('rim', (7, 8, 6), 5, self.t['rim'][1] * rim, lin(self.t['rim'][0]))

    def _material(self, name, rough=0.42):
        """One material for everything: colour and glow come from per-face mesh attributes."""
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        n, l = m.node_tree.nodes, m.node_tree.links
        p = n.get('Principled BSDF') or n.new('ShaderNodeBsdfPrincipled')
        col, emi = n.new('ShaderNodeAttribute'), n.new('ShaderNodeAttribute')
        col.attribute_name, emi.attribute_name = 'col', 'emi'
        l.new(col.outputs['Color'], p.inputs['Base Color'])
        l.new(col.outputs['Color'], p.inputs['Emission Color'])
        l.new(emi.outputs['Fac'], p.inputs['Emission Strength'])
        p.inputs['Roughness'].default_value = rough
        return m

    # ---------- Shapes ----------
    def mesh(self, name, verts, faces, cols, emis=None, mat=None, bevel=0.0, segs=2, smooth=False, parent=None):
        me = bpy.data.meshes.new(name)
        me.from_pydata(verts, [], faces)
        me.update()
        a = me.attributes.new('col', 'FLOAT_COLOR', 'CORNER')
        b = me.attributes.new('emi', 'FLOAT', 'CORNER')
        for i, poly in enumerate(me.polygons):
            c = cols[i] if isinstance(cols, list) else cols
            e = emis[i] if isinstance(emis, list) else (emis or 0.0)
            for li in poly.loop_indices:
                a.data[li].color = c
                b.data[li].value = e
            poly.use_smooth = smooth
        me.materials.append(mat or self.solid)
        ob = bpy.data.objects.new(name, me)
        ob.parent = parent or self.root
        if bevel:
            mod = ob.modifiers.new('bevel', 'BEVEL')
            mod.width, mod.segments, mod.limit_method, mod.angle_limit = bevel, segs, 'ANGLE', math.radians(50)
        self.scene.collection.objects.link(ob)
        return ob

    def boxes(self, name, items, bevel=0.015, **kw):
        """items: (x, y, z, sx, sy, sz, colour[, glow]) with centres and full sizes."""
        V, F, C, E = [], [], [], []
        for it in items:
            x, y, z, sx, sy, sz, c = it[:7]
            e = (it[7] if len(it) > 7 else 0.0)
            i = len(V)
            V += [(x + dx * sx / 2, y + dy * sy / 2, z + dz * sz / 2) for dx, dy, dz in
                  ((-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1), (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1))]
            F += [tuple(i + k for k in f) for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))]
            C += [c] * 6
            E += [e] * 6
        return self.mesh(name, V, F, C, E, bevel=bevel, **kw)

    @staticmethod
    def outline(w, h, r, n=8):
        r = min(r, w / 2 - 1e-4, h / 2 - 1e-4)
        pts = []
        for cx, cz, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
            for k in range(n + 1):
                a = math.radians(a0 + 90 * k / n)
                pts.append((cx + r * math.cos(a), cz + r * math.sin(a)))
        return pts

    def slab(self, name, at, w, h, d, r, col, emi=0.0, bevel=0.02, **kw):
        """Rounded rectangle facing the camera (its thickness runs along y)."""
        x, y, z = at
        o = self.outline(w, h, r)
        n = len(o)
        V = [(x + a, y - d / 2, z + b) for a, b in o] + [(x + a, y + d / 2, z + b) for a, b in o]
        F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
        return self.mesh(name, V, F, col, emi, bevel=bevel, **kw)

    def frame(self, name, at, w, h, d, r, border, col, emi=0.0, bevel=0.02, **kw):
        """A slab with a rounded window in it."""
        x, y, z = at
        o, i_ = self.outline(w, h, r), self.outline(w - 2 * border, h - 2 * border, max(r - border, 0.02))
        n = len(o)
        V = [(x + a, y + s * d / 2, z + b) for s in (-1, 1) for ring in (o, i_) for a, b in ring]
        F = []
        for k in range(n):
            j = (k + 1) % n
            F += [(k, j, n + j, n + k), (2 * n + k, 3 * n + k, 3 * n + j, 2 * n + j), (k, 2 * n + k, 2 * n + j, j), (n + k, n + j, 3 * n + j, 3 * n + k)]
        return self.mesh(name, V, F, col, emi, bevel=bevel, **kw)

    def cyl(self, name, at, r, d, col, emi=0.0, axis='y', n=48, bevel=0.02, r2=None, **kw):
        x, y, z = at
        r2 = r if r2 is None else r2
        V = []
        for s, rr in ((-1, r), (1, r2)):
            for k in range(n):
                a = 2 * math.pi * k / n
                u, v = rr * math.cos(a), rr * math.sin(a)
                V.append({'y': (x + u, y + s * d / 2, z + v), 'z': (x + u, y + v, z + s * d / 2), 'x': (x + s * d / 2, y + u, z + v)}[axis])
        F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(k, k + n, (k + 1) % n + n, (k + 1) % n) for k in range(n)]
        if axis == 'z':
            F = [tuple(reversed(f)) for f in F]
        ob = self.mesh(name, V, F, col, emi, bevel=bevel, smooth=True, **kw)
        ob.data.set_sharp_from_angle(angle=math.radians(40))
        return ob

    def ball(self, name, at, r, col, emi=0.0, **kw):
        import bmesh
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=4, radius=r, matrix=Matrix.Translation(at))
        bm.verts.index_update()
        V, F = [tuple(v.co) for v in bm.verts], [tuple(v.index for v in f.verts) for f in bm.faces]
        bm.free()
        return self.mesh(name, V, F, col, emi, smooth=True, **kw)

    def tube(self, name, pts, r, col, emi=0.0, smooth_path=False, **kw):
        """A round line through `pts`."""
        cu = bpy.data.curves.new(name, 'CURVE')
        cu.dimensions, cu.bevel_depth, cu.bevel_resolution, cu.use_fill_caps = '3D', r, 3, True
        sp = cu.splines.new('BEZIER' if smooth_path else 'POLY')
        if smooth_path:
            sp.bezier_points.add(len(pts) - 1)
            for bp, p in zip(sp.bezier_points, pts):
                bp.co, bp.handle_left_type, bp.handle_right_type = p, 'AUTO', 'AUTO'
        else:
            sp.points.add(len(pts) - 1)
            for q, p in zip(sp.points, pts):
                q.co = (*p, 1)
        tmp = bpy.data.objects.new(name, cu)
        me = bpy.data.meshes.new_from_object(tmp)
        V, F = [tuple(v.co) for v in me.vertices], [tuple(p.vertices) for p in me.polygons]
        bpy.data.objects.remove(tmp)
        return self.mesh(name, V, F, col, emi, smooth=True, **kw)

    def brackets(self, name, at, w, h, arm, thick, col, emi=0.0, depth=None):
        """Viewfinder corners, the site's detection-box motif."""
        x, y, z = at
        d = depth or thick
        items = []
        for sx in (-1, 1):
            for sz in (-1, 1):
                cx, cz = x + sx * w / 2, z + sz * h / 2
                items.append((cx - sx * (arm - thick) / 2, y, cz, arm, d, thick, col, emi))
                items.append((cx, y, cz - sz * (arm + thick) / 2, thick, d, arm - thick, col, emi))
        return self.boxes(name, items, bevel=thick * 0.18)

    def render(self, path):
        self.scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
