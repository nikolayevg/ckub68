"""Furniture built to the room's metre grid. +Y looks toward the bar."""
from geometry import Mesh, circle, rc, pi, tau, sin, cos, lounge_layout, empty


def washroom():
    room = Mesh()
    # A shorter marble-lined room with emerald wainscoting and a low
    # coffered ceiling. A clear 2.04 m opening leads back to the main hall.
    room.box((0,-8.04,-.035),(6,4.38,.064),"Tile")
    room.box((0,-8.04,3.37),(6,4.46,.12),"Ceiling")
    room.box((0,-10.20,1.65),(6,.16,3.34),"Tile")
    for s in (-1,1):
        room.box((s*2.99,-8,1.65),(.16,4.51,3.34),"Tile")
        room.box((s*2.0,-5.944,1.65),(1.96,.07,3.34),"Tile")
    room.box((0,-5.94,3.16),(2.08,.07,.34),"Wenge")
    room.box((0,-5.945,.005),(2.16,.116,.012),"Brass",.005)
    for x,y,a,w in [(0,-10.11,0,5.84),(-2.898,-8.022,-pi/2,4.17),(2.898,-8.022,pi/2,4.17)]:
        with room.at((x,y,0),(0,0,a)):
            room.box((0,.012,.67),(w,.045,1.34),"Enamel")
            for h in (.06,1.32,1.385,3.18):
                room.box((0,.054,h),(w,.051,.056 if h<.2 else .021),"Brass",.006)
            for i in range(-int(w/.382),int(w/.382)+1):
                room.box((.191*i,.037,.683),(.008,.009,1.214),"Flute")
            room.box((0,.103,3.218),(w,.143,.044),"RimLight",.01)
    for x in (-2.44,2.44):
        room.box((x,-8.015,.001),(.028,4.08,.003),"Bronze")
    for y in (-6.22,-9.82):
        room.box((0,y,.001),(4.87,.028,.003),"Bronze")
    for x in (-1.37,1.37):
        for y in (-7.03,-9.04):
            room.lathe(x,y,[(3.212,.19),(3.248,.242),(3.30,.241)],"Brass",32)
            room.lathe(x,y,[(3.201,.186),(3.218,.203)],"LampGlass",32)
    room.finish('Washroom')

    sink=Mesh()
    with sink.at((-2.83,-7.42,0),(0,0,pi/2)):
        sink.box((0,-.224,.42),(1.275,.524,.743),"Walnut",.046,.075)
        for i in (-1,1):
            sink.box((i*.302,-.495,.435),(.56,.034,.602),"Flute",.011)
            sink.box((i*.302,-.522,.586),(.198,.024,.021),"Brass",.005)
        sink.box((0,-.277,.803),(1.465,.621,.097),"Tile",.026,.061)
        # Hand-thrown basin with a rolled rim, interior and drain.
        with sink.at((0,-.347,.848),scale=(1.34,1,1)):
            sink.lathe(0,0,[(0,.146),(.026,.193),(.087,.226),(.131,.236),
                (.145,.232),(.146,.224),(.135,.214),(.08,.202),(.038,.168),(.014,.086),(.012,.024)],"Faience",48)
            sink.lathe(0,0,[(.01,.026),(.017,.026)],"Bronze",24)
        sink.path([(0,-.097,.846),(0,-.097,1.134),(0,-.109,1.163),(0,-.141,1.177),
                   (0,-.281,1.177),(0,-.311,1.165),(0,-.321,1.141),(0,-.321,1.112)],.017,"Brass",14)
        for s in (-1,1):
            sink.lathe(s*.174,-.118,[(.852,.044),(.883,.034),(.915,.019)],"Brass")
            sink.pipe((s*.134,-.118,.933),(s*.226,-.118,.933),.017,"Faience",12)
            sink.pipe((s*.168,-.118,.913),(s*.168,-.118,.936),.015,"Brass",12)
            sink.pipe((s*.697,-.119,1.411),(s*.697,-.119,2.156),.053,"Opal",20)
            for z in (1.413,2.157):
                sink.lathe(s*.697,-.119,[(z-.034,.062),(z+.034,.062)],"Brass")
        with sink.at((0,-.071,1.827),(pi/2,0,0)):
            sink.box((0,0,0),(1.17,1.29,.073),"Bronze",.019,.284,8)
            sink.box((0,0,.041),(1.098,1.223,.022),"Mirror",.007,.259,8)
            sink.path(rc(0,0,.057,.551,.612,.26,9),.012,"PaleGold",8,True)
            for x in (-.43,-.361):
                sink.pipe((x,.284,.056),(x+.208,.542,.056),.005,"CutGlass",6)
        # Folded hand towels and a soap pump.
        for i in range(3):
            sink.box((.512,-.353,.88+.056*i),(.287,.32,.064),"Faience",.025,.036)
            sink.box((.564,-.513,.883+.056*i),(.016,.006,.035),"Enamel")
        sink.lathe(-.492,-.342,[(.84,.066),(1.039,.061),(1.054,.031)],"Bottle")
        sink.lathe(-.492,-.342,[(1.052,.027),(1.102,.021)],"Brass")
        sink.pipe((-.493,-.342,1.108),(-.406,-.342,1.108),.011,"Brass")
    sink.finish('Vanity')

    ware=Mesh()
    for x,d,h in [(-1.69,1.18,1.702),(.442,2.083,2.278)]:
        ware.box((x,-10.064+d/2,h/2+.065),(.094,d,h),"Flute",.026)
        ware.box((x,-10.058+d,h/2+.067),(.104,.04,h),"Brass",.015)
        ware.box((x,-10.067+d/2,h+.079),(.105,d+.028,.056),"Edge",.016)
    with ware.at((-.76,-9.98,0)):
        ware.box((0,.079,.929),(.497,.18,.932),"Faience",.075,.084)
        ware.box((0,.166,.976),(.356,.027,.49),"Tile",.011,.137)
        ware.body([(.434,.108,.122,.121),(.484,.181,.178,.139),
                   (.642,.24,.254,.178),(.735,.248,.251,.18),(.756,.24,.237,.18),
                   (.753,.211,.208,.18),(.708,.191,.19,.175),(.62,.096,.092,.164)],"Faience",40)
        ware.lathe(0,.176,[(.613,.057),(.628,.051)],"Bronze")
        ware.box((0,.173,1.255),(.092,.031,.083),"Iron",.013,.018)
        ware.box((0,.061,1.53),(.145,.064,.142),"Brass",.018,.036)
        ware.pipe((0,.071,1.367),(0,.071,1.498),.021,"Bronze")
    with ware.at((1.62,-9.973,0)):
        ware.box((0,.128,.541),(.543,.305,.923),"Faience",.063,.104)
        ware.box((0,.125,1.023),(.569,.319,.08),"Faience",.032,.094)
        ware.lathe(0,.125,[(1.058,.041),(1.071,.041)],"Brass")
        ware.body([(0,.174,.247,.433),(.075,.178,.247,.436),(.217,.147,.215,.41),
                   (.334,.223,.326,.537),(.433,.247,.354,.551),(.459,.234,.334,.551),
                   (.45,.185,.266,.551),(.386,.152,.227,.552),(.26,.088,.11,.464)],"Faience",48)
        ware.body([(.28,.11,.147,.474),(.311,.122,.164,.486)],"Water",36)
        ware.torus((0,.548,.471),.213,.031,"Walnut",48,12,1.445)
        with ware.at((0,.257,.733),(pi/2-.117,0,0)):
            ware.body([(-.023,.211,.282),(0,.222,.29),(.022,.215,.28)],"Walnut",40)
        ware.pipe((.917,.745,.719),(.917,.745,.769),.021,"Brass")
        ware.pipe((.926,.745,.763),(1.148,.745,.763),.015,"Brass")
        ware.pipe((.928,.745,.763),(1.093,.745,.763),.084,"Faience",24)
        ware.box((1.009,.832,.68),(.154,.005,.158),"Faience")
    ware.finish("SanitaryWare")


def dartboard():
    m=Mesh()
    nums=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5]
    with m.at((2.28,-5.53,1.73),(pi/2,0,pi)):
        m.box((0,0,-.146),(1.644,1.852,.233),"Walnut",.044,.138)
        m.box((0,0,-.039),(1.432,1.623,.036),"Flute",.012,.118)
        m.path(rc(0,0,-.016,.711,.803,.116,9),.012,"Brass",8,True)
        m.text("D A R T S",(0,.594,.01),.132,"PaleGold",.003,(0,0,0))
        m.box((0,.842,.06),(1.195,.078,.273),"Bronze",.029)
        m.box((0,.797,.141),(1.05,.012,.082),"Opal",.003)
        m.text("C L U B    6 8",(0,-.591,.013),.075,"Print",.002,(0,0,0))
        m.lathe(0,0,[(-.036,.393),(.011,.397),(.049,.377)],"Iron",80)
        m.torus((0,0,.05),.371,.006,"Brass",80)
        def point(r,t,h=.052):
            return (.268*r*sin(t)/170,.268*r*cos(t)/170,h)
        for i,n in enumerate(nums):
            a=i*pi/10
            m.text(str(n),point(199,a,.056),.048,"Print",.001,(0,0,0))
            for k,(lo,hi) in enumerate([(15.9,99),(99,107),(107,162),(162,170)]):
                mat=(("Iron","Print"),("PrintRed","Bottle"))[k%2][i%2]
                for j in range(5):
                    b,c=a+(j-2.5)*pi/50,a+(j-1.5)*pi/50
                    m.panel([point(lo,b),point(lo,c),point(hi,c),point(hi,b)],mat)
            m.pipe(point(16,a+pi/20,.053),point(170,a+pi/20,.053),.0014,"PaleGold",5)
        for r in (6.35,15.9,99,107,162,170):
            m.torus((0,0,.054),r*.268/170,.00135,"PaleGold",100,5)
        for r,z,mat in [(15.9,.052,"Bottle"),(6.35,.053,"PrintRed")]:
            m.panel(circle(0,0,z,r*.268/170,r*.268/170,32),mat)
    m.box((2.28,-3.104,.004),(1.393,.048,.009),"Brass",.004)
    m.finish("DartCabinet")
    # Keep the actual sockets as GLB anchors. The return flight ends at
    # these points even if the shelf moves when the cabinet is remodelled.
    rack=empty("DartRack",(1.735,-5.427,1.37))
    rest=Mesh()
    rest.box((0,-.045,.036),(.287,.17,.052),"Walnut",.012,.025)
    rest.box((0,-.045,.021),(.29,.173,.01),"Brass",.003,.026)
    for sign in (-1,1):
        x=sign*.097
        rest.pipe((x,-.12,-.121),(x,-.011,.019),.012,"Brass")
        rest.box((x,-.115,-.024),(.041,.024,.214),"Bronze",.006)
    for i,x in enumerate((-.084,0,.084)):
        rest.lathe(x,0,[(.06,.023),(.066,.022),(.071,.014),(.079,.012)],"Brass",18)
        rest.lathe(x,0,[(.079,.009),(.0796,.009)],"Iron",18)
        empty("DartSocket"+str(i),(x,0,.042),rack)
    rest.finish("DartHolder",rack)


def jukebox():
    m=Mesh()
    cabinet=empty("RecordCabinet",(lounge_layout['jukeboxX'],-lounge_layout['jukeboxY'],0))
    cabinet.rotation_euler.z=pi
    # Deco arch, illuminated ribs, fretwork, speaker grille, open deck.
    with m.at():
        for w,d,z,h,mat in [(1.31,.86,.074,.148,"Wenge"),(1.243,.813,.161,.044,"Brass"),
            (1.211,.772,.649,.976,"Walnut"),(1.25,.801,1.124,.075,"Brass"),
            (1.218,.795,1.171,.053,"Iron")]:
            m.box((0,0,z),(w,d,h),mat,min(.044,h*.27),.141)
        m.box((0,.184,1.43),(1.189,.383,.813),"Walnut",.062,.151)
        with m.at((0,-.024,1.737),(pi/2,0,0)):
            m.lathe(0,0,[(-.336,.556),(-.114,.602),(.012,.592),(.024,.528)],"Walnut",72)
            m.lathe(0,0,[(.025,.514),(.039,.491)],"Flute",72)
            for i in range(25):
                a=i*pi/24
                m.pipe((.286*cos(a),.286*sin(a),.044),(.458*cos(a),.458*sin(a),.044),.006,"Brass",6)
            m.text("CLUB",(0,.179,.051),.089,"Print",.003,(0,0,0))
            m.text("68",(0,.032,.052),.201,"Neon",.005,(0,0,0))
            m.text("H I  F I",(0,-.158,.048),.064,"PaleGold",.004,(0,0,0))
            for r,t,z,mat in [(.597,.023,.049,"Brass"),(.554,.021,.051,"Neon"),
                (.51,.008,.056,"JadeLight"),(.252,.008,.051,"Brass")]:
                m.path([(r*cos(i*pi/56),r*sin(i*pi/56),z) for i in range(57)],t,mat,9)
        for s in (-1,1):
            for x,mat,r in [(.563,"Brass",.033),(.508,"Neon",.034),(.451,"JadeLight",.016)]:
                m.pipe((s*x,-.39,.2),(s*x,-.39,1.15),r,mat,14)
            m.pipe((s*.553,-.069,1.133),(s*.553,-.069,1.743),.023,"Neon",12)
            m.box((s*.531,-.392,.893),(.171,.078,.056),"Brass",.022)
        with m.at((0,-.387,.631),(pi/2,0,0)):
            m.box((0,0,0),(.823,.812,.062),"Flute",.021,.18)
            m.path(rc(0,0,.045,.398,.389,.166,7),.011,"Brass",7,True)
            for i in range(-7,8):
                x=.047*i
                h=.349-max(0,abs(i)-5)*.021
                m.pipe((x,-h,.041),(x,h,.041),.009,"Bronze",6)
            for d in (-1,1):
                for i in (-1,0,1):
                    m.pipe((-.322,.192*i-d*.132,.061),(.322,.192*i+d*.132,.061),.009,"PaleGold",6)
            m.lathe(0,0,[(.052,.107),(.083,.103)],"Brass",40)
            m.lathe(0,0,[(.085,.087),(.089,.087)],"Garnet",40)
            m.text("68",(0,0,.094),.084,"Print",.003,(0,0,0))
        # Black platter and silver spindle. The records, pickup and moving
        # carrier belong to the Select action in Service.blend.
        m.lathe(.145,-.223,[(1.194,.189),(1.219,.189),(1.232,.177)],"Bronze",64)
        m.lathe(.145,-.223,[(1.23,.174),(1.236,.171)],"Iron",64)
        # This mesh origin is the physical centre of a seated record.
        # The complete moving assembly is aligned to it after export.
        spindle=Mesh()
        spindle.lathe(0,0,[(-.012,.006),(.009,.006),(.011,.005)],"PaleGold")
        spindle.finish("Spindle",cabinet,(.145,-.223,1.239))
        m.lathe(.359,-.091,[(1.191,.043),(1.205,.044),(1.219,.032),(1.24,.03)],"Brass",28)
        m.lathe(.359,-.091,[(1.234,.019),(1.286,.019)],"Iron",20)
        for i in range(3):
            m.lathe(-.33,-.176,[(1.19+i*.019,.158),(1.209+i*.019,.16)],"Iron",56)
            m.torus((-.33,-.176,1.203+i*.019),.16,.004,("Garnet","Shade","Brass")[i],48)
        for i in (-1,0,1):
            m.box((i*.167,-.393,1.08),(.127,.045,.058),"Opal",.011)
        m.box((-.075,-.063,1.575),(.779,.086,.055),"Bronze",.014)
        m.pipe((-.434,-.117,1.574),(.283,-.117,1.574),.012,"PaleGold",10)
    m.finish("Jukebox",cabinet)
