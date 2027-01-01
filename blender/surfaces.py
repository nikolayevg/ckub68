"""Shared Poly Haven surfaces. Each material can keep its own coloured dye."""
import os
from geometry import ROOT, bpy


def source(name, is_color):
    path = os.path.join(ROOT, "maps", name + ".jpg")
    image = bpy.data.images.load(path, check_existing=True)
    if not is_color:
        image.colorspace_settings.name = 'Non-Color'
    if not image.packed_file:
        image.pack()
    return image


def surface(keys, filename, metres, level, strength):
    for key in keys:
        mat = bpy.data.materials[key]
        mat['metres'] = metres
        mat['pbr'] = filename
        mat['level'] = level
        mat['strength'] = strength
        tree = mat.node_tree
        shader = tree.nodes.get('Principled BSDF')
        def node(kind, x, y):
            n = tree.nodes.new("ShaderNode"+kind)
            n.location = (x,y)
            return n
        def texture(suffix,y):
            tex=node('TexImage',-1110,y)
            tex.image=source(filename+'_'+suffix,suffix=='diff')
            return tex.outputs[0]
        normal=node('NormalMap',-516,-420)
        normal.inputs['Strength'].default_value=strength
        tree.links.new(texture('nor_gl',-420),normal.inputs['Color'])
        tree.links.new(normal.outputs[0],shader.inputs['Normal'])
        tree.links.new(texture('rough',-120),shader.inputs['Roughness'])
        gray=node('RGBToBW',-760,209)
        tree.links.new(texture('diff',210),gray.inputs[0])
        exposure=node('Math',-577,214)
        exposure.operation='DIVIDE'
        exposure.inputs[1].default_value=level
        tree.links.new(gray.outputs[0],exposure.inputs[0])
        dye=node('MixRGB',-365,264)
        dye.blend_type='MULTIPLY'
        dye.inputs[0].default_value=1
        dye.inputs[1].default_value=shader.inputs['Base Color'].default_value
        tree.links.new(exposure.outputs[0],dye.inputs[2])
        tree.links.new(dye.outputs[0],shader.inputs['Base Color'])


def install():
    surface(['Tuft','Upholstery'], 'brown_leather', .47, .046, .47)
    surface(['Rug','RugBorder'], 'quatrefoil_jacquard_fabric', 1.29, .068, .36)
    surface(['Tile'], 'marble_tiles_02', 2.24, .225, .55)
    surface(['Walnut','Edge','TableWood','Burl']+['Oak'+str(i) for i in range(7)],
            'walnut_veneer_02', 1.42, .277, .33)
