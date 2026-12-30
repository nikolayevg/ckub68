"""Six pocket chutes, the collecting tray, and airborne particles. Blender actions
store arc-length-sampled ball positions and rolling orientations, plus insect and dust loops.
"""
import os
import sys
import random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geometry import Mesh, Vector, start, export, material, tau, cos, sin, pi
from mathutils import Quaternion
from rigging import Rig


scene = start()
for row in [
    ("Track","af763b",.26,.42), ("TrackRim","f6c575",.3,.54),
    ("Basket","39211e"), ("FeltLiner","163e39"), ("Net","bc8756"),
    ("Moth","ffdc86",.36,0,1.45), ("Wing","fff0ce",.4,0,1.17,.82),
    ("Dust","fff2c0",.4,0,1.16,.65)
]:
    material(*row)
rng = random.Random(6811)
m = Mesh()
X = -1.99
# The collection tray is open to the player. There is room for 16 x 68 mm.
def tray(y):
    return .306-(y+.806)*.035


def lane(x,s):
    return (.465+.043*(x+1.76)) if s>0 else (.365+.063*(x+1.76))


def rails(path, side=False, supports=True):
    for s in (-1,1):
        wire = []
        for i,p in enumerate(path):
            a = Vector(path[max(0,i-1)])
            b = Vector(path[min(len(path)-1,i+1)])
            delta = b-a
            normal = Vector((-delta.y,delta.x,0)).normalized()
            wire.append(Vector(p)+normal*(.024*s)-Vector((0,0,.029)))
        m.path(wire,.0055,"TrackRim",8)
        m.path([p+Vector((0,0,-.013)) for p in wire], .007, "Track", 8)
    # The exposed tray has its own brackets. No rods through the open channel.
    if not supports:
        return
    for i in range(len(path)-1):
        a,b = Vector(path[i]), Vector(path[i+1])
        n = max(0, int((a-b).length/.45))
        for j in range(n):
            pos = a.lerp(b,(j+.5)/n)
            m.pipe(pos+Vector((0,0,-.037)),pos+Vector((0,0,-.063)),.045,"Basket",12)
            shift = Vector((.054,0,0)) if side else Vector((0,.054 if pos.y<0 else -.054,0))
            top = Vector((pos.x+shift.x,pos.y+shift.y,.645))
            m.path([pos-Vector((0,0,.049)),pos+shift-Vector((0,0,.049)),top],.007,"Track",8)
            m.pipe(top-Vector((0,0,.014)),top,.018,"TrackRim",10)


def basket(x,y,z):
    for s in range(10):
        a = tau*s/10
        for direction in (-1,1):
            pts = []
            for j in range(5):
                t = j/4
                r = .06-.009*t
                pts.append((x+r*cos(a+direction*t),y+r*sin(a+direction*t),.855+(z+.061-.855)*t))
            m.path(pts,.0024,"Net",5)
    for h in (.833,z+.063):
        m.torus((x,y,h),.059,.007,"Track",20)
    m.lathe(x,y,[(z+.064,.052),(.787,.056),(.857,.058)],"Basket",16,False,False)


# The far side crosses under the apron and merges before the last bend.
bend = [(-1.876+.114*cos(t),-.806+.114*sin(t),.347-(i/10)*.041)
        for i,t in enumerate([-pi/2-pi*j/20 for j in range(11)])]
common = bend+[(X,.56,tray(.56))]
cross = [(-1.76,.92,.465),(-1.82,.9,.455),(-1.846,.84,.447),
         (-1.846,-.816,.375),(-1.852,-.885,.36),bend[0]]
rails(cross,True)
rails(common,True,False)
for s in (-1,1):
    path=[(x,s*.92,lane(x,s)) for x in (1.763,0,-1.76)]
    if s<0:
        path.append(bend[0])
    rails(path)
    for x in (-1.763,0,1.763):
        basket(x,s*(.8755 if x else .9055),lane(x,s))
# Tray with sloped felt bed and a low brass lip, below the short rail.
with m.at((X,-.066,tray(-.066)),(-.035,0,0)):
    m.box((0,0,-.057),(.166,1.363,.045),"Basket",.011)
    m.box((0,0,-.037),(.119,1.344,.007),"FeltLiner")
    for s in (-1,1):
        m.box((s*.073,0,-.026),(.017,1.357,.066),"Basket",.005)
        m.box((s*.074,0,.008),(.019,1.361,.01),"TrackRim",.003)
        m.box((.063,s*.534,-.09),(.301,.052,.034),"Track",.006)
        m.box((.207,s*.534,.148),(.026,.05,.497),"Track",.006)
    m.box((0,.657,0),(.154,.043,.094),"Basket",.007)
    m.text("C L U B   6 8",(-.086,0,-.025),.044,"TrackRim",.001,(pi/2,0,-pi/2))
m.finish("BallReturn")
# Animation uses one marker per hole. Six identical marked balls are visible when
# scrubbing the Travel action in Blender. In-game the real numbered balls are used.
joints = [(f'Route{i}',None,0,0,0) for i in range(6)]
joints += [(f'Midge{i}',None,0,0,0) for i in range(12)]
joints += [(f'Drift{i}',None,0,0,0) for i in range(4)]
rig = Rig("Mechanism",joints)
for i in range(6):
    m = Mesh()
    m.orb((0,0,0),(.034,)*3,"Wing",12,8,True)
    rig.part(m,f'Traveller{i}',f'Route{i}')
for i in range(12):
    m = Mesh()
    m.orb((0,0,0),(.004,.006,.003),"Moth",6,4)
    for s in (-1,1):
        m.panel([(0,-.003,0),(.009*s,-.005,.005),(.008*s,.004,.004),(0,.003,0)],"Wing",True)
    rig.part(m,f'Moth{i}',f'Midge{i}',visible=False)
for i in range(4):
    m = Mesh()
    for j in range(117):
        x = rng.uniform(-1.42,7)
        y = rng.choice((-3.377,0,3.377))+rng.uniform(-1.05,1.05)-.28*(7.22-x)
        z = rng.uniform(1,3.71)-.336*(7.22-x)
        if z>.105:
            r = rng.uniform(.0015,.0048)
            m.orb((x,y,z),(r,r,r),"Dust",4,2)
    rig.part(m,f'Specks{i}',f'Drift{i}',visible=False)


def three(v):
    return Vector((v[0],v[2],-v[1]))


rig.action("Travel")
def trajectory(i, x, s):
    name = f"Route{i}"
    y = s*.92
    z = lane(x,s)
    first = (x,y,z)
    path = [first]
    if x>0:
        path.append((0,y,lane(0,s)))
    if x>=0:
        path.append((-1.76,y,lane(-1.76,s)))
    if s>0:
        path.extend(cross[1:])
    else:
        path.append(bend[0])
    path += common[1:]
    path = [three(p) for p in path]
    rotation = Quaternion()
    start = three((x,s*(.8755 if x else .9055),.934))
    n = round(((.934-z)*2/9.81)**.5*30)
    for f in range(n+1):
        t = f/n
        pos = start.lerp(path[0], t*t)
        rig.key(f,{name:rotation},{name:pos})
    frame, seg = n, 0
    # Use the same speed profile after each merge, regardless of pocket.
    # Tangential velocity rises down the slope, slows at the elbows and
    # eases off on the felt landing. One turn covers exactly 2*pi*34 mm.
    def velocity(p):
        if p.x < -1.98:
            return .68 if p.z < -.5 else .92
        if p.x < -1.76:
            return .9 if p.z>.78 else 1.23
        if p.x >= 0:
            return 1.15 if p.x<1 else .78
        return 1.37
    while seg<len(path)-1:
        dest=path[seg+1]
        delta=dest-pos
        initial, final=velocity(pos), velocity(dest)
        advance=max(1,round(60*delta.length/(initial+final)))
        current=pos.copy()
        axis=Vector((0,1,0)).cross(delta).normalized()
        for f in range(1,advance+1):
            t=f/advance
            distance=(2*initial*t+(final-initial)*t*t)/(initial+final)
            previous=pos
            pos=current.lerp(dest,distance)
            rotation=Quaternion(axis,(pos-previous).length/.034) @ rotation
            frame+=1
            rig.key(frame,{name:rotation},{name:pos})
        seg+=1
    print(name, "travel frames", frame)


# Same numbering as the physics holes array (Blender Y points away from the player).
for i, (x, s) in enumerate([(0,1),(-1.763,1),(-1.763,-1),(0,-1),(1.763,1),(1.763,-1)]):
    trajectory(i,x,s)

rig.action("Air")
for i in range(12):
    name = f"Midge{i}"
    r = rng.uniform(.146,.493)
    phase = rng.random()*tau
    for f in range(0,241,3):
        t = f*tau/240
        a = (2+i%4)*t+phase
        d = r+.059*cos(7*t+phase)+.029*sin(19*t)
        p = (cos(a)*d, -.137+.088*sin((4+i%3)*t+phase)+.04*cos(9*t+phase),sin(a)*d*.89)
        rig.key(f,{name:(14*sin(a),-a*180/pi,42*cos(21*t+phase))},{name:p},
                {name:(1,.53+.44*sin(31*t+phase),1)})
for i in range(4):
    name=f'Drift{i}'
    for f in range(0,241,10):
        a=f*tau/240+i*pi/2
        rig.key(f,locations={name:(.179*sin(a),.157*cos(a)+.03*sin(3*a),.118*cos(2*a))})
rig.use("Travel")
export("Mechanisms",True)
