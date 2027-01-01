"""Small modelling tools used by the two Blender scenes. Units are metres, Z is up."""
import bpy
import math
import os
import json
from contextlib import contextmanager
from math import cos, sin, pi, tau
from mathutils import Vector, Matrix, Euler

ROOT = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(ROOT, "..", "lounge.json"), encoding="utf-8") as file:
    lounge_layout = json.load(file)
OUTPUT = os.path.join(ROOT, "out")
os.makedirs(OUTPUT, exist_ok=True)
Z = Vector((0, 0, 1))
X = Vector((1, 0, 0))


def start():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0
    scene = bpy.context.scene
    scene.unit_settings.system = 'METRIC'
    scene.render.fps = 30
    scene.world = bpy.data.worlds.new("Dusk")
    scene.world.color = (.09, .12, .17)
    scene.view_settings.view_transform = 'Standard'
    return scene


def linear(hexcolor):
    def convert(c):
        return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return tuple(convert(int(hexcolor[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)


def material(name, color, rough=.68, metal=0, glow=0, alpha=1):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    shader = m.node_tree.nodes.get('Principled BSDF')
    rgba = linear(color)
    shader.inputs['Base Color'].default_value = rgba
    shader.inputs['Roughness'].default_value = rough
    shader.inputs['Metallic'].default_value = metal
    shader.inputs['Alpha'].default_value = alpha
    if glow:
        shader.inputs['Emission Color'].default_value = rgba
        shader.inputs['Emission Strength'].default_value = glow
    if alpha < 1:
        m.surface_render_method = 'BLENDED'
    m.use_backface_culling = True
    m.diffuse_color = rgba[:3] + (alpha,)
    m.roughness, m.metallic = rough, metal
    return m


def empty(name, loc=(0, 0, 0), parent=None):
    item = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(item)
    item.empty_display_type = 'PLAIN_AXES'
    item.empty_display_size = .08
    item.location = loc
    item.parent = parent
    return item


def rc(x, y, z, a, b, radius, count=3):
    """Rounded rectangle, counterclockwise, a and b are half sizes."""
    r = min(a, b, radius)
    if r <= 0:
        return [(x+u*a, y+v*b, z) for u, v in [(1, 1), (-1, 1), (-1, -1), (1, -1)]]
    return [(x + u * (a-r) + r*cos(t), y + v * (b-r) + r*sin(t), z)
            for k, (u, v) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)])
            for t in [(k + j/count)*pi/2 for j in range(count+1)]]


def circle(x, y, z, rx, ry, n, power=1, twist=0):
    def signed(a):
        return math.copysign(abs(a)**power, a)
    return [(x+rx*signed(cos(a)), y+ry*signed(sin(a)), z)
            for a in (twist+tau*k/n for k in range(n))]


class Mesh:
    """Collect parts directly in one editable Blender mesh per assembly."""
    def __init__(self):
        self.vertices, self.faces, self.ids, self.shading = [], [], [], []
        self.materials = {}
        self.transform = Matrix.Identity(4)

    @contextmanager
    def at(self, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1)):
        old = self.transform
        self.transform = old @ Matrix.LocRotScale(Vector(loc), Euler(rot), Vector(scale))
        try:
            yield
        finally:
            self.transform = old

    def verts(self, points):
        first = len(self.vertices)
        self.vertices.extend(tuple(self.transform @ Vector(p)) for p in points)
        return list(range(first, len(self.vertices)))

    def face(self, indices, mat, smooth=False):
        self.faces.append(indices)
        self.ids.append(self.materials.setdefault(mat, len(self.materials)))
        self.shading.append(smooth)

    def panel(self, points, mat, double=False):
        self.face(self.verts(points), mat)
        if double:
            self.face(self.verts(points[::-1]), mat)

    def loft(self, loops, mat, smooth=True, caps=True):
        last = None
        for k, loop in enumerate(loops):
            new = self.verts(loop)
            if last:
                assert len(new) == len(last)
                for j in range(len(new)):
                    self.face((last[j-1], last[j], new[j], new[j-1]), mat, smooth)
            elif caps:
                self.face(new[::-1], mat)
            last = new
        if caps:
            self.face(last, mat)

    def box(self, center, size, mat, bevel=0, r=0, seg=2):
        x, y, z = center
        a, b, h = [s*.5 for s in size]
        f = min(a*.85, b*.85, h*.85, bevel)
        soft = mat in {"Tuft", "Upholstery", "Velvet", "Faience", "Porcelain"}
        r = min(max(f, r), a*.999, b*.999)
        if soft:
            seg = max(6, seg)
        elif r > .015:
            seg = max(4, seg)
        profile = [(0, -h), (0, h)]
        if f:
            # Tangent rings along a quarter circle. Retain the large flat
            # faces and give cushion silhouettes more samples than trim.
            count = 5 if soft else 3 if f >= .014 else 2
            lower = [(f*.994*(1-sin(t)), -h+f*(1-cos(t)))
                     for t in (j*pi/(2*count) for j in range(count+1))]
            profile = lower + [(d,-z) for d,z in lower[::-1]]
        self.loft([rc(x, y, z+dz, a-i, b-i, r-i, seg) for i, dz in profile], mat, smooth=r>0)

    def body(self, profile, mat, n=16, power=1, smooth=True, twist=0, caps=True):
        # z, x radius, y radius, optional y and x offset, optional exponent
        self.loft([circle(row[4] if len(row)>4 else 0, row[3] if len(row)>3 else 0,
                          row[0], row[1], row[2], n, row[5] if len(row)>5 else power, twist)
                   for row in profile], mat, smooth, caps)

    def lathe(self, x, y, profile, mat, n=20, smooth=True, caps=True):
        self.loft([circle(x, y, z, r, r, n) for z, r in profile], mat, smooth, caps)

    def orb(self, center, size, mat, n=12, m=8, smooth=True, power=1):
        x, y, z = center
        a, b, h = size
        self.loft([circle(x, y, z+h*sin(t), a*cos(t), b*cos(t), n, power)
                   for t in (pi*(k/m-.5)*.995 for k in range(m+1))], mat, smooth)

    def pipe(self, p, q, radius, mat, n=10, r2=None, smooth=True):
        p, q = Vector(p), Vector(q)
        d = (q-p).normalized()
        a = d.cross(Z if abs(d.z)<.95 else X).normalized()
        b = d.cross(a)
        self.loft([[c+r*(a*cos(tau*k/n)+b*sin(tau*k/n)) for k in range(n)]
                   for c, r in [(p, radius), (q, radius if r2 is None else r2)]], mat, smooth)

    def path(self, points, radius, mat, n=8, closed=False):
        pts = [Vector(p) for p in points]
        loops, first = [], None
        for i, p in enumerate(pts):
            prev = pts[i-1] if i or closed else p
            after = pts[(i+1) % len(pts)] if closed or i<len(pts)-1 else p
            d = (after-prev).normalized()
            if first is None:
                first = d.cross(Z if abs(d.z)<.95 else X).normalized()
            b = d.cross(first).normalized()
            first = b.cross(d)
            r = radius[i] if isinstance(radius, (list, tuple)) else radius
            loops.append([p+r*(first*cos(tau*k/n)+b*sin(tau*k/n)) for k in range(n)])
        if closed:
            loops.append(loops[0])
        self.loft(loops, mat, True, not closed)

    def torus(self, center, radius, thickness, mat, n=32, m=6, ratio=1):
        x, y, z = center
        self.path(circle(x, y, z, radius, radius*ratio, n), thickness, mat, m, True)

    def text(self, body, pos, size, mat, depth=.004, rotation=(pi/2, 0, 0), width=1):
        """Freeze Blender's own type into the same mesh as the rest of the sign."""
        curve = bpy.data.curves.new('Sign', type='FONT')
        curve.body = body
        curve.size, curve.extrude = size, depth
        curve.align_x = curve.align_y = 'CENTER'
        curve.resolution_u = 5
        obj = bpy.data.objects.new('Lettering', curve)
        bpy.context.collection.objects.link(obj)
        dg = bpy.context.evaluated_depsgraph_get()
        me = obj.evaluated_get(dg).to_mesh()
        with self.at(pos, rotation, (width, 1, 1)):
            ids = self.verts(v.co for v in me.vertices)
            for p in me.polygons:
                self.face([ids[j] for j in p.vertices], mat)
        obj.evaluated_get(dg).to_mesh_clear()
        bpy.data.objects.remove(obj, do_unlink=True)
        bpy.data.curves.remove(curve)

    def finish(self, name, parent=None, loc=(0, 0, 0)):
        data = bpy.data.meshes.new(name)
        data.from_pydata(self.vertices, [], self.faces)
        for mat in self.materials:
            data.materials.append(bpy.data.materials[mat])
        data.polygons.foreach_set('material_index', self.ids)
        data.polygons.foreach_set('use_smooth', self.shading)
        data.update()
        if any('metres' in mat for mat in data.materials):
            # Box projection in metres keeps the scale uniform over large
            # assembled meshes, including the sides of upholstered panels.
            layer = data.uv_layers.new(name="ClubUV")
            for polygon in data.polygons:
                scale = data.materials[polygon.material_index].get('metres')
                if not scale:
                    continue
                normal = polygon.normal
                axis = max(range(3),key=lambda k:abs(normal[k]))
                u,v = ((1,2),(0,2),(0,1))[axis]
                sign = (1 if normal[axis]>0 else -1)*(-1 if axis==1 else 1)
                for j in polygon.loop_indices:
                    point = data.vertices[data.loops[j].vertex_index].co
                    layer.data[j].uv = (point[u]*sign/scale, point[v]/scale)
        obj = bpy.data.objects.new(name, data)
        bpy.context.collection.objects.link(obj)
        obj.parent = parent
        obj.location = loc
        return obj


def export(name, animated=False):
    bpy.context.scene.frame_set(0)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, name+'.blend'), compress=True)
    # Keep packed PBR maps editable in Blender. On the web one set of maps
    # is shared between differently tinted materials and all table copies.
    for mat in bpy.data.materials:
        if 'metres' in mat:
            tree=mat.node_tree
            for link in list(tree.links):
                if link.to_node.type=='BSDF_PRINCIPLED':
                    tree.links.remove(link)
    bpy.ops.export_scene.gltf(
        filepath=os.path.join(OUTPUT, name+'.glb'), export_format='GLB', export_extras=True,
        export_animations=animated, export_animation_mode='ACTIONS',
        export_force_sampling=True, export_optimize_animation_size=True,
        export_anim_single_armature=True, export_frame_range=False, export_anim_slide_to_zero=True,
        export_yup=True, export_materials='EXPORT', export_cameras=False, export_lights=False,
        export_texcoords=True, export_normals=True, export_apply=False,
        export_vertex_color='ACTIVE', export_active_vertex_color_when_no_material=True
    )
