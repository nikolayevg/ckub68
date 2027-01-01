"""Clothes in metres. Slot numbers are also used by the game and server."""
from math import asin, copysign
from geometry import Mesh, Vector, circle, pi, tau, cos, sin


def band(m, z, h, width, depth, mat, y=0, power=.86, n=16):
    m.body([(z,width,depth,y),(z+h,width,depth,y)],mat,n,power)


def knit(m, profile, n=20, power=.89, shoulder=0):
    """Sew cuffs and stripes into a single loft, with a colour per interval."""
    for i, (z,w,d,mat) in enumerate(profile):
        x = -.023*shoulder*min(1,max(0,(z+.075)/.123))
        ring = m.verts(circle(x,0,z,w,d,n,power))
        if i:
            for j in range(n):
                m.face((prev[j-1],prev[j],ring[j],ring[j-1]),mat,True)
        else:
            m.face(ring[::-1],mat)
        prev = ring
    m.face(ring,mat)


class Chest:
    """The cut of the shirt and all of its trim share one chest profile."""
    def __init__(self,m,k):
        self.m = m
        self.power = .81
        self.vest = k==1
        self.dress = k in (1,4,7)
        self.tip = .184 if self.vest else .165
        shirt = "Ink" if k==7 else "Cream"
        # Include the V in the surface topology. Every row has two seams
        # separating the jacket from the shirt, so no underlayer can poke out.
        if self.vest:
            profile = [(.034,.18,.122),(.039,.186,.131),(.094,.183,.131),
                       (self.tip,.178,.129),(.255,.186,.134),(.32,.204,.144),
                       (.381,.221,.15),(.412,.227,.146),(.437,.227,.139)]
        elif self.dress:
            profile = [(-.063,.212,.142),(-.057,.218,.148),(-.011,.213,.147),(.032,.2,.142),
                       (.097,.193,.135),(self.tip,.194,.137),(.233,.201,.141),
                       (.31,.224,.15),(.381,.235,.155),(.412,.239,.151),(.437,.24,.143)]
        else:
            base = {
                0:[(.034,.209,.148),(.062,.214,.151),(.116,.21,.15)],
                2:[(.026,.206,.145),(.091,.204,.144)],
                3:[(-.012,.205,.149),(.058,.203,.146)],
                5:[(.014,.198,.146),(.073,.193,.136)],
                6:[(-.043,.208,.139),(-.034,.212,.143),(.013,.202,.147),(.072,.197,.137)]
            }
            fit = .01 if k in (5,6) else 0
            profile = base[k]+[(.218,.206-fit,.145-fit*.4),(.301,.222-fit,.152-fit*.4),
                               (.37,.235-fit,.156-fit*.4),(.415,.242-fit,.15),(.437,.239-fit,.143)]
        self.profile = profile+[(.453,.226,.134),(.465,.202,.124),(.477,.163,.114),
                                (.49,.124,.104),(.497,.106,.098)]
        if not self.dress:
            hems = {
                0:[(-.047,.209,.139,"Trim"),(-.042,.213,.143,"Trim"),
                   (-.033,.212,.143,"Trim"),(-.025,.211,.143,"Cream"),
                   (-.014,.21,.143,"Trim"),(-.006,.209,.143,"Cream"),(.015,.207,.143,"Trim")],
                2:[(-.056,.211,.14,"Trim"),(-.051,.218,.145,"Trim"),(.002,.208,.143,"Trim")],
                3:[(-.085,.218,.15,"Trim"),(-.08,.222,.153,"Trim"),(-.064,.22,.153,"Trim")],
                5:[(-.045,.207,.139,"Trim"),(-.04,.213,.146,"Trim"),(-.005,.208,.146,"Trim")],
                6:[]
            }
            hem = hems[k]
            knit(m,hem+[(z,w,d,"Jacket") for z,w,d in self.profile],28,self.power)
            self.profile = [(z,w,d) for z,w,d,_ in hem]+self.profile
            return
        def size(x):
            return copysign(abs(x)**self.power,x)
        for i,(z,w,d) in enumerate(self.profile):
            a = asin((self.opening(z)/w)**(1/self.power))
            # Angles from the left armpit via the front to the right, then back.
            c = (.08+.66*min(1,max(0,(z-.32)/.134))) if self.vest else .39
            sections = ((-pi,-pi+c,3),(-pi+c,-pi/2-a,3),(-pi/2-a,-pi/2+a,8),
                        (-pi/2+a,-c,3),(-c,0,3),(0,c,3),(c,pi-c,8),(pi-c,pi,3))
            loop = []
            for start,end,count in sections:
                for j in range(count):
                    theta = start+(end-start)*j/count
                    loop.append((w*size(cos(theta)),d*size(sin(theta)),z))
            ring = m.verts(loop)
            if i:
                for j in range(len(ring)):
                    bib = z>self.tip and 6<j<=14
                    shoulder = self.vest and z>.32 and (j<=3 or 17<j<=23 or j>31)
                    mat = "Trim" if k==7 and z<=-.011 else "Jacket"
                    m.face((prev[j-1],prev[j],ring[j],ring[j-1]),
                           shirt if bib or shoulder else mat,True)
            else:
                m.face(ring[::-1],"Jacket")
            prev = ring
        m.face(ring,shirt)

    def opening(self,z):
        width = .093 if self.vest else .099
        if z>.415:
            return width-(z-.415)*.37
        return max(.003,width*(z-self.tip)/(.415-self.tip))

    def point(self,x,z,lift=.004):
        # Fit topstitching, lapels and pockets to the same superellipse.
        for (z0,w0,d0),(z1,w1,d1) in zip(self.profile,self.profile[1:]):
            if z<=z1:
                break
        t = min(1,max(0,(z-z0)/(z1-z0)))
        w,d = w0+t*(w1-w0),d0+t*(d1-d0)
        p = self.power/2
        y = -d*max(0,1-(abs(x)/w)**(1/p))**p
        return (x,y-lift,z)

    def trim(self,points,r,mat,s=1,lift=.004):
        self.m.path([self.point(s*x,z,lift) for x,z in points],r,mat,7)

    def inset(self,rows,mat,s=1,lift=.004,roll=.002,n=5):
        """Drape each row of a folded panel over the curved shirt."""
        for i,(z,left,right) in enumerate(rows):
            points = [self.point(s*(left+(right-left)*j/n),z,lift+roll*sin(pi*j/n))
                      for j in range(n+1)]
            if s<0:
                points.reverse()
            ring = self.m.verts(points)
            if i:
                for j in range(n):
                    self.m.face((prev[j],prev[j+1],ring[j+1],ring[j]),mat,True)
            prev = ring

def bow_tie(chest,k):
    m = chest.m
    # Folded silk wings, with a tucked centre sitting above the collar.
    mat, knot = ("Trim","Ink") if k==1 else ("Ink","Trim")
    for s in (-1,1):
        with m.at(chest.point(.01*s,.435,.024),(0,s*pi/2,s*.137)):
            m.body([(-.006,.011,.007),(.013,.016,.009),
                    (.044,.028,.013),(.055,.029,.012),(.06,.024,.009)],mat,16,.63)
        chest.inset([(.394,.065,.067),(.423,.041,.073),(.445,.027,.071),
                     (.464,.003,.065),(.481,.04,.06),(.491,.052,.055)],
                    "Ivory",s,.012,.003)
    with m.at(chest.point(0,.435,.026)):
        m.body([(-.016,.009,.009),(-.012,.013,.012),(.012,.013,.012),
                (.016,.009,.009)],knot,16,.68)


def tailored(chest,k):
    m = chest.m
    vest,biker = k==1,k==7
    trim = "Gilt" if biker else "Ink"
    # The lapel rolls out from the V, turning in at the notch.
    for s in (-1,1):
        lapel = []
        for z,spread in [(chest.tip,.005),(.245,.037),(.316,.056),(.382,.07),
                         (.393,.068),(.413,.021),(.432,.085),(.452,.075),(.473,.057),
                         (.489,.033),(.495,.018)]:
            edge = chest.opening(z)
            lapel.append((z,max(.0002,edge-.005),edge+spread*(.59 if vest else 1)))
        chest.inset(lapel,"Trim",s,.006,.003)
        if not vest:
            chest.trim([(a,z) for z,a,b in lapel],.0025 if biker else .0018,trim,s,.007)
        chest.trim([(.071,.087),(.112,.097),(.155,.107)],.006,"Trim",s)
    if biker:
        knit(m,[(.488,.112,.105,"Ink"),(.502,.106,.102,"Ink"),
                (.508,.098,.096,"Ink")],28)
        for s in (-1,1):
            m.orb(chest.point(.139*s,.388,.013),(.006,.005,.006),"Gilt",10,6)
            chest.trim([(.107,.285),(.135,.294),(.158,.302),(.176,.308)],.0035,"Gilt",s)
            m.box(chest.point(.112*s,.272,.009),(.01,.006,.029),"Gilt",.002)
        chest.trim([(0,.165),(-.035,.112),(-.069,.051),(-.103,-.012),(-.122,-.06)],
                   .004,"Gilt",lift=.007)
        m.box(chest.point(-.067,-.038,.017),(.054,.012,.033),"Gilt",.004)
        return
    knit(m,[(.485,.112,.104,"Cream"),(.496,.108,.103,"Cream"),
            (.507,.101,.097,"Cream"),(.511,.097,.092,"Cream")],28)
    bow_tie(chest,k)
    for z in (.275,.326,.377):
        m.orb(chest.point(0,z,.004),(.0045,.0035,.0045),"Ink",8,5)
    for z in ((.069,.132) if vest else (.008,.07,.132)):
        for s in ([0] if vest else [-1,1]):
            m.orb(chest.point(.039*s,z,.004),(.008,.005,.008),"Gilt",10,6)
    if vest:
        chest.trim([(-.006,.132),(-.043,.089),(-.066,.079),(-.086,.082),(-.132,.105)],
                   .0022,"Gilt",lift=.009)
    # A two-peaked handkerchief tucked into the chest welt.
    for x,z in [(.126,.316),(.151,.321)]:
        chest.inset([(.286,x-.015,x+.019),(.296,x-.013,x+.019),(z,x+.005,x+.007)],"Ivory",1,.005)
    chest.trim([(.102,.284),(.131,.289),(.153,.293),(.17,.297)],
               .006,"Cream" if vest else "Trim",lift=.008)


def varsity(chest):
    m = chest.m
    knit(m,[(.479,.114,.111,"Trim"),(.489,.119,.114,"Trim"),
            (.499,.117,.112,"Trim"),(.508,.111,.106,"Cream"),
            (.518,.104,.1,"Trim"),(.521,.099,.094,"Trim")],28)
    chest.trim([(0,z) for z in (-.039,.016,.06,.22,.3,.37,.415,.437,.453,.466,.48,.489)],
               .008,"Trim")
    for j in range(6):
        m.orb(chest.point(0,.044+.073*j,.013),(.008,.004,.008),"Gilt",10,6)
    for s in (-1,1):
        chest.trim([(.119,.041),(.146,.085),(.165,.124),(.18,.161)],.009,"Cream",s)
        chest.trim([(.123,.041),(.15,.085),(.169,.124),(.184,.161)],.003,"Trim",s,.009)
        chest.trim([(.077,.488),(.109,.475),(.146,.452),(.161,.435),
                    (.171,.417),(.18,.388),(.186,.346),(.191,.29)],.0038,"Cream",s)
    with m.at(chest.point(.104,.331,.007),(pi/2,0,.255)):
        m.lathe(0,0,[(-.005,.051),(.003,.051),(.005,.049)],"Gilt",32)
        m.lathe(0,0,[(.004,.047),(.006,.047)],"Cream",32)
        m.lathe(0,0,[(.006,.042),(.008,.042)],"Trim",32)
        m.text("68",(0,0,.01),.065,"Cream",.001,(0,0,0),.913)
    m.text("68",(0,.159,.256),.246,"Cream",.003,(pi/2,0,pi),.83)
    m.text("C L U B",(0,.16,.39),.057,"Cream",.002,(pi/2,0,pi))


def tracksuit(chest):
    m = chest.m
    knit(m,[(.47,.115,.121,"Trim"),(.49,.118,.115,"Trim"),(.516,.111,.107,"Trim"),
            (.541,.113,.108,"Trim"),(.545,.106,.102,"Trim")],24)
    for s in (-1,1):
        # Curved chevron following the rib cage up to the shoulder.
        chest.inset([(.189,.006,.007),(.205,.006,.036),(.236,.006,.096),
                     (.258,.006,.143),(.28,.048,.184),(.295,.079,.202),
                     (.312,.121,.207),(.335,.171,.207),(.349,.205,.206)],
                    "Cream",s,.005,.001,8)
        chest.trim([(.107,.032),(.133,.078),(.161,.137)],.005,"Trim",s)
        for y in (-.032,-.011):
            m.path([(.103*s,y,.492),(.139*s,y,.484),(.188*s,y,.471),
                    (.222*s,y,.456)],.005,"Cream",7)
    chest.trim([(0,z) for z in (-.044,.012,.22,.301,.37,.416,.438,.453,.465,.482)],
               .004,"Gilt",lift=.007)
    m.path([(0,-.128,.48),(0,-.114,.516),(0,-.114,.541)],.004,"Gilt",7)
    m.box((0,-.128,.492),(.015,.011,.04),"Gilt",.004)
    m.text("68",chest.point(.098,.371,.008),.062,"Cream",.001,(pi/2,0,.21))


def casual(chest,k):
    m = chest.m
    if k==3:
        knit(m,[(.483,.125,.11,"Trim"),(.491,.119,.11,"Trim"),
                (.499,.107,.101,"Trim"),(.502,.099,.093,"Trim")],28)
        with m.at((0,-.156,.213),(pi/2,0,0)):
            m.torus((0,0,0),.085,.004,"Cream")
            m.torus((0,0,0),.075,.0015,"Cream")
            m.text("68",(0,0,.007),.112,"Cream",.001,(0,0,0))
            for s in (-1,1):
                m.pipe((.124*s,-.104,.006),(-.114*s,.122,.006),.002,"Gilt")
        for s in (-1,1):
            chest.trim([(0,.34),(.044,.391),(.07,.438),(.077,.457),(.081,.476),
                        (.082,.485),(.081,.497)],.0034,"Gilt",s,.006)
        m.box(chest.point(0,.327,.007),(.022,.007,.032),"Gilt",.003)
    elif k==5:
        knit(m,[(.478,.12,.113,"Jacket"),(.496,.112,.105,"Jacket"),
                (.514,.104,.102,"Jacket"),(.525,.108,.103,"Jacket"),(.529,.107,.102,"Trim"),
                (.537,.105,.1,"Jacket"),(.541,.103,.098,"Trim"),
                (.553,.099,.093,"Jacket"),(.559,.092,.087,"Jacket")],28)
        for s in (-1,1):
            chest.trim([(0,.389),(.041,.403),(.072,.426),(.088,.451),
                        (.094,.465),(.096,.477),(.095,.488),(.09,.501)],.003,"Gilt",s,.006)
    else:
        knit(m,[(.483,.122,.113,"Cream"),(.497,.106,.104,"Cream"),
                (.51,.099,.096,"Cream")],28)
        for s in (-1,1):
            chest.inset([(.393,.07,.072),(.416,.052,.098),(.438,.032,.123),
                         (.452,.015,.136),(.461,.012,.125),(.477,.029,.109),
                         (.491,.051,.094),(.497,.073,.085)],"Cream",s,.008,.003)
            chest.trim([(.071,.393),(.098,.416),(.123,.438),(.136,.452)],.004,"Trim",s,.009)
        chest.inset([(.341,-.012,.012),(.37,-.012,.012),(.415,-.012,.012),
                     (.454,-.012,.012)],"Trim")
        for j in range(3):
            m.orb(chest.point(0,.438-.038*j,.009),(.005,.003,.005),"Ivory",8,5)
        m.text("68",chest.point(.112,.334,.009),.047,"Cream",.002,(pi/2,0,.25))


def top(rig,k):
    m = Mesh()
    chest = Chest(m,k)
    if k==0:
        varsity(chest)
    elif chest.dress:
        tailored(chest,k)
    elif k==2:
        tracksuit(chest)
    else:
        casual(chest,k)
    rig.part(m,f"Top{k}","Spine","top",k)


def arm(rig, k, side, sign):
    upper, fore = Mesh(), Mesh()
    cloth = "Cream" if k in (0,1) else "Jacket"
    wrist = [(-.326,.008,.008),(-.322,.02,.02),(-.314,.029,.028),
             (-.303,.035,.034),(-.292,.037,.036),(-.252,.039,.037)]
    if side=='Left':
        # All left hands include a flexible wrist up to the watch.
        wrist = [(-.264,.0384,.0367),(-.252,.039,.037)]
    if k in (3,6):
        upper.body([(-.371,.005,.006),(-.366,.023,.024),(-.355,.038,.039),
                    (-.337,.05,.051),(-.317,.054,.055),(-.195,.067,.067),
                    (-.07,.062,.059)],"Skin",16)
        sleeve = [(-.214,.094,.097,"Trim"),(-.21,.098,.101,"Trim"),
                  (-.199,.099,.102,"Trim"),(-.19,.099,.101,"Cream" if k==6 else cloth),
                  (-.159,.094,.1,cloth)]
    else:
        sleeve = [(-.391,.009,.009,cloth),(-.385,.035,.036,cloth),(-.366,.063,.065,cloth),
                  (-.342,.078,.079,cloth),(-.31,.081,.082,cloth),
                  (-.272,.078,.082,cloth),(-.235,.081,.087,cloth)]
        if k==0:
            sleeve += [(-.186,.086,.092,cloth),(-.176,.087,.093,"Trim"),
                       (-.161,.089,.094,cloth),(-.151,.09,.095,"Jacket")]
    # Round off each sleeve over the shoulder and tuck its crown into the
    # torso. A small final ring avoids a flat disk at the top of the arm.
    sleeve += [(-.095,.097,.101,cloth),(-.049,.101,.103,cloth),
               (-.011,.098,.1,cloth),(.012,.091,.092,cloth),
               (.032,.076,.077,cloth),(.047,.054,.055,cloth),
               (.055,.032,.033,cloth),(.058,.008,.009,cloth)]
    if k==1:
        sleeve = [(z,.91*w,.92*d,mat) for z,w,d,mat in sleeve]
    knit(upper,sleeve,20,.937,sign)
    if k==2:
        for y in (-.021,.001):
            upper.path([(.079*sign,y,-.315),(.08*sign,y,-.235),(.095*sign,y,-.097),
                        (.096*sign,y,-.049),(.086*sign,y,-.01),(.073*sign,y,.014),
                        (.052*sign,y,.031),(.027*sign,y,.046)],.005,"Cream",7)
    if k in (0,2,4,5,7):
        # Keep the watch clear of the fabric, including during bridge IK.
        cuff = .068 if side=='Left' else 0
        if cuff:
            fore.body(wrist+[(-.21,.044,.045)],"Skin",16)
        profile = [(-.307,.043,"Trim"),(-.305,.055,"Trim"),(-.3,.06,"Trim")]
        if k==0:
            profile += [(-.285,.061,"Trim"),(-.276,.061,"Cream"),
                        (-.265,.061,"Trim"),(-.256,.061,"Cream")]
        elif k==4:
            profile += [(-.291,.061,"Cream")]
        profile.extend([(-.241,.062,"Trim"),(-.236,.061,"Trim")])
        knit(fore,[(z+cuff,r,r,mat) for z,r,mat in profile]+[
            (-.217+cuff,.071,.077,cloth),(-.084,.081,.081,cloth),
            (-.043,.076,.077,cloth),(-.018,.072,.074,cloth),
            (.013,.071,.073,cloth),(.042,.065,.067,cloth),
            (.062,.045,.043,cloth),(.073,.018,.02,cloth)],18,.963)
        if k==2:
            for y in (-.021,.001):
                fore.path([(.073*sign,y,.019),(.08*sign,y,-.08),
                           (.069*sign,y,-.217+cuff),(.061*sign,y,-.235+cuff)],.005,"Cream",7)
        elif k==4:
            for j in range(3):
                fore.orb((.061*sign,-.012,-.279+cuff+.017*j),(.005,.006,.006),"Gilt",8,5)
        elif k==7:
            fore.path([(.061*sign,0,-.288+cuff),(.063*sign,0,-.235+cuff),
                       (.072*sign,0,-.216+cuff),(.08*sign,0,-.112)],.003,"Gilt",7)
    else:
        fore.body(wrist+[(-.185,.047,.049),(-.082,.06,.062),(-.032,.059,.059),
                         (.009,.055,.056),(.03,.046,.048),(.046,.029,.03),
                         (.054,.009,.01)],"Skin",16)
        if k==1:
            knit(fore,[(-.095,.066,.071,"Cream"),(-.091,.072,.077,"Cream"),
                       (-.083,.076,.08,"Cream"),(-.075,.077,.081,"Ivory"),
                       (-.059,.08,.084,"Cream"),(-.024,.081,.085,"Cream"),
                       (.012,.082,.086,"Cream"),(.022,.082,.086,"Cream"),(.031,.077,.081,"Cream"),
                       (.055,.046,.049,"Cream"),(.069,.019,.019,"Cream")],18)
    rig.part(upper, f"Sleeve{side}{k}", side+"Arm", "top", k)
    rig.part(fore, f"Cuff{side}{k}", side+"Fore", "top", k)


def bridge_palm(m, wrist):
    # Open a patch on the thumb side of the palm and extrude its boundary.
    # The thumb and wrist share edges and normals, even in a close shot.
    profile = [(-.115,.008,.022),(-.103,.017,.041),(-.079,.024,.051),
               (-.056,.026,.051),(-.04,.027,.047),(-.03,.029,.044),
               (-.023,.031,.04),(-.013,.033,.037)]+wrist[2:]
    rings = [m.verts(circle(0,0,z,a,b,20,.91)) for z,a,b in profile]
    m.face(rings[0][::-1],"Skin")
    for k,(a,b) in enumerate(zip(rings,rings[1:])):
        for i in range(20):
            if 2<=k<6 and 13<=i<17:
                continue
            j = (i+1)%20
            m.face((a[i],a[j],b[j],b[i]),"Skin",True)
    m.face(rings[-1],"Skin")
    edge = (rings[2][13:17]+[rings[k][17] for k in range(2,6)]+
            rings[6][17:13:-1]+[rings[k][13] for k in range(6,2,-1)])
    normal, u = Vector((0,-1,0)),Vector((1,0,0))
    for center, direction, width, depth in [
        ((.004,-.05,-.051),(.31,-.92,-.23),.018,.024),
        ((.012,-.058,-.059),(.69,-.55,-.4),.016,.018),
        ((.025,-.062,-.067),(.79,-.08,-.57),.014,.015),
        ((.036,-.059,-.077),(.46,.29,-.82),.013,.013),
        ((.038,-.055,-.086),(-.09,.46,-.88),.011,.012),
        ((.035,-.049,-.096),(-.24,.42,-.88),.009,.009),
        ((.034,-.047,-.1),(-.24,.42,-.88),.005,.005)
    ]:
        tangent = Vector(direction).normalized()
        u = normal.rotation_difference(tangent) @ u
        normal, v = tangent, tangent.cross(u)
        loop = m.verts(Vector(center)+u*(width*cos(t))+v*(depth*sin(t))
                       for t in (tau*(i-6)/16 for i in range(16)))
        for i in range(16):
            m.face((edge[i-1],edge[i],loop[i],loop[i-1]),"Skin",True)
        edge = loop
    m.face(edge,"Skin",True)


def finger(m, points, radii, rim=None):
    # Continue the same surface around the fingertip. A separate cap can
    # leave a thin ring across it in a first-person close-up.
    tip = Vector(points[-1])
    direction = (tip-Vector(points[-2])).normalized()
    radius = radii[-1]
    for angle in (.47,.94,1.39):
        points.append(tip+direction*(radius*sin(angle)))
        radii.append(radius*cos(angle))
    if not rim:
        m.path(points,radii,"Skin",10)
        return
    # Start on the open knuckle loop instead of intersecting a capped
    # palm. Carry the loop along the finger without rotating its seam.
    n = len(rim)
    edge = rim[::-1]
    angles = [tau*i/n for i in range(n)]
    base = [Vector(m.vertices[i]) for i in edge]
    u = sum((p*cos(t) for p,t in zip(base,angles)),Vector()).normalized()
    path = [sum(base,Vector())/n]+list(map(Vector,points))
    for i,radius in enumerate(radii,1):
        tangent = (path[min(i+1,len(path)-1)]-path[i-1]).normalized()
        v = tangent.cross(u).normalized()
        u = v.cross(tangent)
        loop = m.verts(path[i]+radius*(u*cos(t)+v*sin(t)) for t in angles)
        for j in range(n):
            m.face((edge[j-1],edge[j],loop[j],loop[j-1]),"Skin",True)
        edge = loop
    m.face(edge,"Skin",True)


def gripping_palm(m, wrist, thumb, knuckles):
    # Extrude the thenar pad and thumb directly from the palm. Tangent
    # frames follow the joint arc so no cap or separate cone crosses the skin.
    profile = knuckles+[(-.076,.029,.052,0,.003),(-.062,.032,.052),
               (-.052,.0335,.051),(-.041,.035,.048),
               (-.031,.036,.044)]+wrist
    rings = [m.verts(circle(row[4] if len(row)>4 else 0,0,*row[:3],20,.91))
             for row in profile]
    for k,(a,b) in enumerate(zip(rings,rings[1:])):
        for i in range(20):
            if 3<=k<7 and 10<=i<14:
                continue
            j = (i+1)%20
            m.face((a[i],a[j],b[j],b[i]),"Skin",True)
    m.face(rings[-1],"Skin")
    edge = (rings[3][10:14]+[rings[k][14] for k in range(3,7)]+
            rings[7][14:10:-1]+[rings[k][10] for k in range(7,3,-1)])
    normal = Vector((-.81,-.586,0)).normalized()
    u = Vector((-normal.y,normal.x,0))
    for centre,direction,width,depth in thumb:
        tangent = Vector(direction).normalized()
        u = normal.rotation_difference(tangent) @ u
        normal,v = tangent,tangent.cross(u)
        loop = m.verts(Vector(centre)+u*(width*cos(t))+v*(depth*sin(t))
                       for t in (tau*(i-6)/16 for i in range(16)))
        for i in range(16):
            m.face((edge[i-1],edge[i],loop[i],loop[i-1]),"Skin",True)
        edge = loop
    m.face(edge,"Skin",True)
    # Split the opening into four loops. Adjacent fingers share a web.
    ring = rings[0]
    def web(a,b,y):
        start,end = [Vector(m.vertices[ring[i]]) for i in (a,b)]
        start.y = end.y = y
        m.vertices[ring[a]],m.vertices[ring[b]] = tuple(start),tuple(end)
        return m.verts(start.lerp(end,t)+Vector((0,0,-.004*sin(pi*t))) for t in (.25,.5,.75))
    low,mid,high = web(12,18,-.023),web(10,0,0),web(8,2,.023)
    return (ring[12:19]+low[::-1], ring[10:13]+low+ring[18:]+[ring[0]]+mid[::-1],
            ring[8:11]+mid+ring[:3]+high[::-1], ring[2:9]+high)


# Hand-local coordinates after glTF conversion. The working face is
# perpendicular to the palm normal, leaving the wrist free to point across.
chalk_centre = Vector((-.033,-.133,.014))
chalk_depth = .019


def chalk_hand(m, wrist):
    # Pinch the two vertical faces. The thumb grows out of the palm and
    # curves back towards the index, clear of the path of the cue tip.
    knuckles = gripping_palm(m,wrist,[
        ((-.032,-.024,-.042),(-.84,-.51,-.14),.022,.019),
        ((-.039,-.028,-.046),(-.74,-.35,-.57),.020,.017),
        ((-.044,-.030,-.054),(-.38,-.16,-.91),.018,.016),
        ((-.046,-.031,-.065),(-.08,.04,-1),.016,.015),
        ((-.046,-.029,-.077),(.15,.26,-.95),.015,.014),
        ((-.043,-.025,-.090),(.30,.39,-.88),.014,.013),
        ((-.039,-.021,-.100),(.39,.4,-.83),.012,.011),
        ((-.037,-.019,-.105),(.42,.4,-.81),.010,.0095),
        ((-.035,-.017,-.1085),(.43,.36,-.83),.007,.0065),
        ((-.034,-.016,-.1105),(.43,.36,-.83),.0035,.003)
    ],[(-.093,.018,.047,0,.003),(-.085,.024,.049,0,.004)])
    finger(m,[(.008,-.035,-.105),(.010,-.033,-.118),
              (.009,-.030,-.134),(.004,-.027,-.149),(-.003,-.025,-.159),
              (-.013,-.024,-.1645),(-.024,-.022,-.166),(-.034,-.020,-.1645)],
           [.012,.0117,.0115,.0115,.011,.011,.011,.0105],knuckles[0])
    finger(m,[(.009,-.010,-.106),(.009,-.006,-.130),
              (.004,-.003,-.149),(-.004,0,-.160),(-.015,.001,-.166),
              (-.027,.001,-.166),(-.035,.001,-.164)],
           [.012,.0115,.0115,.011,.0105,.0105,.010],knuckles[1])
    finger(m,[(.007,.0145,-.106),(.003,.0185,-.125),
              (-.005,.021,-.139),(-.018,.022,-.144),(-.032,.023,-.141),
              (-.041,.023,-.133)],[.0115,.0113,.0115,.011,.0105,.010],knuckles[2])
    finger(m,[(.003,.038,-.103),(-.001,.041,-.114),
              (-.011,.042,-.123),(-.024,.043,-.127),(-.036,.043,-.119)],
           [.011,.0105,.0105,.010,.009],knuckles[3])
    x,y,z = chalk_centre
    with m.at((x,-z,y),(0,pi/2,0)):
        m.box((0,0,0),(.041,.041,2*chalk_depth),"ChalkBlue",.0028)
        m.box((0,0,.001),(.042,.042,.030),"Paper",.0018)
        m.box((0,0,.001),(.0426,.0426,.023),"ChalkInk",.0015)
        for side in (-1,1):
            with m.at((0,side*.0213,.001),(0,pi/4,0)):
                m.box((0,0,0),(.009,.0005,.009),"Paper")
                m.box((0,side*.00024,0),(.005,.0004,.005),"ChalkBlue")


def hands(rig):
    # Right hand wraps around the shaft (local forward axis through the fist).
    m = Mesh()
    m.body([(-.101,.031,.043,0,-.01),(-.079,.042,.053,0,-.008),(-.048,.046,.051,0,-.007),
            (-.018,.04,.041),(.025,.034,.034)],"Skin",12,.8)
    for i in range(4):
        y = -.038+.024*i
        m.path([(-.019,y,-.071),(-.013,y,-.099),(.015,y,-.11),
                (.034,y,-.096),(.035,y,-.076)], [.014,.014,.013,.012,.01],"Skin",7)
    m.path([(.021,-.025,-.027),(.035,-.054,-.048),(.036,-.055,-.075),(.028,-.048,-.088)],
           [.019,.017,.015,.013],"Skin",8)
    rig.part(m,"Grip","RightHand")
    # Open, resting hand and separate bridge pose, both on the same wrist.
    wrist = [(-.023,.036,.04),(-.013,.035,.037),(-.004,.035,.036),
             (.005,.036,.036),(.012,.037,.036),(.018,.0375,.036),(.031,.0385,.0367)]
    m = Mesh()
    m.body([(-.095,.032,.048),(-.061,.038,.053),(-.04,.039,.047)]+wrist,"Skin",16,.91,True)
    for i in range(4):
        y = -.036+i*.024
        finger(m,[(.007,y,-.074),(.009,y,-.114),(-.002,y,-.144+i*.005),
                 (-.022,y,-.153+i*.006)],[.013,.012,.011,.008])
    finger(m,[(-.015,-.03,-.034),(-.032,-.051,-.052),(-.043,-.055,-.102)],[.02,.017,.011])
    rig.part(m,"RestHand","LeftHand","hand",0,blend="LeftFore")
    m = Mesh()
    # Keep the fingers on local -Z in the bind pose, just like the other
    # hands. One continuous surface connects the knuckles to the watch.
    bridge_palm(m,wrist)
    with m.at(rot=(pi/2,0,pi/2)):
        for i in range(4):
            x = -.031+i*.024
            m.path([(x,-.078,0),(x*1.3,-.13+i*.005,-.009),(x*1.74,-.158+i*.006,-.025),
                    (x*1.77,-.161+i*.006,-.026)],[.015,.012,.008,.005],"Skin",9)
    rig.part(m,"BridgeHand","LeftHand","hand",1,blend="LeftFore")
    # The cigarette fits between index and middle fingers in the smoking pose.
    m = Mesh()
    m.body([(-.097,.032,.047),(-.057,.039,.052),(-.04,.039,.047)]+wrist,"Skin",16,.91,True)
    for i in range(4):
        y = -.036+i*.024
        end = (-.013 if i<2 else -.033,y,-.154+i*.006)
        finger(m,[(.001,y,-.072),(.002,y,-.112),(-.007,y,-.139+i*.004),end],
               [.014,.012,.011,.0095])
    finger(m,[(-.019,-.014,-.03),(-.038,-.038,-.076),(-.038,-.035,-.102)],[.023,.017,.011])
    m.pipe((-.034,-.024,-.132),(-.012,-.024,-.132),.0041,"Filter")
    m.pipe((-.012,-.024,-.132),(.059,-.024,-.132),.0041,"Paper")
    m.pipe((-.014,-.024,-.132),(-.012,-.024,-.132),.0042,"Gilt")
    m.pipe((.055,-.024,-.132),(.058,-.024,-.132),.0042,"Hide")
    m.pipe((.058,-.024,-.132),(.063,-.024,-.132),.0043,"Ember")
    m.pipe((.063,-.024,-.132),(.065,-.024,-.132),.0041,"Ash",9,.0032)
    rig.part(m,"Cigarette","LeftHand","hand",2,blend="LeftFore")
    # Wrap the fingers around a 92 mm tumbler. The glass centre in the
    # hand's bone frame is (-.071,-.092,.009), with the rim towards +Z.
    m = Mesh()
    knuckles = gripping_palm(m,wrist,[
        ((-.034,-.023,-.040),(-.9,-.35,.10),.022,.018),
        ((-.040,-.026,-.038),(-.92,-.30,.16),.020,.017),
        ((-.049,-.028,-.035),(-.97,-.16,.16),.018,.0155),
        ((-.058,-.029,-.032),(-1,.03,.045),.0165,.014),
        ((-.068,-.028,-.032),(-.99,.16,-.08),.015,.0135),
        ((-.078,-.026,-.033),(-.96,.21,-.19),.0145,.013),
        ((-.087,-.024,-.036),(-.89,.23,-.39),.014,.012),
        ((-.094,-.022,-.04),(-.8,.22,-.56),.013,.011),
        ((-.099,-.021,-.044),(-.73,.18,-.67),.0105,.009),
        ((-.102,-.0205,-.047),(-.7,.16,-.7),.007,.006),
        ((-.1035,-.02,-.0485),(-.7,.16,-.7),.0035,.003)
    ],[(-.086,.017,.047,0,-.002),(-.081,.023,.049)])
    for i in range(4):
        y = -.036+i*.024
        # Match the taper of the tumbler under the lower fingers.
        glass = .046-max(0,.028+y)*.004/.066
        radii = [.012,.012,.0118,.0115,.011,.0105,.0095]
        points = []
        for j,radius in enumerate(radii):
            a = .24+(1.77-.073*i)*j/6
            r = glass+radius-.0004
            points.append((-.071+cos(a)*r,y,-.092-sin(a)*r))
        finger(m,points,radii,knuckles[i])
    rig.part(m,"GlassHand","LeftHand","hand",3,blend="LeftFore")

    m=Mesh()
    chalk_hand(m,wrist)
    rig.part(m,"ChalkHand","LeftHand","hand",4,blend="LeftFore")


def watch(rig):
    # The band follows the forearm taper, 29 mm above the bending joint.
    # Keeping it off the hand prevents the bridge pose cutting through it.
    m = Mesh()
    with m.at((0,0,-.262)):
        m.body([(-.012,.039,.037),(-.011,.041,.039),
                (.011,.042,.04),(.012,.04,.038)],"Ink",32)
        for s in (-1,1):
            band(m,s*.009-.00045,.0009,.0421,.0401,"Hide",power=1,n=32)
        with m.at((.038,0,0),(0,pi/2,0)):
            for s in (-1,1):
                m.box((0,s*.019,.001),(.026,.01,.006),"Gilt",.0018)
            m.lathe(0,0,[(-.003,.018),(.001,.022),(.006,.022),(.008,.020)],"Gilt",40)
            m.lathe(0,0,[(.008,.0187),(.0085,.0187)],"Ink",40)
            m.torus((0,0,.00865),.0176,.00032,"Gilt",40,6)
            for j in range(12):
                with m.at(rot=(0,0,tau*j/12)):
                    major = j%3==0
                    m.box((0,.015,.00882),(.0018 if major else .0011,
                          .0034 if major else .0023,.00046),"Cream")
            for angle, length, width in [(.94,.010,.0019),(-.99,.014,.00125)]:
                with m.at(rot=(0,0,angle)):
                    m.box((0,length/2,.0094),(width,length,.00075),"Gilt")
            m.pipe((0,-.003,.00995),(-.003,-.014,.00995),.00039,"Filter")
            m.lathe(0,0,[(.009,.0015),(.0106,.0015)],"Cream",14)
            m.pipe((.021,0,.003),(.024,0,.003),.003,"Gilt",12)
    rig.part(m,"Wristwatch","LeftFore")


def legs(rig, side, sign, k):
    thigh, calf = Mesh(), Mesh()
    w = (.102,.12,.111,.106)[k]
    thigh.body([(-.469,w*.55,.06),(-.428,w*.763,.082),(-.381,w*.813,.087),
                (-.338,w*.837,.084),(-.194,w*.953,.102),(-.084,w,.117),
                (.011,w*.973,.116),(.059,w*.8,.103)],"Trousers",14,.87)
    if k==1:
        thigh.box((.101*sign,-.009,-.224),(.051,.153,.143),"Pockets",.015)
        thigh.box((.127*sign,-.008,-.182),(.015,.149,.05),"Trousers",.005)
        thigh.orb((.136*sign,0,-.193),(.006,.009,.009),"Gilt",8,4)
    if k==2:
        for dy in (-.015,.009):
            thigh.path([(.112*sign,dy,0),(.105*sign,dy,-.208),(.085*sign,dy,-.414)],.006,"Cream",6)
    if k==3:
        calf.body([(-.39,.093,.092),(-.364,.093,.093),(-.198,.084,.093),
                   (-.037,.084,.089),(.031,.084,.084),(.059,.056,.062)],"Trousers",22,.83)
        thigh.path([(0,-.118,-.082),(0,-.104,-.185),(0,-.084,-.389)],.003,"Pockets")
        calf.path([(0,-.089,.014),(0,-.095,-.184),(0,-.095,-.381)],.003,"Pockets")
        band(calf,-.39,.025,.094,.094,"Pockets")
    elif k:
        calf.body([(-.393,.056,.06),(-.351,.061,.066),(-.31,.073,.079),
                   (-.268,.065,.069),(-.202,.072,.081),(-.105,.084,.093,.003),
                   (-.037,.084,.089),(.031,.084,.084),(.059,.056,.062)],"Trousers",14,.877)
        band(calf,-.38,.048,.067,.072,"Pockets")
    else:
        calf.body([(-.375,.071,.075),(-.331,.069,.072),(-.302,.067,.071),
                   (-.129,.076,.084,.008),(-.018,.079,.086),(.044,.075,.075),
                   (.067,.046,.053)],"Trousers",14,.82)
        band(calf,-.375,.028,.073,.077,"Pockets")
    if k==2:
        for dy in (-.015,.009):
            calf.path([(.083*sign,dy,.03),(.084*sign,dy,-.109),(.072*sign,dy,-.203),
                       (.068*sign,dy,-.337)],.006,"Cream",6)
    rig.part(thigh, f"Thigh{side}{k}", side+"Hip","pants",k)
    rig.part(calf, f"Leg{side}{k}", side+"Knee","pants",k)


def shoes(rig, side, sign, k):
    m=Mesh()
    sole, upper = [("Cream","Ivory"),("Ink","Hide"),("Cream","Ink"),("Ink","Hide")][k]
    m.body([(-.095,.075,.136,-.064),(-.088,.083,.15,-.065),
            (-.058,.084,.154,-.065),(-.049,.081,.151,-.065)],sole,16,.68)
    m.body([(-.052,.08,.15,-.063),(-.023,.079,.144,-.061),(-.007,.073,.126,-.046),
            (.031,.07,.079,-.004),(.082 if k==2 else .053,.064,.067,.004)],upper,16,.77)
    if k==3:
        m.body([(-.032,.073,.116,-.032),(.025,.073,.088),(.126,.079,.084)],"Hide",24)
        m.orb((.071*sign,-.002,.066),(.011,.049,.064),"Ink",14,9,True,.65)
        m.box((0,.079,.127),(.038,.018,.062),"Hide",.007)
    elif k!=1:
        m.box((0,-.071,.029),(.081,.056,.027),"Knit",.007)
        for i in range(3):
            y, z = -.096-i*.022, .031-i*.011
            m.pipe((-.041,y,z),(.041,y,z),.004,"Cream" if k else "Knit",6)
        for i in (0,1):
            x = sign*.08
            m.pipe((x,-.074+.025*i,-.041),(x*.95,-.034+.025*i,.011),.008,"Jacket")
        m.box((0,.074,-.012),(.087,.027,.059),"Jacket",.008)
    else:
        m.pipe((-.056,-.092,.007),(.056,-.092,.007),.009,"Gilt")
    rig.part(m, f"Shoe{side}{k}", side+"Foot","shoes",k)


def build(rig):
    neck = Mesh()
    neck.body([(-.031,.096,.088),(.023,.084,.082),(.13,.072,.077)],"Skin",14)
    rig.part(neck,"Throat","Neck")
    hip = Mesh()
    hip.body([(-.109,.12,.084),(-.076,.177,.105),(-.03,.187,.119),(.041,.185,.127),
              (.101,.169,.113)],"Trousers",18,.84)
    band(hip,.046,.036,.184,.128,"Hide")
    hip.box((0,-.129,.063),(.068,.012,.044),"Gilt",.004)
    rig.part(hip,"Waist","Hips")
    hands(rig)
    watch(rig)
    for k in range(8):
        top(rig,k)
        for side, sign in (("Right",-1),("Left",1)):
            arm(rig,k,side,sign)
            if k<4:
                legs(rig,side,sign,k)
                shoes(rig,side,sign,k)
