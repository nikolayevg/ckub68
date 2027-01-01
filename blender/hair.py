"""Curved hair guides and a continuous scalp, in the local frame of Head."""
from math import atan2, copysign, exp, hypot
from random import Random
from geometry import Mesh, Vector, bpy, material, pi, tau, cos, sin


# All portraits end at one shared seam. Each hairstyle continues from the exact
# same ring. There is no skin shell under the cap, even at the ear or nape.
N = 64
angles = [tau*i/N for i in range(N)]


def interp(table, u):
    for (a,x),(b,y) in zip(table,table[1:]):
        if u<=b:
            return x+(y-x)*max(0,(u-a)/(b-a))
    return table[-1][1]


def hairline(a):
    front = abs((a+1.5*pi)%tau-pi)
    # Receding temples, a short tapered sideburn in front of the ear and
    # a raised arch over the helix. The nape grows down behind both ears.
    return interp([(0,.227),(.29,.233),(.55,.23),(.72,.221),(.874,.216),
                   (.97,.184),(1.095,.157),(1.18,.131),(1.27,.152),
                   (1.405,.174),(1.57,.178),(1.752,.168),(1.914,.114),
                   (2.12,.084),(2.44,.059),(2.84,.052),(pi,.05)],front)


def skull(a,z,inflate=0,jaw=0):
    profile=[(-.025,.052,.061,-.053),(.003,.084,.104,-.027),(.046,.108,.126,-.011),
             (.094,.139,.137,-.002),(.128,.151,.15,.003),(.167,.148,.154,.009),
             (.228,.143,.151,.012),(.27,.118,.123,.014),(.298,.078,.084,.013),
             (.311,.022,.03,.01)]
    x,y,cy=[interp([(r[0],r[k]) for r in profile],z) for k in (1,2,3)]
    def shape(w):
        return (1 if w>0 else -1)*abs(w)**.79
    return (shape(cos(a))*(x+inflate+jaw),cy+shape(sin(a))*(y+inflate),z)

def ease(t):
    t = min(1,max(0,t))
    return t*t*(3-2*t)


def fit_temple(p):
    """Keep long tips free, but tuck their roots above the forehead and ears."""
    if p.z>.245:
        return p
    # Inverse of the superellipse used for the portrait. Clearance fades
    # away outside the skin, allowing a real overhang above the brows.
    x,y = (copysign(abs(q)**(1/.79),q) for q in (p.x/.149,(p.y-.01)/.156))
    line = hairline(atan2(y,x))
    margin = .15*(hypot(x,y)**.79-1)
    floor = line+.007-.082*ease((margin-.002)/.026)
    if p.y<-.103 and abs(p.x)<.115:
        floor = max(floor,.216)
    if abs(p.y-.008)<.066:
        floor = max(floor,.18-.13*ease((abs(p.y-.008)-.033)/.035))
    if p.z<floor+.005:
        p.z += max(0,floor+.005-p.z)*.84
    return p


def spline(points, samples):
    """Catmull-Rom interpolation of position, width and depth together."""
    for i in range(len(points)-1):
        a,b = points[max(0,i-1)],points[i]
        c,d = points[i+1],points[min(i+2,len(points)-1)]
        for j in range(samples):
            t = j/samples
            yield tuple(q+.5*t*(r-p+t*(2*p-5*q+4*r-s+t*(3*q-p-3*r+s)))
                        for p,q,r,s in zip(a,b,c,d))
    yield points[-1]


class Groom(Mesh):
    def __init__(self,index):
        super().__init__()
        self.index = index
        self.random = Random(68+index)
        self.uv = {}
        self.tint = {}
        self.wrap = {}

    def strand_ring(self,prev,points,mat,repeat=1):
        # Every vertex has longitudinal UVs. Share the vertices, even along
        # the UV seam, so normal interpolation remains continuous there.
        ids = self.verts(p[0] for p in points)
        for i,(_,u,v,shade) in zip(ids,points):
            self.uv[i] = u,v
            self.tint[i] = shade
        if prev:
            for j in range(len(ids)):
                if not j:
                    self.wrap[len(self.faces)] = repeat
                self.face((prev[j-1],prev[j],ids[j],ids[j-1]),mat,True)
        return ids

    def finish(self,*args,**kwargs):
        obj = super().finish(*args,**kwargs)
        data = obj.data
        uv = data.uv_layers.new(name='Direction')
        depth = data.color_attributes.new(name='Root shadow',type='BYTE_COLOR',domain='POINT')
        for v in data.vertices:
            value = self.tint.get(v.index,1)
            depth.data[v.index].color = (value,value,value,1)
        data.color_attributes.active_color = depth
        for face in data.polygons:
            wrap = self.wrap.get(face.index,0)
            for k,idx in enumerate(face.loop_indices):
                u,v = self.uv.get(data.loops[idx].vertex_index,(0,0))
                uv.data[idx].uv = (u+wrap if k in (1,2) else u,v)
        obj['hairlineVertices'] = N
        return obj

    def lock(self,points,across=(1,0,0),samples=3,n=10,shine=1,texture='Strands'):
        """A tapered, flattened lock. Guides are x, y, z and two radii in mm."""
        rows = list(spline(points,samples))
        path = [Vector(q[:3])*.001 for q in rows]
        u0 = self.random.random()
        wide = Vector(across)
        v = 0
        prev = None
        for i,(p,row) in enumerate(zip(path,rows)):
            w,h = max(.16,row[3]),max(.16,row[4])
            if i:
                v += (path[i]-path[i-1]).length*2.7
            t = i/(len(path)-1)
            # Parallel transport prevents twists where a guide curls over.
            tangent = (path[min(len(path)-1,i+1)]-path[max(0,i-1)]).normalized()
            up = tangent.cross(wide).normalized()
            wide = up.cross(tangent)
            band = []
            for j in range(n):
                a = tau*j/n
                pos = fit_temple(p+(wide*(w*cos(a))+up*(h*sin(a)))*.001)
                value = (.6+.39*abs(sin(a))**.45)*(.6+.4*sin(t*pi)**.48)*shine
                band.append((pos,u0+j/n,v,value))
            current = self.strand_ring(prev,band,texture)
            if not prev:
                self.face(current[::-1],texture,True)
            prev = current
        self.face(prev,texture,True)


def scalp(m):
    """One surface from the portrait seam to the crown, with no hidden head."""
    k = m.index
    # Bulk at the parietal ridge, height of the crown and swept crest in mm.
    volume,height,crest = [(12,104,27),(8,86,9),(24,120,23),(5,78,0),
                            (11,95,16),(8,91,1),(41,141,11),(13,110,43),
                            (4,77,0),(4,78,0),(24,117,15),(9,92,7)][k]
    prev = None
    curled = k in (2,6)
    clipped = k in (0,1,7,9,11)
    def ring(frac,lat):
        band = []
        for j,a in enumerate(angles):
            base = hairline(a)
            front = max(0,-sin(a))
            join = .24+.022*front**2
            if lat==0:
                z = base+(join-base)*frac
                f = max(ease((z-base)/.036),ease((frac-.25)/.75))
                expand = f*(.003+(volume*.001-.003)*ease((z-.167)/(join-.167)))
                # Ease into the crown with a vertical tangent to avoid a
                # visible horizontal break in specular light behind the ears.
                level = z+(.24-z)*ease((z-max(.183,base))/(join-max(.183,base)))
                x,y,_ = skull(a,level,expand)
                u = j/N
                v = frac*.46
            else:
                r = cos(lat)
                q = sin(lat)
                side = cos(a)
                bump = front**2*(1-.39*side)*q*r*1.93
                x,y,_ = skull(a,.24,volume*.001)
                x = x*r-(.022 if k==0 else .009 if k==4 else 0)*q*q
                y = .012+(y-.012)*r+.012*q*q-.001*crest*bump
                z = .24+(join-.24)*(1-q)**2+.001*(height*q+crest*bump*.57)
                if k in (4,10):
                    # An asymmetric part which continues from forehead to crown.
                    divide = .064-.13*y if k==4 else .005+.047*y
                    z -= (.016 if k==4 else .021)*exp(-((x-divide)/.021)**2)*q*ease((.136-y)/.066)
                if k==4:
                    z -= .009*q*side*r
                u = j/N
                v = .46+.54*lat/(pi/2)
            # On the sides the comb lines turn toward the back of the head.
            u -= (.23 if k in (0,5,7) else .14)*cos(a)*ease(v)+.012*sin(4*a+5*v)*v
            shade = .64+.23*ease(v*2)+.052*sin(a*7+v*1.9)
            if clipped:
                shade *= .9+.09*ease(v*3)
            if curled or k==11:
                w = ease((z-max(.178,base))/(join-max(.178,base)))
                fields = sin(103*x+54*y+sin(64*z))+cos(74*y+105*z)+sin(114*z-53*x+62*y)
                small = cos(181*y-157*x+141*z)*sin(201*x+149*z)
                d = w*((.004*fields+.006*small) if k==6 else .0047*fields+.003*small)
                if k==11:
                    d = w*.0028*sin(199*z+42*x-19*y+3*sin(24*y+16*x))
                vec = Vector((x,y-.012,max(0,z-.22))).normalized()
                x,y,z = Vector((x,y,z))+vec*d
                shade *= .84+min(.155,24*d)
            band.append(((x,y,z),u*8,v*.32 if k==9 else v,shade))
        return band
    for frac in [0,.061,.16,.28,.44,.61,.754,.861,.945,1.]:
        prev = m.strand_ring(prev,ring(frac,0),'HairFade',8)
    steps = 24 if curled or k==11 else 12
    for i in range(1,steps+1):
        lat = (pi/2-.022)*i/steps
        prev = m.strand_ring(prev,ring(1,lat),'HairFade',8)
    m.face(prev,'HairFade',True)

def swept(m, pomp=False):
    # The leading edge rolls back, then settles into the crown. The quiff
    # sweeps over one temple, the pompadour has a taller, straighter wave.
    for j,u in enumerate([-.98,-.84,-.59,-.36,-.19,.04,.33,.51,.77,.94]):
        a = u*u
        x = 119*u
        y = -140+44*a
        drop = a*(43 if pomp else 37)
        rise = (12 if pomp else 12*sin(2.4*u+.72))+m.random.uniform(-5,5)-drop
        flow = 7+5*cos(3*u) if pomp else 58+19*u-16*a
        w = m.random.uniform(26,38)-10*a
        depth = m.random.uniform(.71,1.08)
        m.lock([(x,y+21,236,10,3),
                (x-flow*.06,y-8,259+rise*.37,w*.64,6*depth),
                (x-flow*.46,y-(37 if pomp else 20),307+rise,w,12*depth),
                (x-flow*.94,-105+36*a,342+rise,w*1.14,12*depth),
                (x-flow,-42+24*a,346+rise*.84,w*1.18,13*depth),
                (.87*x-flow*.88,39,340+rise*.69,w,9),
                (.71*x-flow*.51,92,310+rise*.38,w*.7,6),
                (.69*x-flow*.36,117,270,3,1)],samples=4,shine=m.random.uniform(.82,1))
    for s in (-1,1):
        # A soft temple contour covering the lower ends of the crown guides.
        m.lock([(s*116,-87,211,4,1),(s*135,-77,230,14,4),
                (s*147,-35,252,19,6),(s*143,39,237,17,5),
                (s*102,102,216,15,4),(s*77,125,203,3,1)],(0,0,1))
    if not pomp:
        # A single diagonal wave blends into the part under the longer crest.
        m.lock([(81,-117,246,7,3),(66,-145,269,17,7),(27,-160,297,23,9),
                (-27,-147,320,29,10),(-81,-110,336,19,7),(-104,-67,330,13,5),
                (-117,-18,307,2,1)],(0,0,1),5,12)
        m.lock([(75,-127,244,3,1),(42,-154,259,7,4),(8,-167,282,10,5),
                (-49,-136,315,14,4),(-98,-104,307,5,3),
                (-121,-66,293,2,1)],(0,0,1),4)
        m.lock([(-47,-127,338,4,2),(-101,-132,304,16,6),
                (-133,-105,268,16,7),(-142,-83,234,7,3),(-134,-84,212,.5,.5)],(0,0,1),5)


def crop(m):
    # Broken fringe with a small amount of wave and irregular tapered tips.
    for j in range(14):
        u = (j-6.5)/6.5
        x = u*123
        y = -145+48*u*u
        fall = 16*u*u
        offset = 13*sin(j*.92)+m.random.uniform(-7,7)
        end = 221+m.random.uniform(-6,7)+4*sin(j)
        m.lock([(x*.66,88,279,3,2),(x*.74,25,326-fall,16,6),
                (x*.92+offset,-56,322-1.42*fall,22,10),
                (x+offset,y+23,288-fall,20,11),(x,y-8,250-.58*fall,16,8),
                (x-8,y-7,end+7,9,4),(x-16,y-4,end,.4,.4)],
               samples=3,n=8,shine=.88+.093*sin(j))
    for i in [3,6,10]:
        x = (i-6)*17
        y = -152+x*x*.0025
        m.lock([(x+2,y,266,3,2),(x-5,y-7,248,4,3),(x-11,y-3,225,2,1.3),
                (x-19,y+1,216,.2,.2)],samples=3,n=6)


def parted(m):
    # Fan the long section over the forehead. Narrower sections at the
    # opposite temple flow away from the same distinct parting.
    for i in reversed(range(10)):
        f = i/9
        y = -137+249*f
        z = 321-36*(f-.5)**2*4+3*sin(7*i)
        m.lock([(68-.14*y,y+8,z-26,3,2),(50-.13*y,y-5,z+4,15,8),
                (4-.07*y,y-13,342-31*(2*f-1)**2,24,10),
                (-65,y-11,329-31*(2*f-1)**2,25,13),
                (-122+27*(2*f-1)**2,y+2,286-24*(2*f-1)**2,25,12),
                (-151+41*(2*f-1)**2,y+22,242-15*f,15,6),
                (-128+46*(2*f-1)**2,y+34,211,4,2)],(0,1,0),4,10,1-.08*(i%3))
    for i in range(7):
        f = i/6
        y = -111+199*f+2*sin(4*i)
        z = 317-42*(2*f-1)**2
        m.lock([(66-.1*y,y+1,z-19,4,1),(83-.12*y,y,z,16,7),
                (129-17*(2*f-1)**2,y+4,z-17,21,11),
                (148-32*(2*f-1)**2,y+24,249+6*sin(5*i),24,8),
                (126-32*(2*f-1)**2,y+57,213+8*sin(4*i),3,1)],(0,1,0),4)
    m.lock([(80,-97,264,5,3),(68,-139,285,15,9),(24,-157,283,22,11),
            (-38,-157,265,23,11),(-99,-135,250,20,9),(-131,-85,230,9,4),
            (-138,-54,208,2,1)],(0,0,1),5)
    m.lock([(62,-141,271,3,2),(9,-159,253,8,4),(-70,-151,234,7,4),
            (-112,-117,223,.3,.2)],(0,0,1),4,8)


def curtains(m):
    for s in (-1,1):
        for i in reversed(range(8)):
            f = i/7
            y = -138+244*f
            arch = sin(f*pi)
            z = 306+37*arch-(7 if s>0 else 0)
            m.lock([(s*9,y+13,z-28,3,2),(s*17,y+2,z-3,20,7),
                    (s*58,y-16,z+10,23,14),(s*110,y-14,z-4,25,15),
                    (s*(139+23*arch),y+9,z-53,28,14),
                    (s*(144+21*arch),y+18,218-16*f,23,11),
                    (s*(129+37*arch),y+32,204-25*f,13,5),
                    (s*(118+40*arch),y+46,196-26*f,.6,.4)],(0,1,0),4,10,.89+.1*sin(i))
        m.lock([(s*3,-109,268,2,2),(s*22,-158,291,16,9),
                (s*51,-171,277,19,10),(s*87,-157,239,17,9),
                (s*125,-134,215,12,6),(s*142,-91,219,.4,.4)],(0,0,1),4)
        m.lock([(s*11,-147,275,2,1),(s*29,-172,261,8,5),
                (s*55,-174,232,6,3),(s*83,-163,213,.2,.2)],(0,0,1),4,8)


def chignon(m):
    # Comb the hair from the temples to a tied twist high at the back.
    for j in range(13):
        u = (j-6)/6
        x = 133*u
        y = -131+72*u*u
        d = 48*u*u
        m.lock([(x,y+13,223-.57*d,4,2),(x*1.08,y-11,257-.48*d,17,6),
                (x*1.1,y+24,296-.75*d,23,8),(x*.98,-13,332-d,22,7),
                (x*.87,69,323-.72*d,19,6),(x*.52,126,299-.28*d,13,6),
                (x*.15,151,284,3,1)],samples=4,n=8,shine=.92+.07*cos(3*j))
    for s in (-1,1):
        for i in range(4):
            z = 195+i*14
            m.lock([(s*125,-62,z,4,1),(s*149,-31,z+3,16,4),(s*146,48,z+12+i*4,20,3.8),
                    (s*114,111,z+29+i*5,21,5),(s*61,149,z+47+i*3,18,4),
                    (s*24,155,274+i*3,3,1)],(0,0,1),3,8)
    with m.at((0,.145,.284),(pi/2,0,0)):
        m.torus((0,0,0),.051,.008,'Ink',32)
    for j in range(9):
        a = j*tau/9
        path = []
        for i in range(7):
            t = i/6
            b = a+t*2.7
            r = 17+46*sin(t*pi)
            path.append((r*cos(b),127+104*t,299+r*sin(b),11+14*sin(t*pi),6+11*sin(t*pi)))
        m.lock(path,(-sin(a),0,cos(a)),3,10)

def curls(m, tight=False):
    # Nest short curved guides in the surface. The root and tip both turn
    # inward. Stagger each neighboring row to break up the silhouette.
    if tight:
        bands = [(.06,30),(.27,29),(.52,26),(.76,20),(.97,16),(1.21,11),(1.45,5)]
    else:
        bands = [(-.022,17),(.338,15),(.72,12),(1.05,9),(1.4,5)]
    noise = m.random.uniform
    for row,(angle,count) in enumerate(bands):
        for j in range(count):
            a = (j+.42*row+noise(-.12,.12))*tau/count
            b = angle+noise(-.141,.135)
            r,q = cos(b),sin(b)
            base = 41 if tight else 24
            crest = max(0,-sin(a))**2*(1-.39*cos(a))*q*r*1.93*(11 if tight else 23)
            pivot = Vector(((136+base)*cos(a)*r,12+(144+base)*sin(a)*r-crest,
                            240+(141 if tight else 120)*q+crest*.57))
            normal = Vector((r*cos(a),r*sin(a),q))
            right = Vector((-sin(a),cos(a),0))
            up = normal.cross(right)
            twist = noise(-1.3,1.3)
            d = noise(.83,1.13)
            width = (10.4 if tight else 19)*d
            radius = (14 if tight else 31)*d
            spin = m.random.choice([-1,1])
            guide = []
            bend = noise(2.86,5.19)
            for t in (0,.16,.29,.45,.62,.79,.93,1):
                alpha = twist+spin*t*bend
                crest = sin(t*pi)**.58
                v = pivot+(right*cos(alpha)+up*sin(alpha-.46*t))*(radius*(1.18-.48*t))
                v += normal*(width*(1.9*crest-1.48)+4*t-20*max(0,1-t*6))
                guide.append((*v,width*(.25+.94*crest),width*(.13+.69*crest)))
            m.lock(guide,normal,1 if tight else 2,6 if tight else 8,
                   noise(.77,1),'Coils' if tight else 'Strands')
    if not tight:
        for i in range(-2,3):
            x = i*46+noise(-5,6)
            y = -158+i*i*6+noise(-4,5)
            z = 230+noise(-5,15)
            m.lock([(x-21,y+25,270,5,4),(x,y-6,266,16,10),
                    (x+17,y-14,z+16,17,9),(x+noise(0,16),y-12,z-7,13,8),
                    (x-10,y-7,z-12,8,5),(x-17,y-6,z-6,.6,.4)],(0,1,0),3,9)


def wave(m):
    # Soft brushed waves turn towards one temple and run into the fade.
    for j in range(10):
        f = j/9
        y = -139+267*f
        lift = 46*sin(pi*f)**.78
        w = 92+.94*lift
        m.lock([(-w,y+17,241,4,2),(-.83*w,y-3,267+lift*.54,19,6),
                (-.43*w,y-11,277+lift*.96,21,9),(4,y-8,292+lift,23,10),
                (.52*w,y+14,280+lift*.83,21,8),(.89*w,y+11,258+lift*.52,18,6),
                (w,y+4,233,4,1)],(0,1,0),3,8)


def beanie(m):
    m.body([(.258,.138,.152,.017),(.238,.165,.178,.017),(.265,.178,.187,.021),(.293,.172,.181,.024),
            (.326,.154,.165,.029),(.353,.119,.14,.037),(.374,.076,.085,.05),
            (.38,.036,.044,.058),(.375,.012,.014,.061)],'Knit',48)
    m.body([(.259,.157,.171,.018),(.238,.165,.181,.018),(.216,.168,.182,.018),(.216,.172,.186,.018),(.224,.18,.194,.018),
            (.248,.181,.194,.019),(.26,.177,.19,.021),(.266,.168,.184,.023)],'KnitBand',56)
    for i in range(82):
        a = tau*i/82
        m.path([(.172*cos(a),.018+.187*sin(a),.218),(.18*cos(a),.019+.194*sin(a),.226),
                (.181*cos(a),.02+.194*sin(a),.25),(.176*cos(a),.021+.189*sin(a),.262)],
               [.0005,.0021,.002,.0005],'Knit',5)
    m.box((.012,-.176,.237),(.054,.009,.034),'Ivory',.004)
    m.text("68",(.012,-.181,.236),.034,'Ink',.001)


def fedora(m):
    with m.at((0,.009,.237),(.03,.065,0)):
        # Curled side brim, dipped front, indented crown and a satin hat band.
        profile = [(.022,.118,.125),(0,.154,.163),(-.004,.243,.258),(-.002,.249,.263),(.004,.25,.264),
                   (.008,.244,.259),(.014,.179,.19),(.018,.169,.185),
                   (.095,.162,.174),(.125,.151,.158),(.136,.134,.144),(.132,.12,.126),
                   (.111,.081,.109),(.105,.058,.081)]
        loops = []
        for z,rx,ry in profile:
            ring = []
            for a in angles:
                f = ease((rx-.179)/.065)
                pinched = .016*ease((z-.06)/.067)*max(0,-sin(a))
                ring.append(((rx-pinched)*cos(a),ry*sin(a),z+f*(.017*cos(a)**2+.013*sin(a))))
            loops.append(ring)
        m.loft(loops,'Knit')
        m.body([(.016,.171,.187),(.022,.174,.188),(.057,.172,.184),(.063,.168,.182)],'KnitBand',48)
        m.box((.167,-.04,.041),(.017,.063,.036),'Gilt',.005)
        m.path([(.163,-.053,.046),(.174,.002,.121),(.178,.067,.153)],[.006,.014,.001],'Cream')


def hair(rig,choices=range(12)):
    # Independent materials keep dye and texture on the scalp separate from
    # the eyebrows, beard and moustache which also use the selected colour.
    for key,rough,texture in [('HairFade',.8,'short'),('Strands',.55,'long'),('Coils',.73,'curl')]:
        mat = bpy.data.materials.get(key) or material(key,'322327',rough)
        mat['fibers'] = texture
    cuts = [swept,crop,curls,beanie,parted,chignon,lambda m:curls(m,True),
            lambda m:swept(m,True),fedora,None,curtains,wave]
    for index in choices:
        m = Groom(index)
        scalp(m)
        if cuts[index]:
            cuts[index](m)
        rig.part(m,f'Haircut{index}','Head','hair',index)
