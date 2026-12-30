"""Clothes in metres. Slot numbers are also used by the game and server."""
from geometry import Mesh, Vector, circle, pi, tau, cos, sin


def band(m, z, h, width, depth, mat, y=0, power=.86):
    m.body([(z,width,depth,y),(z+h,width,depth,y)],mat,16,power)


def top(rig, k):
    m = Mesh()
    # Chest pieces are pivoted at the belt and overlap the waistband.
    if k==0:  # Letterman's jacket
        m.body([(-.036,.18,.127),(.012,.199,.138),(.052,.213,.15),
                (.22,.204,.149),(.374,.237,.157),(.438,.234,.142),
                (.474,.171,.111),(.495,.112,.099)],"Jacket",20,.79)
        band(m,-.047,.063,.193,.139,"Trim")
        for z in (-.033,-.014):
            band(m,z,.008,.194,.141,"Cream")
        m.body([(.446,.11,.105),(.495,.115,.109),(.523,.096,.092)],"Trim",20)
        band(m,.50,.009,.114,.106,"Cream")
        # Collar, placket, twin piped pockets, brass snaps, woven patch
        m.path([(0,-.139,-.043),(0,-.152,.061),(0,-.152,.226),(0,-.161,.37),
                (0,-.145,.43),(0,-.111,.498)],.009,"Trim",6)
        for i, y in enumerate((.154,.159,.155,.156,.162,.151)):
            m.orb((-.008,-y-.006,.034+i*.075),(.009,.005,.009),"Gilt",8,5)
        for s in (-1,1):
            m.path([(.121*s,-.14,.033),(.151*s,-.124,.083),(.185*s,-.09,.154)],
                   .011,"Cream",6)
            m.path([(.129*s,-.137,.034),(.159*s,-.12,.083),(.19*s,-.085,.152)],
                   .005,"Trim",6)
            m.path([(.076*s,-.093,.486),(.149*s,-.101,.453),(.186*s,-.107,.419),
                   (.201*s,-.099,.364),(.209*s,-.078,.255)],.0045,"Cream")
        with m.at((.109,-.15,.33),(pi/2,0,.224)):
            m.lathe(0,0,[(-.004,.052),(.005,.052)],"Gilt",24)
            m.lathe(0,0,[(.005,.047),(.007,.047)],"Cream",24)
            m.lathe(0,0,[(.007,.042),(.009,.042)],"Trim",24)
            m.text("68",(0,0,.012),.066,"Cream",.001,(0,0,0),.913)
        # Back applique
        m.text("68",(0,.159,.256),.246,"Cream",.003,(pi/2,0,pi),.83)
        m.text("C L U B",(0,.158,.39),.057,"Cream",.002,(pi/2,0,pi))
    elif k==1:  # Dinner suit
        m.body([(-.044,.18,.119),(.056,.179,.124),(.248,.181,.128),
                (.381,.212,.142),(.429,.211,.138)],"Jacket",18,.79)
        m.body([(.429,.211,.138),(.449,.218,.14),(.462,.204,.127),
                (.484,.143,.11),(.511,.1,.093)],"Cream",18,.79)
        m.panel([(-.111,-.133,.466),(0,-.15,.204),(.108,-.133,.466),
                 (.077,-.126,.495),(-.077,-.126,.495)],"Cream",True)
        for s in (-1,1):
            m.panel([(.129*s,-.128,.483),(.178*s,-.117,.405),
                     (.109*s,-.141,.387),(.129*s,-.138,.367),(0,-.156,.183)],
                    "Trim",True)
            m.panel([(0,-.151,.468),(.091*s,-.11,.504),(.082*s,-.15,.388)],
                    "Ivory",True)
            m.pipe((.072*s,-.128,.105),(.146*s,-.097,.119),.009,"Trim")
            m.orb((.039*s,-.158,.44), (.038,.02,.031), "Trim",10,6,False,.69)
        for z in (.016,.086,.156):
            m.orb((0,-.13,z), (.009,.006,.009), "Gilt",8,5)
        m.orb((0,-.162,.44),(.022,.021,.022),"Ink",10,6)
        m.pipe((.092,-.128,.28), (.169,-.102,.298),.008,"Cream")
        m.panel([(.091,-.123,.281),(.125,-.129,.312),(.143,-.115,.302),
                 (.156,-.113,.321),(.166,-.112,.293)],"Ivory",True)
        m.path([(-.019,-.133,.155),(-.053,-.129,.104),(-.087,-.121,.091),(-.137,-.111,.119)],.0025,"Gilt")
    elif k==2:  # Warm-up
        m.body([(-.057,.196,.134),(.042,.207,.145),(.219,.2,.141),(.372,.234,.155),
                (.44,.229,.14),(.478,.156,.12),(.498,.111,.106)],"Jacket",18,.84)
        m.body([(.454,.12,.129),(.51,.113,.11),(.547,.116,.111)],"Trim",20)
        band(m,-.056,.058,.202,.139,"Trim")
        for s in (-1,1):
            m.panel([(s*.008,-.15,.194),(s*.204,-.084,.294),(s*.2,-.091,.342),
                     (s*.008,-.157,.266)],"Cream",True)
            m.pipe((s*.115,-.134,.028),(s*.163,-.112,.121),.006,"Trim")
            for j in (0,.021):
                m.pipe((s*.103,-.057-j,.494),(s*.238,-.05-j,.443),.006,"Cream")
        m.path([(0,-.15,-.044),(0,-.147,.18),(0,-.163,.343),
                (0,-.146,.439),(0,-.116,.544)], .005,"Gilt")
        m.box((0,-.14,.493),(.017,.015,.048),"Gilt",.004)
        m.text("68",(.112,-.14,.37),.066,"Cream",.001,(pi/2,0,.197))
    else:  # Oversized tee and necklace
        m.body([(-.085,.205,.152),(.016,.194,.148),(.077,.202,.139),(.227,.208,.148),
                (.416,.239,.149),(.455,.211,.14),(.489,.107,.099)],"Jacket",18,.82)
        band(m,-.085,.021,.206,.153,"Trim")
        band(m,.476,.017,.108,.103,"Trim")
        with m.at((0,-.152,.213),(pi/2,0,0)):
            m.torus((0,0,0),.085,.004,"Cream")
            m.torus((0,0,0),.075,.0015,"Cream")
            m.text("68",(0,0,.007),.112,"Cream",.001,(0,0,0))
            for s in (-1,1):
                m.pipe((.124*s,-.104,.006),(-.114*s,.122,.006),.002,"Gilt")
        m.path([(-.083,-.066,.495),(-.074,-.134,.443),(-.045,-.155,.39),
                (0,-.161,.339),(.044,-.155,.394),(.08,-.13,.442),(.088,-.064,.492)],.0045,"Gilt")
        m.box((0,-.162,.326),(.023,.007,.034),"Gilt",.003)
    rig.part(m, f"Top{k}", "Spine", "top", k)


def arm(rig, k, side, sign):
    upper, fore = Mesh(), Mesh()
    cloth = ("Cream","Cream","Jacket","Jacket")[k]
    wrist = [(-.326,.008,.008),(-.322,.02,.02),(-.314,.029,.028),
             (-.303,.035,.034),(-.292,.037,.036),(-.252,.039,.037)]
    if side=='Left':
        # All left hands include a flexible wrist up to the watch.
        wrist = [(-.264,.0384,.0367),(-.252,.039,.037)]
    def stripe(m, z, r, mat):
        band(m,z,.009,r,r+.002,mat)
    if k==3:
        upper.body([(-.363,.047,.046),(-.317,.052,.054),(-.195,.067,.067),(-.07,.062,.059)],"Skin",12)
        upper.body([(-.214,.097,.101),(-.191,.098,.099),(-.157,.092,.101),(-.042,.101,.102),
                    (.029,.09,.089),(.055,.058,.061),(.07,.031,.034)],cloth,14,.91)
        stripe(upper,-.209,.099,"Trim")
    else:
        r = .083 if k==1 else .098
        upper.body([(-.374,r*.56,r*.62),(-.346,r*.802,r*.86),(-.311,r*.865,r*.92),
                    (-.273,r*.79,r*.89),(-.25,r*.87,r*.92),(-.202,r*.85,r*.935),
                    (-.08,r,r*1.03),(-.019,r*1.01,r*1.018),(.033,r*.89,r*.92),
                    (.058,r*.592,r*.64),(.07,r*.337,r*.38)],cloth,14,.927)
        if k==0:
            stripe(upper,-.161,.095,"Jacket")
            stripe(upper,-.186,.094,"Trim")
        if k==2:
            for y in (-.021,.001):
                upper.path([(.071*sign,y,-.315),(.082*sign,y,-.23),
                            (.098*sign,y,-.1),(.101*sign,y,-.016),(.088*sign,y,.034)],.006,"Cream")
    if k in (0,2):
        # Leave the same bare wrist under the watch for all four outfits.
        cuff = .068 if side=='Left' else 0
        if cuff:
            fore.body(wrist+[(-.21,.044,.045)],"Skin",16)
        fore.body([(-.308+cuff,.043,.041),(-.242+cuff,.062,.062),(-.217+cuff,.071,.077),
                   (-.084,.081,.081),(-.043,.08,.08),(-.023,.072,.077),(.016,.074,.076),
                   (.056,.054,.051),(.068,.034,.035)],cloth,14)
        band(fore,-.299+cuff,.063,.061,.061,"Trim")
        if k==0:
            stripe(fore,-.285+cuff,.062,"Cream")
            stripe(fore,-.265+cuff,.062,"Cream")
        else:
            for y in (-.021,.001):
                fore.path([(.076*sign,y,.019),(.082*sign,y,-.08),(.068*sign,y,-.209+cuff),
                           (.061*sign,y,-.235+cuff)],.006,"Cream")
    else:
        fore.body(wrist+[(-.185,.047,.049),
                   (-.082,.06,.062),(-.032,.059,.059),(.022,.052,.054),(.04,.034,.037)],"Skin",12)
        if k==1:
            fore.body([(-.096,.069,.074),(-.059,.077,.081),(-.011,.073,.077),(.033,.07,.07),
                       (.057,.04,.04)],"Cream",14)
            stripe(fore,-.084,.074,"Ivory")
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


def finger(m, points, radii):
    # Continue the same surface around the fingertip. A separate cap can
    # leave a thin ring across it in a first-person close-up.
    tip = Vector(points[-1])
    direction = (tip-Vector(points[-2])).normalized()
    radius = radii[-1]
    for angle in (.47,.94,1.39):
        points.append(tip+direction*(radius*sin(angle)))
        radii.append(radius*cos(angle))
    m.path(points,radii,"Skin",10)


def glass_palm(m, wrist):
    # Extrude the thenar pad and thumb directly from the palm. Tangent
    # frames follow the joint arc so no cap or separate cone crosses the skin.
    profile = [(-.114,.016,.033,0,.002),(-.097,.024,.048,0,.004),
               (-.076,.029,.052,0,.003),(-.062,.032,.052),
               (-.052,.0335,.051),(-.041,.035,.048),
               (-.031,.036,.044)]+wrist
    rings = [m.verts(circle(row[4] if len(row)>4 else 0,0,*row[:3],20,.91))
             for row in profile]
    m.face(rings[0][::-1],"Skin")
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
    for centre,direction,width,depth in [
        ((-.032,-.023,-.038),(-.9,-.35,.27),.022,.019),
        ((-.039,-.026,-.035),(-.92,-.27,.28),.020,.017),
        ((-.048,-.028,-.033),(-.97,-.16,.19),.018,.015),
        ((-.058,-.029,-.032),(-1,.03,.045),.0165,.014),
        ((-.068,-.028,-.032),(-.99,.16,-.08),.015,.0135),
        ((-.078,-.026,-.033),(-.96,.21,-.19),.0145,.013),
        ((-.087,-.024,-.036),(-.89,.23,-.39),.014,.012),
        ((-.094,-.022,-.04),(-.8,.22,-.56),.013,.011),
        ((-.099,-.021,-.044),(-.73,.18,-.67),.0105,.009),
        ((-.102,-.0205,-.047),(-.7,.16,-.7),.007,.006),
        ((-.1035,-.02,-.0485),(-.7,.16,-.7),.0035,.003)
    ]:
        tangent = Vector(direction).normalized()
        u = normal.rotation_difference(tangent) @ u
        normal,v = tangent,tangent.cross(u)
        loop = m.verts(Vector(centre)+u*(width*cos(t))+v*(depth*sin(t))
                       for t in (tau*(i-6)/16 for i in range(16)))
        for i in range(16):
            m.face((edge[i-1],edge[i],loop[i],loop[i-1]),"Skin",True)
        edge = loop
    m.face(edge,"Skin",True)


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
    glass_palm(m,wrist)
    for i in range(4):
        y = -.036+i*.024
        r = .0575-i*.0014
        points = [(.003,y,-.079)]
        for a in (.06,.54,1.08,1.57,2.01-.073*i):
            points.append((-.071+cos(a)*r,y,-.092-sin(a)*r))
        finger(m,points,[.014,.014,.013,.012,.011,.009])
    rig.part(m,"GlassHand","LeftHand","hand",3,blend="LeftFore")


def watch(rig):
    # The band follows the forearm taper, 29 mm above the bending joint.
    # Keeping it off the hand prevents the bridge pose cutting through it.
    m = Mesh()
    with m.at((0,0,-.262)):
        m.body([(-.012,.039,.037),(-.011,.041,.039),
                (.011,.042,.04),(.012,.04,.038)],"Ink",32)
        for s in (-1,1):
            band(m,s*.009-.00045,.0009,.0421,.0401,"Hide",power=1)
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
    w = (.102,.12,.111)[k]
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
    if k:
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
    sole, upper = [("Cream","Ivory"),("Ink","Hide"),("Cream","Ink")][k]
    m.body([(-.095,.075,.136,-.064),(-.088,.083,.15,-.065),
            (-.058,.084,.154,-.065),(-.049,.081,.151,-.065)],sole,16,.68)
    m.body([(-.052,.08,.15,-.063),(-.023,.079,.144,-.061),(-.007,.073,.126,-.046),
            (.031,.07,.079,-.004),(.082 if k==2 else .053,.064,.067,.004)],upper,16,.77)
    if k!=1:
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
    for k in range(4):
        top(rig,k)
        for side, sign in (("Right",-1),("Left",1)):
            arm(rig,k,side,sign)
            if k<3:
                legs(rig,side,sign,k)
                shoes(rig,side,sign,k)
