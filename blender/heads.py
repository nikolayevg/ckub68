"""Interchangeable stylised portraits, facial hair and eyewear."""
from geometry import Mesh, circle, rc, pi, tau, sin, cos
from hair import angles, ease, hair, hairline, skull


def brow(m,s,index,jaw):
    # Taper the ends into the actual forehead profile. In particular the
    # square and narrow portraits have different depths near the temples.
    tilt = (.003,.007,-.002,.01,.001)[index]
    thickness = (.0077,.008,.006,.0102,.0069)[index]
    sections = [(0,1)]
    if index==0 and s==1:
        sections = [(0,.628),(.678,1)]
    for start,end in sections:
        rings = []
        for i in range(13):
            u = start+(end-start)*i/12
            x = .023+.088*u
            z = .178+.014*sin(u*2.39)+tilt*(2*u-1)-.009*ease((u-.66)/.34)
            radius = thickness*(.6+.38*ease(u/.22))*(1-.89*ease((u-.54)/.46))
            rx,_,_ = skull(0,z,jaw=jaw*.207)
            _,front,_ = skull(-pi/2,z)
            _,cy,_ = skull(0,z)
            y = cy+(front-cy)*(1-(x/rx)**(2/.79))**(.79/2)
            rings.append([(s*x,y-.0008+min(radius,.005)*cos(a),z+s*radius*sin(a))
                          for a in (k*tau/10 for k in range(10))])
        m.loft(rings,'Brow')


def head(rig, index):
    m = Mesh()
    jaw,chin = [(0,-.016),(.013,-.024),(-.019,-.009),(.007,-.021),(-.008,-.024)][index]
    rings=[]
    for z in (chin,.003,.026,.046):
        rings.append([skull(a,z,0,jaw*(.4 if z<.002 else .86)) for a in angles])
    for t in (.13,.26,.38,.49,.61,.72,.84,.93,1.):
        rings.append([skull(a,.046+(hairline(a)-.046)*t,0,jaw*.86*(1-t)) for a in angles])
    m.loft(rings,"Skin",caps=False)
    m.panel(rings[0][::-1],"Skin")
    for s in (-1,1):
        m.orb((s*.149,.007,.117), (.029,.035,.052), "Skin", 24, 16)
        m.orb((s*.162,-.013,.118), (.014,.014,.028), "WarmSkin", 16, 11)
        m.orb((s*.151,-.023,.11), (.012,.009,.014), "Skin", 14, 8)
        # Sculpted eyebrows and a shallow crease below each eye.
        brow(m,s,index,jaw)
        if index in (1,3):
            m.path([(s*.066,-.139,.107),(s*.093,-.126,.115),(s*.101,-.12,.119)],
                   [.001,.002,.0005], "WarmSkin", 5)
        if index==2:
            for j in range(3):
                m.orb((s*(.077+j*.012),-.135+j*.005,.111-(j%2)*.007),(.0028,)*3,"WarmSkin",6,4)
        if index==3:
            m.path([(s*.034,-.142,.092),(s*.054,-.138,.079),(s*.063,-.13,.052)],
                   [.0006,.0023,.001],"WarmSkin")
        if index==4 and s==1:
            m.orb((.082,-.132,.085),(.004,.003,.004),"Brow",10,6)
    if index==1:
        m.path([(-.102,-.123,.191),(-.088,-.138,.173),(-.075,-.145,.156)], .0022, "WarmSkin", 4)
    # A wedge rather than a ball nose.
    depth = (.181,.19,.175,.186,.19)[index]
    w = (.022,.029,.019,.032,.018)[index]
    m.body([(.082,w*.63,.011,-.149),(.091,w,.023,-depth+.023),(.106,w*.86,.024,-depth+.023),
            (.147,w*.53,.013,-.143),(.175,w*.42,.009,-.139)], "Skin", 16, .77)
    for s in (-1,1):
        m.orb((w*s*.72,-.155,.09),(.005,.005,.0035),"WarmSkin",8,5)
    mouth = (.052,.043,.058,.048,.061)[index]
    m.path([(-.041,-.137,mouth-.002),(-.026,-.14,.049),(-.001,-.141,.048),
            (.021,-.141,.05),(.043,-.137,mouth+.002)], [.0015,.0031,.0038,.003,.0016], "Mouth", 6)
    m.path([(-.017,-.136,.038),(0,-.139,.036),(.022,-.136,.038)], [.001,.0035,.001], "WarmSkin", 6)
    rig.part(m, f"Portrait{index}", "Head", "face", index)

    eyes = Mesh()
    for s in (-1,1):
        with eyes.at((s*.063,-.14,0), (0,0,s*.199)):
            h = (.015,.012,.019,.013,.017)[index]
            eyes.orb((0,0,0), (.031,.010,h), "Ivory", 18, 12, True, .93)
            eyes.orb((-s*.003,-.009,0), (.012,.004,h*.97), "Iris", 18, 10, True)
            eyes.orb((-s*.003,-.0125,0), (.008,.002,h*.68), "Ink", 16, 9)
            eyes.orb((-.004,-.014,.005), (.0031,)*3, "EyeLight", 8, 4)
            eyes.path([(-s*.031,-.001,h*.44),(-s*.014,-.011,h*.889),
                       (s*.008,-.011,h*1.04),(s*.032,-.003,h*.62)],
                      [.001,.0028,.0036,.0014], "Brow", 6)
    rig.part(eyes, f"Gaze{index}", "Eyes", "face", index)


def accessories(rig):
    for index in (1,2,3):
        m = Mesh()
        for s in (-1,1):
            with m.at((s*.069,-.164,.137), (pi/2,0,s*.083)):
                if index==1:
                    rim = rc(0,0,0,.052,.035,.016,5)
                    m.panel(rim,"Tint",True)
                    m.path(rim,.005,"Ink",7,True)
                    m.pipe((-s*.054,.032,0),(s*.059,.032,0),.006,"Ink",8)
                    m.orb((s*.043,.025,.004),(.005,.0027,.002),"Gilt",8,4)
                elif index==2:
                    m.torus((0,0,0),.044,.0034,"Gilt",28,7,.91)
                    m.panel(circle(0,0,0,.042,.038,28),"Glass",True)
                else:
                    rim=[(.057*cos(a),.047*sin(a)+s*.009*cos(a),0) for a in angles]
                    m.panel(rim,"Tint",True)
                    m.path(rim,.0034,"Gilt",8,True)
                    m.pipe((-s*.068,.036,0),(s*.047,.041,0),.0032,"Gilt")
            m.path([(s*.119,-.161,.153),(s*.147,-.119,.155),(s*.158,-.018,.161),(s*.162,.01,.14)],
                   .0047 if index==1 else .003,"Gilt",6)
        m.path([(-.022,-.168,.147),(0,-.176,.153),(.022,-.168,.147)],.0046,"Gilt",7)
        rig.part(m, f"Glasses{index}", "Head", "glasses", index)
    for k in range(1,7):
        m = Mesh()
        if k==1:
            m.orb((0,-.125,.006),(.037,.028,.029),"Brow",18,10)
        elif k==4:
            m.body([(-.078,.014,.021,-.104),(-.059,.038,.033,-.103),(-.014,.078,.045,-.099),
                    (.012,.079,.047,-.098),(.031,.058,.023,-.124)],"Hair",24,.84)
            for i in (-1,0,1):
                m.path([(.024*i,-.145,.021),(.023*i,-.151,-.013),(.011*i,-.128,-.069)],
                       [.002,.005,.001],"HairLight",6)
        elif k==5:
            for s in (-1,1):
                m.path([(.136*s,-.067,.184),(.141*s,-.064,.127),(.13*s,-.075,.081),
                        (.105*s,-.096,.055),(.084*s,-.117,.05)],[.009,.017,.024,.022,.005],"Hair",10)
        else:
            beard=[]
            for t in (0,.23,.49,.79,1):
                arc=[]
                for j in range(-13,14):
                    u=abs(j/13)
                    a=j/13*1.52-pi/2
                    low=(-.021 if k==3 else -.046 if k==6 else -.035)+.126*u**2.6
                    high=(.007 if k==6 else .029)+.113*u**2.8
                    z=low+t*(high-low)
                    x,y,_=skull(a,max(.005,z),(.009 if k==3 else .014+.009*sin(t*pi)))
                    arc.append((x,y,z))
                beard.append(arc)
            m.loft(beard,"Hair",caps=False)
            m.panel(beard[0][::-1],"Hair")
            inner=[(x*.76,y*.77,z-.006) for x,y,z in beard[-1]]
            m.loft([beard[-1],inner],"Hair",caps=False)
        rig.part(m, f"FacialHair{k}", "Head", "beard", k)
    for k in range(1,6):
        m=Mesh()
        moustache(m,k)
        rig.part(m, f"Moustache{k}", "Head", "moustache", k)
    ear = Mesh()
    ear.orb((-.16,-.024,.084),(.008,.006,.008),"Gilt",10,6)
    with ear.at((.158,-.015,.071), (pi/2,0,.49)):
        ear.torus((0,0,0),.016,.003,"Gilt",16)
    rig.part(ear, "Earrings", "Head", "earring", 1)


def moustache(m,k):
    for s in (-1,1):
        points=[(0,-.151,.066),(.018*s,-.151,.068),(.039*s,-.147,.065),(.057*s,-.139,.054)]
        radii={1:[.006,.011,.012,.003],2:[.002,.004,.004,.001],3:[.006,.012,.014,.009],
               4:[.011,.016,.016,.011],5:[.007,.012,.012,.011]}[k]
        if k==3:
            points+=[(.079*s,-.137,.057),(.089*s,-.134,.071),(.084*s,-.131,.079),(.075*s,-.132,.076)]
            radii+=[.007,.005,.003,.0006]
        if k==5:
            points+=[(.059*s,-.141,.03),(.052*s,-.128,.006)]
            radii+=[.011,.006]
        m.path(points,radii,"Brow",10)


def build(rig):
    for i in range(5):
        head(rig, i)
    hair(rig)
    accessories(rig)
