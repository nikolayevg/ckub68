"""Interchangeable stylised portraits, cuts, facial hair and eyewear."""
from geometry import Mesh, circle, rc, pi, tau, sin, cos, material


# All portraits end at one shared seam. Each hairstyle continues from the exact
# same ring. There is no skin shell under the cap, even at the ear or nape.
N = 32
angles = [tau*i/N for i in range(N)]


def interp(table, u):
    for (a,x),(b,y) in zip(table,table[1:]):
        if u<=b:
            return x+(y-x)*max(0,(u-a)/(b-a))
    return table[-1][1]


def hairline(a):
    front = abs((a+1.5*pi)%tau-pi)
    return interp([(0,.222),(.38,.226),(.69,.214),(.82,.211),(.99,.158),
                   (1.17,.142),(1.376,.169),(1.57,.161),(1.94,.131),
                   (2.15,.087),(2.35,.067),(pi,.051)],front)


def skull(a,z,inflate=0,jaw=0):
    profile=[(-.025,.052,.061,-.053),(.003,.084,.104,-.027),(.046,.108,.126,-.011),
             (.094,.139,.137,-.002),(.128,.151,.15,.003),(.167,.148,.154,.009),
             (.228,.143,.151,.012),(.27,.118,.123,.014),(.298,.078,.084,.013),
             (.311,.022,.03,.01)]
    x,y,cy=[interp([(r[0],r[k]) for r in profile],z) for k in (1,2,3)]
    def shape(w):
        return (1 if w>0 else -1)*abs(w)**.79
    return (shape(cos(a))*(x+inflate+jaw),cy+shape(sin(a))*(y+inflate),z)


def head(rig, index):
    m = Mesh()
    jaw,chin = [(0,-.016),(.013,-.024),(-.019,-.009)][index]
    rings=[]
    for z in (chin,.003,.026,.046):
        rings.append([skull(a,z,0,jaw*(.4 if z<.002 else .86)) for a in angles])
    for t in (.23,.47,.69,.86,1.):
        rings.append([skull(a,.046+(hairline(a)-.046)*t,0,jaw*.86*(1-t)) for a in angles])
    m.loft(rings,"Skin",caps=False)
    m.panel(rings[0][::-1],"Skin")
    for s in (-1,1):
        m.orb((s*.149,.007,.117), (.029,.035,.052), "Skin", 10, 7)
        m.orb((s*.157,-.018,.118), (.015,.012,.029), "WarmSkin", 10, 5)
        m.orb((s*.144,-.025,.11), (.012,.009,.014), "Skin", 8, 5)
        # Sculpted eyebrows and a shallow crease below each eye.
        k = (.006,.012,-.003)[index]
        m.path([(s*.022,-.147,.177-k), (s*.051,-.144,.184), (s*.084,-.134,.19+k*.47),
                (s*.108,-.121,.181)], [.008,.011,.009,.002], "Brow", 6)
        if index==1:
            m.path([(s*.066,-.139,.107),(s*.093,-.126,.115),(s*.101,-.12,.119)],
                   [.001,.002,.0005], "WarmSkin", 5)
        if index==2:
            for j in range(3):
                m.orb((s*(.077+j*.012),-.135+j*.005,.111-(j%2)*.007),(.0028,)*3,"WarmSkin",6,4)
    if index==0:
        m.pipe((.082,-.145,.178),(.085,-.142,.194),.0032,"Skin",6)
    if index==1:
        m.path([(-.102,-.123,.191),(-.088,-.138,.173),(-.075,-.145,.156)], .0022, "WarmSkin", 4)
    # A wedge rather than a ball nose.
    depth = (.181,.19,.175)[index]
    w = (.022,.029,.019)[index]
    m.body([(.082,w*.63,.011,-.149),(.091,w,.023,-depth+.023),(.106,w*.86,.024,-depth+.023),
            (.147,w*.53,.013,-.143),(.175,w*.42,.009,-.139)], "Skin", 8, .77)
    for s in (-1,1):
        m.orb((w*s*.72,-.155,.09),(.005,.005,.0035),"WarmSkin",8,5)
    mouth = (.052,.043,.058)[index]
    m.path([(-.041,-.137,mouth-.002),(-.026,-.14,.049),(-.001,-.141,.048),
            (.021,-.141,.05),(.043,-.137,mouth+.002)], [.0015,.0031,.0038,.003,.0016], "Mouth", 6)
    m.path([(-.017,-.136,.038),(0,-.139,.036),(.022,-.136,.038)], [.001,.0035,.001], "WarmSkin", 6)
    rig.part(m, f"Portrait{index}", "Head", "face", index)

    eyes = Mesh()
    for s in (-1,1):
        with eyes.at((s*.063,-.14,0), (0,0,s*.199)):
            h = (.015,.012,.019)[index]
            eyes.orb((0,0,0), (.031,.010,h), "Ivory", 12, 6, True, .81)
            eyes.orb((-s*.003,-.009,0), (.012,.004,h*.97), "Iris", 12, 6, True)
            eyes.orb((-s*.003,-.0125,0), (.008,.002,h*.68), "Ink", 10, 5)
            eyes.orb((-.004,-.014,.005), (.0031,)*3, "EyeLight", 8, 4)
            eyes.path([(-s*.031,-.001,h*.44),(-s*.014,-.011,h*.889),
                       (s*.008,-.011,h*1.04),(s*.032,-.003,h*.62)],
                      [.001,.0028,.0036,.0014], "Brow", 6)
    rig.part(eyes, f"Gaze{index}", "Eyes", "face", index)


def hair(rig):
    for index in range(4):
        m = Mesh()
        # Matched hairline, soft volume at the temples, rounded occipital bone.
        loops=[]
        for t,offset in [(0,0),(.07,.0035),(.31,.006),(.58,.006),(.81,.007),(1,.011)]:
            loops.append([skull(a,hairline(a)+(.244-hairline(a))*t,offset) for a in angles])
        for z,offset in [(.264,.014),(.285,.016),(.307,.013),(.315,.006)]:
            loops.append([skull(a,z,offset) for a in angles])
        m.loft(loops,"HairFade",caps=False)
        m.panel(loops[-1],"Hair")
        if index == 0:
            # Brushed-back quiff with asymmetrical, sculpted ridges.
            for j in range(7):
                x = (j-3)*.039
                y = -.133+.039*abs(j-3)/3
                z = .302-.044*(abs(j-3)/3)**2
                with m.at((x,y+.093,z), (.29,.09,-.216)):
                    m.orb((0,0,0), (.056,.147,.059), "Hair", 10, 8, False, .76)
                m.path([(x-.009,y-.024,z-.003),(x-.003,y-.014,z+.017),
                        (x+.014,y+.056,z+.052),(x+.027,y+.119,z+.057),(x+.04,y+.176,z+.028)],
                       [.002,.005,.007,.005,.001], "HairLight", 6)
            for s in (-1,1):
                m.path([(s*.147,-.058,.175),(s*.155,-.039,.212),(s*.139,.04,.239),
                        (s*.108,.117,.231)], [.005,.012,.022,.014], "Hair", 8)
        elif index==1:
            m.body([(.218,.152,.162,.014),(.231,.159,.17,.014),
                    (.253,.155,.17,.02),(.288,.142,.159,.023),(.317,.102,.107,.015),
                    (.332,.051,.056,.018)], "Hair", 18, .76)
            for i in range(2):
                m.path([(.153,-.044,.191+i*.012),(.155,.008,.179+i*.012),(.149,.061,.17+i*.012)],
                       .0029, "Skin", 5)
        elif index==2:
            for i in range(12):
                a = tau*i/12
                m.orb((.117*cos(a),.019+.127*sin(a),.269+.018*cos(3*a)),
                      (.061,.066,.059+(i%3)*.005), "HairLight" if i%4==0 else "Hair", 9, 7)
            for i in range(7):
                a=tau*i/7
                m.orb((.063*cos(a),.016+.081*sin(a),.323),(.061,.07,.057),"Hair",9,6)
            m.orb((0,.012,.331),(.083,.084,.059),"HairLight",10,6)
        else:
            m.body([(.219,.163,.178,.017),(.267,.175,.185,.021),(.316,.159,.171,.025),
                    (.351,.12,.143,.04),(.371,.074,.081,.055),(.376,.034,.044,.058)],"Knit",20)
            m.body([(.201,.166,.178,.021),(.21,.178,.192,.021),(.259,.177,.19,.021),
                    (.267,.165,.183,.022)],"KnitBand",24)
            for i in range(36):
                a=tau*i/36
                m.pipe((.177*cos(a),.021+.191*sin(a),.215),(.176*cos(a),.021+.19*sin(a),.256),
                       .0021,"Knit",5)
            m.box((.012,-.172,.237),(.054,.009,.034),"Ivory",.003)
            m.text("68",(.012,-.178,.236),.034,"Ink",.001)
        rig.part(m, f"Haircut{index}", "Head", "hair", index)


def accessories(rig):
    for index in (1,2):
        m = Mesh()
        for s in (-1,1):
            with m.at((s*.069,-.164,.137), (pi/2,0,s*.083)):
                if index==1:
                    rim = rc(0,0,0,.052,.035,.016,5)
                    m.panel(rim,"Tint",True)
                    m.path(rim,.005,"Ink",7,True)
                    m.pipe((-s*.054,.032,0),(s*.059,.032,0),.006,"Ink",8)
                    m.orb((s*.043,.025,.004),(.005,.0027,.002),"Gilt",8,4)
                else:
                    m.torus((0,0,0),.044,.0034,"Gilt",28,7,.91)
                    m.panel(circle(0,0,0,.042,.038,28),"Glass",True)
            m.path([(s*.119,-.161,.153),(s*.147,-.119,.155),(s*.158,-.018,.161),(s*.162,.01,.14)],
                   .0047 if index==1 else .003,"Gilt",6)
        m.path([(-.022,-.168,.147),(0,-.176,.153),(.022,-.168,.147)],.0046,"Gilt",7)
        rig.part(m, f"Glasses{index}", "Head", "glasses", index)
    for k in (1,2):
        m = Mesh()
        m.path([(-.057,-.132,.047),(-.041,-.14,.061),(-.021,-.147,.067),(0,-.15,.068),
                (.021,-.147,.067),(.041,-.14,.061),(.057,-.132,.047)],
               [.002,.01,.011,.008,.011,.01,.002], "Brow", 7)
        if k==1:
            m.orb((0,-.126,.011),(.032,.015,.019),"Brow",10,6)
        else:
            beard=[]
            for t in (0,.23,.49,.79,1):
                arc=[]
                for j in range(-13,14):
                    u=abs(j/13)
                    a=j/13*1.52-pi/2
                    low=-.032+.127*u**2.6
                    high=.03+.113*u**2.8
                    z=low+t*(high-low)
                    x,y,_=skull(a,max(.006,z),.014+.009*sin(t*pi))
                    arc.append((x,y,z))
                beard.append(arc)
            m.loft(beard,"Hair",caps=False)
            m.panel(beard[0][::-1],"Hair")
            inner=[(x*.76,y*.77,z-.006) for x,y,z in beard[-1]]
            m.loft([beard[-1],inner],"Hair",caps=False)
        rig.part(m, f"FacialHair{k}", "Head", "beard", k)
    ear = Mesh()
    ear.orb((-.16,-.024,.084),(.008,.006,.008),"Gilt",10,6)
    with ear.at((.158,-.015,.071), (pi/2,0,.49)):
        ear.torus((0,0,0),.016,.003,"Gilt",16)
    rig.part(ear, "Earrings", "Head", "earring", 1)


def build(rig):
    for i in range(3):
        head(rig, i)
    hair(rig)
    accessories(rig)
