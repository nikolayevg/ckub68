"""Build the Club 68 character, its wardrobe, armature and editable Action clips."""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geometry import bpy, Mesh, Vector, Euler, start, material, export, sin, cos, tau, pi, lounge_layout
from rigging import Rig
import heads
import wardrobe
import darts
from fitting import check_grips, check_heads


scene = start()
for row in [
    ("Skin","d98a60"), ("WarmSkin","ab5842"), ("Ink","13131b"), ("Mouth","732f27"),
    ("Brow","342128"), ("Ivory","fff6dd"), ("Iris","654a32"), ("EyeLight","ffffff",.2,0,.4),
    ("Hair","29202a"), ("HairLight","493038"), ("HairFade","37262a"),
    ("Knit","1a2331"), ("KnitBand","253244"), ("Tint","172538",.16,.22,.02,.89),
    ("Glass","a6e2f4",.23,.1,.02,.16), ("Gilt","f6ba60",.29,.49),
    ("Jacket","157361"), ("Trim","123f3e"), ("Cream","f4e3bf"),
    ("Trousers","243044"), ("Pockets","354053"),
    ("Hide","4a2620",.3), ("Filter","c87939"), ("Paper","fffaec"),
    ("ChalkBlue","4998d9",.93), ("ChalkInk","244572",.7),
    ("Ember","ff6212",.45,0,3.8), ("Ash","7c736a"), ("Haze","c8d6e5",.98,0,.14,.27)
]:
    material(*row)
joints = [
    ('Hips',None,0,0,.933), ('Spine','Hips',0,0,.976), ('Neck','Spine',0,0,1.441),
    ('Head','Neck',0,-.013,1.542), ('Eyes','Head',0,-.013,1.682),
    ('DrawControl',None,0,0,0), ('SmokeControl',None,0,0,0),
    ('GlassControl',None,0,0,0), ('SipControl',None,0,0,0),
    ('IceA',None,0,0,0), ('IceB',None,0,0,0),
    ('TakeGrip',None,0,0,0), ('TakeBridge',None,0,0,0), ('ChalkControl',None,0,0,0)
]
for side, s in (('Right',-1),('Left',1)):
    joints.extend([
        (side+'Arm','Spine',s*.236,0,1.392), (side+'Fore',side+'Arm',s*.236,0,1.075),
        (side+'Hand',side+'Fore',s*.236,0,.784),
        (side+'Hip','Hips',s*.099,0,.933), (side+'Knee', side+'Hip',s*.099,0,.505),
        (side+'Foot',side+'Knee',s*.099,0,.099)
    ])
joints.extend(darts.joints())
for i in range(7):
    joints.append((f'Vapour{i}',None,0,-.173,1.584))
rig = Rig("Player",joints)
heads.build(rig)
check_heads(rig)
wardrobe.build(rig)
check_grips(rig)
darts.hands(rig)
for i in range(7):
    m = Mesh()
    m.orb((0,0,0),(.059,.068,.054),"Haze",12,8,True)
    rig.part(m, f'Puff{i}', f'Vapour{i}', 'vapour', 0, visible=False)

base = {
    'Hips':(0,0,0), 'Spine':(-2,3,-2),'Neck':(0,0,0),'Head':(4,-9,4),
    'LeftArm':(6,0,10), 'LeftFore':(-14,0,-6), 'LeftHand':(-3,4,0),
    'RightArm':(15,-3,-14), 'RightFore':(-91,0,4), 'RightHand':(-11,-1,3),
    'LeftHip':(-5,0,6), 'LeftKnee':(9,0,0), 'LeftFoot':(-4,12,-6),
    'RightHip':(5,0,-5), 'RightKnee':(1,0,0), 'RightFoot':(-6,-17,5)
}


def pose(frame, changes, offset=(0,0,0), draw=.024):
    rig.key(frame, {**base, **changes}, {'Hips':offset,'DrawControl':(0,0,draw)})


def blink(at):
    for frame, amount in [(at-2,1),(at,.075),(at+2,1)]:
        rig.key(frame,scales={'Eyes':(1,amount,1)})


def idle():
    rig.action("Idle")
    for f, chest, look, nod, lean in [
        (0,0,-7,4,0),(26,-1,-11,2,.002),(48,.8,-4,5,0),(73,-.6,4,3,-.004),
        (91,0,3,4,-.002),(118,.72,-6,5,.002),(144,0,-7,4,0)
    ]:
        pose(f,{'Spine':(-2+chest,3,-2), 'Head':(nod,look,4+chest),
                'LeftFore':(-14+2*chest,0,-6),'RightFore':(-91-chest,0,4)},
             (lean,.003,0))
    blink(33)
    blink(116)


def leg_pose(side, hip, ankle, pole, foot):
    # Solve both rigid leg segments before export so the sole stays planted.
    direction = ankle-hip
    d = min(direction.length,.8338)
    direction.normalize()
    pole = (pole-direction*pole.dot(direction)).normalized()
    projection = (.428**2-.406**2+d*d)/(2*d)
    knee = hip+direction*projection+pole*max(0,.428**2-projection**2)**.5
    down = Vector((0,-1,0))
    thigh = down.rotation_difference(knee-hip)
    shin = down.rotation_difference(ankle-knee)
    return {side+'Hip':thigh, side+'Knee':thigh.inverted() @ shin,
            side+'Foot':shin.inverted() @ foot}


def legs(step, left, forward):
    # Heel strike at 0, toe-off at 0.5. The planted foot travels backwards
    # at a constant speed relative to the hips, then swings through in the air.
    lateral = abs(left)
    reach = .327-.156*lateral
    roll = sin(tau*step)
    width = cos(tau*step)
    dip = .029+(.044+.009*lateral)*(width**2)
    shift = (.02*roll, -dip, 0)
    moves = {}
    for side, s in (('Left',1),('Right',-1)):
        phase = (step+(0 if s==1 else .5)) % 1
        support = phase<.5
        u = 2*phase if support else 2*(phase-.5)
        swing = 0 if support else sin(pi*u)**2
        offset = 1-2*u if support else 2*(3*u*u-2*u**3)-1
        hip = Vector((s*.099+shift[0],.933-dip,0))
        ankle = Vector((s*(.117+.157*(lateral**.61))+offset*reach*left,.106+.111*swing,
                        offset*reach*forward+left*s*.066))
        pole = Vector((.21*s+.11*left,0,.92))
        foot = Euler((.31*swing,(s*8+left*15)*pi/180,0)).to_quaternion()
        moves.update(leg_pose(side, hip, ankle, pole, foot))
    return moves,shift


def walk():
    # The eight clips share the same contact phase. Their weights can change
    # on the fly without changing which foot supports the player.
    for i,name in enumerate(('Walk','WalkLeft','StepLeft','BackLeft','WalkBack',
                             'BackRight','StepRight','WalkRight')):
        rig.action(name)
        left, forward = sin(pi*i/4),cos(pi*i/4)
        for f in range(25):
            phase = f/24
            moves,offset = legs(phase,left,forward)
            swing = cos(tau*phase)
            a = swing*forward
            pose(f, {**moves, 'Spine':(4*forward,6*a,-4*left+1.3*sin(tau*phase)),
                     'Head':(-1,-5*a+left*4,1+2*left),
                     'LeftArm':(22*a,0,13+7*swing*left),'LeftFore':(-21+7*a,0,-3),
                     'RightArm':(8-7*a,-3,-12-4*swing*left),'RightFore':(-69+5*a,0,4),
                     'RightHand':(-18,0,6)},offset)


def arm_pose(side, wrist, orientation, pole):
    start = Vector((.236 if side=="Left" else -.236,1.392,0))
    ray = wrist-start
    d = ray.length
    ray.normalize()
    u = (.317**2-.291**2+d*d)/(2*d)
    p = Vector(pole)-start
    up = (p-ray*ray.dot(p)).normalized()
    elbow = start+ray*u+up*max(0,.317**2-u*u)**.5
    down = Vector((0,-1,0))
    a = down.rotation_difference(elbow-start)
    # Carry the palm's roll through the forearm, as in the live IK.
    # Only the bend should be left for the flexible wrist to absorb.
    b = (orientation @ down).rotation_difference(wrist-elbow) @ orientation
    return {side+'Arm':a, side+'Fore':a.inverted() @ b, side+'Hand':b.inverted() @ orientation}


def raise_hand(target, orientation, pole):
    # Solve the cigarette pose in Blender, then bake rotations into the Action.
    wrist = Vector(target)-orientation @ Vector((-.034,-.132,.024))
    return arm_pose("Left", wrist, orientation, pole)


def sit(stool):
    rig.action("SitStool" if stool else "SitSofa")
    # 21 frames of settling down, then a 144-frame seated breathing cycle.
    # The low bench has the soles on the floor, the high stool uses its ring.
    height = .968 if stool else .672
    pose(0,{})
    for frame,t,bend in [(7,.22,14),(14,.74,12),(19,1,2),(21,1,0),
                         (57,1,1),(93,1,-1),(129,1,.6),(165,1,0)]:
        dip = (height-.933)*t
        moves = {}
        for side,s in (("Left",1),("Right",-1)):
            hip = Vector((.099*s,.933+dip,0))
            plant = (.15,.431,.064) if stool else (.196,.100,.392+.043*s)
            ankle = Vector((s*(.116+t*(plant[0]-.116)),.1+(plant[1]-.1)*t,
                            plant[2]*t))
            pole = Vector((s*(.24 if stool else .305),0,1))
            foot = Euler((0,.166*s,0)).to_quaternion()
            moves.update(leg_pose(side,hip,ankle,pole,foot))
        # The cue stays upright to the right of the legs.
        moves.update(arm_pose("Right",Vector((-.328,1.154,.218)),
                              Euler((-pi/2,0,0)).to_quaternion(),(-.432,.994,-.18)))
        moves.update(arm_pose("Left",Vector((.21,1.074,.243)),
                              Euler((-1.24,-.56,-.11)).to_quaternion(),(.464,1,-.172)))
        moves.update({'Spine':((2 if stool else -3)+bend,0,0),'Neck':(-bend*.45,0,0),
                      'Head':((1 if stool else 4)-bend*.43,0,0)})
        pose(frame,moves,(0,dip,0))
    blink(49)
    blink(134)


# Keep the elbow outside the torso as the grip turns towards the face.
# This pole also drives the live, camera-relative solve in avatar.js.
glass_pole = (.596,1.202,-.1)


def glass_pose(point, glass):
    hand = glass @ Euler((-pi/2,0,0)).to_quaternion()
    centre = Vector((-.071,-.092,.009))
    return arm_pose("Left",Vector(point)-hand @ centre,hand,glass_pole)


hold = (.116,1.405,.388)
close_hold = (.005,.004,.263)


def swirl():
    rig.action("Swirl")
    # One interactive revolution. Sample the wrist by the direction of
    # mouse movement and both ice tracks independently by fluid momentum.
    for f in range(33):
        a = tau*f/32
        x,y = cos(a),sin(a)
        point = (hold[0]-.059*x,hold[1]-.012*y,hold[2]-.059*y)
        close = (close_hold[0]-.049*x,close_hold[1]-.031*y,close_hold[2]-.031*y)
        glass = Euler((.082*y,(-66-6*x)*pi/180,-.088*x)).to_quaternion()
        pose(f,{'Spine':(0,0,0),'Head':(16+.96*y,6-3*x,0),
                **glass_pose(point,glass)})
        rig.key(f,{'GlassControl':glass},{'GlassControl':point,'SipControl':close},
                {'GlassControl':(1,1,1),'SipControl':(1,1,1)})
        for name,offset,size in [('IceA',0,.019),('IceB',pi,.0185)]:
            t = a+offset
            r = size+.0012*sin(t*3)
            cube = (r*cos(t),.012+.0015*sin(t*2+offset),r*sin(t))
            turn = Euler((.22*sin(t),-2*t+offset*.32,.23*cos(t))).to_quaternion()
            rig.key(f,{name:turn},{name:cube})


def drink():
    rig.action("Drink")
    # Hold the glass by its sides. Reach, lift, take a sip and return it
    # to the same coaster. The grip is solved again in eye space in-game.
    rest = (lounge_layout["coasterLeft"],1.277,
            lounge_layout["coasterDepth"]-lounge_layout["barDepth"])
    pose(0,{})
    pose(11,{'Head':(20,9,0),'Spine':(4,0,0),
             'LeftArm':(4,0,15),'LeftFore':(-54,0,-6),'LeftHand':(-22,0,-12)})
    before = (.235,1.317,.341)
    # Grip weight, remaining fill and tilt are exported with the glass guide.
    for f,point,tilt,yaw,nod,grip,fill in [
        (16,before,0,-5,21,0,1),
        (23,rest,0,0,19,1,1),
        (27,rest,0,0,18,1,1),
        (35,(.172,1.383,.472),1,-21,15,1,1),
        (44,hold,0,-66,16,1,1),
        (51,(.038,1.507,.26),9,-67,5,1,1),
        (57,None,17,-72,1,1,1),
        (65,None,35,-72,-5,1,1),
        (72,None,49,-72,-9,1,.92),
        (79,None,50,-72,-10,1,.73),
        (85,None,28,-72,-5,1,.69),
        (91,(.061,1.508,.293),8,-64,-1,1,.69),
        (96,hold,0,-66,16,1,.69),
        (101,(.155,1.373,.443),1,-27,16,1,.69),
        (107,rest,0,0,17,1,.69),
        (111,rest,0,0,17,1,.69),
        (117,before,0,-5,9,0,.69)
    ]:
        tilt_rot = Euler((-tilt*pi/180,0,0)).to_quaternion()
        glass = tilt_rot @ Euler((0,yaw*pi/180,0)).to_quaternion()
        if point is None:
            mouth = Vector((0,1.542,.013))+Euler((nod*pi/180,0,0)).to_quaternion() @ Vector((0,.048,.145))
            point = mouth-tilt_rot @ Vector((0,.06,-.044))
        pose(f,{'Spine':(0,0,0),'Head':(nod,0,0),
                **glass_pose(point,glass)})
        rig.key(f,{'GlassControl':glass},{'GlassControl':point},
                {'GlassControl':(max(.001,grip),fill,1+tilt/90)})
    pose(122,{'LeftArm':(1,0,15),'LeftFore':(-51,0,-6),'LeftHand':(-21,0,-10)})
    pose(126,{})
    # A separate camera-space arc keeps the cut rim below the horizon
    # and the forearm connected while looking around in first person.
    for f,point,weight in [
        (28,(.178,-.403,.53),0),(37,(.151,-.228,.454),.53),
        (44,close_hold,1),(57,(.037,-.087,.241),1),
        (66,(.018,-.081,.227),1),(79,(.012,-.072,.228),1),
        (87,(.037,-.098,.249),1),(96,close_hold,1),
        (101,(.151,-.228,.454),.53),
        (106,(.178,-.403,.53),0)
    ]:
        rig.key(f,locations={'SipControl':point},scales={'SipControl':(max(.001,weight),1,1)})
    blink(41)
    blink(75)
    blink(118)


def smoke():
    rig.action("Smoke")
    pose(0,{})
    pose(9,{'Spine':(0,0,0),'Head':(12,9,1),'LeftArm':(-9,0,13),
            'LeftFore':(-58,0,-15),'LeftHand':(-14,-16,-12)})
    for f, point, hand_z, nod in [(17,(.126,1.301,.415),-106,12),
                                 (28,(.019,1.574,.172),-117,5),
                                 (39,(.013,1.586,.164),-119,1),
                                 (55,(.015,1.59,.163),-118,0),
                                 (65,(.089,1.502,.297),-109,-4),
                                 (76,(.179,1.244,.396),-86,-9)]:
        rotation = Euler((0,-pi/2,hand_z*pi/180)).to_quaternion()
        pose(f,{'Spine':(0,0,0),'Head':(nod,2,0),
                **raise_hand(point, rotation, (.405,1.16,.21))})
    pose(92,{'Head':(-7,-6,3),'LeftArm':(2,0,18),'LeftFore':(-38,-6,1)})
    pose(116,{'Head':(-1,-7,4)})
    pose(138,{})
    # First-person filter position, rotation and IK influence in eye space.
    # The paper should be seen in profile between the fingers, below the
    # sight line. The regular arm keys above still drive the world pose.
    for f, point, turn, angle, wrist, influence in [
        (8, (.252,-.48,.327),-26,-22,-73,0),
        (17,(.189,-.196,.414),-36,-24,-98,1),
        (28,(.098,-.131,.254),-37,-19,-112,1),
        (39,(.091,-.118,.245),-38,-18,-114,1),
        (55,(.092,-.12,.244),-39,-18,-114,1),
        (65,(.148,-.153,.369),-31,-24,-101,1),
        (76,(.248,-.321,.406),-19,-29,-87,.84),
        (89,(.286,-.522,.224),-21,-18,-55,0)
    ]:
        angle_offset = Euler((angle*pi/180,turn*pi/180,0)).to_quaternion()
        rotation = angle_offset @ Euler((0,-pi/2,wrist*pi/180)).to_quaternion()
        rig.key(f,{'SmokeControl':rotation},{'SmokeControl':point},
                {'SmokeControl':(max(.001,influence),1,1)})
    blink(43)
    blink(103)
    for i in range(7):
        name = f"Vapour{i}"
        f = 62+i*4
        for offset, size, x, y, z in [
            (-1,.001,0,0,0),(1,.19,0,.024,.054),(10,.6,.039,.079,.157),
            (21,1,.047,.16,.286),(33,1.54,.009,.316,.376),
            (42,1.84,-.044,.455,.451),(51,.001,-.059,.563,.527)
        ]:
            rig.key(f+offset, locations={name:(x*cos(i*2)+.007*i,y,z)},
                    scales={name:(size,size*.86,size*1.11)})


stance = {
    'Spine':(65,-10,-11), 'Neck':(-27,4,5), 'Head':(-30,13,3),
    'LeftArm':(-137,-21,-31),'LeftFore':(-14,0,6),'LeftHand':(87,0,0),
    'RightArm':(-199,0,-7),'RightFore':(-132,0,0),'RightHand':(3,0,0),
    **leg_pose('Left', Vector((.099,.842,0)), Vector((.227,.106,.066)),
               Vector((.54,0,.89)), Euler((0,.395,0)).to_quaternion()),
    **leg_pose('Right', Vector((-.099,.842,0)), Vector((-.257,.106,-.313)),
               Vector((-.55,0,.91)), Euler((0,-.619,0)).to_quaternion())
}


def shoot():
    rig.action("TakeAim")
    pose(0,{})
    pose(6,{'Spine':(31,-4,-8),'Neck':(-5,2,1),'Head':(-7,1,2),
            'LeftArm':(-71,1,6),'LeftFore':(-27,0,0),
            'RightArm':(36,0,-15),'RightFore':(-79,0,4),
            'LeftHip':(-18,0,6),'LeftKnee':(26,0,0)}, (0,-.042,0))
    pose(15,stance,(0,-.091,0))
    # Wrist guides for lowering the cue. Positions are in player space;
    # scale X hands control over to the solved bridge and grip. Scale Y
    # blends the wrist angles, Z slides the grip down the shaft.
    for f, grip, angles, bridge, palm, weight in [
        (0,(-.325,1.048,.215),(-90,10,1),(.305,.784,-.002),(-13,7,3),(.001,.001,.001)),
        (3,(-.359,1.142,.232),(-69,8,-2),(.301,1.063,.128),(-34,4,8),(.002,.003,.055)),
        (6,(-.366,1.263,.187),(-35,6,-3),(.328,1.212,.435),(-64,-5,9),(.104,.063,.355)),
        (10,(-.301,1.276,.132),(-13,3,-4),(.287,1.202,.657),(-71,-10,5),(.485,.386,.817)),
        (13,(-.237,1.224,.139),(-7,1,-2),(.24,1.148,.739),(-74,-12,1),(.849,.782,.971)),
        (15,(-.224,1.206,.14),(-6,0,0),(.212,1.132,.768),(-75,-12,0),(1,1,1))
    ]:
        rig.key(f,{'TakeGrip':angles,'TakeBridge':palm},
                {'TakeGrip':grip,'TakeBridge':bridge},{'TakeGrip':weight})
    # Sample the difference from the ordinary stance when the butt must
    # rise above a cushion. Keep the legs planted and the gaze on the tip.
    rig.action("RailAim")
    pose(0,stance,(0,-.091,0))
    pose(15,{**stance, 'Spine':(27,-9,-9), 'Neck':(-7,4,5), 'Head':(12,13,3)},
         (0,-.091,0))
    rig.action("Stroke")
    # DrawControl Z is the distance from the chalked tip to contact in metres.
    # At 30 fps frame 9 is the server's 300 ms strike.
    for f, draw, angle in [(0,.024,0),(4,.091,-3),(7,.138,-4.5),(8,.093,-3),
                           (9,0,0),(11,-.066,3),(15,-.037,1.5),(19,.024,0)]:
        pose(f,{**stance, 'RightFore':(-132+angle*5,0,0),
                'Spine':(65+angle*.22,-10,-11)}, (0,-.091,0),draw)


def gestures():
    # Turn the palm across the shaft. Its local -X is the blue working
    # face, while -Y runs from the watch towards the fingertips.
    rig.action("Chalk")
    palm = Euler((pi,0,pi/2)).to_quaternion()
    for f in range(79):
        u=max(0,min(1,(f-10)/10,(69-f)/10))
        u=u*u*(3-2*u)
        phase=(f-25)*tau/13
        stroke=sin(phase)*u
        tip=Vector((.037+.006*stroke,1.405+.048*u,.432+.018*u))
        # Leave clearance under the butt at the lowest point of a step.
        # Sliding the cue up to clear the floor would pierce the chalk.
        axis=Vector((-.5,-.78,-.31+.02*cos(phase)*u)).normalized()
        shaft=Vector((0,0,-1)).rotation_difference(axis)
        grip=.444+.036*(1-u)
        wrist=tip+grip*axis-shaft@Vector((0,-.077,.002))
        right=arm_pose('Right',wrist,shaft,(-.573,1.102,-.029))
        # Sweep in the plane of the chalk, lifting it on each return.
        face=Vector((0,-1,0)).rotation_difference(axis) @ Euler((0,.51+.16*stroke,0)).to_quaternion()
        gap=.069*(1-u)+.007*min(0,cos(phase))**2*u
        cube=tip-axis*(wardrobe.chalk_depth+gap)
        cube+=face @ Vector((.008*stroke,0,.003*cos(phase)*u))
        cube.x+=.094*(1-u)
        orientation=face @ palm
        holding=cube-orientation @ wardrobe.chalk_centre
        left=arm_pose('Left',holding,orientation,(.57,1.208,-.061))
        pose(f,{'Spine':(0,0,0),'Head':(18+u*5,-3,3+u*2),**left,**right})
        rig.key(f,locations={'ChalkControl':(0,0,grip)})
    blink(36)
    rig.action("Splash")
    for f,lean,lift,roll in [(0,9,0,0),(14,26,.1,0),(22,26,.28,5),(33,16,1,1),
                                (41,19,.89,-5),(49,16,1,5),(58,17,.91,-4),(69,21,.36,0),(78,9,0,0)]:
        moves={'Spine':(lean,0,0),'Head':(7-lean*.61,0,roll)}
        for side,s in (('Left',1),('Right',-1)):
            # First cup the water, then draw both palms up along the
            # cheekbones. Solve in the torso frame before applying its lean.
            point=Vector((s*(.113-.044*lift),1.136+.408*lift,.376-.194*lift))
            goal=Euler(((-76-86*lift)*pi/180,.16*s,-.073*s)).to_quaternion()
            moves.update(arm_pose(side,point,goal,(.475*s,1.103,.17)))
        pose(f,moves)
    blink(39)
    darts.throw(rig,pose,arm_pose)
    rig.action("Pause")
    for f in range(0,121,15):
        a=f*tau/120
        pose(f,{'Spine':(4+1.5*sin(a),0,1.7*cos(a)),'Head':(19+3*cos(a),5*sin(a),0),
                'LeftArm':(-6,0,9),'LeftFore':(-34,3,-12),'RightArm':(-6,0,-9),'RightFore':(-34,-3,12)})
    blink(67)


idle()
walk()
sit(False)
sit(True)
swirl()
drink()
smoke()
shoot()
gestures()
rig.use("Idle")
scene.camera = bpy.data.objects.new("Tailor camera",bpy.data.cameras.new("Tailor lens"))
bpy.context.collection.objects.link(scene.camera)
scene.camera.location = (1.3,-4.4,1.34)
scene.camera.rotation_euler = (Vector((0,0,.946))-scene.camera.location).to_track_quat('-Z','Y').to_euler()
export("Player", True)
