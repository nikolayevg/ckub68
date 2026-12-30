"""A continuous day/night skyline. The two Cycles panoramas become WebGL cube maps."""
import os
import sys
import random
from math import floor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geometry import bpy, Mesh, start, material, linear, pi, tau, cos, sin, Vector, ROOT, OUTPUT

scene = start()
rng = random.Random(168)
colors = {
    'Limestone':'ddd0ac', 'Plaster':'bf8c6b', 'Ochre':'c49762', 'Apricot':'d8ac86',
    'Sage':'83a295', 'Masonry':'98604f', 'Slate':'434662', 'Verdigris':'4b7771',
    'Stone':'c0bba9', 'Glass':'324c68', 'Railing':'26374f', 'Pane':'fdd08c',
    'Leaves':'366055', 'Spruce':'365446', 'Crown':'7e984e', 'Metal':'8a6438',
    'Water':'508295', 'Walk':'817c7a', 'Street':'454958', 'Star':'cef3ff',
    'Far':'778497', 'Beacon':'ffd390', 'Roof':'705254', 'Clock':'ffe1a3',
    'Bough':'493d40', 'Bridge':'727b89', 'Brass':'cda251'
}
for mat, color in colors.items():
    material(mat, color, .3 if mat in ['Water','Glass','Pane'] else .82)

m = Mesh()
# Riverfront and promenade seen from the club's second storey.
m.lathe(0, 0, [(-1.3, 322), (-1, 322)], 'Walk', 96)
m.lathe(0, 0, [(-.98, 36), (-.71, 36)], 'Street', 96)
m.lathe(0, 0, [(-.7, 29), (-.34, 29)], 'Walk', 96)
m.lathe(0, 0, [(-.31, 25), (-.035, 25)], 'Water', 128)
m.lathe(0, 0, [(-.034, 12), (.27, 12)], 'Walk', 96)
for ring in (12, 25.3):
    for i in range(88):
        a,b = tau*i/88, tau*(i+1)/88
        with m.at((-ring*sin(a), ring*cos(a), 0), (0,0,a)):
            m.box((0,0,.49), (.144, .144, 1.24), 'Railing')
            if not i%5:
                m.lathe(0, 0, [(0, .158), (.3, .144), (3.4, .061), (3.52, .185)], 'Railing', 8)
                m.orb((0, 0, 3.65), (.248, .248, .32), 'Beacon', 10)
            if ring>20 and rng.random()>.3:
                h = rng.uniform(4.5, 10.3)
                m.pipe((0,1.52,0), (0,1.52,h), .24, 'Bough', 8, .108)
                for j in range(12):
                    x = rng.uniform(-1.9,1.9)
                    z = h+rng.uniform(-1.6,1.37)
                    m.orb((x, rng.uniform(.72,2.4), z), (1.45,1.45,1.9),
                          rng.choice(['Spruce','Leaves','Crown']), 7, 5)
        for z in (.37, 1.01):
            m.pipe((-ring*sin(a),ring*cos(a),z), (-ring*sin(b),ring*cos(b),z), .042, 'Railing', 6)
for a in (.5, 3.62):
    with m.at(rot=(0,0,a)):
        m.box((0,18,0), (6.4,18,.84), 'Bridge')
        for s in (-1,1):
            m.box((3.1*s,18,.64), (.3,17.4,1.31), 'Limestone')
m.finish("Quays")


def rooftop(m, height, size, tower):
    with m.at((0, 0, height), scale=(size, size, size)):
        m.lathe(0, 0, [(0,1.84), (.56,1.75), (3.4,1.75), (3.74,2), (3.98,1.9)], 'Limestone', 14)
        for i in range(12):
            with m.at(rot=(0, 0, i*pi/6)):
                m.box((0, -1.68, 2.071), (.593, .244, 2.085), 'Railing')
                m.box((.374, -1.7, 2.02), (.098, .302, 2.73), 'Stone')
        m.lathe(0, 0, [(3.94,1.932), (4.72,1.89), (5.54,1.47), (6.04,1.06),
                       (6.49,.447), (6.56,.401), (6.88,.234)], 'Verdigris', 24)
        m.lathe(0, 0, [(6.86,.24), (7.12,.21), (8.76 if tower else 7.6,.02)], 'Brass', 12)
        m.orb((0,0,7.44), (.162,)*3, 'Brass')


def block(m, width, stories, hero, distance):
    height = 3.3*stories
    stone = rng.choice(['Limestone','Plaster','Sage','Masonry','Apricot','Ochre'])
    roof = rng.choice(['Slate','Roof','Verdigris'])
    half = width/2
    m.box((0,1.5,height*.5-1), (width, 8, height+2), stone)
    m.box((0,-2.62,1.43), (width+.07,.56,4.71), 'Stone')
    for z, h, d in [(3.68,.22,.71),(height-.39,.13,.515),(height,.381,.96)]:
        m.box((0,-2.6,z), (width+.262,d,h), 'Limestone')
    m.loft([[(-half,-2.92,height+.12),(half,-2.92,height+.12),(half,5.63,height+.12),(-half,5.63,height+.12)],
            [(-half+.64,-.83,height+2.28),(half-.64,-.83,height+2.28),
             (half-.64,4,height+2.28),(-half+.64,4,height+2.28)]], roof)
    cols = max(3,round(width/2.34))
    spacing = width/cols
    for i in range(cols):
        x = (i-(cols-1)/2)*spacing
        if not i%3:
            m.box((x, 1.76, height+2.32), (.671, .88, 2.37), 'Masonry')
            m.box((x, 1.76, height+3.46), (.962, 1.09, .241), 'Limestone')
        if not i%2:
            m.box((x,-1.92,height+.989), (1.31,1.56,1.44), roof)
            m.box((x,-2.72,height+.951), (.93,.12,.908), 'Glass')
            m.box((x,-2.314,height+1.768), (1.54,1.53,.174), 'Stone')
        for j in range(stories):
            z = j*3.3+1.92
            mat = 'Glass' if rng.random()<.54 else 'Pane'
            y = -2.943 if j==0 else -2.61
            m.box((x,y,z), (1.243,.17,2.061), 'Limestone' if j else 'Railing')
            m.box((x,y-.138,z), (.977,.132,1.778), mat)
            if distance<55:
                m.box((x,y-.205,z), (.061,.047,1.8), 'Railing')
                m.box((x,y-.209,z+.239), (1.012,.05,.083), 'Railing')
                m.box((x,y-.131,z+1.094), (1.583,.315,.135), 'Stone')
                m.box((x,y-.115,z-.924), (1.379,.302,.163), 'Stone')
            if j in (1,3) and i%3==1:
                m.box((x,y-.323,z-1.11), (2.415,.858,.223), 'Stone')
                m.box((x,y-.716,z-.4), (2.257,.082,.084), 'Railing')
                for k in range(-4,5):
                    m.box((x+.261*k,y-.716,z-.724), (.044,.047,.679), 'Railing')
    for s in (-1,1):
        m.box((s*(half-.24),-2.67,height*.5), (.471,.52,height), 'Limestone')
    if hero:
        rooftop(m, height+.94, rng.uniform(1.13,1.46), True)


for row, (distance, count) in enumerate([(39,15), (67,27), (106,43), (151,62)]):
    m = Mesh()
    for i in range(count):
        a = i*tau/count+.062*row
        r = distance+rng.uniform(-.63,1.4)
        width = tau*r/count - .43
        with m.at((-r*sin(a),r*cos(a),0), (0,0,a)):
            if row<=1:
                block(m, width, rng.randint(3,5) if row==0 else rng.randint(4,7),
                      i in (0,4,8,12,15,19,23), r)
            else:
                h = rng.uniform(16, 29+row*4)
                m.box((0,0,h*.5-1), (width, 14,h+2), 'Far')
                if i%7==3:
                    rooftop(m,h,2,True)
                if i%3==2:
                    m.box((0,0,h+2), (width*.74,10,5.4), 'Bridge')
                    m.pipe((0,0,h), (0,0,h+12), .184, 'Railing', 6)
                for k in range(3, int(h/3)):
                    for j in range(-2,3):
                        if rng.random()<.53:
                            m.panel([(j*2.35+x, -7.04, k*3+z) for x,z in [(-.59,0),(.59,0),(.59,1.474),(-.59,1.474)]],
                                    'Pane' if rng.random()<.5 else 'Glass')
    m.finish(f'FacadeRow{row}')

# Stars are a real outer layer and dim at sunrise.
stars = Mesh()
for _ in range(2300):
    a, b = rng.random()*tau, rng.uniform(.051, 1.5)
    r = rng.uniform(.059,.341)
    with stars.at((-350*sin(a)*cos(b), 350*cos(a)*cos(b), 350*sin(b)), (b,0,a)):
        stars.panel([(-r,0,0),(0,0,-r),(r,0,0),(0,0,r)], "Star")
stars = stars.finish("Starfield")
moon = Mesh()
moon.orb((-287, -28, 99), (18, 18, 18), 'Star', 56, 32, True)
moon = moon.finish("Moon")
sun = bpy.data.lights.new("Late sun", 'SUN')
sun.angle = .10
light = bpy.data.objects.new("Late sun", sun)
bpy.context.collection.objects.link(light)
light.rotation_euler = Vector((-1,-.28,-.48)).to_track_quat('-Z','Y').to_euler()
cam = bpy.data.objects.new("Panorama", bpy.data.cameras.new("Panorama"))
bpy.context.collection.objects.link(cam)
cam.location = (0,0,15.2)
cam.rotation_euler = (pi/2,0,0)
cam.data.type = 'PANO'
cam.data.panorama_type = 'EQUIRECTANGULAR'
cam.data.clip_end = 700
scene.camera = cam


def skyline(night):
    stars.hide_render = moon.hide_render = not night
    sun.energy = .55 if night else 5.3
    sun.color = (.28,.53,1) if night else (1,.763,.503)
    for name in colors:
        mat = bpy.data.materials[name]
        mat.use_nodes = True
        tree = mat.node_tree
        out = tree.nodes.get('Material Output')
        shader = tree.nodes.get('Principled BSDF')
        if name in ['Pane', 'Clock','Beacon','Star']:
            shader.inputs['Base Color'].default_value = linear(colors[name] if night or name=='Beacon' else '738fa0')
            shader.inputs['Emission Color'].default_value = linear(colors[name])
            shader.inputs['Emission Strength'].default_value = (2.2 if name=='Star' else rng.uniform(1.05,1.81)) if night else 0
        # Depth haze in the distance without noisy volumetric renders.
        if not tree.nodes.get('Haze'):
            distance = tree.nodes.new('ShaderNodeCameraData')
            fade = tree.nodes.new('ShaderNodeMapRange')
            fade.inputs['From Min'].default_value = 22
            fade.inputs['From Max'].default_value = 197
            fade.inputs['To Max'].default_value = .86
            tree.links.new(distance.outputs['View Distance'], fade.inputs['Value'])
            e = tree.nodes.new('ShaderNodeEmission')
            e.name = 'Haze'
            mix = tree.nodes.new('ShaderNodeMixShader')
            tree.links.new(fade.outputs[0],mix.inputs[0])
            tree.links.new(shader.outputs[0],mix.inputs[1])
            tree.links.new(e.outputs[0],mix.inputs[2])
            tree.links.new(mix.outputs[0],out.inputs[0])
        tree.nodes['Haze'].inputs[0].default_value = linear('38527d' if night else 'ebd9c2')

    world = scene.world
    world.use_nodes = True
    nodes = world.node_tree.nodes
    links = world.node_tree.links
    nodes.clear()
    tex = nodes.new('ShaderNodeTexCoord')
    xyz = nodes.new('ShaderNodeSeparateXYZ')
    links.new(tex.outputs['Normal'],xyz.inputs[0])
    altitude = nodes.new('ShaderNodeMath')
    altitude.operation = 'MULTIPLY'
    altitude.inputs[1].default_value = -1.47
    links.new(xyz.outputs['Z'],altitude.inputs[0])
    sky = nodes.new('ShaderNodeValToRGB')
    sky.color_ramp.elements[0].color = linear('48648b' if night else 'ffe1b4')
    sky.color_ramp.elements[1].color = linear('080f29' if night else '4c89c6')
    sky.color_ramp.elements.new(.42).color = linear('172e58' if night else '94c3e0')
    links.new(altitude.outputs[0], sky.inputs[0])
    clouds = nodes.new('ShaderNodeTexNoise')
    clouds.inputs['Scale'].default_value = 5.8
    clouds.inputs['Detail'].default_value = 6
    links.new(tex.outputs['Normal'], clouds.inputs['Vector'])
    density = nodes.new('ShaderNodeMapRange')
    density.inputs['From Min'].default_value, density.inputs['From Max'].default_value = .485, .727
    density.inputs['To Max'].default_value = .49 if night else .85
    links.new(clouds.outputs['Fac'], density.inputs['Value'])
    mix = nodes.new('ShaderNodeMixRGB')
    mix.inputs[2].default_value = linear('35457a' if night else 'ffe6c9')
    links.new(sky.outputs[0],mix.inputs[1])
    links.new(density.outputs[0],mix.inputs[0])
    bg = nodes.new('ShaderNodeBackground')
    bg.inputs['Strength'].default_value = .65 if night else 1.26
    links.new(mix.outputs[0], bg.inputs[0])
    out = nodes.new('ShaderNodeOutputWorld')
    links.new(bg.outputs[0],out.inputs['Surface'])


scene.render.engine = 'CYCLES'
scene.cycles.samples = 6
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 2
scene.cycles.diffuse_bounces = 1
scene.cycles.glossy_bounces = 1
scene.render.resolution_x = 4096
scene.render.resolution_y = 2048
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'JPEG'
scene.render.image_settings.quality = 94
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
for night in (False, True):
    skyline(night)
    scene.render.filepath = os.path.join(OUTPUT, 'Night.jpg' if night else 'Day.jpg')
    if night:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT,'Exterior.blend'),compress=True)
    bpy.ops.render.render(write_still=True)
