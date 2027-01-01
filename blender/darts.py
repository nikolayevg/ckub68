"""Right-hand pinch, left-hand reserve and the 27-frame throw action."""
from geometry import Mesh, Vector, Euler, pi
from wardrobe import finger


def joints():
    return [
        ('DartControl',None,0,0,0),('SpareControl',None,0,0,0),
        ('DartIndex','RightHand',-.236,-.031,.711),
        ('DartThumb','RightHand',-.222,-.021,.748),
        ('DartFingers','LeftHand',.248,0,.708)
    ]


def hands(rig):
    wrist = [(-.024,.036,.039),(-.014,.035,.037),(-.001,.035,.036),
             (.012,.037,.036),(.031,.0385,.0367)]
    m=Mesh()
    m.body([(-.099,.02,.036),(-.087,.026,.046),(-.068,.032,.05),
            (-.042,.035,.046)]+wrist,'Skin',20,.9)
    for i in range(3):
        y=-.009+i*.024
        h=-.131+i*.009
        finger(m,[(-.007,y,-.079),(-.006,y,-.108),(.007,y,h),(.026,y,h+.003),
                  (.034,y,h+.021)],[.014,.012,.011,.01,.009])
    rig.part(m,'DartPalm','RightHand','darts',1,blend='RightFore')
    # Opposed fingers meet the sides of the 14 mm barrel. Move the
    # fingertips apart at release without changing the hand mesh.
    for name,points,radii in [
        ('DartIndex',[(0,-.031,-.073),(0,-.035,-.099),(.012,-.035,-.12),
                      (.027,-.032,-.129),(.037,-.029,-.124)],
                     [.014,.013,.012,.011,.0095]),
        ('DartThumb',[(.014,-.021,-.036),(.027,-.015,-.047),(.044,.002,-.064),
                      (.064,-.002,-.083),(.075,-.014,-.102),(.071,-.026,-.12)],
                     [.022,.019,.016,.014,.012,.011])
    ]:
        m=Mesh()
        with m.at(rig.pivots['RightHand']-rig.pivots[name]):
            finger(m,points,radii)
        rig.part(m,name+'Tip',name,'darts',1)
    # Stock is held across the palm in two shallow grooves, away from
    # the active dart. The right hand comes back for one between throws.
    m=Mesh()
    m.body([(-.099,.017,.041,0,.014),(-.081,.022,.052,0,.016),
            (-.057,.03,.051,0,.005),(-.046,.034,.049)]+wrist,'Skin',20,.9)
    finger(m,[(-.018,-.012,-.031),(-.037,-.021,-.048),(-.048,-.025,-.064),
              (-.033,-.032,-.069)],[.02,.017,.014,.011])
    rig.part(m,'SpareHand','LeftHand','hand',5,blend='LeftFore')
    m=Mesh()
    with m.at(rig.pivots['LeftHand']-rig.pivots['DartFingers']):
        for i in range(4):
            y=-.036+i*.024
            h=-.112+.0016*i
            finger(m,[(.012,y,-.076),(.01,y,-.094),(-.007,y,h),(-.037,y,h-.001),
                      (-.054,y,h+.011),(-.055,y,-.085)],[.014,.013,.012,.012,.011,.009])
    rig.part(m,'ReserveFingers','DartFingers','hand',5)


def throw(rig,pose,arm_pose):
    # Guides are the two dart tips in eye space. The game re-solves the
    # elbows while walking or looking around, keeping the points attached
    # to the same fingers. Frame 6 is the shared 200 ms launch timestamp.
    ready=(-.108,-.056,.555,-20,18,-8)
    reserve=(.131,-.073,.519,-12,-39,-26)
    meet=(.033,-.058,.544,-21,-32,-12)

    def key(frame,active,stock,spread,turn,barrel=.078,stock_grip=.078):
        def q(row):
            return Euler(tuple(v*pi/180 for v in row[3:])).to_quaternion()
        def reach(row,alignment,grasp,side,pole,distance):
            orientation=q(row) @ Euler(alignment).to_quaternion()
            tip=Vector(row[:3])+Vector((0,1.68,0))
            wrist=tip-q(row) @ Vector((0,0,distance))-orientation @ Vector(grasp)
            return arm_pose(side,wrist,orientation,pole)
        right=reach(active,(-pi/2,0,0),(.054,-.122,.027),'Right',(-.48,1.16,.19),barrel)
        left=reach(stock,(0,0,-1.26),(-.026,-.088,.017),'Left',(.48,1.07,.041),stock_grip)
        pose(frame,{'Spine':(1,turn,0),'Head':(3,-turn,0),**left,**right})
        # Scale X records the distance from the point to the fingers.
        # Pinch ahead of the stock grip, then slide to the knurled barrel.
        rig.key(frame,{'DartControl':q(active),'SpareControl':q(stock),
                       'DartIndex':(11*spread,0,-31*spread),'DartThumb':(-5*spread,0,16*spread)},
                {'DartControl':active[:3],'SpareControl':stock[:3]},
                {'DartControl':(barrel/.078,1,1),'SpareControl':(stock_grip/.078,1,1)})

    rig.action('TakeDarts')
    key(0,(-.241,-.578,.371,-16,10,-8),(.207,-.584,.322,-21,-34,-16),0,-4)
    key(3,(-.186,-.376,.446,-22,13,-13),(.181,-.363,.434,-27,-37,-21),0,-4)
    key(6,(-.132,-.144,.53,-24,16,-11),(.146,-.147,.494,-17,-39,-25),0,-4)
    key(8,(-.103,-.045,.56,-21,18,-9),reserve,0,-4)
    key(10,ready,reserve,0,-4)

    rig.action('Throw')
    for f,active,stock,spread,turn in [
        (0,ready,reserve,0,-4),
        (1,(-.119,-.021,.492,-23,14,-7),reserve,0,-6),
        (3,(-.145,.044,.396,-35,12,-6),reserve,0,-8),
        (4,(-.126,.034,.432,-25,10,-4),reserve,0,-6),
        (5,(-.109,.002,.553,-14,5,-2),reserve,0,-3),
        (6,(-.092,-.060,.700,0,0,0),reserve,.18,0),
        (8,(-.101,-.162,.738,26,0,5),reserve,1,3),
        (11,(-.117,-.226,.662,27,3,7),reserve,.9,2),
        (14,(-.058,-.126,.583,2,-12,-4),(.093,-.064,.538,-17,-35,-18),.85,-1),
        (16,(.003,-.073,.554,-13,-26,-9),(.052,-.057,.542,-20,-32,-14),.76,-4),
        (17,meet,meet,.4,-5),
        (18,meet,meet,0,-5),
        (21,(-.038,-.061,.554,-20,-7,-7),(.099,-.064,.535,-17,-35,-18),0,-5),
        (24,(-.095,-.074,.566,-19,13,-7),reserve,0,-4),
        (27,ready,reserve,0,-4)
    ]:
        pass_dart=max(0,min(1,(f-11)/5,(24-f)/5))
        key(f,active,stock,spread,turn,.078-.038*pass_dart,.078+.016*pass_dart)
    # Uncurl the left fingers before the right hand withdraws the dart.
    # The thumb holds the other one against the side of the palm.
    for frame,angle in [(0,0),(16,0),(17,42),(18,86),(20,86),(22,49),(24,0),(27,0)]:
        rig.key(frame,{'DartFingers':(0,0,angle)})
