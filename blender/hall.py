"""Club 68. Run in Blender, see tools/models.cjs."""
import os
import sys
import random
from math import sqrt
from mathutils import Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geometry import bpy, Mesh, circle, rc, empty, material, start, export, pi, tau, sin, cos, lounge_layout
import billiards, surfaces, amenities


scene = start()
rng = random.Random(68)
for row in [
    ("Brass", "c58942", .31, .56), ("PaleGold", "ffd28a", .28, .5),
    ("Bronze", "74512e", .38, .44), ("Porcelain", "fff0ce", .25),
    ("Walnut", "573028", .51), ("Edge", "965537", .39), ("Wenge", "291b1c", .43),
    ("Panels", "234943"), ("Flute", "143432"), ("Shadow", "111d22"),
    ("Ceiling", "233032"),
    ("LampGlass", "fff4c2", .23, .03, 2.8), ("Opal", "ffba57", .32, .02, 2),
    ("RimLight", "ffd08b", .3, .04, 1.5), ("Shade", "08705a", .26, .23),
    ("Velvet", "6c2430"), ("Tuft", "8a3333", .48), ("Cord", "b45b49", .54),
    ("Upholstery","611e2b",.48), ("Tile","d1c6b3",.39), ("Faience","efece2",.21),
    ("Enamel","184947",.27), ("Mirror","78969d",.17,.48), ("Water","4bb4c2",.19,.18),
    ("Neon","f4ae59",.26,0,1.35), ("JadeLight","65f4c9",.36,0,1.55),
    ("Pine", "165e45"), ("Frond", "418453"), ("Olive", "96a04e"),
    ("Rug", "543035"), ("RugBorder", "8c4436"), ("Thread", "ce9655"),
    ("Print", "efd7a7"), ("PrintRed", "d65739"), ("PrintBlue", "316a73"),
    ("Garnet", "b4382d", .24), ("Bottle", "1f684f", .22, .1),
    ("Amber", "9e4019", .2, .08), ("Cobalt", "21657d", .21, .08),
    ("BottleLabel", "e1b976"), ("BackBar", "663516", .4, 0, .33),
    ("Leather", "382222"), ("Iron", "15181e", .34, .22),
    ("Crystal", "bee7ed", .12, .11, .13, .22), ("CutGlass", "d7f0fa", .17, .27, .33, .64),
    ("Whisky", "a83d09", .18, .07, .21), ("Honey", "cc650f", .18, .08, .27),
    ("Ice", "a1dafa", .14, .06, .29, .84), ("Frost", "e7fcff", .15, .16, .69, .65),
]:
    material(*row)
for i, color in enumerate(("643a2c", "754332", "533027", "834c37", "5a352a", "87513a", "6f3c2b")):
    material("Oak"+str(i), color, .51)

billiards.finishes()
surfaces.install()
billiards.build()


def glow(name, at, color, watts, radius):
    light = bpy.data.lights.new(name, 'POINT')
    light.energy, light.color, light.shadow_soft_size = watts, color, radius
    ob = bpy.data.objects.new(name, light)
    bpy.context.collection.objects.link(ob)
    ob.location = at


def floor():
    m = Mesh()
    # Alternating blocks of narrow oak strips, inlaid carpet under the main table.
    for i in range(-10, 10):
        for j in range(-8, 8):
            if -4 <= i < 4 and -3 <= j < 3:
                continue
            for k in range(5):
                offset=(k-2)*.15
                cx,cy=(i+.5)*.75,(j+.5)*.75
                vertical=(i+j)%2
                cx+=offset if vertical else 0
                cy+=0 if vertical else offset
                a,b=(.074,.374) if vertical else (.374,.074)
                l,r,bot,top=cx-a,cx+a,cy-b,cy+b
                # Cut parquet to the edge of the carpet, including the
                # short, rotated staves in the four corner squares.
                for x1,x2,y1,y2 in [(l,min(r,-3.53),bot,top),(max(l,3.53),r,bot,top),
                    (max(l,-3.53),min(r,3.53),bot,min(top,-2.64)),
                    (max(l,-3.53),min(r,3.53),max(bot,2.64),top)]:
                    if x2>x1 and y2>y1:
                        m.panel([(x1,y1,0),(x2,y1,0),(x2,y2,0),(x1,y2,0)],"Oak"+str(rng.randrange(7)))
    m.box((0, 0, -.024), (15.2, 12.2, .044), "Wenge")
    m.box((0, 0, .003), (7.12, 5.34, .010), "Rug", .002, .05)
    for k in range(4):
        with m.at(rot=(0, 0, k*pi/2)):
            w, y = (3.53, 2.64) if k%2==0 else (2.64, 3.53)
            for margin, thickness, mat in [(0, .018, "Thread"), (.055, .028, "RugBorder"),
                                            (.153, .155, "RugBorder"), (.257, .01, "Thread"),
                                            (.305, .025, "RugBorder"), (.384, .006, "Thread")]:
                x = w-margin
                m.panel([(-x+thickness, y-margin-thickness, .0093), (x-thickness, y-margin-thickness, .0093),
                         (x, y-margin, .0093), (-x, y-margin, .0093)], mat)
            n = int((w-.21)/.186)
            for i in range(-n+1, n):
                x = (w-.21)*i/n
                rad = .071 if i%2 else .044
                m.panel([(x+a, y-.152+b, .0106) for a,b in
                         [(.082, 0), (0, rad), (-.082, 0), (0, -rad)]], "Thread")
                m.panel([(x+a, y-.152+b, .012) for a,b in
                         [(.054, 0), (0, rad*.75), (-.054, 0), (0, -rad*.75)]], "Rug")
            for s in (1,):
                for i in range(3):
                    a, b = w-.5-.126*i, y-.5-.126*i
                    m.path([(s*(a-.6), b, .012), (s*(a-.19), b, .012),
                            (s*a, b-.19, .012), (s*a, b-.55, .012)], .005, "Thread", 4)
    m.finish("ParquetAndCarpet")


def ceiling():
    m = Mesh()
    m.box((0, 0, 4.68), (15.1, 12, .12), "Ceiling")
    for x in (-7.15, -3.58, 0, 3.58, 7.15):
        m.box((x, 0, 4.5), (.31, 11.6, .28), "Walnut", .012)
        for side in (-1, 1):
            m.box((x+.114*side, 0, 4.36), (.026, 11.6, .021), "Bronze")
    for y in (-5.58, -2.72, 0, 2.72, 5.58):
        m.box((0, y, 4.47), (14.8, .26, .27), "Wenge", .012)
        for side in (-1, 1):
            m.box((0, y+.103*side, 4.327), (14.8, .022, .021), "Bronze")
    for x in (-5.34, -1.79, 1.79, 5.34):
        for y in (-4.2, -1.37, 1.37, 4.2):
            for d in (-1, 1):
                m.box((x+d*1.40, y, 4.608), (.032, 2.04, .024), "Bronze")
                m.box((x, y+d, 4.608), (2.8, .032, .024), "Bronze")
    m.finish("CofferedCeiling")


def arch(cx, y, bottom, spring, r, segments=32):
    return [(cx+r, y, bottom)] + [(cx+r*cos(t), y, spring+r*sin(t))
        for t in (pi*i/segments for i in range(segments+1))] + [(cx-r, y, bottom)]


def window(m):
    # Open apertures reveal a continuous panorama. The reveals and the balcony
    # immediately outside the glass remain real geometry, giving them parallax.
    for y, r, thickness, mat in [(-.042, 1.204, .086, "Wenge"), (-.068, 1.174, .042, "Brass")]:
        m.path(arch(0, y, .96, 2.69, r), thickness, mat)
    m.box((0, .318, .874), (2.647, .83, .11), "Wenge", .009)
    m.box((0, .691, 1.344), (2.481, .04, .049), "Bronze")
    for x in range(-7, 8):
        m.box((x*.161, .691, 1.121), (.022,.02,.428), "Iron")
    for x in (-.77, -.385, 0, .385, .77):
        top = 2.69+sqrt(1.16**2-x*x)
        m.box((x, -.145, (top+1)/2), (.043, .048, top-1), "Wenge")
    for z in (1.57, 2.13, 2.69):
        m.box((0, -.154, z), (2.34, .04, .053), "Wenge")
    m.path(arch(0, -.163, .996, 2.69, 1.125), .024, "Bronze")
    m.box((0, -.18, .984), (2.69, .36, .116), "Walnut", .018)
    for side in (-1, 1):
        for i in range(4):
            x = side*(1.09+i*.102)
            m.body([(.183, .092, .137, -.29, x), (1.235, .068, .081, -.31, x+side*.107),
                    (2.16, .088, .094, -.34, x+side*.08), (3.44, .155, .14, -.34, x-side*.226),
                    (3.99, .129, .115, -.34, x-side*.438)], "Velvet", 10)
        m.box((1.33*side, -.32, 1.24), (.5, .24, .056), "Brass", .018)
    m.pipe((-1.58, -.35, 3.99), (1.58, -.35, 3.99), .023, "Brass")


def sconce(m):
    m.box((0, -.204, 2.32), (.212, .135, .914), "Wenge", .015)
    m.box((0, -.29, 2.34), (.185, .052, .757), "Brass", .01)
    m.lathe(0, -.37, [(1.862, .032), (1.913, .048), (2.027, .133), (2.088, .142)], "Brass", 10)
    m.lathe(0, -.37, [(2.087, .13), (2.68, .13)], "Opal", 12)
    m.lathe(0, -.37, [(2.665, .149), (2.716, .14), (2.74, .084)], "Brass", 12)
    for x in (-.124, -.068, .068, .124):
        m.pipe((x, -.377-sqrt(.13**2-x*x), 2.071), (x, -.377-sqrt(.13**2-x*x), 2.687), .009, "Bronze", 6)


def poster(m, i):
    # Small framed geometric screen prints
    for j, mat in enumerate(["Wenge", "Brass", "Walnut", "Print", ("PrintBlue", "PrintRed", "Flute")[i%3]]):
        m.box((0, -.045-j*.018, 2.344), (1.197-j*.053, .022, 1.748-j*.053), mat)
    with m.at((0, -.138, 2.334), (pi/2, 0, 0)):
        for y in range(7):
            m.box((0, -.65+y*.058, 0), (.976, .016, .006), "Thread")
        m.panel(circle(.047, .168, .005, .391, .391, 48), "Print")
        m.panel(circle(-.075, .029, .008, .297, .297, 48), "Shadow")
        m.panel(circle(-.095, .067, .009, .137, .137, 32), "Print")
        m.text(str((8, 3, 5, 6)[i%4]), (-.095, .055, .014), .277, "Shadow", .002, (0, 0, 0))
        m.pipe((-.441, -.475, .026), (.431, .725, .026), .016, "Print", 8)
        m.pipe((-.446, -.42, .026), (.367, .728, .026), .006, "Brass", 8)


def wall(root, angle, width, end, back):
    m = Mesh()
    with m.at(root, (0, 0, angle)):
        if end:
            last = -width/2
            for x in (-3.377, 0, 3.377):
                left = x-1.159
                m.box(((last+left)/2, .071, 2.31), (left-last, .142, 4.62), "Panels")
                band = arch(x, 0, .96, 2.69, 1.16)[1:-1]
                for a,b in zip(band,band[1:]):
                    m.panel([b, a, (a[0],0,4.62), (b[0],0,4.62)], "Panels")
                last = x+1.159
            m.box(((last+width/2)/2,.071,2.31), (width/2-last,.142,4.62), "Panels")
        elif back:
            for s in (-1,1):
                m.box((s*(width/4+.53), .071, 2.31), (width/2-1.06, .142, 4.62), "Panels")
            m.box((0,.071,3.81),(2.12,.142,1.62),"Panels")
        else:
            m.box((0, .071, 2.31), (width, .142, 4.62), "Panels")
        def band(z,h,y,depth,mat):
            if back and z<3:
                for s in (-1,1):
                    m.box((s*(width/4+.53),y,z),(width/2-1.06,depth,h),mat)
            else:
                m.box((0,y,z),(width,depth,h),mat)
        band(.472,.949,-.035,.083,"Wenge")
        for z, h, depth, mat in [(.069, .138, .223, "Walnut"), (.152, .02, .226, "Brass"),
                                  (.93, .12, .214, "Edge"), (1.01, .029, .23, "Brass"),
                                  (4.11, .069, .133, "Bronze"), (4.24, .186, .306, "Walnut"),
                                  (4.354, .047, .29, "RimLight"), (4.555, .27, .16, "Wenge")]:
            band(z,h,-depth/2,depth,mat)
        n = 14 if end else 18
        for k in range(n):
            x = ((k+.5)/n-.5)*width
            if back and abs(x)<1.46:
                continue
            m.box((x, -.086, .518), (width/n-.064, .034, .668), "Edge")
            m.box((x, -.112, .518), (width/n-.101, .025, .613), "Walnut")
            if not end:
                m.box((x, -.014, 2.52), (.015, .02, 3.117), "Flute")
        positions = (-4.995, -1.693, 1.693, 4.995) if end else (-6.77, -3.535, 3.535, 6.77)
        for x in positions:
            if back and x>3 and x<4:
                continue
            with m.at((x, 0, 0)):
                m.box((0, -.089, 2.4), (.388, .188, 3.92), "Flute")
                for dx in (-.159, -.121, .121, .159):
                    m.box((dx, -.193, 2.54), (.018, .03, 3.202), "Bronze")
                for z in (.992, 3.997, 4.09):
                    m.box((0, -.102, z), (.491, .228, .048), "Brass", .011)
                sconce(m)
                glow("Sconce", m.transform @ Vector((0,-.583,2.4)), (1, .53, .23), 43, .23)
        if end:
            for x in (-3.377, 0, 3.377):
                with m.at((x, 0, 0)):
                    window(m)
        else:
            for k, x in enumerate((-5.147, 5.147)):
                with m.at((x, 0, 0)):
                    poster(m, k+int(back))
            if back:
                # An open vestibule. The wall is rotated by pi, so the
                # dartboard on world +X replaces the left-hand rack here.
                for side in (-1, 1):
                    m.box((side*1.15, -.129, 1.496), (.188, .271, 3.02), "Wenge", .018)
                    m.box((side*1.045, -.043, 1.5), (.044, .415, 3.02), "Brass", .009)
                    if side<0:
                        continue
                    # The jukebox shares this corner with a narrow cue rack.
                    with m.at((1.85, 0, 0), scale=(.57,1,1)):
                        m.box((0, -.109, 1.81), (1.63, .212, 2.06), "Wenge", .035)
                        m.box((0, -.217, 1.81), (1.54, .032, 1.98), "Bronze")
                        m.box((0, -.237, 1.81), (1.475, .032, 1.914), "Flute")
                        for n in range(10):
                            x = (n-4.5)*.136
                            m.pipe((x, -.28, .998), (x, -.28, 1.88), .021, ("Edge", "Iron", "Garnet")[n%3], r2=.014)
                            m.pipe((x, -.28, 1.88), (x, -.28, 2.598), .014, "Print", r2=.007)
                        for z in (.98, 1.15, 2.34):
                            m.box((0, -.324, z), (1.61, .202, .083), "Edge", .01)
                            m.box((0, -.432, z), (1.59, .018, .021), "Brass")
                m.box((0, -.13, 3.116), (2.532, .293, .232), "Edge", .022)
                m.text("W  C", (0, -.316, 3.456), .344, "RimLight")
    m.finish("Gallery")


def tumbler():
    # A shared old-fashioned glass. The origin is at the centre of the grip.
    # Keep the decagonal thick base, two fine gold bands and a clear upper rim.
    m = Mesh()
    m.lathe(0,0,[(-.061,.036),(-.058,.041),(-.051,.042),(-.047,.042)],"CutGlass",20)
    m.lathe(0,0,[(-.047,.042),(.019,.046),(.058,.046),(.061,.0455),
                 (.061,.043),(.058,.0425),(.019,.0425),(-.047,.038)],"Crystal",32,True,False)
    m.torus((0,0,.06),.044,.0016,"CutGlass",36)
    for z, r in [(-.048,.042),(.052,.046)]:
        m.torus((0,0,z),r,.00094,"PaleGold",32)
    for i in range(12):
        with m.at(rot=(0,0,tau*i/12)):
            m.path([(-.010,-.041,-.044),(0,-.045,.001),(.010,-.041,-.044)],.00093,"CutGlass",5)
    m.finish("Tumbler")
    # The meniscus and the two bevelled cubes are separate from the shell
    # so the drink can settle horizontally as the player tips the glass.
    m = Mesh()
    m.lathe(0,0,[(-.046,.0378),(.008,.04)],"Whisky",24,True)
    m.lathe(0,0,[(.008,.04),(.011,.0402),(.011,.032),(.011,.022),
                 (.011,.012),(.011,.003)],"Honey",32)
    m.finish("Bourbon")
    for i in range(2):
        m = Mesh()
        # Individual origins let the cubes turn and bob independently.
        m.box((0,0,0),(.026,.025,.025),"Ice",.0035,.006)
        m.path([(-.009,-.007,.0124),(-.008,.006,.0124),(-.003,.009,.0124)],
               [.00046,.0011,.00038],"Frost",6)
        for x,y,r in [(.005,-.004,.0019),(.003,.002,.0012),(-.004,-.003,.0009)]:
            m.orb((x,y,.0115), (r,r,.0013),"Frost",8,5)
        m.finish("IceCube"+str(i))


def bar():
    m = Mesh()
    with m.at((0, 5.79, 0)):
        m.box((0, -.123, 1.998), (6.652, .289, 3.96), "Wenge", .035)
        for side in (-1, 1):
            with m.at((side*2.244, 0, 0)):
                m.box((0, -.28, 2.48), (1.872, .088, 2.876), "BackBar")
                for j in range(4):
                    z = 1.251+j*.645
                    m.box((0, -.44, z), (1.943, .412, .083), "Edge", .009)
                    m.box((0, -.652, z), (1.943, .01, .018), "Brass")
                    m.box((0, -.37, z+.081), (1.851, .082, .043), "Opal")
                    for i in range(10):
                        x = (i-4.5)*.178+rng.uniform(-.027, .027)
                        h, r = rng.uniform(.293, .498), rng.uniform(.049, .074)
                        base = z+.041
                        if rng.random()<.16:
                            continue
                        m.lathe(x, -.509, [(base, r), (base+h*.6, r), (base+h*.75, r*.39),
                                           (base+h, r*.39)], rng.choice(("Bottle","Amber","Cobalt","Walnut")), 8)
                        m.lathe(x, -.509, [(base+.071, r+.002), (base+.159, r+.002)], "BottleLabel", 8)
                        m.lathe(x, -.509, [(base+h-.042, r*.41), (base+h, r*.41)], "Brass", 8)
                for x in (-1, 1):
                    m.box((x, -.393, 2.36), (.102, .631, 3.11), "Walnut", .011)
                    m.box((x, -.721, 2.46), (.035, .024, 2.94), "Brass")
            for offset in lounge_layout["stoolX"]:
                x = side*offset
                y = lounge_layout["stoolDepth"]-5.79
                # Upholstered brass bar stools
                m.lathe(x, y, [(0, .224), (.034, .219), (.075, .105), (.141, .057),
                                    (.69, .051), (.729, .164)], "Brass", 16)
                m.torus((x, y, .32), .181, .016, "PaleGold", 20)
                m.lathe(x, y, [(.715, .20), (.74, .23), (.776, .23)], "Bronze", 24)
                m.lathe(x, y, [(.768, .225), (.803, .243), (.852, .229), (.863, .183)], "Tuft", 24)
                m.torus((x, y, .826), .237, .006, "Cord", 24)
                # Fluted pendant at the bar
                m.pipe((x, -1.21, 2.84), (x, -1.21, 4.62), .012, "Brass")
                m.lathe(x, -1.21, [(2.735, .132), (2.842, .084), (2.913, .022)], "Brass")
                m.orb((x, -1.21, 2.663), (.133, .133, .164), "LampGlass", 16)
        m.box((0, -.316, 2.486), (2.301, .246, 2.914), "Flute", .022)
        # Backlit number, stepped brass sunburst, roundel
        with m.at((0, -.486, 2.767), (pi/2, 0, 0)):
            for k in range(48):
                a = k*tau/48
                length = .928 if k%2 else 1.085
                m.pipe((.697*cos(a), .697*sin(a), 0), (length*cos(a), length*sin(a), 0), .009, "Brass", 5)
            for r, f, mat in [(.76, .009, "Brass"), (.71, .021, "PaleGold"), (.656, .012, "RimLight")]:
                m.torus((0, 0, .036), r, f, mat, 64)
            m.text("68", (0, 0, .084), 1.12, "RimLight", .022, (0, 0, 0), .895)
        m.box((0, -1.625, .548), (6.705, .682, 1.096), "Walnut", .039, .107)
        for j in range(-29, 30):
            m.box((j*.111, -1.97, .523), (.058, .035, .882), "Wenge")
        for z, depth, height, mat in [(.103, .756, .165, "Wenge"), (.191, .767, .02, "Brass"),
                                       (.956, .736, .076, "Brass"), (1.063, .904, .139, "Wenge"),
                                       (1.139, .897, .021, "PaleGold"), (1.176, .927, .068, "Edge")]:
            m.box((0, -1.625, z), (6.836, depth, height), mat, min(.014, height*.33), .118)
        m.pipe((-3.076, -2.082, .205), (3.076, -2.082, .205), .029, "Brass")
        for x in (-3, -1.5, 0, 1.5, 3):
            m.pipe((x, -2.082, .205), (x, -1.954, .205), .023, "Brass")
    xs = sorted(s*x for x in lounge_layout["stoolX"] for s in (-1,1))
    for x in xs+[(a+b)/2 for a,b in zip(xs,xs[1:])]:
        x -= lounge_layout["coasterLeft"]
        y = lounge_layout["coasterDepth"]
        m.lathe(x,y,[(1.21,.085),(1.213,.086),(1.216,.084)],"Leather",24)
        m.torus((x,y,1.216),.074,.0014,"PaleGold",24)
        m.torus((x,y,1.216),.068,.00075,"PaleGold",24)
    m.finish("BarAndBottles")


def lounge(m):
    m.box((0, -.633, .183), (2.701, .976, .274), "Wenge", .026, .112)
    m.box((0, -.633, .331), (2.731, .989, .038), "Brass", .013, .112)
    m.box((0, -.331, .855), (2.769, .38, 1.181), "Upholstery", .088, .157)
    for s in (-1, 1):
        m.box((1.317*s, -.644, .584), (.22, 1.011, .522), "Tuft", .092, .106)
        m.box((1.32*s, -.639, .839), (.226, 1.004, .105), "Upholstery", .047, .109)
        m.path(rc(1.32*s,-.639,.839,.113,.504,.109,8),.005,"Cord",6,True)
    for n in range(9):
        x = (n-4)*.269
        with m.at((x,-.517,.969),(-.067,0,0)):
            m.box((0,0,0), (.268, .207, .883), "Tuft", .085, .102)
        if not n%2:
            m.orb((x, -.621, 1.034), (.021, .016, .021), "Brass", 16, 8)
    for k in (-1, 0, 1):
        x = k*lounge_layout["cushionSpacing"]
        y=lounge_layout["cushionDepth"]-5.8
        m.box((x,y,.45), (.786, .621, .227), "Tuft", .082, .112)
        m.path(rc(x,y,.467,.394,.311,.112,8),.0055,"Cord",6,True)
    m.lathe(0, -1.784, [(0, .262), (.039, .241), (.108, .081), (.573, .058),
                       (.635, .175), (.65, .427)], "Brass", 20)
    m.lathe(0, -1.784, [(.65, .453), (.683, .453), (.708, .422)], "Walnut", 28)
    m.lathe(0, -1.784, [(.708, .049), (.945, .059)], "Opal", 10)
    m.lathe(0, -1.784, [(.936, .064), (.962, .065)], "Brass", 12)


def plant(m, x, y):
    m.lathe(x, y, [(0, .225), (.064, .213), (.55, .306), (.63, .307)], "Flute", 16)
    m.lathe(x, y, [(.541, .318), (.597, .318)], "Brass", 16)
    m.lathe(x, y, [(.619, .27), (.64, .277)], "Wenge", 16)
    for i in range(21):
        a = i*2.4
        reach = .26+.024*i
        height = rng.uniform(1.32, 1.656)-.035*i
        left = right = None
        for j in range(8):
            t = j/7
            d = reach*t**1.5
            w = .011+.106*sin(t*pi)
            z = .597+height*(t*1.5-.5*t**4)
            cx,cy = x+cos(a)*d, y+sin(a)*d
            p, q = (cx-w*sin(a), cy+w*cos(a), z), (cx+w*sin(a), cy-w*cos(a), z)
            if j:
                m.panel([left, right, q, p], ("Frond", "Pine", "Olive", "Pine")[i%4], True)
            left,right = p,q


floor()
ceiling()
wall((0, 5.8, 0), 0, 14.8, False, False)
wall((0, -5.8, 0), pi, 14.8, False, True)
wall((7.4, 0, 0), -pi/2, 11.6, True, False)
wall((-7.4, 0, 0), pi/2, 11.6, True, False)
bar()
tumbler()
seating = Mesh()
for s in (-1, 1):
    for t in (-1, 1):
        with seating.at((s*lounge_layout["sofaX"], t*5.8, 0), (0, 0, 0 if t>0 else pi)):
            lounge(seating)
        plant(seating, s*6.844, t*5.05)
    if s>0:
        plant(seating, s*3.407, -5.2)
seating.finish("BoothsAndPlants")
amenities.washroom()
amenities.dartboard()
amenities.jukebox()

# The two other tables reuse the same Blender mesh.
for sign in (-1, 1):
    for name in ("MatchTable", "Shades"):
        item = bpy.data.objects[name].copy()
        item.name = "Side"+name
        item.location.x = sign*5.22
        item.rotation_euler.z = pi/2
        bpy.context.collection.objects.link(item)
for x, y in [(0, 0), (1.16, 0), (-1.16, 0), (5.22, 0), (-5.22, 0)]:
    glow("Pool", (x, y, 2.064), (1, .89, .67), 117, .37)
glow("Counter", (0, 4, 2.22), (1, .5, .25), 221, .72)
camera = bpy.data.objects.new("Club Camera", bpy.data.cameras.new("Club Lens"))
bpy.context.collection.objects.link(camera)
camera.location = (-3.4, -4.4, 1.73)
camera.rotation_euler = (1.46, 0, -.57)
scene.camera = camera
export("Hall")
