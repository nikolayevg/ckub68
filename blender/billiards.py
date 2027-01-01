"""Furniture, inlaid cue and the playing set. Coordinates match the physics table."""
from geometry import Mesh, circle, rc, empty, material, pi, tau, cos, sin, Vector
from mathutils.geometry import tessellate_polygon
from math import acos, asin

A, B, BED = 1.775, .8875, .9


def finishes():
    material("Cloth", "12866b", .93)
    material("Rubber", "146551")
    material("RailHighlight", "2c9678")
    material("ChalkMark", "95bba0")
    material("Burl", "864330", .32)
    material("TableWood", "56271c", .39)
    material("TableDark", "2c1719", .36)
    material("Pocket", "0e090e")
    material("Ball", "f9f2da", .16)
    material("BreakBall", "ffb21a", .17)
    material("PipInk", "16161e", .38)
    material("PipDigit", "fffdf1", .28)
    material("AimGold", "ffcb4b", glow=1.3)
    material("Grounding", "030810", alpha=.78)
    for name, color in zip(("Shaft", "Butt", "Binding", "Ferrule", "Point"),
                           ("efc687", "683017", "211719", "f3b84e", "ffe5ac")):
        material("Cue"+name, color, .30, .58 if name == "Ferrule" else .05)
    material("Chalk", "5995ca")


def slate(m, z, width, depth, thickness, rounding, mat):
    # Cut the actual six holes through the substrate. The centres of the
    # side pockets are outside the cloth but inside this supporting slab.
    bottom, top = z-thickness/2, z+thickness/2
    outline = rc(0,0,top,width/2,depth/2,rounding,9)
    m.loft([[(x,y,bottom) for x,y,_ in outline],outline],mat,caps=False)
    loops = [outline]
    for sign in (-1,1):
        for side in (-1,0,1):
            hole = circle((A-.012)*side,sign*(B-.012 if side else B+.018),
                          top,.055 if side else .051,.055 if side else .051,64)[::-1]
            loops.append(hole)
            m.loft([[(x,y,bottom) for x,y,_ in hole],hole],"Pocket",caps=False)
    points = [p for ring in loops for p in ring]
    ids = m.verts(points)
    base = m.verts((x,y,bottom) for x,y,_ in points)
    for tri in tessellate_polygon([[Vector(p) for p in ring] for ring in loops]):
        m.face([ids[j] for j in tri],mat)
        m.face([base[j] for j in tri[::-1]],mat)


def table():
    m = Mesh()
    # Six turned legs and a paneled walnut frame
    for x in (-1.52, 0, 1.52):
        for y in (-.72, .72):
            m.lathe(x, y, [(0, .13), (.034, .13), (.05, .115), (.077, .115),
                           (.10, .088), (.135, .087), (.18, .111), (.24, .117),
                           (.30, .087), (.33, .073), (.425, .088), (.45, .112),
                           (.48, .112), (.50, .097), (.55, .108), (.62, .12)], "TableWood", 16)
            for z, r in [(.047, .13), (.143, .095), (.317, .08), (.46, .116), (.553, .114)]:
                m.lathe(x, y, [(z-.008, r), (z+.009, r)], "Brass", 16, True)
            m.box((x, y, .628), (.273, .273, .165), "TableDark", .018)
    m.box((0, 0, .746), (3.61, 1.83, .222), "TableWood", .025, .08)
    m.box((0, 0, .661), (3.645, 1.86, .043), "TableDark", .011, .08)
    m.box((0, 0, .686), (3.638, 1.86, .008), "Brass", .003, .075)
    slate(m,.841,3.70,1.925,.076,.08,"TableDark")
    slate(m,.875,3.805,2.035,.022,.102,"Burl")
    for side in (-1, 1):
        for x in (-.90, .90):
            m.box((x, side*.921, .76), (1.47, .024, .106), "Burl", .01)
            m.box((x, side*.935, .76), (1.405, .008, .076), "TableWood", .003)
            for xx in (x-.60, x+.60):
                m.orb((xx, side*.941, .76), (.017, .008, .017), "Brass", 10, 4)
        m.box((side*1.814, 0, .76), (.034, 1.44, .101), "Burl", .009)
        for a in (0, pi/2):
            with m.at(rot=(0, 0, a+(pi if side<0 else 0))):
                m.box((0, (B if a==0 else A)+.061, .76), (.235, .025, .10), "Brass", .01)
                m.box((0, (B if a==0 else A)+.077, .76), (.21, .01, .08), "TableDark", .003)
                m.text("68", (0, (B if a==0 else A)+.084, .757), .092, "PaleGold", .002, (pi/2, 0, pi))
    with m.at((0, 0, BED)):
        # True curved cut-outs rather than black spots painted on the cloth
        edge = []
        def arc(x, y, r, a, b):
            edge.extend((x+r*cos(a+(b-a)*i/32), y+r*sin(a+(b-a)*i/32), 0) for i in range(33))
        d = asin(.012/.052)
        t = asin(.018/.048)
        arc(A-.012, B-.012, .052, d-pi/2, -pi-d)
        arc(0, B+.018, .048, -t, t-pi)
        arc(-A+.012, B-.012, .052, d, -pi/2-d)
        arc(-A+.012, -B+.012, .052, d+pi/2, -d)
        arc(0, -B-.018, .048, pi-t, t)
        arc(A-.012, -B+.012, .052, d+pi, pi/2-d)
        m.panel(edge, "Cloth")
        for x in (-A/2, 0, A/2):
            m.panel(circle(x, 0, .0003, .008, .008, 16), "ChalkMark")
        m.box((-A/2, 0, .00014), (.0015, B*2, .00018), "ChalkMark")
        # Six rails with beads and nacre diamonds
        for sign in (-1, 1):
            for cx, cy, length, angle in [(-.8815, B, A-.097, 0), (.8815, B, A-.097, 0),
                                          (0, A, B*2-.11, -pi/2)]:
                with m.at(rot=(0, 0, 0 if sign==1 else pi)):
                    with m.at(rot=(0, 0, angle)):
                        with m.at((cx, cy, 0)):
                            # Felt continues under the chamfered lower edge
                            # of each cushion, right up to the pocket jaws.
                            m.box((0,.012,-.004),(length,.034,.007),"Rubber")
                            m.box((0, .026, .019), (length, .052, .043), "Rubber", .004)
                            m.box((0, .026, .042), (length, .052, .012), "Cloth", .003)
                            m.box((0, .004, .041), (length-.005, .005, .006), "RailHighlight", .001)
                            m.box((0, .097, .011), (length, .102, .077), "Burl", .006)
                            m.box((0, .143, .002), (length, .014, .053), "TableWood", .003)
                            for y in (.057, .137):
                                m.box((0, y, .0494), (length, .0028, .0011), "Brass")
                            for i in (-1, 0, 1):
                                x = i * length/4
                                m.panel([(x+a, .097+b, .0502) for a,b in
                                         [(.016, 0), (0, .008), (-.016, 0), (0, -.008)]], "Porcelain")
            for x in (-1, 0, 1):
                r = .052 if x else .048
                y = B-.012 if x else B+.018
                with m.at(((A-.012)*x, sign*y, 0), (0, 0, 0 if sign>0 else pi)):
                    # A recessed mouth that is flush with the bed on the inside.
                    # The outside of the leather lip rises to meet the rail.
                    def rim(radius, offset=0, outer=False):
                        points = []
                        for i in range(96):
                            u,v = cos(tau*i/96),sin(tau*i/96)
                            t = max(v,u*x*sign) if x else v
                            # The green playing surface ends 12 mm OUTSIDE
                            # each corner pocket centre. Do not start lifting
                            # the brass at the centreline, under the cloth.
                            height = min(1,max(0,(t-(.012/r if x else -.018/r))*3.6))
                            size = radius
                            if outer and t>0:
                                size += (.101 if x else .072)*height
                                size = min(size, (.157 if x else .127)/t)
                            points.append((size*u,size*v,height*.044-.0038+offset))
                        return points
                    m.loft([rim(r+.012,-.003,True),rim(r+.007)],"Brass",caps=False)
                    m.loft([rim(r+.008,.001),rim(r,.002),circle(0,0,-.041,r-.001,r-.001,96)],"Pocket",caps=False)
                    m.panel(circle(0,0,-.040,r,r,64),"Pocket")
    return m.finish("MatchTable")


def lights():
    m = Mesh()
    for x in (-1.05, 1.05):
        m.pipe((x, 0, 2.67), (x, 0, 4.65), .011, "Brass")
        m.lathe(x, 0, [(2.63, .035), (2.79, .035), (2.83, .02)], "PaleGold")
    m.pipe((-1.32, 0, 2.695), (1.32, 0, 2.695), .028, "Brass", 16)
    for x in (-1.29, 1.29):
        m.orb((x, 0, 2.695), (.054, .054, .054), "PaleGold")
    for x in (-1.16, 0, 1.16):
        m.lathe(x, 0, [(2.47, .08), (2.535, .065), (2.56, .038), (2.72, .038)], "Brass")
        m.lathe(x, 0, [(2.133, .45), (2.16, .455), (2.192, .432),
                       (2.403, .232), (2.435, .202), (2.456, .16), (2.475, .095)],
                "Shade", 48, True, False)
        m.lathe(x, 0, [(2.127, .449), (2.154, .46), (2.175, .453)], "Brass", 48, True, False)
        m.lathe(x, 0, [(2.12, .426), (2.134, .432)], "LampGlass", 48)
        m.torus((x, 0, 2.184), .441, .006, "PaleGold", 48)
        m.torus((x, 0, 2.47), .114, .012, "Brass")
    return m.finish("Shades")


def number_stencil(number):
    """Fit the print to the cap, with a flag on 1 so 11 reads at a distance."""
    stencil = Mesh()
    numeral = str(number)
    for k, char in enumerate(numeral):
        glyph = Mesh()
        if char == "1":
            # Blender's built-in 1 is a straight vertical bar.
            glyph.panel([(x,y,0) for x,y in [
                (0,.627),(.21,.76),(.21,0),(.41,0),(.41,1),(.25,1),(0,.824)
            ]], "PipDigit")
        else:
            glyph.text(char, (0, 0, 0), 1, "PipDigit", 0, (0, 0, 0))
        xs, ys, _ = zip(*glyph.vertices)
        cx, cy = (max(xs)+min(xs))/2, (max(ys)+min(ys))/2
        dx, dy = max(xs)-min(xs), max(ys)-min(ys)
        h = .0182 if number>=10 else .0194
        w = min(.0108, h*dx/dy)
        offset = 0
        if number>=10:
            if char=="1":
                w = .0069
            offset = (-.00565 if k==0 else .0048) if number!=11 else (k-.5)*.0103
        ids = stencil.verts((offset+(x-cx)*w/dx, (y-cy)*h/dy, 0) for x,y,_ in glyph.vertices)
        for face in glyph.faces:
            stencil.face([ids[j] for j in face], "PipDigit")
    if number in (6,9):
        stencil.panel([(x,y,0) for x,y in [
            (-.004,-.0127),(.004,-.0127),(.004,-.0119),(-.004,-.0119)
        ]], "PipDigit")
    return stencil


def balls():
    for i in range(16):
        m = Mesh()
        m.orb((0, 0, 0), (.034,)*3, "Ball" if i else "BreakBall", 40, 22, True)
        # Keep the print in separate material slots. The game bakes these
        # glyphs into one mask and applies the ink directly to the sphere.
        if i:
            digit = number_stencil(i)
        for f in (0, pi):
            with m.at(rot=(f, 0, 0)):
                radius = .0156 if i else .00265
                rings = [radius*n/6 for n in range(6, 0, -1)]
                m.lathe(0, 0, [((.03412**2-r*r)**.5, r) for r in rings], "PipInk", 40, True)
                if i:
                    ids = m.verts((x,y,(.0345**2-x*x-y*y)**.5) for x,y,_ in digit.vertices)
                    for face in digit.faces:
                        m.face([ids[j] for j in face], "PipDigit")
        m.finish(f"Ball{i:02}", loc=(0, 0, -4-i*.1))
    m = Mesh()
    m.torus((0, 0, 0), .052, .0019, "AimGold", 48)
    m.finish("FocusRing", loc=(0, 0, -5))
    m = Mesh()
    m.panel(circle(0, 0, 0, 1, 1, 40), "Grounding")
    m.finish("ShadowDisc", loc=(0, 0, -6))


def cue():
    m = Mesh()
    # Front at origin, +Z along the shaft towards the butt.
    def radius(z):
        return .006+.01*z/1.6
    def band(z, end, mat, raised=0):
        m.lathe(0, 0, [(z, radius(z)+raised), (end, radius(end)+raised)], mat, 28, True)
    band(0, .005, "Chalk")
    band(.005, .035, "Porcelain")
    band(.035, .575, "CueShaft")
    band(.575, 1.064, "CueButt")
    band(1.064, 1.423, "CueBinding")
    band(1.423, 1.575, "CueButt")
    band(1.575, 1.60, "Pocket")
    for z in (.035, .061, .565, .62, .786, 1.047, 1.42, 1.555):
        band(z, z+.015, "CueBinding", .00015)
        band(z+.002, z+.005, "CueFerrule", .00028)
        band(z+.01, z+.013, "CuePoint", .00028)
    for a in range(7):
        def inlay(lo, mid, hi, w, mat, h):
            def mark(z, dx):
                t = a*tau/7+dx
                return ((radius(z)+h)*cos(t), (radius(z)+h)*sin(t), z)
            # Narrow sectors follow the tapered, circular cross section.
            for j in range(-3, 3):
                left, right = mark(mid, w*j/3), mark(mid, w*(j+1)/3)
                for pts in ((mark(lo, 0), right, left), (left, right, mark(hi, 0))):
                    m.panel(pts, mat)
        inlay(.18+(a%2)*.08, .52, .60, .40, "CueButt", .00013)
        inlay(.25+(a%2)*.07, .52, .574, .24, "CueFerrule", .00026)
        inlay(.34+(a%2)*.07, .52, .57, .13, "CueBinding", .00038)
        for z in (.71, .923, 1.495):
            inlay(z-.04, z, z+.04, .31, "CueFerrule", .00015)
            inlay(z-.027, z, z+.027, .18, "CuePoint", .00026)
    m.finish("Cue", loc=(0, 0, -7))


def build():
    table()
    lights()
    balls()
    cue()
