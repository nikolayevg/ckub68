"""Rigid skin binding and action editing common to player and ambient rigs."""
from geometry import bpy, Matrix, Euler, Vector, pi


class Rig:
    def __init__(self, name, joints):
        skeleton = bpy.data.armatures.new(name)
        rig = self.object = bpy.data.objects.new(name, skeleton)
        bpy.context.collection.objects.link(rig)
        bpy.context.view_layer.objects.active = rig
        rig.select_set(True)
        bpy.ops.object.mode_set(mode='EDIT')
        self.pivots = {}
        for bone, parent, x, y, z in joints:
            item = skeleton.edit_bones.new(bone)
            self.pivots[bone] = Vector((x,y,z))
            item.head = self.pivots[bone]
            # Uniform rest frames. Local +Y is up, local +Z is forward.
            item.tail = item.head + Vector((0,0,.065))
            if parent:
                item.parent = skeleton.edit_bones[parent]
        bpy.ops.object.mode_set(mode='OBJECT')
        rig.animation_data_create()
        self.active = None

    def part(self, mesh, name, bone, slot='', index=0, absolute=False, visible=True, blend=None):
        obj = mesh.finish(name, self.object)
        if not absolute:
            obj.data.transform(Matrix.Translation(self.pivots[bone]))
        main = obj.vertex_groups.new(name=bone)
        if blend:
            # Blend the wrist over the rings from under the leather band
            # to the heel of the palm. The fingers stay rigid on the hand.
            parent = obj.vertex_groups.new(name=blend)
            for v in obj.data.vertices:
                z = v.co.z - self.pivots[bone].z
                if name=="GlassHand":
                    # A curled thumb crosses the wrist plane. Keep its tip
                    # rigidly in the grip even with a strongly flexed wrist.
                    z -= max(0,self.pivots[bone].x-v.co.x-.036)*1.6
                t = min(1,max(0,(z+.046)/.065))
                w = t*t*(3-2*t)
                if w>0:
                    parent.add([v.index],w,'REPLACE')
                if w<1:
                    main.add([v.index],1-w,'REPLACE')
            obj['flex'] = True
        else:
            main.add(range(len(obj.data.vertices)), 1.0, 'REPLACE')
        skin = obj.modifiers.new(name="Skin", type='ARMATURE')
        skin.object = self.object
        obj['joint'] = bone
        if slot:
            obj['slot'], obj['variant'] = slot, index
        if not visible or index:
            obj.hide_set(True)
            obj.hide_render = True
        return obj

    def action(self, name):
        action = bpy.data.actions.new(name)
        action.use_fake_user = True
        self.object.animation_data.action = self.active = action
        for p in self.object.pose.bones:
            p.matrix_basis = Matrix.Identity(4)
            p.rotation_mode = 'QUATERNION'
        return action

    def key(self, frame, rotations=None, locations=None, scales=None):
        for p in self.object.pose.bones:
            if rotations and p.name in rotations:
                v = rotations[p.name]
                p.rotation_quaternion = (Euler(tuple(a*pi/180 for a in v),'XYZ').to_quaternion()
                                         if isinstance(v,tuple) else v)
                p.keyframe_insert(data_path='rotation_quaternion', frame=frame, group=p.name)
            if locations and p.name in locations:
                p.location = locations[p.name]
                p.keyframe_insert(data_path='location', frame=frame, group=p.name)
            if scales and p.name in scales:
                p.scale = scales[p.name]
                p.keyframe_insert(data_path='scale', frame=frame, group=p.name)

    def use(self, name):
        self.object.animation_data.action = bpy.data.actions[name]
        bpy.context.scene.frame_start = 0
        bpy.context.scene.frame_end = int(bpy.data.actions[name].frame_range[1])
        bpy.context.scene.frame_set(0)
