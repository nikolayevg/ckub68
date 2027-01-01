"""Blender build-time checks for interchangeable heads, hair and grips."""
from mathutils.bvhtree import BVHTree
from geometry import Vector
from hair import N


def check_grips(rig):
    # The chalk shares a mesh with the hand. Only test the skin, which
    # should be one closed surface with no cuts or overlapping fingers.
    for name in ('GlassHand','ChalkHand'):
        mesh = next(obj.data for obj in rig.object.children if obj.name==name)
        faces = [tuple(f.vertices) for f in mesh.polygons
                 if mesh.materials[f.material_index].name=='Skin']
        edges = {(f[i-1],v) for f in faces for i,v in enumerate(f)}
        vertices = {a for a,b in edges}
        if (len(edges)!=sum(map(len,faces)) or any((b,a) not in edges for a,b in edges)
                or len(vertices)-len(edges)//2+len(faces)!=2):
            raise ValueError(f"{name} has a seam or a detached finger")
        tree = BVHTree.FromPolygons([v.co for v in mesh.vertices],faces)
        for i,j in tree.overlap(tree):
            if i<j and set(faces[i]).isdisjoint(faces[j]):
                raise ValueError(f"{name} skin intersects at faces {i} and {j}")


class Part:
    def __init__(self,obj):
        mesh = obj.data
        mesh.calc_loop_triangles()
        self.name = obj.name
        self.points = [tuple(v.co) for v in mesh.vertices]
        self.triangles = [tuple(t.vertices) for t in mesh.loop_triangles]
        self.tree = BVHTree.FromPolygons(self.points,self.triangles,all_triangles=True)
        self.strands = [p.vertices[0] for p in mesh.polygons
                        if mesh.materials[p.material_index].name in ('Strands','Coils')]

    def loose(self):
        # A curl can grow from the scalp, or from another lock. Verify
        # connectivity across both shared edges and geometric intersections.
        parent = list(range(len(self.points)))
        def find(i):
            while i!=parent[i]:
                parent[i] = parent[parent[i]]
                i = parent[i]
            return i
        def merge(i,j):
            i,j = find(i),find(j)
            parent[max(i,j)] = min(i,j)
        for i,j,k in self.triangles:
            merge(i,j)
            merge(i,k)
        for i,j in self.tree.overlap(self.tree):
            if i<j:
                merge(self.triangles[i][0],self.triangles[j][0])
        return {find(i) for i in self.strands}-{find(0)}

    def clashes(self,other):
        for i,j in self.tree.overlap(other.tree):
            this = [self.points[k] for k in self.triangles[i]]
            # The portrait and scalp have a ring of deliberately shared edges.
            if not any(other.points[k] in this for k in other.triangles[j]):
                yield sum((Vector(v) for v in this),Vector())/3


def check_heads(rig):
    def group(slot):
        return [Part(obj) for obj in rig.object.children if obj.get('slot')==slot]
    faces = group('face')
    glasses = group('glasses')
    styles = group('hair')
    errors = []
    for cut in styles:
        for index in sorted(cut.loose()):
            p = (Vector(cut.points[index])-rig.pivots['Head'])*1000
            errors.append(f"{cut.name} unanchored lock at {p[:]} mm")
        for obstacle in faces+glasses:
            if obstacle.name.startswith('Portrait') and not set(cut.points[:N]).issubset(obstacle.points):
                errors.append(f"Open seam at {cut.name} and {obstacle.name}")
            hits = list(cut.clashes(obstacle))
            if hits:
                p = (hits[0]-rig.pivots['Head'])*1000
                errors.append(f"{cut.name} intersects {obstacle.name} at {p[:]} mm ({len(hits)} triangles)")
    if errors:
        raise ValueError('\n'.join(errors))
    print(f"Hair fit: {len(styles)} styles, {len(faces)//2} faces with eyes, {len(glasses)} pairs of glasses, no overlaps")
