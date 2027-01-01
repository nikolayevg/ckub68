"""Bar service, the record changer, a dart throw and running water.

The armature holds independent channels for each station. Mechanical parts,
the bottle mouth and each ice cube are editable in the Blender action editor.
All timelines are authored at 30 fps. Lengths match club.cjs.
"""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geometry import bpy, Mesh, Vector, Euler, start, material, export, sin, cos, tau, pi, rc
from rigging import Rig
import heads
import wardrobe

scene=start()
for row in [
    ("Skin","bb7653"),("WarmSkin","975340"),("Mouth","602620"),("Ivory","fff0d6"),
    ("Brow","302529"),("Iris","6d492e"),("EyeLight","ffffff",.2,0,.4),
    ("Hair","342932"),("HairLight","655454"),("HairFade","534748"),
    ("Ink","13141a"),("Cream","fff1d2"),("Jacket","233a3b"),("Trim","121820"),("Gilt","f8c276",.28,.6),
    ("Pockets","494952"),("Trousers","252431"),("Hide","37191a"),("Cuff","efe7d5"),
    ("Decanter","904523",.16,.19),("Seal","af4137",.38),("Decal","ffde9a",.64),
    ("Pour","ca6817",.23,.09,.16),("Ice","d9ebff",.17,.23,.17,.87),
    ("Shellac","1b1924",.21,.38),("Groove","49434b",.2,.43),("LabelA","a73d32",.5),
    ("LabelB","206461",.53),("Fletching","b7342c"),("Steel","b9b8b2",.18,.74),
    ("Spray","86e3ff",.15,.1,.25,.61),
    ("DoorWood","502820",.36),("DoorField","153e37",.47),("DoorGold","d89d53",.3,.48),
    ("DoorRecess","10201f",.52),("DoorLight","ffd694",.27,.1,.47)
]:
    material(*row)
joints=[
    ('Staff',None,0,0,0),('Hips','Staff',0,0,.933),('Spine','Hips',0,0,.976),
    ('Neck','Spine',0,0,1.441),('Head','Neck',0,-.013,1.542),('Eyes','Head',0,-.013,1.682),
    ('BottleGuide','Staff',0,0,0),('ServeGlass','Staff',0,0,0),('Stream','Staff',0,0,0),
    ('CubeA','Staff',0,0,0),('CubeB','Staff',0,0,0),
    ('Machine',None,0,0,0),('OldDisc','Machine',0,0,0),('Disc','Machine',0,0,0),
    ('Pickup','Machine',0,0,0),('Gripper','Machine',0,0,0),
    ('Volley',None,0,0,0),('Tap',None,0,0,0),
    ('DoorWest',None,0,0,0),('DoorEast',None,0,0,0)
]
for side,s in (('Right',-1),('Left',1)):
    joints.extend([(side+'Arm','Spine',s*.236,0,1.392),
                   (side+'Fore',side+'Arm',s*.236,0,1.075),
                   (side+'Hand',side+'Fore',s*.236,0,.784),
                   (side+'Hip','Hips',s*.099,0,.933),
                   (side+'Knee',side+'Hip',s*.099,0,.505),
                   (side+'Foot',side+'Knee',s*.099,0,.099)])
rig=Rig("Service",joints)
heads.head(rig,3)
heads.hair(rig,[4])
m=Mesh()
heads.moustache(m,3)
rig.part(m,'Whiskers','Head')
m=Mesh()
m.body([(-.031,.096,.088),(.023,.084,.082),(.13,.072,.077)],"Skin",18)
rig.part(m,'Collar','Neck')
wardrobe.top(rig,1)
m=Mesh()
m.body([(-.109,.12,.084),(-.076,.177,.105),(.041,.185,.127),(.101,.169,.113)],"Trousers",18,.84)
m.box((0,-.131,-.167),(.349,.036,.34),"Trim",.017)
for i in range(3):
    m.box((.112,-.173,-.084-i*.024),(.146,.032,.272),"Cream",.011)
rig.part(m,"Apron","Hips")
for side,s in (('Right',-1),('Left',1)):
    wardrobe.arm(rig,1,side,s)
    wardrobe.legs(rig,side,s,0)
    wardrobe.shoes(rig,side,s,1)
    # A relaxed rounded grip with each finger following the vessel.
    m=Mesh()
    m.body([(-.091,.029,.045),(-.067,.038,.049),(-.021,.038,.042),(.019,.035,.036)],"Skin",20)
    for i in range(4):
        y=-.034+i*.023
        wardrobe.finger(m,[(s*.016,y,-.066),(s*.009,y,-.104),(-s*.024,y,-.129),
                           (-s*.049,y,-.124)], [.014,.013,.012,.008])
    wardrobe.finger(m,[(-s*.019,-.026,-.036),(-s*.052,-.05,-.055),(-s*.062,-.031,-.084)],
                    [.02,.017,.012])
    rig.part(m,side+'ServiceHand',side+'Hand')
# All variants used in this scene should be visible when opening the blend.
for obj in rig.object.children:
    obj.hide_set(False)
    obj.hide_render=False

# Rotate the bottle about the lip, not its heavy base.
b=Mesh()
b.lathe(0,0,[(-.337,.047),(-.33,.059),(-.313,.064),(-.139,.064),(-.119,.061),
             (-.099,.052),(-.081,.025),(-.071,.019),(-.016,.018),(0,.021)],"Decanter",32)
b.lathe(0,0,[(-.281,.065),(-.15,.065)],"Decal",32)
b.lathe(0,0,[(-.061,.019),(-.016,.019)],"Seal",24)
b.lathe(0,0,[(-.013,.022),(.002,.021)],"Gilt",24)
b.torus((0,0,-.313),.063,.002,"Gilt",32)
b.text("68",(0,-.066,-.213),.064,"Ink",.001)
rig.part(b,'Reserve','BottleGuide')
m=Mesh()
m.lathe(0,0,[(0,.005),(.3,.004),(.91,.0036),(1,.006)],"Pour",10)
rig.part(m,'Ribbon','Stream')
for i,name in enumerate(('CubeA','CubeB')):
    m=Mesh()
    m.box((0,0,0),(.026,.025,.025),"Ice",.004,.006)
    rig.part(m,'Chiller'+str(i),name)
# The player tumbler is also used for the counter. This proxy lets the
# bartender action be edited directly in Blender without two exported glasses.
m=Mesh()
m.lathe(0,0,[(-.06,.04),(.058,.046),(.06,.046),(.058,.042),(-.044,.037)],"Spray",32)
rig.part(m,'GlassProxy','ServeGlass')

def arm(side,wrist,orientation):
    s=1 if side=='Left' else -1
    shoulder=Vector((.236*s,1.392,0))
    direction=wrist-shoulder
    length=min(.607,direction.length)
    direction.normalize()
    pole=Vector((.399*s,-.36,-.125))
    pole=(pole-direction*pole.dot(direction)).normalized()
    u=(.317**2-.291**2+length**2)/(2*length)
    elbow=shoulder+direction*u+pole*max(0,.317**2-u**2)**.5
    down=Vector((0,-1,0))
    a=down.rotation_difference(elbow-shoulder)
    b=down.rotation_difference(shoulder+direction*length-elbow)
    return {side+'Arm':a,side+'Fore':a.inverted()@b,side+'Hand':b.inverted()@orientation}

def curve(f,keys):
    for (a,*p),(b,*q) in zip(keys,keys[1:]):
        if f<=b:
            t=max(0,(f-a)/(b-a))
            t=t*t*(3-2*t)
            return tuple(v+(w-v)*t for v,w in zip(p,q))
    return keys[-1][1:]

def service():
    rig.action("Tend")
    for f in range(0,181,6):
        a=f*tau/180
        rig.key(f,{'Spine':(1.7*cos(a),3*sin(a),0),'Head':(4+3*sin(2*a),-12*sin(a),2*cos(a)),
                   'RightArm':(-11,0,-11),'LeftArm':(-4,0,14),'RightFore':(-51,0,19),
                   'LeftFore':(-23-13*cos(a),0,-9)})
    for f,size in [(0,1),(57,1),(60,.04),(63,1),(122,1),(125,.04),(128,1),(180,1)]:
        rig.key(f,scales={'Eyes':(1,size,1)})
    rig.action("Serve")
    grab=Euler((-pi/2,0,0)).to_quaternion()
    up=Vector((0,1,0))
    for f in range(223):
        # The right hand dips into the speed rail and lifts the bottle.
        x,h,z,turn=curve(f,[(0,-.34,1.257,.16,0),(33,-.34,1.257,.16,0),
            (47,-.316,1.679,.334,-4),(59,-.163,1.717,.458,-54),
            (69,0,1.59,.523,-111),(104,0,1.572,.523,-119),
            (122,0,1.61,.523,-126),(126,-.012,1.66,.52,-85),
            (139,-.308,1.689,.316,-4),(154,-.355,1.27,.154,0),(222,-.355,1.27,.154,0)])
        tip=Vector((x,h,z))
        rot=Euler((0,0,turn*pi/180)).to_quaternion()
        # Glass slides toward the guest after the ice has landed.
        glass=Vector(curve(f,[(0,.348,1.077,.18),(31,.348,1.077,.18),
            (44,.286,1.422,.354),(56,0,1.277,.523),(186,0,1.277,.523),
            (197,0,1.277,.668),(214,0,1.277,1.04)]))
        pour=max(.001,min(1,(f-68)/4,(125-f)/4))
        level=max(.001,min(1,(f-69)/53))
        rig.key(f,{'BottleGuide':rot},
                {'BottleGuide':tip,'Stream':(x,1.231+.057*level,z),'ServeGlass':glass},
                {'Stream':(pour,max(.001,h-1.231-.057*level),pour),
                 'ServeGlass':(level,1,1)})
        # The service palm centres are offset from the wrist by the same
        # grip vector on all frames, including the inverted bottle.
        right=tip+rot@Vector((-.069,-.186,-.082))
        right=right.lerp(Vector((-.282,1.061,.086)),1-curve(f,[(0,0),(23,0),(33,1),(154,1),(171,0)])[0])
        left=Vector(curve(f,[(0,.288,1.103,.088),(20,.288,1.103,.088),
            (31,.417,1.077,.108),(44,.354,1.422,.272),(56,.07,1.277,.441),
            (72,.086,1.298,.435),(107,.164,1.273,.431),
            (130,.398,1.081,.184),(141,.398,1.081,.184),(159,.09,1.464,.394),
            (166,.052,1.479,.446),(173,.071,1.476,.44),(186,.065,1.269,.436),
            (197,.078,1.265,.547),(209,.241,1.297,.433),(222,.27,1.084,.275)]))
        yaw=curve(f,[(0,0),(31,-17),(56,5),(100,0),(132,15),(164,4),(187,1),(222,0)])[0]
        rig.key(f,{**arm('Right',right,rot@grab),**arm('Left',left,grab),
                   'Spine':(0,0,0),'Neck':(0,0,0),'Head':(15+5*sin(f*.04),yaw,-2*sin(f*.07))})
        for i,key in enumerate(('CubeA','CubeB')):
            t=(f-161-i*8)/30
            end=Vector((.016 if i else -.016,1.294,.524))
            if t<0:
                point=left+Vector((-.064+i*.021,-.004,.084))
            elif t<.24:
                point=Vector((end.x+.017*(1-t/.24),1.472+.427*t-4.87*t*t,end.z-.028*(1-t/.24)))
            else:
                point=end+Vector((0,.027*max(0,1-(t-.24)*7)*abs(sin((t-.24)*27)),0))
            size=max(.001,min(1,(f-140)/3,(186-f)/3))
            spin=max(0,min(.284,t))
            rig.key(f,{key:(spin*242,spin*595,spin*163)},{key:point},{key:(size,)*3})

def disc(name,label,bone):
    m=Mesh()
    m.lathe(0,0,[(-.002,.164),(.001,.164),(.003,.161)],"Shellac",80)
    for i in range(10):
        m.torus((0,0,.0034),.065+.0095*i,.00054,"Groove",72,4)
    m.lathe(0,0,[(.003,.058),(.004,.058)],label,48)
    m.torus((0,0,.0045),.05,.001,"Gilt",40)
    m.text("68",(0,.023,.005),.025,"Cream",.0005,(0,0,0))
    rig.part(m,name,bone)

def vinyl():
    disc("SleeveOld","LabelA","OldDisc")
    disc("SleeveNew","LabelB","Disc")
    m=Mesh()
    m.lathe(0,0,[(0,.029),(.058,.029),(.062,.025)],"Gilt",20)
    m.path([(0,0,.054),(-.006,-.084,.057),(-.06,-.175,.054),(-.074,-.187,.04)],.007,"Steel")
    m.box((-.078,-.187,.025),(.032,.041,.039),"Ink",.004)
    m.pipe((-.078,-.185,.002),(-.078,-.185,.01),.003,"Gilt")
    rig.part(m,"Stylus","Pickup")
    m=Mesh()
    m.lathe(0,0,[(0,.028),(.014,.029),(.042,.014),(.226,.013)],"Steel")
    m.box((0,.074,.218),(.04,.165,.036),"Gilt",.006)
    m.box((0,.131,.253),(.036,.065,.201),"Steel",.009)
    for s in (-1,1):
        m.pipe((0,0,.013),(.058*s,0,.012),.007,"Gilt")
        m.pipe((.058*s,0,.012),(.061*s,0,0),.005,"Ink")
    rig.part(m,"RecordArm","Gripper")
    rig.action("Select")
    # 138 frames, including returning the old record to the changer.
    for f in range(139):
        prev=curve(f,[(0,.145,1.239,.223),(20,.145,1.239,.223),(32,.145,1.357,.223),
                    (52,-.33,1.357,.176),(61,-.33,1.249,.176)])
        new=curve(f,[(0,-.33,1.249,.176),(73,-.33,1.249,.176),(84,-.33,1.356,.176),
                    (105,.145,1.356,.223),(119,.145,1.239,.223)])
        arm=prev if f<67 else new
        lift=curve(f,[(0,.143),(20,.008),(118,.008),(136,.152)])[0]
        swing=curve(f,[(0,-2),(7,-2),(20,79),(116,79),(133,-2),(138,-2)])[0]
        needle=curve(f,[(0,1.2406),(7,1.291),(131,1.291),(138,1.2406)])[0]
        rig.key(f,{'Pickup':(0,swing,0),'OldDisc':(0,min(f,18)*-4,0),'Disc':(0,max(0,f-119)*-4,0)},
                {'Disc':new,'OldDisc':prev,'Gripper':(arm[0],arm[1]+lift,arm[2]),'Pickup':(.359,needle,.091)})
    m=Mesh()
    # The origin is the steel point. Local +Y (-Z in Three.js) runs toward
    # the flight. The knurled barrel rests 78 mm back between the fingers.
    with m.at(rot=(-pi/2,0,0)):
        m.lathe(0,0,[(0,.0003),(.012,.002),(.047,.002)],"Steel",12)
        m.lathe(0,0,[(.044,.002),(.052,.0065),(.061,.007),(.094,.007),
                     (.108,.005),(.111,.0039)],"Gilt",16)
        for i in range(6):
            z=.061+i*.006
            m.lathe(0,0,[(z,.0071),(z+.0025,.0071)],"Ink",14)
        m.lathe(0,0,[(.108,.0041),(.122,.0036),(.181,.0026)],"Steel",12)
        for z in (.121,.126,.131):
            m.lathe(0,0,[(z,.0042),(z+.0024,.0042)],"Gilt",12)
        for a in range(4):
            with m.at(rot=(0,0,(a+.5)*pi/2)):
                m.panel([(0,0,.128),(.023,0,.149),(.026,0,.155),
                         (.019,0,.192),(.008,0,.184),(0,0,.181)],"Fletching",True)
                for y in (-.0002,.0002):
                    m.panel([(.003,y,.144),(.022,y,.161),(.021,y,.165),
                             (.003,y,.149)],"Gilt",True)
    m.finish("Dart")
    rig.action("Flight")
    for f in range(31):
        # A gentle spin around the instantaneous velocity vector. Damping
        # settles the flight as the tip reaches the board.
        t=f/30
        rig.key(f,{'Volley':(4*sin(3*tau*t)*(1-t),0,287*t)})
    rig.action("RecoverDart")
    for f in range(19):
        t=f/18
        # The last few frames drop the point straight down into its collar.
        u=min(1,t/.855)
        rig.key(f,locations={'Volley':(.028*sin(pi*t),.432*sin(pi*t),u*u*(3-2*u))})
    m=Mesh()
    m.lathe(0,0,[(-.234,.01),(-.107,.008),(0,.011)],"Spray",12)
    rig.part(m,"FaucetWater","Tap")
    rig.action("Water")
    for f in range(0,49,3):
        q=1+.101*sin(f*tau/12)
        rig.key(f,scales={'Tap':(q,1,q)})

def washroom_door():
    # Pocket doors leave both narrow approaches free. The recessed pulls
    # sit entirely inside the 142 mm wall when the doors are open.
    for sign,key in [(-1,'DoorWest'),(1,'DoorEast')]:
        m=Mesh()
        m.box((0,0,1.498),(1.058,.061,2.994),"DoorWood",.012)
        for side in (-1,1):
            with m.at((0,0,0),(0,0,0 if side==1 else pi)):
                for z,h in ((.58,.887),(1.985,1.608)):
                    with m.at((0,-.033,z),(pi/2,0,0)):
                        m.box((0,0,0),(.877,h,.016),"DoorField",.006,.078)
                        m.path(rc(0,0,.011,.44,h/2,.081,8),.007,"DoorGold",7,True)
                        m.path(rc(0,0,.012,.391,h/2-.055,.065,8),.0025,"DoorGold",6,True)
                for x in (-.48,.48):
                    m.pipe((x,-.037,.066),(x,-.037,2.927),.005,"DoorGold")
                with m.at((0,-.046,2.096),(pi/2,0,0)):
                    m.torus((0,0,0),.161,.008,"DoorGold",40)
                    m.torus((0,0,0),.185,.003,"DoorGold",40)
                    for j in range(24):
                        a=j*tau/24
                        end=.233+.049*(1-j%2)
                        m.pipe((.193*cos(a),.193*sin(a),0),(end*cos(a),end*sin(a),0),.004,"DoorGold",6)
                    m.text("W" if sign*side<0 else "C",(0,0,.004),.228,"DoorLight",.002,(0,0,0))
                x=-sign*side*.389
                m.box((x,-.037,1.133),(.129,.022,.47),"DoorGold",.01,.058)
                m.box((x,-.048,1.133),(.083,.012,.415),"DoorRecess",.005,.038)
                m.pipe((x,-.056,.977),(x,-.056,1.289),.012,"DoorGold",14)
                m.box((0,-.034,.063),(.971,.019,.075),"DoorGold",.006)
        rig.part(m,key+'Leaf',key)
    rig.action('OpenDoor')
    for f in range(0,22,3):
        t=f/21
        x=.53+1.086*t*t*(3-2*t)
        rig.key(f,locations={'DoorWest':(-x,0,5.87),'DoorEast':(x,0,5.87)})


service()
vinyl()
washroom_door()
rig.use("Serve")
scene.frame_end=222
export("Service",True)
