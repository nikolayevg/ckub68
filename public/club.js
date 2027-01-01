// Club 68. Generated from client/ by tools/build.cjs. Includes Three.js (MIT), see LICENSES.txt.
(()=>{var Py=Object.create;var Mg=Object.defineProperty;var Ly=Object.getOwnPropertyDescriptor;var Dy=Object.getOwnPropertyNames;var Ny=Object.getPrototypeOf,Uy=Object.prototype.hasOwnProperty;var Or=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Fy=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Dy(t))!Uy.call(i,s)&&s!==e&&Mg(i,s,{get:()=>t[s],enumerable:!(n=Ly(t,s))||n.enumerable});return i};var we=(i,t,e)=>(e=i!=null?Py(Ny(i)):{},Fy(t||!i||!i.__esModule?Mg(e,"default",{value:i,enumerable:!0}):e,i));var Fn=Or((SE,Td)=>{"use strict";function bg(i=!1){let t=i?.028575:.034,e=i?1.27:1.775,n=e/2,s=1/840,r=Math.PI,o=2*r,a=(O,Y,et)=>Math.max(Y,Math.min(O,et)),l=Math.hypot,c=9/30,h=19/30,u=[],d=[];function f(O,Y,et,nt,dt,ut){u.push({x:O,y:Y,X:et,Y:nt,n:dt,m:ut})}let g=i?.082:.055,_=i?.064:.042;for(let O of[-1,1]){f(O*e,-n+g,O*e,n-g,-O,0),d.push([0,O*(n+.018),i?.066:.048]);for(let Y of[-1,1])f(O*_,Y*n,O*(e-g),Y*n,0,-Y),d.push([O*(e-.012),Y*(n-.012),i?.063:.052])}let p=1.6,m=.2,y=.138,E=.055,v=Math.sqrt(1-E*E),T=O=>.006+.01*O/p,b=.044,x=.148;function S(O,Y,et,nt,dt){let ut=(Et,ft,Nt)=>Math.abs(ft)<1e-10?1/0:(Nt+dt+Math.sign(ft)*Et)/Math.abs(ft);return Math.min(ut(O,et,e),ut(Y,nt,n))}function I(O,Y,et,nt,dt,ut){let Et=Math.abs(Y),ft=et-.001+Math.sign(Y)*O;if(ft>Et*(p+y)+.02||Et<1e-8)return ut;function Nt(Tt){let Ut=Math.sin(Tt),P=Math.cos(Tt),ae=(ft/Et+nt*Ut)/P-dt+.066,Vt=T(a(ae,0,p))+65e-5;return ft*Ut+Et*(nt-(b-t)*P)>=Vt*l(Et*P,Ut)}if(Nt(ut))return ut;let kt=ut,ot=1.35;for(let Tt=0;Tt<14;Tt++){let Ut=(kt+ot)/2;Nt(Ut)?ot=Ut:kt=Ut}return ot}function C(O,Y,et,nt,dt){let ut=a(.15+(dt-.1)*1.28,.15,1),Et=a(S(O,Y,et,nt,x)+.446,1.158-.47*ut,1.884),ft=.14+.045*ut,Nt=O-et*Et+nt*ft,kt=Y-nt*Et-et*ft,ot=i?e+.148:1.931,Tt=i?n+.148:1.02,Ut=Nt-a(Nt,-ot,ot),P=kt-a(kt,-Tt,Tt),ae=l(Ut,P),Vt=0,Qt=0;ae>0&&ae<.334?(Vt=Ut*(.334/ae-1),Qt=P*(.334/ae-1)):ae||(Vt=Nt<-.116?-ot-.334-Nt:ot+.334-Nt,Qt=Math.sign(kt||1)*(Tt+.334)-kt,Math.abs(Vt)*(1+.59*Math.abs(et))<Math.abs(Qt)*(1+.59*Math.abs(nt))?Qt=0:Vt=0);let at=Vt*nt-Qt*et,me=Et-Vt*et-Qt*nt;return{x:Nt+Vt,y:kt+Qt,correction:at,back:me,raised:ut}}function F(O,Y,et,nt,dt){let ut=(Nt,kt)=>Math.min(e-Math.abs(O-et*(dt-kt)+nt*Nt),n-Math.abs(Y-nt*(dt-kt)-et*Nt)),Et=Math.min(ut(.074,-.055),ut(-.042,.04),ut(.076,.086)),ft=a((.143-Et)/.076,0,1);return .087+b*ft*ft*(3-2*ft)}function k(O,Y,et=0,nt=0){let dt=Math.cos(Y),ut=Math.sin(Y),Et=t*Math.sqrt(1-et*et-nt*nt),ft=nt*t,Nt=O.x-ut*et*t,kt=O.y+dt*et*t,ot=S(Nt,kt,dt,ut,0),Tt=S(Nt,kt,dt,ut,x),Ut=Math.max(a(ot+.082,.177,.36),Tt-.46),P=I(kt,ut,n,ft,Et,I(Nt,dt,e,ft,Et,Math.asin(E))),ae=(gt,Ot)=>Math.max(P,Math.asin((gt-t)/l(Ot,ft))-Math.atan2(ft,Ot)),Vt=C(Nt,kt,dt,ut,ae(F(Nt,kt,dt,ut,Ut),Ut)),Qt=Vt.back-.91+.093*Vt.raised+.41*Math.abs(Vt.correction),at=Math.max(Ut,Qt),me=F(Nt,kt,dt,ut,at),Ft=ae(me,at),Lt=Math.sin(Ft),R=Math.cos(Ft),M=Et*R-ft*Lt,G=Nt-dt*M,lt=kt-ut*M,it=t+Et*Lt+ft*R,mt=Math.max(0,.052*R+.077*Lt-.075),xt=Math.max(Qt,Math.min(at,(me-t-ft*R)/Lt)+mt/Lt)-Et,j=Math.min(y,xt-.028),tt=Math.max(0,Math.min(.066,(it-.0075)/Lt,S(G,lt,-dt,-ut,-.009)/R));return{x:G,y:lt,z:it,c:dt,s:ut,angle:Ft,tilt:Lt,flat:R,bridge:xt,draw:j,follow:tt,stance:Vt,offset:M}}function N({x:O,y:Y,c:et,s:nt,flat:dt}){return S(O,Y,et,nt,x)/dt}function B(O,Y,et,nt,dt){let ut=k(Y,et,nt,dt),{x:Et,y:ft,z:Nt,c:kt,s:ot,flat:Tt,tilt:Ut}=ut,P=N(ut),ae=.01/p;for(let Vt of O){if(Vt.dead||Vt.id===Y.id)continue;let Qt=Vt.x-Et,at=Vt.y-ft,me=t-Nt,Ft=-(Qt*kt+at*ot)*Tt+me*Ut;for(let Lt of[a((Ft+ae*(t+.006))/(1-ae*ae),0,p),a(Ft,p,p+ut.draw)])if(l(Qt+kt*Lt*Tt,at+ot*Lt*Tt,me-Lt*Ut)<t+T(Math.min(Lt,p)))return{ball:Vt.id,reason:"\u041C\u0435\u0448\u0430\u0435\u0442 "+(Vt.id?"\u0448\u0430\u0440 \u2116 "+Vt.id:"\u0436\u0451\u043B\u0442\u044B\u0439 \u0448\u0430\u0440")+" \xB7 \u0441\u043C\u0435\u043D\u0438 \u0443\u0433\u043E\u043B \u0438\u043B\u0438 \u0442\u043E\u0447\u043A\u0443 \u0443\u0434\u0430\u0440\u0430"}}return P>p-m?{reason:"\u041A\u0438\u0439 \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0451\u0442 \xB7 \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 "+Math.ceil(100*(P-p+m))+" \u0441\u043C \xB7 \u0437\u0430\u0439\u0434\u0438 \u0441 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0431\u043E\u0440\u0442\u0430"}:null}function X(O,Y,et=0){let nt=.211+et*1.19998,dt=Math.sin(nt),ut=Math.cos(nt),Et=Math.sin(.535),ft=Math.cos(.535),Nt=[dt*Et,dt*ft,ut*Et,ut*ft];return{x:O,y:Y,id:et,orientation:Nt,u:0,v:0,i:0,j:0,k:0,dead:!1,banks:0}}function Q(O){return O.map(Y=>({...Y,orientation:Y.orientation.slice()}))}function z(){let O=[X(-e*.53,0)],Y=i?[1,10,2,6,8,15,9,4,12,3,7,14,5,11,13]:[1,10,2,6,15,7,9,4,12,3,8,14,5,11,13];for(let et=0;et<5;et++)for(let nt=0;nt<=et;nt++)O.push(X(e/2+et*(t+4e-5)*Math.sqrt(3),(2*nt-et)*(t+4e-5),Y.shift()));return O}let $=2.5/t**2,K=6;function st(O,{power:Y,side:et,lift:nt},dt=Math.random){if(Y<2||O<=2)return 0;let ut=a((O-2)/(K-2),0,1),Et=(Y-1)/4,ft=a(2*l(et,nt),0,1),Nt=ut*Et*(.07+.32*ft+.11*Math.max(0,2*nt));if(dt()>=Nt)return 0;let kt=dt()*2-1;return(kt<0?-1:1)*(.25+.75*Math.abs(kt))*Et*(.35+.75*ft)*r/180}function yt(O,Y,et,nt,dt){let ut=Math.cos(Y),Et=Math.sin(Y),ft=2.5*et/t;Object.assign(O,{u:ut*et,v:Et*et,i:-Et*ft*dt,j:ut*ft*dt,k:-ft*nt})}function At(O){let Y=O.u-t*O.j,et=O.v+t*O.i,nt=l(Y,et),dt=.21*9.81*s;if(nt>1e-8){let ut=Math.min(.2857142857142857,dt/nt);O.u-=Y*ut,O.v-=et*ut,O.i-=t*$*et*ut,O.j+=t*$*Y*ut}if(nt<=dt*3.5+1e-8){let ut=l(O.u,O.v),Et=ut>0?Math.max(0,1-.015*9.81*s/ut):0;O.u*=Et,O.v*=Et,O.i=-O.v/t,O.j=O.u/t}O.k=Math.sign(O.k)*Math.max(0,Math.abs(O.k)-8*s)}function le(O,Y){let et=Y.x-O.x,nt=Y.y-O.y,dt=et*et+nt*nt;if(dt>=4*t*t||!dt)return 0;dt=Math.sqrt(dt),et/=dt,nt/=dt;let ut=(2*t-dt)/2;O.x-=et*ut,O.y-=nt*ut,Y.x+=et*ut,Y.y+=nt*ut;let Et=O.u-Y.u,ft=O.v-Y.v,Nt=Et*et+ft*nt;if(Nt<=0)return 0;let kt=.98*Nt,ot=(-Et*nt+ft*et+t*(O.k+Y.k))/7,Tt=t*(nt*(O.i+Y.i)-et*(O.j+Y.j))/5,Ut=Math.min(1,.052*kt/(l(ot,Tt)||1e-15));ot*=Ut,Tt*=Ut;let P=et*kt-nt*ot,ae=nt*kt+et*ot;O.u-=P,O.v-=ae,Y.u+=P,Y.v+=ae;for(let Vt of[O,Y])Vt.k-=$*t*ot,Vt.i-=$*t*nt*Tt,Vt.j+=$*t*et*Tt;return Nt}function Z(O,Y){let et=O.x-a(O.x,Math.min(Y.x,Y.X),Math.max(Y.x,Y.X)),nt=O.y-a(O.y,Math.min(Y.y,Y.Y),Math.max(Y.y,Y.Y)),dt=et*et+nt*nt;if(dt>=t*t||!dt)return 0;let ut=Y.x===Y.X?O.y:O.x,Et=Y.x===Y.X?Y.y:Y.x,ft=Y.x===Y.X?Y.Y:Y.X,Nt=Math.min(ut-Math.min(Et,ft),Math.max(Et,ft)-ut),kt=0;if(Nt<.008){let Lt=(et*O.v-nt*O.u)/(Nt<=0?t:Math.sqrt(dt)),R=Math.sqrt(Math.max(0,O.u*O.u+O.v*O.v-Lt*Lt));kt=a(1-Nt/.008,0,1)*a((R-2)/6,0,1)}let ot=t-.0025*kt;if(dt>=ot*ot)return 0;dt=Math.sqrt(dt),et/=dt,nt/=dt,O.x+=et*(ot-dt),O.y+=nt*(ot-dt);let Tt=O.u*et+O.v*nt;if(Tt>=0)return 0;let Ut=.16*t,P=Math.sqrt(t*t-Ut*Ut),ae=et*O.i+nt*O.j,Vt=et*O.j-nt*O.i,Qt=-(1.79-.045*kt)*Tt,at=-(O.v*et-O.u*nt-P*O.k-Ut*ae)/3.5,me=-(Vt+$*Ut*Qt)/($*P),Ft=Math.min(1,.17*Qt/(l(at,me)||1e-15));return at*=Ft,me*=Ft,O.u+=et*Qt-nt*at,O.v+=nt*Qt+et*at,O.i+=$*(-et*Ut*at-nt*(Ut*Qt+P*me)),O.j+=$*(-nt*Ut*at+et*(Ut*Qt+P*me)),O.k-=$*P*at,-Tt>.015&&O.banks++,-Tt}function wt(O){let Y=-O.i*s/2,et=-O.k*s/2,nt=-O.j*s/2;if(!(Y||et||nt))return;let dt=O.orientation,[ut,Et,ft,Nt]=dt,kt=1/Math.sqrt(1+Y*Y+et*et+nt*nt);dt[0]=kt*(ut+Nt*Y+et*ft-nt*Et),dt[1]=kt*(Et+Nt*et+nt*ut-Y*ft),dt[2]=kt*(ft+Nt*nt+Y*Et-et*ut),dt[3]=kt*(Nt-Y*ut-et*Et-nt*ft)}function Dt(O){let Y=1/0,et=0;for(let nt=0;nt<d.length;nt++){let[dt,ut]=d[nt],Et=(O.x-dt)**2+(O.y-ut)**2;Et<Y&&(Y=Et,et=nt)}return et}function Jt(O,Y,et){let nt=0,dt=0,ut=0;for(let Et of O)Et.dead||(At(Et),wt(Et),Et.x+=s*Et.u,Et.y+=s*Et.v);for(let Et=0;Et<O.length;Et++){let ft=O[Et];if(!ft.dead){for(let Nt=Et+1;Nt<O.length;Nt++)if(!O[Nt].dead){let kt=le(ft,O[Nt]);nt=Math.max(nt,kt),et&&kt>0&&et.first==null&&(ft.id===0||O[Nt].id===0)&&(et.first=ft.id||O[Nt].id)}if(!(Math.abs(ft.x)<e-t&&Math.abs(ft.y)<n-t)){for(let Nt of u){let kt=Z(ft,Nt);dt=Math.max(dt,kt),et&&et.first!=null&&kt>.015&&et.rails.add(ft.id)}(Math.abs(ft.x)>e+.002||Math.abs(ft.y)>n+.002)&&(ft.dead=!0,et&&et.drops.push(ft.id),ft.pocket=Dt(ft),ft.order=O.reduce((Nt,kt)=>Nt+Number(kt.dead),0)-1,ut++,Y&&Y(ft))}}}return[nt,dt,ut]}function rt(O){return O.some(Y=>!Y.dead&&(l(Y.u,Y.v)>1e-4||l(Y.i,Y.j)>.005))}let ee=[1.35,2.67,3.96,5.86,8];function ne(O){let Y=O-1,et=Math.min(3,Math.floor(Y));return ee[et]+(ee[et+1]-ee[et])*(Y-et)}return{pool:i,dryTip:K,slipAngle:st,R:t,A:e,B:n,dt:s,contactTime:c,strokeEnd:h,copyBalls:Q,pi:r,TAU:o,clamp:a,hyp:l,rails:u,holes:d,stick:p,grip:m,drawBack:y,tilt:E,flat:v,railWidth:x,railHeight:b,shaftRadius:T,lineOfCue:k,reachToRail:N,clearance:B,ball:X,rack:z,strike:yt,cloth:At,pair:le,cushion:Z,step:Jt,rolling:rt,speedAt:ne,pocketIndex:Dt}}var{dryTip:Oy,slipAngle:ky,R:By,A:zy,B:Gy,dt:Vy,contactTime:Hy,strokeEnd:Wy,copyBalls:Xy,pi:qy,TAU:Yy,clamp:Ky,hyp:Zy,rails:Jy,holes:$y,stick:jy,grip:Qy,drawBack:tv,tilt:ev,flat:nv,railWidth:iv,railHeight:sv,shaftRadius:rv,lineOfCue:ov,reachToRail:av,clearance:lv,ball:cv,rack:hv,strike:uv,cloth:dv,pair:fv,cushion:pv,step:mv,rolling:gv,speedAt:xv,pocketIndex:_v}=bg();Td.exports={dryTip:Oy,slipAngle:ky,R:By,A:zy,B:Gy,dt:Vy,contactTime:Hy,strokeEnd:Wy,copyBalls:Xy,pi:qy,TAU:Yy,clamp:Ky,hyp:Zy,rails:Jy,holes:$y,stick:jy,grip:Qy,drawBack:tv,tilt:ev,flat:nv,railWidth:iv,railHeight:sv,shaftRadius:rv,lineOfCue:ov,reachToRail:av,clearance:lv,ball:cv,rack:hv,strike:uv,cloth:dv,pair:fv,cushion:pv,step:mv,rolling:gv,speedAt:xv,pocketIndex:_v};Td.exports.eight=bg(!0)});var Eg=Or((wE,Ag)=>{"use strict";var{A:_c,B:yv,R:xo,ball:vv,hyp:wg}=Fn().eight,Na=i=>!i||i===8?0:i<8?1:2;function Mv(i=0){return{turn:i,groups:[0,0],hand:!0,win:null,reason:"\u0420\u0430\u0437\u0431\u043E\u0439 \u0438\u0437 \u0434\u043E\u043C\u0430",wear:[0,0]}}function Tg(i,t,e,n=!1){return Number.isFinite(t)&&Number.isFinite(e)&&Math.abs(t)<=_c-xo&&Math.abs(e)<=yv-xo&&(!n||t<-_c/2)&&!i.some(s=>s.id&&!s.dead&&wg(s.x-t,s.y-e)<2*xo)}function Sg(i,t,e){let n=i.find(s=>s.id===t);for(let s=0;s<20;s++)for(let r=0;r<85;r++){let o=Math.ceil(s/2)*2.01*xo*(s%2?1:-1),a=e+Math.ceil(r/2)*2.01*xo*(r%2?1:-1);if(Tg(i,a,o)&&!i.some(l=>!l.dead&&l.id!==t&&wg(l.x-a,l.y-o)<2*xo)){i[i.indexOf(n)]=vv(a,o,t);return}}throw Error("\u041D\u0435\u0442 \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0448\u0430\u0440\u0430")}function bv(i,t,e){let n=t.groups[t.turn];return{opening:e,first:null,rails:new Set,drops:[],onEight:!!n&&!i.some(s=>!s.dead&&Na(s.id)===n)}}function Sv(i,t,e){let n=t.turn,s=1-n,{first:r,opening:o,drops:a,rails:l,onEight:c}=e,h=t.groups[n],u=a.includes(0),d=a.filter(Boolean),f=!o&&(c?r!==8:r===8||h&&Na(r)!==h),g=u?"\u0411\u0438\u0442\u043E\u043A \u0432 \u043B\u0443\u0437\u0435":r==null?"\u041D\u0435\u0442 \u043A\u0430\u0441\u0430\u043D\u0438\u044F":f?"\u0427\u0443\u0436\u043E\u0439 \u0448\u0430\u0440 \u043F\u0435\u0440\u0432\u044B\u043C":!d.length&&(o?[...l].filter(Boolean).length<4:!l.size)?o?"\u041C\u0435\u043D\u044C\u0448\u0435 4 \u0448\u0430\u0440\u043E\u0432 \u0443 \u0431\u043E\u0440\u0442\u043E\u0432":"\u041D\u0435\u0442 \u0431\u043E\u0440\u0442\u0430 \u043F\u043E\u0441\u043B\u0435 \u043A\u0430\u0441\u0430\u043D\u0438\u044F":"";if(t.hand=!!g,d.includes(8)){if(!o){t.win=c&&!g?n:s,t.reason=g||(c?"\u0412\u043E\u0441\u044C\u043C\u0451\u0440\u043A\u0430 \u0437\u0430\u0431\u0438\u0442\u0430":"\u0420\u0430\u043D\u043D\u044F\u044F \u0432\u043E\u0441\u044C\u043C\u0451\u0440\u043A\u0430");return}Sg(i,8,_c/2)}u&&Sg(i,0,-_c*.53),!o&&!h&&!g&&d.length&&(t.groups[n]=Na(d[0]),t.groups[s]=3-t.groups[n]),(g||!d.some(_=>o||Na(_)===t.groups[n]))&&(t.turn=s),t.reason=g?g+" \xB7 \u0441 \u0440\u0443\u043A\u0438":t.turn===n?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0439":"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0445\u043E\u0434\u0430"}Ag.exports={initial:Mv,events:bv,finish:Sv,legal:Tg,group:Na}});var Vl=Or((T2,Wx)=>{"use strict";var gp={face:["\u041B\u0443\u043A\u0430","\u041C\u0430\u0440\u0430\u0442","\u041D\u0438\u043A","\u0420\u043E\u043C\u0430\u043D","\u041B\u0435\u0432"],tone:["#de976f","#f4bd96","#bb704c","#85432b","#583120"],hair:["\u041A\u0432\u0438\u0444\u0444","\u041A\u0440\u043E\u043F","\u041A\u0443\u0434\u0440\u0438","\u0428\u0430\u043F\u043A\u0430","\u041F\u0440\u043E\u0431\u043E\u0440","\u041F\u0443\u0447\u043E\u043A","\u0410\u0444\u0440\u043E","\u041F\u043E\u043C\u043F\u0430\u0434\u0443\u0440","\u0424\u0435\u0434\u043E\u0440\u0430","\u0401\u0436\u0438\u043A","\u0428\u0442\u043E\u0440\u043A\u0438","\u0412\u043E\u043B\u043D\u044B"],dye:["#2b2022","#60382a","#cd8843","#dfc89f","#b2b1ad","#753841","#372d50","#c2ab96"],beard:["\u0411\u0435\u0437 \u0431\u043E\u0440\u043E\u0434\u044B","\u042D\u0441\u043F\u0430\u043D\u044C\u043E\u043B\u043A\u0430","\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430","\u0429\u0435\u0442\u0438\u043D\u0430","\u041A\u043B\u0438\u043D\u043E\u043C","\u0411\u0430\u043A\u0435\u043D\u0431\u0430\u0440\u0434\u044B","\u0428\u043A\u0438\u043F\u0435\u0440\u0441\u043A\u0430\u044F"],moustache:["\u0411\u0435\u0437 \u0443\u0441\u043E\u0432","\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430","\u041A\u0430\u0440\u0430\u043D\u0434\u0430\u0448","\u0417\u0430\u043A\u0440\u0443\u0447\u0435\u043D\u043D\u044B\u0435","\u0428\u0435\u0432\u0440\u043E\u043D","\u041F\u043E\u0434\u043A\u043E\u0432\u0430"],glasses:["\u0411\u0435\u0437 \u043E\u0447\u043A\u043E\u0432","\u0422\u0451\u043C\u043D\u044B\u0435","\u041A\u0440\u0443\u0433\u043B\u044B\u0435","\u0410\u0432\u0438\u0430\u0442\u043E\u0440\u044B"],earring:["\u0411\u0435\u0437 \u0441\u0435\u0440\u0451\u0433","\u0421\u0435\u0440\u044C\u0433\u0438"],top:["\u0411\u043E\u043C\u0431\u0435\u0440 68","\u0416\u0438\u043B\u0435\u0442","\u041E\u043B\u0438\u043C\u043F\u0438\u0439\u043A\u0430","\u0424\u0443\u0442\u0431\u043E\u043B\u043A\u0430","\u0421\u043C\u043E\u043A\u0438\u043D\u0433","\u0412\u043E\u0434\u043E\u043B\u0430\u0437\u043A\u0430","\u041F\u043E\u043B\u043E","\u041A\u043E\u0441\u0443\u0445\u0430"],color:["#197661","#ab3536","#264e92","#242535","#8c583d","#e3ad49","#ae89bd","#ece0cb","#1e394a","#67253c"],pants:["\u0427\u0438\u043D\u043E\u0441\u044B","\u041A\u0430\u0440\u0433\u043E","\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0435","\u0421\u043E \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438"],wash:["#20293a","#4c627a","#625745","#17181f","#c4ac87","#663d36"],shoes:["\u041A\u0435\u0434\u044B","\u041B\u043E\u0444\u0435\u0440\u044B","\u0425\u0430\u0439\u0442\u043E\u043F\u044B","\u0427\u0435\u043B\u0441\u0438"],shaft:["\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442","\u041A\u043B\u0451\u043D","\u042F\u0441\u0435\u043D\u044C","\u0411\u0443\u043A","\u041A\u0430\u0440\u0431\u043E\u043D"],butt:["\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442","\u041E\u0440\u0435\u0445","\u042D\u0431\u0435\u043D","\u041F\u0430\u043B\u0438\u0441\u0430\u043D\u0434\u0440","\u041D\u0435\u0444\u0440\u0438\u0442"],wrap:["\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442","\u0422\u0430\u0431\u0430\u043A","\u0413\u0440\u0430\u0444\u0438\u0442","\u0411\u043E\u0440\u0434\u043E","\u0415\u043B\u044C"],metal:["\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442","\u041B\u0430\u0442\u0443\u043D\u044C","\u041F\u043B\u0430\u0442\u0438\u043D\u0430","\u0417\u043E\u043B\u043E\u0442\u043E","\u0411\u0438\u0440\u044E\u0437\u0430"]},xp=[["\u041E\u0440\u0435\u0445 \u0438 \u043B\u0430\u0442\u0443\u043D\u044C","#e0b371","#744125","#241718","#e7ba66","#fff1c6"],["\u042D\u0431\u0435\u043D \u0438 \u043F\u043B\u0430\u0442\u0438\u043D\u0430","#cbc1a7","#27252b","#14151a","#d2d7de","#7dacbd"],["\u041F\u0430\u043B\u0438\u0441\u0430\u043D\u0434\u0440 \u0438 \u0440\u0443\u0431\u0438\u043D","#dea270","#772736","#311720","#f0c083","#fae2cf"],["\u0413\u0440\u0430\u0444\u0438\u0442 \u0438 \u043D\u0435\u0444\u0440\u0438\u0442","#515b61","#123e3c","#101d20","#64d8bf","#e2f5e1"]];function vT(i){let t={};for(let e of Object.keys(gp)){let n=e==="moustache"&&i?.moustache==null&&[1,2].includes(i?.beard)?1:i?.[e];t[e]=Number.isInteger(n)&&n>=0&&n<gp[e].length?n:0}return t}var MT=i=>Number.isInteger(i)&&i>=0&&i<xp.length?i:0,bT=i=>i==="day"?"day":"night";function ST(i,t){return["shaft","butt","wrap","metal","metal"].map((e,n)=>xp[t[e]?t[e]-1:i][n+1])}Wx.exports={appearance:vT,options:gp,woods:xp,skinId:MT,themeId:bT,finishFor:ST}});var _p=Or((A2,wT)=>{wT.exports={stoolX:[.573,1.687,2.801],stoolDepth:3.245,barDepth:3.31,coasterDepth:3.84,coasterLeft:.178,jukeboxX:-3.015,jukeboxY:5.14,sofaX:5.15,cushionSpacing:.79,cushionDepth:4.985}});var ca=Or((E2,Zx)=>{"use strict";var hs={x:2.28,y:1.73,z:5.478,radius:.268},vu=320,TT=200,yp=900,AT=600,Xx=9.81,qx=i=>.7-Math.min(.25,Math.max(0,-i-.07)*.295),Yx=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];function Kx(i,t){let e=Math.hypot(i,t)*170;if(e>170)return 0;if(e<=6.35)return 50;if(e<=15.9)return 25;let n=Math.round(Math.atan2(i,-t)*10/Math.PI);return Yx[(n+20)%20]*(e>=162?2:e>=99&&e<=107?3:1)}function ET(i){if(i.y>5.4||!Number.isFinite(i.a+i.pitch+i.x+i.y))return null;let{a:t,pitch:e}=i,n=Math.cos(t),s=Math.sin(t),r=Math.cos(e),o=Math.sin(e),a=Math.max(0,Math.min(1,(e-.49)/.84)),l=.298*a*a*(3-2*a),c={x:i.x+n*l,y:1.68,z:i.y+s*l},h=n*r,u=-o,d=s*r,f=(S,I,C,F)=>I>0?(F-S)/I:I<0?(C-S)/I:1/0,g=Math.min(f(c.x,h,-7.33,7.33),f(c.z,d,-5.725,5.725),f(c.y,u,.012,4.59)),_=S=>({x:c.x+S*h,y:c.y+S*u,z:c.z+S*d}),p=!1;if(d>0){let S=(hs.z-c.z)/d,I=_(S);if(S>0&&S<=g&&Math.hypot(I.x-hs.x,I.y-hs.y)<.38)g=S,p=!0;else{let C=(5.551-c.z)/d,F=_(C);C>0&&C<g&&Math.abs(F.x-hs.x)<.72&&Math.abs(F.y-hs.y)<.81&&(g=C)}}if(u<0)for(let[S,I,C,F,k]of RT){let N=(k-c.y)/u;if(N<0||N>=g)continue;let B=_(N);Math.abs(B.x-S)<=C&&Math.abs(B.z-I)<=F&&(g=N,p=!1)}if(g<=.76)return null;let m=_(g),y=qx(e),E=y*r-.06*o,v={x:c.x+n*E-s*.092,y:c.y-y*o-.06*r,z:c.z+s*E+n*.092},T=Math.hypot(m.x-v.x,m.y-v.y,m.z-v.z),b=Math.max(55,Math.round(1e3*T/15.6)),x=p?Kx((hs.x-m.x)/hs.radius,(hs.y-m.y)/hs.radius):0;return{from:v,to:m,duration:b,score:x}}var RT=[[0,0,1.9,1.025,.91],[-5.22,0,1.025,1.9,.91],[5.22,0,1.025,1.9,.91],[0,-4.13,3.35,.46,1.17]];function CT(i,t){let{from:e,to:n,duration:s}=i,r=Math.max(0,Math.min(1,(t-i.start)/s)),o=.001*s,a=(n.x-e.x)/o,l=(n.z-e.z)/o,c=(n.y-e.y)/o+Xx*o*(.5-r);return{x:e.x+(n.x-e.x)*r,y:e.y+(n.y-e.y)*r+.5*Xx*o*o*r*(1-r),z:e.z+(n.z-e.z)*r,vx:a,vy:c,vz:l,t:r}}function IT(i,t){return i?.remaining>0&&(i.last===null?t-i.taken>=vu:t-i.last>=yp)}function PT(i,t){if(!i||i.cancelled)return null;if(i.last===null&&t<i.taken+vu)return{kind:"darts",time:-1,remaining:i.remaining,pickup:Math.max(0,(t-i.taken)/vu)};let e=i.last==null?1/0:Math.max(0,t-i.last);return e<yp?{kind:"darts",time:e*.001,remaining:i.remaining+1}:i.remaining?{kind:"darts",time:-1,remaining:i.remaining}:null}function LT(i,t,e){t.returnAt=e;for(let n of i.darts)n.id===t.id&&(n.returnAt=e)}Zx.exports={board:hs,sectors:Yx,pickupTime:vu,releaseTime:TT,routineTime:yp,resetTime:AT,dartReach:qx,dartScore:Kx,dartPlan:ET,dartFlight:CT,canThrow:IT,dartPose:PT,returnDarts:LT}});var Gs=Or((R2,s_)=>{"use strict";var Wl=[0,-5.22,5.22],Jx=_p(),{board:$x,sectors:DT,releaseTime:NT,resetTime:jx,dartScore:UT,dartPlan:FT,canThrow:OT,returnDarts:Qx}=ca(),kT=["\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];function BT(i,t){return i>0?{...t,x:Wl[i]+t.y,y:-t.x,...t.a!=null?{a:t.a-Math.PI/2}:{},...t.angle!=null?{angle:t.angle-Math.PI/2}:{}}:t}function t_(i,t){return i>0?{...t,x:-t.y,y:t.x-Wl[i],...t.a!=null?{a:t.a+Math.PI/2}:{}}:t}function e_(i,t){let{x:e,y:n}=t_(t,i);return Math.hypot(Math.max(0,Math.abs(e)-1.9),Math.max(0,Math.abs(n)-1.025))}function zT(i){let t=-1,e=1/0;for(let n=0;n<Wl.length;n++){let s=e_(i,n);if(s>1.17)continue;let r=(Wl[n]-i.x)*Math.cos(i.a)-i.y*Math.sin(i.a),o=s+(r<0?.45:0);o<e&&(e=o,t=n)}return t}var n_=[{name:"\u0412\u0438\u0441\u043A\u0438",label:"\u0414\u0443\u0431\u043E\u0432\u0430\u044F \u0431\u043E\u0447\u043A\u0430 \xB7 \u043B\u0451\u0434",color:12609305},{name:"\u041D\u0435\u0433\u0440\u043E\u043D\u0438",label:"\u0413\u043E\u0440\u044C\u043A\u0438\u0439 \u0430\u043F\u0435\u043B\u044C\u0441\u0438\u043D \xB7 \u043B\u0451\u0434",color:12790808},{name:"\u0414\u0436\u0438\u043D-\u0442\u043E\u043D\u0438\u043A",label:"\u041C\u043E\u0436\u0436\u0435\u0432\u0435\u043B\u044C\u043D\u0438\u043A \xB7 \u043B\u0451\u0434",color:12117718},{name:"\u041B\u0438\u043C\u043E\u043D\u0430\u0434",label:"\u041B\u0438\u043C\u043E\u043D \xB7 \u0431\u0435\u0437 \u0430\u043B\u043A\u043E\u0433\u043E\u043B\u044F",color:15912533}],vp=[{id:"smoke",name:"\u041F\u043E\u0441\u043B\u0435 \u043F\u043E\u043B\u0443\u043D\u043E\u0447\u0438",genre:"\u0411\u0430\u043B\u043B\u0430\u0434\u0430 \xB7 \u0442\u0440\u0443\u0431\u0430 \u0441 \u0441\u0443\u0440\u0434\u0438\u043D\u043E\u0439",duration:78},{id:"linen",name:"\u0411\u0435\u043B\u044B\u0439 \u043B\u0451\u043D",genre:"\u0411\u043E\u0441\u0430\u043D\u043E\u0432\u0430 \xB7 \u0432\u0438\u0431\u0440\u0430\u0444\u043E\u043D",duration:83},{id:"carom",name:"\u041A\u0430\u0440\u0430\u043C\u0431\u043E\u043B\u044C",genre:"\u0421\u0432\u0438\u043D\u0433 \xB7 \u0442\u0435\u043D\u043E\u0440-\u0441\u0430\u043A\u0441\u043E\u0444\u043E\u043D",duration:86}],Hl=7400,Mp=4600,bp={jukebox:{x:Jx.jukeboxX,y:Jx.jukeboxY,reach:1.87},darts:{x:$x.x,y:$x.z,reach:1.65},wash:{x:-2.42,y:7.42,reach:1.24},urinal:{x:-.76,y:9.66,reach:1.35},wc:{x:1.62,y:9.43,reach:1.44}};function Mu(i,t){let e=bp[t];return!!e&&Math.hypot(i.x-e.x,i.y-e.y)<=e.reach&&(t!=="darts"||i.y<5.4&&Math.abs(i.x-e.x)<1.52)&&(t!=="wc"||i.x>.54)}function GT(i){return Object.keys(bp).find(t=>Mu(i,t))}var VT=()=>({orders:[],record:null,darts:[],dartSets:[]});function i_(i,t){if(i.orders=i.orders.filter(e=>t<e.start+Hl+45e3),i.record&&t>i.record.start+Mp+vp[i.record.track].duration*1e3&&(i.record=null),i.dartSets.some(e=>e.returnAt&&t>=e.returnAt+jx)){let e=n=>!n.returnAt||t<n.returnAt+jx;i.darts=i.darts.filter(e),i.dartSets=i.dartSets.filter(e)}}function HT(i,t,e,n,s,r){i_(i,t);let o=i.orders.find(c=>c.id===e),a=i.dartSets.find(c=>c.id===e),l=(c,h)=>{if(!c)throw Error(h)};if(a&&["order","collect"].includes(s.op))throw Error("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0435\u0440\u043D\u0438 \u0434\u0440\u043E\u0442\u0438\u043A\u0438");switch(s.op){case"order":{l(r>=0&&n.drink<0,"\u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u0441\u0442\u043E\u0439\u043A\u0435"),l(Number.isInteger(s.kind)&&n_[s.kind],"\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043D\u0430\u043F\u0438\u0442\u043A\u0430"),l(!o,"\u0423 \u0442\u0435\u0431\u044F \u0443\u0436\u0435 \u0435\u0441\u0442\u044C \u0437\u0430\u043A\u0430\u0437"),l(!i.orders.some(h=>h.spot===r),"\u041C\u0435\u0441\u0442\u043E \u0437\u0430\u043D\u044F\u0442\u043E \xB7 \u043F\u043E\u0434\u043E\u0439\u0434\u0438 \u0447\u0443\u0442\u044C \u0431\u043B\u0438\u0436\u0435 \u043A \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0441\u0442\u043E\u0439\u043A\u0438");let c=Math.max(t,(i.orders.at(-1)?.start??-Hl)+Hl);i.orders.push({id:e,spot:r,kind:s.kind,start:c});break}case"collect":return l(o&&r===o.spot,"\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u043A \u0441\u0432\u043E\u0435\u043C\u0443 \u0437\u0430\u043A\u0430\u0437\u0443"),l(t>=o.start+Hl,"\u0411\u0430\u0440\u043C\u0435\u043D \u0435\u0449\u0451 \u0433\u043E\u0442\u043E\u0432\u0438\u0442"),i.orders.splice(i.orders.indexOf(o),1),o;case"cancel":o&&i.orders.splice(i.orders.indexOf(o),1);break;case"record":l(Mu(n,"jukebox"),"\u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043C\u0443\u0437\u044B\u043A\u0430\u043B\u044C\u043D\u043E\u043C\u0443 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0443"),l(Number.isInteger(s.track)&&vp[s.track],"\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0439 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438"),l(!i.record||t-i.record.start>=Mp,"\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0441\u043C\u0435\u043D\u044B \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438"),i.record={id:e,start:t,track:s.track,previous:i.record?.track??-1};break;case"takeDarts":l(Mu(n,"darts"),"\u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043C\u0438\u0448\u0435\u043D\u0438"),l(!a,"\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u0443\u0436\u0435 \u0432\u0437\u044F\u0442"),l(!(n.drink>=0||n.seat>=0||n.act),"\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438 \u0440\u0443\u043A\u0438"),i.dartSets.push({id:e,taken:t,remaining:3,score:0,last:null,returnAt:0});break;case"returnDarts":l(a&&!a.returnAt,"\u0414\u0440\u043E\u0442\u0438\u043A\u0438 \u0443\u0436\u0435 \u0443 \u043C\u0438\u0448\u0435\u043D\u0438"),a.cancelled=!0,a.remaining=0,Qx(i,a,Math.max(1,t,a.landing||0));break;case"dart":{l(a?.remaining>0,"\u0412\u043E\u0437\u044C\u043C\u0438 \u0434\u0440\u043E\u0442\u0438\u043A\u0438 \u0443 \u043C\u0438\u0448\u0435\u043D\u0438"),l(OT(a,t),"\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0431\u0440\u043E\u0441\u043A\u0430"),l(!(n.drink>=0||n.seat>=0),"\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438 \u0440\u0443\u043A\u0438");let c=FT(n);l(c,n.y>5.4?"\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u0432 \u0437\u0430\u043B":"\u041E\u0442\u043E\u0439\u0434\u0438 \u043D\u0430 \u0448\u0430\u0433 \u043E\u0442 \u0441\u0442\u0435\u043D\u044B");let h={id:e,slot:3-a.remaining,start:t+NT,returnAt:0,...c};i.darts.push(h),a.last=t,a.landing=h.start+h.duration,a.remaining--,a.score+=h.score,a.remaining||Qx(i,a,a.landing+1e3);break}default:throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F")}}s_.exports={tables:Wl,names:kT,atTable:BT,onCloth:t_,tableDistance:e_,nearTable:zT,drinks:n_,records:vp,serving:Hl,recordChange:Mp,fixtures:bp,within:Mu,fixtureAt:GT,sectors:DT,dartScore:UT,emptyClub:VT,tidy:i_,useClub:HT}});var pr=Or((j2,g_)=>{"use strict";var{clamp:Cu,TAU:Lp}=Fn(),{within:$T}=Gs(),bi=_p(),fr=[],Zl=[],Dp=[...bi.stoolX.map(i=>-i).reverse(),...bi.stoolX];for(let[i,t]of Dp.entries())i&&Zl.push({x:(Dp[i-1]+t)/2,y:-bi.barDepth,standing:!0}),fr.push({x:t,y:-bi.barDepth,a:-Math.PI/2,bar:Zl.length}),Zl.push({x:t,y:-bi.barDepth,standing:!1});for(let i of[-1,1])for(let t of[-1,1])for(let e of[-1,0,1])fr.push({x:i*bi.sofaX+e*bi.cushionSpacing,y:t*(bi.cushionDepth-.055),a:-t*Math.PI/2,bar:-1});var p_=126/30,jT=44/30,QT=96/30;function tA(i){return{phase:["raise","hold","sip","lower"].includes(i?.phase)?i.phase:"hold",x:ms(i?.x,-1,1,0),y:ms(i?.y,-1,1,0),speed:ms(i?.speed,-10.6,10.6,0),angle:ms(i?.angle,-Lp,Lp,0),sips:Number.isInteger(i?.sips)?Cu(i.sips,0,3):0}}function Np(i,t){let e=Number.isInteger(t)&&fr[t];if(!e)return!1;let n=Math.hypot(e.x-i.x,e.y-i.y);return e.bar>=0?n<=1.18:n<=1.75}function eA(i,t=-1){let e=1/0,n=-1;for(let s=0;s<fr.length;s++){if((t instanceof Set?t.has(s):s===t)||!Np(i,s))continue;let r=fr[s],o=r.x-i.x,a=r.y-i.y,l=Math.hypot(o,a),c=(o*Math.cos(i.a)+a*Math.sin(i.a))/Math.max(.001,l);if(l>1.22&&c<.34)continue;let h=l+(r.bar>=0?.58:1.55)*(1-c);h<e&&(e=h,n=s)}return n}function nA(i,t=-1){if(fr[i.seat])return fr[i.seat].bar;if(Math.abs(i.x)>3.365||i.y>-2.22||i.y<-3.58)return-1;let e=-1,n=1.48;for(let[s,r]of Zl.entries()){if(!r.standing||s===t)continue;let o=Math.hypot(r.x-i.x,r.y-i.y);o<n&&(n=o,e=s)}return e}var da=[[-2.235,2.1,-1.233,1.233],[-3.63,3.63,-5.8,-3.47],[1.2,3.34,5.16,5.8]];for(let i of[-1,1]){let t=i*5.22;da.push([t-1.23,t+1.23,-2.1,2.235]);for(let e of[-1,1]){let n=5.12*e;da.push([t-1.64,t+1.64,n-.678,n+.678]);let s=4.016*e;da.push([t-.681,t+.681,s-.62,s+.62])}da.push(i<0?[bi.jukeboxX-.898,bi.jukeboxX+.898,4.48,5.8]:[2.84,3.974,4.658,5.8])}da.push([-3,-1.89,6.53,8.36],[-1.42,-.1,9.12,10.2],[-1.94,-1.44,8.62,10.2],[.16,.71,7.77,10.2],[1,2.23,8.78,10.2]);function Iu(i,t){return(Math.abs(i)<=6.695&&t>=-5.112&&t<=5.4||Math.abs(i)<=.714&&t>5.4&&t<6.18||Math.abs(i)<=2.62&&t>=6.18&&t<=9.79)&&!da.some(([n,s,r,o])=>i>n&&i<s&&t>r&&t<o)&&!Dp.some(n=>(i-n)**2+(t+bi.stoolDepth)**2<.45**2)}function iA(i=0){return{x:i?2.804:-2.95,y:0,a:i?Math.PI:0,pitch:i?.323:Math.atan2(.746,2.95-.53*1.775),walking:!1,slow:!1,seat:-1}}function m_(i,t=!1){return 1.5*(i>0?1.64:i<0?1.33:1.16)*(t?.44:1)}function sA(i,t,e,n=1/0){let s=Cu(i.x+t,-6.695,6.695),r=Cu(i.y+e,-5.112,9.79),o=(a,l)=>Math.abs(l-5.87)>=.26||Math.abs(a)+.23<=n;Iu(s,i.y)&&(o(s,i.y)||Math.abs(s)<Math.abs(i.x))&&(i.x=s),Iu(i.x,r)&&(o(i.x,r)||Math.abs(r-5.87)>Math.abs(i.y-5.87))&&(i.y=r)}function ms(i,t,e,n){return Number.isFinite(i)?Cu(i,t,e):n}function rA(i,t,e=new Set,n=null){let s=Number.isFinite(i?.x)&&Number.isFinite(i?.y)&&Iu(i.x,i.y),r={x:s?i.x:t.x,y:s?i.y:t.y,a:Number.isFinite(i?.a)?i.a%Lp:t.a,pitch:ms(i?.pitch,-1.05,1.39,t.pitch),left:ms(i?.left,-1,1,0),forward:ms(i?.forward,-1,1,0),walking:s&&i.walking===!0,slow:i?.slow===!0,speed:ms(i?.speed,0,m_(1),0),smoke:Number.isFinite(i?.smoke)&&i.smoke>=0&&i.smoke<4.6?i.smoke:-1,seat:-1,drink:-1,bar:-1};s&&!e.has(i.seat)&&Np(r,i.seat)&&(r.seat=i.seat),s&&n&&Number.isFinite(i.drink)&&i.drink>=0&&i.drink<p_&&(r.drink=i.drink,r.bar=n.spot,r.kind=n.kind,r.smoke=-1,r.swirl=tA(i.swirl));let o=i?.act;return o&&["wash","wc","urinal","chalk"].includes(o.kind)&&(o.kind==="chalk"||$T(r,o.kind))&&r.drink<0&&r.seat<0&&(r.act={kind:o.kind,time:ms(o.time,0,45,0)},r.smoke=-1),(r.seat>=0||r.act&&r.act.kind!=="chalk")&&(r.walking=!1,r.speed=0),r}g_.exports={startPlace:iA,clear:Iu,walkSpeed:m_,walk:sA,readWalk:rA,bounded:ms,seats:fr,barSpots:Zl,nearSeat:Np,seatChoice:eA,barChoice:nA,drinkTime:p_,holdTime:jT,sipEnd:QT,layout:bi}});var Ca=we(Eg(),1);var Ua=we(Fn(),1),Fa=Ua.default,{pool:Ee,dryTip:Ad,slipAngle:Ed,R:be,A:Ce,B:Be,dt:Rn,contactTime:qn,strokeEnd:Oa,copyBalls:ka,pi:Mn,TAU:Pi,clamp:qt,hyp:sn,rails:Rd,holes:kr,stick:_o,grip:Cd,drawBack:Id,tilt:Pd,flat:wv,railWidth:yo,railHeight:Ld,shaftRadius:Tv,lineOfCue:Ba,reachToRail:Dd,clearance:za,ball:Nd,rack:Br,strike:vo,cloth:Ud,pair:yc,cushion:Fd,step:Ga,rolling:tr,speedAt:vc,pocketIndex:Av}=Ua.default;function er(i){({pool:Ee,dryTip:Ad,slipAngle:Ed,R:be,A:Ce,B:Be,dt:Rn,contactTime:qn,strokeEnd:Oa,copyBalls:ka,pi:Mn,TAU:Pi,clamp:qt,hyp:sn,rails:Rd,holes:kr,stick:_o,grip:Cd,drawBack:Id,tilt:Pd,flat:wv,railWidth:yo,railHeight:Ld,shaftRadius:Tv,lineOfCue:Ba,reachToRail:Dd,clearance:za,ball:Nd,rack:Br,strike:vo,cloth:Ud,pair:yc,cushion:Fd,step:Ga,rolling:tr,speedAt:vc,pocketIndex:Av}=i?Ua.default.eight:Ua.default)}var Ev=["#fffdf3","#faca16","#1648cb","#d62334","#69389e","#ed6718","#188352","#8c2331","#161623"],Mo=i=>Ev[i>8?i-8:i];var g0=0,vf=1,x0=2;var Al=1,_0=2,ea=3,ss=0,Gn=1,Jn=2,jr=0,na=1,Mf=2,bf=3,Sf=4,y0=5;var Qr=100,v0=101,M0=102,b0=103,S0=104,w0=200,T0=201,A0=202,E0=203,wf=204,Tf=205,R0=206,C0=207,I0=208,P0=209,L0=210,D0=211,N0=212,U0=213,F0=214,Qc=0,th=1,eh=2,ko=3,nh=4,ih=5,sh=6,rh=7,Af=0,O0=1,k0=2,rs=0,Ef=1,Rf=2,Cf=3,If=4,Pf=5,Lf=6,Df=7,hf="attached",B0="detached",Nf=300,Bs=301,ur=302,El=303,Rl=304,gi=1e3,fi=1001,Bo=1002,Ve=1003,ia=1004;var Cl=1005;var Je=1006,wh=1007;var vi=1008;var $n=1009,Uf=1010,Ff=1011,sa=1012,Th=1013,li=1014,Vn=1015,jn=1016,Ah=1017,Eh=1018,to=1020,Of=35902,kf=35899,Bf=1021,zf=1022,Mi=1023,ji=1026,os=1027,Rh=1028,Ch=1029,dr=1030,Ih=1031;var Ph=1033,Il=33776,Pl=33777,Ll=33778,Dl=33779,Lh=35840,Dh=35841,Nh=35842,Uh=35843,Fh=36196,Oh=37492,kh=37496,Bh=37488,zh=37489,Nl=37490,Gh=37491,Vh=37808,Hh=37809,Wh=37810,Xh=37811,qh=37812,Yh=37813,Kh=37814,Zh=37815,Jh=37816,$h=37817,jh=37818,Qh=37819,tu=37820,eu=37821,nu=36492,iu=36494,su=36495,ru=36283,ou=36284,Ul=36285,au=36286,z0=2200,G0=2201,V0=2202,Yr=2300,Kr=2301,$c=2302,uf=2303,Xr=2400,qr=2401,Qa=2402,lu=2500,Gf=2501,Vf=0,Fl=1,ra=2,H0=3200;var cu=0,W0=1,zs="",Ke="srgb",kn="srgb-linear",tl="linear",Le="srgb";var jc=7680;var X0=519,q0=512,Y0=513,K0=514,Hf=515,Z0=516,J0=517,Wf=518,Xf=519,qf=35044,Yf=35048;var Kf="300 es",pi=2e3,zo=2001;function Rv(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Cv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cv.Float16Array=Float16Array);function $0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function j0(){let i=Go("canvas");return i.style.display="block",i}var Rg={},Vo=null;function el(...i){let t="THREE."+i.shift();Vo?Vo("log",t,...i):console.log(t,...i)}function Q0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Q0(i);let t="THREE."+i.shift();if(Vo)Vo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=Q0(i);let t="THREE."+i.shift();if(Vo)Vo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mi(...i){let t=i.join(" ");t in Rg||(Rg[t]=!0,Kt(...i))}function tx(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ex={[Qc]:Qc,[eh]:sh,[nh]:nh,[ko]:ih,[th]:th,[sh]:eh,[rh]:rh,[ih]:ko},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cg=1234567,$a=Math.PI/180,Zr=180/Math.PI;function as(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function Zf(i,t){return(i%t+t)%t}function Iv(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pv(i,t,e){return i!==t?(e-i)/(t-i):0}function ja(i,t,e){return(1-e)*i+e*t}function Lv(i,t,e,n){return ja(i,t,1-Math.exp(-e*n))}function Dv(i,t=1){return t-Math.abs(Zf(i,t*2)-t)}function Nv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Uv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Fv(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ov(i,t){return i+Math.random()*(t-i)}function kv(i){return i*(.5-Math.random())}function Bv(i){i!==void 0&&(Cg=i);let t=Cg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zv(i){return i*$a}function Gv(i){return i*Zr}function Vv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ol(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wv(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var uu={DEG2RAD:$a,RAD2DEG:Zr,generateUUID:as,clamp:xe,euclideanModulo:Zf,mapLinear:Iv,inverseLerp:Pv,lerp:ja,damp:Lv,pingpong:Dv,smoothstep:Nv,smootherstep:Uv,randInt:Fv,randFloat:Ov,randFloatSpread:kv,seededRandom:Bv,degToRad:zv,radToDeg:Gv,isPowerOfTwo:Vv,ceilPowerOfTwo:Hv,floorPowerOfTwo:Ol,setQuaternionFromProperEuler:Wv,normalize:$f,denormalize:Jf},$t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);m=Math.sin(m*y)/E,a=Math.sin(a*y)/E,l=l*m+d*a,c=c*m+f*a,h=h*m+g*a,u=u*m+_*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+g*a,u=u*m+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ig.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ig.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Od.copy(this).projectOnVector(t),this.sub(Od)}reflect(t){return this.sub(Od.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Od=new L,Ig=new Wt,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],y=s[1],E=s[4],v=s[7],T=s[2],b=s[5],x=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*p+a*E+l*b,r[6]=o*m+a*v+l*x,r[1]=c*_+h*y+u*T,r[4]=c*p+h*E+u*b,r[7]=c*m+h*v+u*x,r[2]=d*_+f*y+g*T,r[5]=d*p+f*E+g*b,r[8]=d*m+f*v+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kd.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kd.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kd=new oe,Pg=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lg=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xv(){let i={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=Oo(s.r),s.g=Oo(s.g),s.b=Oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zs?tl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kn]:{primaries:t,whitePoint:n,transfer:tl,toXYZ:Pg,fromXYZ:Lg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Pg,fromXYZ:Lg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var ge=Xv();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bo,oh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bo===void 0&&(bo=Go("canvas")),bo.width=t.width,bo.height=t.height;let s=bo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qv=0,Ho=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bd(s[o].image)):r.push(Bd(s[o]))}else r=Bd(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Yv=0,zd=new L,fn=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=Je,o=vi,a=Mi,l=$n,c=i.DEFAULT_ANISOTROPY,h=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=as(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zd).x}get height(){return this.source.getSize(zd).y}get depth(){return this.source.getSize(zd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Nf;fn.DEFAULT_ANISOTROPY=1;var Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,v=(f+1)/2,T=(m+1)/2,b=(h+d)/4,x=(u+_)/4,S=(g+p)/4;return E>v&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=x/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ah=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ho(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends ah{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},nl=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lh=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,p)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/So.setFromMatrixColumn(t,0).length(),r=1/So.setFromMatrixColumn(t,1).length(),o=1/So.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kv,t,Zv)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),nr.crossVectors(n,ri),nr.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),nr.crossVectors(n,ri)),nr.normalize(),Mc.crossVectors(ri,nr),s[0]=nr.x,s[4]=Mc.x,s[8]=ri.x,s[1]=nr.y,s[5]=Mc.y,s[9]=ri.y,s[2]=nr.z,s[6]=Mc.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],E=n[7],v=n[11],T=n[15],b=s[0],x=s[4],S=s[8],I=s[12],C=s[1],F=s[5],k=s[9],N=s[13],B=s[2],X=s[6],Q=s[10],z=s[14],$=s[3],K=s[7],st=s[11],yt=s[15];return r[0]=o*b+a*C+l*B+c*$,r[4]=o*x+a*F+l*X+c*K,r[8]=o*S+a*k+l*Q+c*st,r[12]=o*I+a*N+l*z+c*yt,r[1]=h*b+u*C+d*B+f*$,r[5]=h*x+u*F+d*X+f*K,r[9]=h*S+u*k+d*Q+f*st,r[13]=h*I+u*N+d*z+f*yt,r[2]=g*b+_*C+p*B+m*$,r[6]=g*x+_*F+p*X+m*K,r[10]=g*S+_*k+p*Q+m*st,r[14]=g*I+_*N+p*z+m*yt,r[3]=y*b+E*C+v*B+T*$,r[7]=y*x+E*F+v*X+T*K,r[11]=y*S+E*k+v*Q+T*st,r[15]=y*I+E*N+v*z+T*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],y=l*f-c*d,E=a*f-c*u,v=a*d-l*u,T=o*f-c*h,b=o*d-l*h,x=o*u-a*h;return e*(_*y-p*E+m*v)-n*(g*y-p*T+m*b)+s*(g*E-_*T+m*x)-r*(g*v-_*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=e*a-n*o,E=e*l-s*o,v=e*c-r*o,T=n*l-s*a,b=n*c-r*a,x=s*c-r*l,S=h*_-u*g,I=h*p-d*g,C=h*m-f*g,F=u*p-d*_,k=u*m-f*_,N=d*m-f*p,B=y*N-E*k+v*F+T*C-b*I+x*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/B;return t[0]=(a*N-l*k+c*F)*X,t[1]=(s*k-n*N-r*F)*X,t[2]=(_*x-p*b+m*T)*X,t[3]=(d*b-u*x-f*T)*X,t[4]=(l*C-o*N-c*I)*X,t[5]=(e*N-s*C+r*I)*X,t[6]=(p*v-g*x-m*E)*X,t[7]=(h*x-d*v+f*E)*X,t[8]=(o*k-a*C+c*S)*X,t[9]=(n*C-e*k-r*S)*X,t[10]=(g*b-_*v+m*y)*X,t[11]=(u*v-h*b-f*y)*X,t[12]=(a*I-o*F-l*S)*X,t[13]=(e*F-n*I+s*S)*X,t[14]=(_*E-g*T-p*y)*X,t[15]=(h*T-u*E+d*y)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,y=l*c,E=l*h,v=l*u,T=n.x,b=n.y,x=n.z;return s[0]=(1-(_+m))*T,s[1]=(f+v)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+m))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(g+E)*x,s[9]=(p-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=So.set(s[0],s[1],s[2]).length(),a=So.set(s[4],s[5],s[6]).length(),l=So.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,h=1/a,u=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=u,Li.elements[9]*=u,Li.elements[10]*=u,e.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=pi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===pi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===zo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===pi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===zo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},So=new L,Li=new Gt,Kv=new L(0,0,0),Zv=new L(1,1,1),nr=new L,Mc=new L,ri=new L,Dg=new Gt,Ng=new Wt,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ng.setFromEuler(this),this.setFromQuaternion(Ng,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var il=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jv=0,Ug=new L,wo=new Wt,Ss=new Gt,bc=new L,Va=new L,$v=new L,jv=new Wt,Fg=new L(1,0,0),Og=new L(0,1,0),kg=new L(0,0,1),Bg={type:"added"},Qv={type:"removed"},To={type:"childadded",child:null},Gd={type:"childremoved",child:null},Vd=!0,Hd=!0,tn=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new xi,n=new Wt,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new oe}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Vd,this.matrixWorldAutoUpdate=Hd,this.matrixWorldNeedsUpdate=!1,this.layers=new il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wo.setFromAxisAngle(t,e),this.quaternion.multiply(wo),this}rotateOnWorldAxis(t,e){return wo.setFromAxisAngle(t,e),this.quaternion.premultiply(wo),this}rotateX(t){return this.rotateOnAxis(Fg,t)}rotateY(t){return this.rotateOnAxis(Og,t)}rotateZ(t){return this.rotateOnAxis(kg,t)}translateOnAxis(t,e){return Ug.copy(t).applyQuaternion(this.quaternion),this.position.add(Ug.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fg,t)}translateY(t){return this.translateOnAxis(Og,t)}translateZ(t){return this.translateOnAxis(kg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bc.copy(t):bc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Va,bc,this.up):Ss.lookAt(bc,Va,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),wo.setFromRotationMatrix(Ss),this.quaternion.premultiply(wo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bg),To.child=t,this.dispatchEvent(To),To.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qv),Gd.child=t,this.dispatchEvent(Gd),Gd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bg),To.child=t,this.dispatchEvent(To),To.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,t,$v),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,jv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hd=t}};tn.DEFAULT_UP=new L(0,1,0);var Xe=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tM={type:"move"},Wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},zr={h:0,s:0,l:0};function Wd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Zf(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wd(o,r,t+1/3),this.g=Wd(o,r,t),this.b=Wd(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=nx[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=Oo(t.r),this.g=Oo(t.g),this.b=Oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ge.workingToColorSpace(In.copy(this),t),Math.round(xe(In.r*255,0,255))*65536+Math.round(xe(In.g*255,0,255))*256+Math.round(xe(In.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=Ke){ge.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(zr),Di.s===0&&(Di.h=zr.h),zr.s===0&&(zr.h=Di.h);let n=ja(Di.h,zr.h,e),s=ja(Di.s,zr.s,e),r=ja(Di.l,zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Zt;Zt.NAMES=nx;var sl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rl=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new L,ws=new L,Xd=new L,Ts=new L,Ao=new L,Eo=new L,zg=new L,qd=new L,Yd=new L,Kd=new L,Zd=new Re,Jd=new Re,$d=new Re,ol=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ni.subVectors(s,e),ws.subVectors(n,e),Xd.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(ws),l=Ni.dot(Xd),c=ws.dot(ws),h=ws.dot(Xd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zd.setScalar(0),Jd.setScalar(0),$d.setScalar(0),Zd.fromBufferAttribute(t,e),Jd.fromBufferAttribute(t,n),$d.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zd,r.x),o.addScaledVector(Jd,r.y),o.addScaledVector($d,r.z),o}static isFrontFacing(t,e,n,s){return Ni.subVectors(n,e),ws.subVectors(t,e),Ni.cross(ws).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Ni.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ao.subVectors(s,n),Eo.subVectors(r,n),qd.subVectors(t,n);let l=Ao.dot(qd),c=Eo.dot(qd);if(l<=0&&c<=0)return e.copy(n);Yd.subVectors(t,s);let h=Ao.dot(Yd),u=Eo.dot(Yd);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ao,o);Kd.subVectors(t,r);let f=Ao.dot(Kd),g=Eo.dot(Kd);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Eo,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return zg.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(zg,a);let m=1/(p+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(Ao,o).addScaledVector(Eo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)),Sc.applyMatrix4(t.matrixWorld),this.union(Sc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ha),wc.subVectors(this.max,Ha),Ro.subVectors(t.a,Ha),Co.subVectors(t.b,Ha),Io.subVectors(t.c,Ha),!jd(eM,Ro,Co,Io,wc)))return!1;ir.subVectors(Co,Ro),sr.subVectors(Io,Co),Gr.subVectors(Ro,Io);let e=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Gr.z,Gr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Gr.z,0,-Gr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Gr.y,Gr.x,0];return jd(e,Ro,Co,Io,wc)?(Tc.crossVectors(ir,sr),e=[Tc.x,Tc.y,Tc.z],jd(e,Ro,Co,Io,wc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new L,new L,new L,new L,new L,new L,new L,new L],Ui=new L,Sc=new Bn,Ro=new L,Co=new L,Io=new L,ir=new L,sr=new L,Gr=new L,Ha=new L,wc=new L,Tc=new L,Vr=new L,eM=[1,0,0,0,1,0,0,0,1];function jd(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vr.fromArray(i,r);let a=s.x*Math.abs(Vr.x)+s.y*Math.abs(Vr.y)+s.z*Math.abs(Vr.z),l=t.dot(Vr),c=e.dot(Vr),h=n.dot(Vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hn=new L,Ac=new $t,nM=0,bn=class extends ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qf,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ac.fromBufferAttribute(this,e),Ac.applyMatrix3(t),this.setXY(e,Ac.x,Ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.array)}};var Xo=class extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qo=class extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},iM=new Bn,Wa=new L,Qd=new L,Yn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):iM.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wa.subVectors(t,this.center);let e=Wa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wa.copy(t.center).add(Qd)),this.expandByPoint(Wa.copy(t.center).sub(Qd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sM=0,di=new Gt,tf=new tn,Po=new L,oi=new Bn,Xa=new Bn,Zi=new L,Ec=new L,Rc=new L,en=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sM++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rv(t)?qo:Xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,n){return di.makeTranslation(t,e,n),this.applyMatrix4(di),this}scale(t,e,n){return di.makeScale(t,e,n),this.applyMatrix4(di),this}lookAt(t){return tf.lookAt(t),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ec.addVectors(this.boundingBox.min,oi.min),Rc.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Ec),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xa.setFromBufferAttribute(a),this.morphTargetsRelative?(Ec.addVectors(oi.min,Xa.min),Rc.addVectors(oi.max,Xa.max),oi.expandByPoint(Ec),oi.expandByPoint(Rc)):(oi.expandByPoint(Xa.min),oi.expandByPoint(Xa.max))}oi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Zi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Zi.fromBufferAttribute(a,c),l&&(Po.fromBufferAttribute(t,c),Zi.add(Po)),s=Math.max(s,n.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;let h=new L,u=new L,d=new L,f=new $t,g=new $t,_=new $t,p=new L,m=new L;function y(I,C,F){c[I]=c[C]=c[F]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,F),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let k=1/(g.x*_.y-_.x*g.y);isFinite(k)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(k),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(k),a[I].add(p),a[C].add(p),a[F].add(p),l[I].add(m),l[C].add(m),l[F].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,C=E.length;I<C;++I){let F=E[I],k=F.start,N=F.count;for(let B=k,X=Math.min(t.count,k+N);B<X;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new L,T=new L,b=new L,x=new L;function S(I){b.fromBufferAttribute(s,I),x.copy(b);let C=a[I];v.copy(C),v.sub(b.multiplyScalar(b.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),T.crossVectors(x,C);let k=T.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,k)}for(let I=0,C=n.count;I<C;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zi.fromBufferAttribute(t,e),Zi.normalize(),t.setXYZ(e,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new bn(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qf,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=as()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var On=new L,Ko=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?hu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){el("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){el("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.data.array)}},ef=new L,rM=new L,oM=new oe,Fi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ef.subVectors(n,e).cross(rM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ef),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||oM.getNormalMatrix(t),s=this.coplanarPoint(ef).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},aM=0,Kn=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=as(),this.name="",this.type="Material",this.blending=na,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wf,this.blendDst=Tf,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=X0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jc,this.stencilZFail=jc,this.stencilZPass=jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Es=new L,nf=new L,Cc=new L,Ic=new L,Jr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nf.copy(t).add(e).multiplyScalar(.5),Cc.copy(e).sub(t).normalize(),Ic.copy(this.origin).sub(nf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cc),a=Ic.dot(this.direction),l=-Ic.dot(Cc),c=Ic.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nf).addScaledVector(Cc,d),f}intersectSphere(t,e){if(t.radius<0)return null;Es.subVectors(t.center,this.origin);let n=Es.dot(this.direction),s=Es.dot(Es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,_=e.y-o.y,p=e.z-o.z,m=n.x-o.x,y=n.y-o.y,E=n.z-o.z,v=Math.abs(l),T=Math.abs(c),b=Math.abs(h),x,S,I,C,F,k,N,B,X,Q,z,$;if(v>=T&&v>=b?(I=l,k=u,X=g,$=m,l>=0?(x=c,S=h,C=d,F=f,N=_,B=p,Q=y,z=E):(x=h,S=c,C=f,F=d,N=p,B=_,Q=E,z=y)):T>=b?(I=c,k=d,X=_,$=y,c>=0?(x=h,S=l,C=f,F=u,N=p,B=g,Q=E,z=m):(x=l,S=h,C=u,F=f,N=g,B=p,Q=m,z=E)):(I=h,k=f,X=p,$=E,h>=0?(x=l,S=c,C=u,F=d,N=g,B=_,Q=m,z=y):(x=c,S=l,C=d,F=u,N=_,B=g,Q=y,z=m)),I===0)return null;let K=x/I,st=S/I,yt=1/I,At=C-K*k,le=F-st*k,Z=N-K*X,wt=B-st*X,Dt=Q-K*$,Jt=z-st*$,rt=Dt*wt-Jt*Z,ee=At*Jt-le*Dt,ne=Z*le-wt*At;if(s){if(rt<0||ee<0||ne<0)return null}else if((rt<0||ee<0||ne<0)&&(rt>0||ee>0||ne>0))return null;let O=rt+ee+ne;if(O===0)return null;let Y=yt*(rt*k+ee*X+ne*$);return(O>0?Y<0:Y>0)?null:this.at(Y/O,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ai=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vg=new Gt,Hr=new Jr,Pc=new Yn,Hg=new L,Lc=new L,Dc=new L,Nc=new L,Wg=new L,Xg=new L,qg=new L,Uc=new $t,Fc=new $t,Oc=new $t,sf=new Re,kc=new Re,Yg=new L,Bc=new L,ze=class extends tn{constructor(t=new en,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){kc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(sf.fromBufferAttribute(o[c],e),a?kc.addScaledVector(sf,u):kc.addScaledVector(sf.sub(n),u))}n.add(kc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(r),Hr.copy(t.ray).recast(t.near),!(Pc.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Pc,Hg)===null||Hr.origin.distanceToSquared(Hg)>(t.far-t.near)**2))&&(Vg.copy(r).invert(),Hr.copy(t.ray).applyMatrix4(Vg),!(n.boundingBox!==null&&Hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,T=E;v<T;v+=3){let b=a.getX(v),x=a.getX(v+1),S=a.getX(v+2);s=zc(this,m,t,n,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),E=a.getX(p+1),v=a.getX(p+2);s=zc(this,o,t,n,c,h,u,y,E,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,T=E;v<T;v+=3){let b=v,x=v+1,S=v+2;s=zc(this,m,t,n,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=p,E=p+1,v=p+2;s=zc(this,o,t,n,c,h,u,y,E,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function lM(i,t,e,n,s,r,o,a){let l;if(t.side===Gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ss,a),l===null)return null;Bc.copy(a),Bc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bc);return c<e.near||c>e.far?null:{distance:c,point:Bc.clone(),object:i}}function zc(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Lc),i.getVertexAttribute("position",l,Dc),i.getVertexAttribute("position",c,Nc);let h=lM(i,t,e,n,Lc,Dc,Nc,Yg);if(h){let u=new L;ol.getBarycoord(Yg,Lc,Dc,Nc,u),s&&(i.getVertexAttribute("uv",a,Uc),i.getVertexAttribute("uv",l,Fc),i.getVertexAttribute("uv",c,Oc),h.uv=new $t().addScaledVector(Uc,u.x).addScaledVector(Fc,u.y).addScaledVector(Oc,u.z)),r&&(i.getVertexAttribute("uv1",a,Uc),i.getVertexAttribute("uv1",l,Fc),i.getVertexAttribute("uv1",c,Oc),h.uv1=new $t().addScaledVector(Uc,u.x).addScaledVector(Fc,u.y).addScaledVector(Oc,u.z)),o&&(i.getVertexAttribute("normal",a,Wg),i.getVertexAttribute("normal",l,Xg),i.getVertexAttribute("normal",c,qg),h.normal=new L().addScaledVector(Wg,u.x).addScaledVector(Xg,u.y).addScaledVector(qg,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};ol.getNormal(Lc,Dc,Nc,d.normal),h.face=d,h.barycoord=u}return h}var qa=new Re,Kg=new Re,Zg=new Re,Jg=new Re,Ya=new Re,Gc=new L,rf=new Yn,$g=new Gt,of=new Jr,al=class extends ze{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hf,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Gc),this.boundingBox.expandByPoint(Gc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Gc),this.boundingSphere.expandByPoint(Gc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rf.copy(this.boundingSphere),rf.applyMatrix4(s),t.ray.intersectsSphere(rf)!==!1&&($g.copy(s).invert(),of.copy(t.ray).applyMatrix4($g),!(this.boundingBox!==null&&of.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,of)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ya.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ya),n.x=Ya.x,n.y=Ya.y,n.z=Ya.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===hf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===B0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Kg.fromBufferAttribute(s.attributes.skinIndex,t),Zg.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(qa.copy(e),e.set(0,0,0,0)):(qa.set(e.x,e.y,e.z,1),e.set(0,0,0)),qa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Zg.getComponent(r);if(o!==0){let a=Kg.getComponent(r);Jg.copy(qa).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Jg,o)}}return e.isVector4&&(e.w=qa.w),e.applyMatrix4(this.bindMatrixInverse)}},Zo=class extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qi=class extends fn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ve,h=Ve,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jg=new Gt,cM=new Gt,ll=class i{constructor(t=[],e=[]){this.uuid=as(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:cM;jg.multiplyMatrices(a,e[r]),jg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Qi(e,t,t,Mi,Vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Kt("Skeleton: No bone found with UUID:",r),o=new Zo),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},_i=class extends bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lo=new Gt,Qg=new Gt,Vc=[],t0=new Bn,hM=new Gt,Ka=new ze,Za=new Yn,yi=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lo),t0.copy(t.boundingBox).applyMatrix4(Lo),this.boundingBox.union(t0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lo),Za.copy(t.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(Za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(n),t.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lo),Qg.multiplyMatrices(n,Lo),Ka.matrixWorld=Qg,Ka.raycast(t,Vc);for(let o=0,a=Vc.length;o<a;o++){let l=Vc[o];l.instanceId=r,l.object=this,e.push(l)}Vc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Rh,Vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wr=new Yn,uM=new $t(.5,.5),Hc=new L,ts=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],E=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,m-g,T-y).normalize(),s[1].setComponents(c+o,f+h,m+g,T+y).normalize(),s[2].setComponents(c+a,f+u,m+_,T+E).normalize(),s[3].setComponents(c-a,f-u,m-_,T-E).normalize(),n)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,f-d,m-p,T-v).normalize();else if(s[4].setComponents(c-l,f-d,m-p,T-v).normalize(),e===pi)s[5].setComponents(c+l,f+d,m+p,T+v).normalize();else if(e===zo)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(t){Wr.center.set(0,0,0);let e=uM.distanceTo(t.center);return Wr.radius=.7071067811865476+e,Wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Hc.x=s.normal.x>0?t.max.x:t.min.x,Hc.y=s.normal.y>0?t.max.y:t.min.y,Hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},e0=new Gt,ch=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];e0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(e0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var or=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hh=new L,uh=new L,n0=new Gt,Ja=new Jr,Wc=new Yn,af=new L,i0=new L,Is=class extends tn{constructor(t=new en,e=new or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)hh.fromBufferAttribute(e,s-1),uh.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=hh.distanceTo(uh);t.setAttribute("lineDistance",new Ne(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,t.ray.intersectsSphere(Wc)===!1)return;n0.copy(s).invert(),Ja.copy(t.ray).applyMatrix4(n0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),y=h.getX(_+1),E=Xc(this,t,Ja,l,m,y,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=Xc(this,t,Ja,l,_,p,g-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=Xc(this,t,Ja,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Xc(this,t,Ja,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(hh.fromBufferAttribute(a,s),uh.fromBufferAttribute(a,r),e.distanceSqToSegment(hh,uh,af,i0)>n)return;af.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(af);if(!(c<t.near||c>t.far))return{distance:c,point:i0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var s0=new L,r0=new L,cl=class extends Is{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)s0.fromBufferAttribute(e,s),r0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+s0.distanceTo(r0);t.setAttribute("lineDistance",new Ne(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},hl=class extends Is{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Jo=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},o0=new Gt,df=new Jr,qc=new Yn,Yc=new L,ul=class extends tn{constructor(t=new en,e=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(s),qc.radius+=r,t.ray.intersectsSphere(qc)===!1)return;o0.copy(s).invert(),df.copy(t.ray).applyMatrix4(o0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let p=c.getX(g);Yc.fromBufferAttribute(u,p),a0(Yc,p,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Yc.fromBufferAttribute(u,g),a0(Yc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function a0(i,t,e,n,s,r,o){let a=df.distanceSqToPoint(i);if(a<e){let l=new L;df.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var dl=class extends fn{constructor(t=[],e=Bs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fl=class extends fn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends fn{constructor(t,e,n=li,s,r,o,a=Ve,l=Ve,c,h=ji,u=1){if(h!==ji&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pl=class extends Bi{constructor(t,e=li,n=Bs,s,r,o=Ve,a=Ve,l,c=ji){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ml=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ar=class i extends en{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function g(_,p,m,y,E,v,T,b,x,S,I){let C=v/x,F=T/S,k=v/2,N=T/2,B=b/2,X=x+1,Q=S+1,z=0,$=0,K=new L;for(let st=0;st<Q;st++){let yt=st*F-N;for(let At=0;At<X;At++){let le=At*C-k;K[_]=le*y,K[p]=yt*E,K[m]=B,c.push(K.x,K.y,K.z),K[_]=0,K[p]=0,K[m]=b>0?1:-1,h.push(K.x,K.y,K.z),u.push(At/x),u.push(1-st/S),z+=1}}for(let st=0;st<S;st++)for(let yt=0;yt<x;yt++){let At=d+yt+X*st,le=d+yt+X*(st+1),Z=d+(yt+1)+X*(st+1),wt=d+(yt+1)+X*st;l.push(At,le,wt),l.push(le,Z,wt),$+=6}a.addGroup(f,$,I),f+=$,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $o=class i extends en{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=n/2,m=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function y(){let v=new L,T=new L,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let I=[],C=S/r,F=C*(e-t)+t;for(let k=0;k<=s;k++){let N=k/s,B=N*l+a,X=Math.sin(B),Q=Math.cos(B);T.x=F*X,T.y=-C*n+p,T.z=F*Q,u.push(T.x,T.y,T.z),v.set(X,x,Q).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-C),I.push(g++)}_.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let C=_[I][S],F=_[I+1][S],k=_[I+1][S+1],N=_[I][S+1];(t>0||I!==0)&&(h.push(C,F,N),b+=3),(e>0||I!==r-1)&&(h.push(F,k,N),b+=3)}c.addGroup(m,b,0),m+=b}function E(v){let T=g,b=new $t,x=new L,S=0,I=v===!0?t:e,C=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),g++;let F=g;for(let k=0;k<=s;k++){let B=k/s*l+a,X=Math.cos(B),Q=Math.sin(B);x.x=I*Q,x.y=p*C,x.z=I*X,u.push(x.x,x.y,x.z),d.push(0,C,0),b.x=X*.5+.5,b.y=Q*.5*C+.5,f.push(b.x,b.y),g++}for(let k=0;k<s;k++){let N=T+k,B=F+k;v===!0?h.push(B,B+1,N):h.push(B+1,B,N),S+=3}c.addGroup(m,S,v===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gl=class i extends en{constructor(t=[new $t(0,-.5),new $t(.5,0),new $t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,d=new $t,f=new L,g=new L,_=new L,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){let E=n+y*h*s,v=Math.sin(E),T=Math.cos(E);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*T,o.push(u.x,u.y,u.z),d.x=y/e,d.y=b/(t.length-1),a.push(d.x,d.y);let x=l[3*b+0]*v,S=l[3*b+1],I=l[3*b+0]*T;c.push(x,S,I)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let v=E+y*t.length,T=v,b=v+t.length,x=v+t.length+1,S=v+1;r.push(T,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var xl=class i extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*d-o;for(let E=0;E<c;E++){let v=E*u-r;g.push(v,-y,0),_.push(0,0,1),p.push(E/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let E=y+c*m,v=y+c*(m+1),T=y+1+c*(m+1),b=y+1+c*m;f.push(E,v,b),f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function eo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(l0(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(l0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=eo(i[e]);for(let s in n)t[s]=n[s]}return t}function l0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dM(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var ix={clone:eo,merge:Ln},fM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fM,this.fragmentShader=pM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=eo(t.uniforms),this.uniformsGroups=dM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dh=class extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ps=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zn=class extends Ps{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fh=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=H0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ph=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Oi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function sx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function ff(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function rx(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}function mM(i,t,e,n,s=30){let r=i.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let g=c.times[f]*s;if(!(g<e||g>=n)){u.push(c.times[f]);for(let _=0;_<h;++_)d.push(c.values[f*h+_])}}u.length!==0&&(c.times=Oi(u,c.times.constructor),c.values=Oi(d,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function gM(i,t=0,e=i,n=30){n<=0&&(n=30);let s=e.tracks.length,r=t/n;for(let o=0;o<s;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(m){return m.name===a.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let g=a.times.length-1,_;if(r<=a.times[0]){let m=h,y=u-h;_=a.values.slice(m,y)}else if(r>=a.times[g]){let m=g*u+h,y=m+u-h;_=a.values.slice(m,y)}else{let m=a.createInterpolant();m.evaluate(r),_=m.resultBuffer.slice()}l==="quaternion"&&new Wt().fromArray(_).normalize().conjugate().toArray(_);let p=c.times.length;for(let m=0;m<p;++m)if(l==="quaternion")for(let y=0;y<f;y+=4){let E=m*f+y;Wt.multiplyQuaternionsFlat(c.values,E,_,0,c.values,E)}else{let y=m*f+d,E=f-d*2;for(let v=0;v<E;++v)c.values[y+v]-=_[v]}}return i.blendMode=Gf,i}var _l=class{static convertArray(t,e){return Oi(t,e)}static isTypedArray(t){return $0(t)}static hasTangents(t){return Fo(t)}static getKeyframeOrder(t){return sx(t)}static sortedArray(t,e,n){return ff(t,e,n)}static flattenJSON(t,e,n,s){rx(t,e,n,s)}static subclip(t,e,n,s,r=30){return mM(t,e,n,s,r)}static makeClipAdditive(t,e=0,n=t,s=30){return gM(t,e,n,s)}},es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mh=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xr,endingEnd:Xr}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qr:r=t,a=2*e-n;break;case Qa:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qr:o=t,l=2*n-e;break;case Qa:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,E=(-1-f)*p+(1.5+f)*_+.5*g,v=f*p-f*_;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+y*o[c+T]+E*o[l+T]+v*o[u+T];return r}},yl=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},gh=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xh=class extends es{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let _=o[c+g],p=o[l+g],m=f*d+g*2,y=u[m],E=u[m+1],v=t*d+g*2,T=h[v],b=h[v+1],x=_M(n,e,y,T,s);r[g]=ox(x,_,E,b,p)}return r}};function ox(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xM(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _M(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=ox(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=xM(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oi(e,this.TimeBufferType),this.values=Oi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oi(t.times,Array),values:Oi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fo(t.settings)&&(n.settings={inTangents:Oi(t.settings.inTangents,Array),outTangents:Oi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case Kr:e=this.InterpolantFactoryMethodLinear;break;case $c:e=this.InterpolantFactoryMethodSmooth;break;case uf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return $c;case this.InterpolantFactoryMethodBezier:return uf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fo(this.settings)&&(c0(this.settings.inTangents,t),c0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fo(this.settings)&&(h0(this.settings.inTangents,t),h0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$c,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function c0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function h0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Kr;var Ls=class extends Zn{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Yr;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="color";var Ds=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Ds.prototype.ValueTypeName="number";var _h=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Wt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ns=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _h(this.times,this.values,this.getValueSize(),t)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends Zn{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Yr;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};lr.prototype.ValueTypeName="vector";var ns=class{constructor(t="",e=-1,n=[],s=lu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=as(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(vM(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=sx(l);l=ff(l,1,h),c=ff(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ds(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function yM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ds;case"vector":case"vector2":case"vector3":case"vector4":return lr;case"color":return vl;case"quaternion":return Ns;case"bool":case"boolean":return Ls;case"string":return Us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=yM(i.type);if(i.times===void 0){let n=[],s=[];rx(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Fo(i.settings)&&(e.settings={inTangents:Oi(i.settings.inTangents,Float32Array),outTangents:Oi(i.settings.outTangents,Float32Array)}),e}var $i={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(u0(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!u0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function u0(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var yh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ax=new yh,is=class{constructor(t){this.manager=t!==void 0?t:ax,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs={},pf=class extends Error{constructor(t,e){super(t),this.response=e}},jo=class extends is{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=$i.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Rs[t]!==void 0){Rs[t].push({onLoad:e,onProgress:n,onError:s});return}Rs[t]=[],Rs[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Kt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Rs[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,p=new ReadableStream({start(m){y();function y(){u.read().then(({done:E,value:v})=>{if(E)m.close();else{_+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let b=0,x=h.length;b<x;b++){let S=h[b];S.onProgress&&S.onProgress(T)}m.enqueue(v),y()}},E=>{m.error(E)})}}});return new Response(p)}else throw new pf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{$i.add(`file:${t}`,c);let h=Rs[t];delete Rs[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Rs[t];if(h===void 0)throw this.manager.itemError(t),c;delete Rs[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Do=new WeakMap,vh=class extends is{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=$i.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Do.get(o);u===void 0&&(u=[],Do.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Go("img");function l(){h(),e&&e(this);let u=Do.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Do.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),$i.remove(`image:${t}`);let d=Do.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Do.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$i.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var cr=class extends is{constructor(t){super(t)}load(t,e,n,s){let r=new fn,o=new vh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},$r=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ml=class extends $r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lf=new Gt,d0=new L,f0=new L,Qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;d0.setFromMatrixPosition(t.matrixWorld),e.position.copy(d0),f0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(f0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(lf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(lf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Kc=new L,Zc=new Wt,Ji=new L,bl=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Kc,Zc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,Zc,Ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Kc,Zc,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,Zc,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rr=new L,p0=new $t,m0=new $t,dn=class extends bl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rr.x,rr.y).multiplyScalar(-t/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-t/rr.z)}getViewSize(t,e){return this.getViewBounds(t,p0,m0),e.subVectors(m0,p0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($a*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mf=class extends Qo{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Zr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Sl=class extends $r{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},gf=class extends Qo{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},Fs=class extends $r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Os=class extends bl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xf=class extends Qo{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new xf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ks=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var cf=new WeakMap,wl=class extends is{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Kt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Kt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=$i.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{cf.has(o)===!0?(s&&s(cf.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),cf.set(l,c),$i.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});$i.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var No=-90,Uo=1,ta=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(No,Uo,t,e);s.layers=this.layers,this.add(s);let r=new dn(No,Uo,t,e);r.layers=this.layers,this.add(r);let o=new dn(No,Uo,t,e);o.layers=this.layers,this.add(o);let a=new dn(No,Uo,t,e);a.layers=this.layers,this.add(a);let l=new dn(No,Uo,t,e);l.layers=this.layers,this.add(l);let c=new dn(No,Uo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mh=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bh=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){Wt.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let o=this._workIndex*r;Wt.multiplyQuaternionsFlat(t,o,t,e,t,n),Wt.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*s}}},Qf="\\[\\]\\.:\\/",MM=new RegExp("["+Qf+"]","g"),tp="[^"+Qf+"]",bM="[^"+Qf.replace("\\.","")+"]",SM=/((?:WC+[\/:])*)/.source.replace("WC",tp),wM=/(WCOD+)?/.source.replace("WCOD",bM),TM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tp),AM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tp),EM=new RegExp("^"+SM+wM+TM+AM+"$"),RM=["material","materials","bones","map"],Jc=["__proto__","constructor","prototype"],_f=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(MM,"")}static parseTrackName(t){let e=EM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);RM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jc.includes(n)||Jc.includes(e.objectIndex)||Jc.includes(s)||Jc.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=_f;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sh=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Xr,endingEnd:Xr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=G0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Gf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case lu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,o=n===V0;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===z0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){let a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=qr,s.endingEnd=qr):(t?s.endingStart=this.zeroSlopeAtStart?qr:Xr:s.endingStart=Qa,e?s.endingEnd=this.zeroSlopeAtEnd?qr:Xr:s.endingEnd=Qa),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},CM=new Float32Array(1),Tl=class extends ki{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=s[u],f=d.name,g=h.get(f);if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let _=e&&e._propertyBindings[u].binding.parsedPath;g=new bh(Oe.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,o=r.get(e);if(o===void 0)o={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,o);else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,d=(t._localRoot||this._root).uuid;u.delete(d),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(e);o===void 0&&(o=new Map,s.set(e,o)),o.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new yl(new Float32Array(2),new Float32Array(2),1,CM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,o=typeof t=="string"?ns.findByName(s,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=lu),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Sh(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?ns.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(e);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(e);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var yf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ep(i,t,e,n){let s=IM(n);switch(e){case Bf:return i*t;case Rh:return i*t/s.components*s.byteLength;case Ch:return i*t/s.components*s.byteLength;case dr:return i*t*2/s.components*s.byteLength;case Ih:return i*t*2/s.components*s.byteLength;case zf:return i*t*3/s.components*s.byteLength;case Mi:return i*t*4/s.components*s.byteLength;case Ph:return i*t*4/s.components*s.byteLength;case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dh:case Uh:return Math.max(i,16)*Math.max(t,8)/4;case Lh:case Nh:return Math.max(i,8)*Math.max(t,8)/2;case Fh:case Oh:case Bh:case zh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kh:case Nl:case Gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $h:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nu:case iu:case su:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ru:case ou:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ul:case au:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function IM(i){switch(i){case $n:case Uf:return{byteLength:1,components:1};case sa:case Ff:case jn:return{byteLength:2,components:1};case Ah:case Eh:return{byteLength:2,components:4};case li:case Th:case Vn:return{byteLength:4,components:1};case Of:case kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cx(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function LM(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let _=d[f],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var DM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,UM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,BM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,zM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,GM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,VM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,HM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,XM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,YM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,KM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ZM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,nb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ib=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,sb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ob=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ab=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lb="gl_FragColor = linearToOutputTexel( gl_FragColor );",cb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,db=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_b=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wb=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ab=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ib=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Pb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Db=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ob=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Zb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$b=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,nS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,lS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,gS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,SS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,AS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ES=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,RS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,PS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,LS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,DS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,US=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,BS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,GS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,VS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,XS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,YS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$S=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,QS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,t1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,i1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,a1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,u1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fe={alphahash_fragment:DM,alphahash_pars_fragment:NM,alphamap_fragment:UM,alphamap_pars_fragment:FM,alphatest_fragment:OM,alphatest_pars_fragment:kM,aomap_fragment:BM,aomap_pars_fragment:zM,batching_pars_vertex:GM,batching_vertex:VM,begin_vertex:HM,beginnormal_vertex:WM,bsdfs:XM,iridescence_fragment:qM,bumpmap_pars_fragment:YM,clipping_planes_fragment:KM,clipping_planes_pars_fragment:ZM,clipping_planes_pars_vertex:JM,clipping_planes_vertex:$M,color_fragment:jM,color_pars_fragment:QM,color_pars_vertex:tb,color_vertex:eb,common:nb,defaultnormal_vertex:ib,displacementmap_pars_vertex:sb,displacementmap_vertex:rb,emissivemap_fragment:ob,emissivemap_pars_fragment:ab,colorspace_fragment:lb,colorspace_pars_fragment:cb,envmap_fragment:hb,envmap_common_pars_fragment:ub,envmap_pars_fragment:db,envmap_pars_vertex:fb,envmap_physical_pars_fragment:wb,envmap_vertex:pb,fog_vertex:mb,fog_pars_vertex:gb,fog_fragment:xb,fog_pars_fragment:_b,gradientmap_pars_fragment:yb,lightmap_pars_fragment:vb,lights_lambert_fragment:Mb,lights_lambert_pars_fragment:bb,lights_pars_begin:Sb,lights_toon_fragment:Tb,lights_toon_pars_fragment:Ab,lights_phong_fragment:Eb,lights_phong_pars_fragment:Rb,lights_physical_fragment:Cb,lights_physical_pars_fragment:Ib,lights_fragment_begin:Pb,lights_fragment_maps:Lb,lights_fragment_end:Db,lightprobes_pars_fragment:Nb,logdepthbuf_fragment:Ub,logdepthbuf_pars_fragment:Fb,logdepthbuf_pars_vertex:Ob,logdepthbuf_vertex:kb,map_fragment:Bb,map_pars_fragment:zb,map_particle_fragment:Gb,map_particle_pars_fragment:Vb,metalnessmap_fragment:Hb,metalnessmap_pars_fragment:Wb,morphinstance_vertex:Xb,morphcolor_vertex:qb,morphnormal_vertex:Yb,morphtarget_pars_vertex:Kb,morphtarget_vertex:Zb,normal_fragment_begin:Jb,normal_fragment_maps:$b,normal_pars_fragment:jb,normal_pars_vertex:Qb,normal_vertex:tS,normalmap_pars_fragment:eS,clearcoat_normal_fragment_begin:nS,clearcoat_normal_fragment_maps:iS,clearcoat_pars_fragment:sS,iridescence_pars_fragment:rS,opaque_fragment:oS,packing:aS,premultiplied_alpha_fragment:lS,project_vertex:cS,dithering_fragment:hS,dithering_pars_fragment:uS,roughnessmap_fragment:dS,roughnessmap_pars_fragment:fS,shadowmap_pars_fragment:pS,shadowmap_pars_vertex:mS,shadowmap_vertex:gS,shadowmask_pars_fragment:xS,skinbase_vertex:_S,skinning_pars_vertex:yS,skinning_vertex:vS,skinnormal_vertex:MS,specularmap_fragment:bS,specularmap_pars_fragment:SS,tonemapping_fragment:wS,tonemapping_pars_fragment:TS,transmission_fragment:AS,transmission_pars_fragment:ES,uv_pars_fragment:RS,uv_pars_vertex:CS,uv_vertex:IS,worldpos_vertex:PS,background_vert:LS,background_frag:DS,backgroundCube_vert:NS,backgroundCube_frag:US,cube_vert:FS,cube_frag:OS,depth_vert:kS,depth_frag:BS,distance_vert:zS,distance_frag:GS,equirect_vert:VS,equirect_frag:HS,linedashed_vert:WS,linedashed_frag:XS,meshbasic_vert:qS,meshbasic_frag:YS,meshlambert_vert:KS,meshlambert_frag:ZS,meshmatcap_vert:JS,meshmatcap_frag:$S,meshnormal_vert:jS,meshnormal_frag:QS,meshphong_vert:t1,meshphong_frag:e1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:s1,meshtoon_frag:r1,points_vert:o1,points_frag:a1,shadow_vert:l1,shadow_frag:c1,sprite_vert:h1,sprite_frag:u1},no=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ar(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:eo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:jr});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=Je),new ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ta(1,10,null),this._boxMesh=new ze(new ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bs||t.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=cx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mu(i,t,e){return new no(i,{minFilter:vi,generateMipmaps:t,type:jn,colorSpace:kn,depthBuffer:e})}function aa(i,t,e){return new Pn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Gn,blending:jr,depthTest:!1,depthWrite:!1})}function lx(i){return aa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function cx(i){return aa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d1=256,hx=256,f1=512,sp=class{constructor(t){this._cubeMapGenerator=new pu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ol(6/r),16),d1),a=Math.min(2*o,hx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=mu(o,!1,!1),n.texture.minFilter=Je);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bs||t.mapping===ur?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ol(s),hx),f1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function p1(){return aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var It={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},cs={basic:{uniforms:Ln([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Ln([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Ln([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Ln([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Ln([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Zt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Ln([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Ln([It.points,It.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Ln([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Ln([It.common,It.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Ln([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Ln([It.sprite,It.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Ln([It.common,It.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Ln([It.lights,It.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};cs.physical={uniforms:Ln([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var du={r:0,b:0,g:0},m1=new Gt,Ix=new oe;Ix.set(-1,0,0,0,1,0,0,0,1);function g1(i,t,e,n,s,r){let o=new Zt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function _(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Bs||x===ur||x===El||x===Rl)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(T):b=t.get(b)}return b}function p(T){let b=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new sp(i)),x.renderTarget=g.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(T){let b=!1,x=_(T);x===null?E(o,a):x&&x.isColor&&(E(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new ze(new ar(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:eo(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ix),c.material.toneMapped=ge.getTransfer(x.colorSpace)!==Le,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ze(new xl(2,2),new Pn({name:"BackgroundMaterial",uniforms:eo(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==Le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,b){T.getRGB(du,jf(i)),e.buffers.color.setClear(du.r,du.g,du.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:m,addToRenderList:y,dispose:v}}function x1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,k,N,B,X){let Q=!1,z=u(F,B,N,k);r!==z&&(r=z,c(r.object)),Q=f(F,B,N,X),Q&&g(F,B,N,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,v(F,k,N,B),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,k,N,B){let X=B.wireframe===!0,Q=n[k.id];Q===void 0&&(Q={},n[k.id]=Q);let z=F.isInstancedMesh===!0?F.id:0,$=Q[z];$===void 0&&($={},Q[z]=$);let K=$[N.id];K===void 0&&(K={},$[N.id]=K);let st=K[X];return st===void 0&&(st=d(l()),K[X]=st),st}function d(F){let k=[],N=[],B=[];for(let X=0;X<e;X++)k[X]=0,N[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:B,object:F,attributes:{},index:null}}function f(F,k,N,B){let X=r.attributes,Q=k.attributes,z=0,$=N.getAttributes();for(let K in $)if($[K].location>=0){let yt=X[K],At=Q[K];if(At===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(At=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(At=F.instanceColor)),yt===void 0||yt.attribute!==At||At&&yt.data!==At.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function g(F,k,N,B){let X={},Q=k.attributes,z=0,$=N.getAttributes();for(let K in $)if($[K].location>=0){let yt=Q[K];yt===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(yt=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(yt=F.instanceColor));let At={};At.attribute=yt,yt&&yt.data&&(At.data=yt.data),X[K]=At,z++}r.attributes=X,r.attributesNum=z,r.index=B}function _(){let F=r.newAttributes;for(let k=0,N=F.length;k<N;k++)F[k]=0}function p(F){m(F,0)}function m(F,k){let N=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;N[F]=1,B[F]===0&&(i.enableVertexAttribArray(F),B[F]=1),X[F]!==k&&(i.vertexAttribDivisor(F,k),X[F]=k)}function y(){let F=r.newAttributes,k=r.enabledAttributes;for(let N=0,B=k.length;N<B;N++)k[N]!==F[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function E(F,k,N,B,X,Q,z){z===!0?i.vertexAttribIPointer(F,k,N,X,Q):i.vertexAttribPointer(F,k,N,B,X,Q)}function v(F,k,N,B){_();let X=B.attributes,Q=N.getAttributes(),z=k.defaultAttributeValues;for(let $ in Q){let K=Q[$];if(K.location>=0){let st=X[$];if(st===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(st=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(st=F.instanceColor)),st!==void 0){let yt=st.normalized,At=st.itemSize,le=t.get(st);if(le===void 0)continue;let Z=le.buffer,wt=le.type,Dt=le.bytesPerElement,Jt=wt===i.INT||wt===i.UNSIGNED_INT||st.gpuType===Th;if(st.isInterleavedBufferAttribute){let rt=st.data,ee=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,ne=st.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let O=0;O<K.locationSize;O++)m(K.location+O,rt.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let O=0;O<K.locationSize;O++)p(K.location+O);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let O=0;O<K.locationSize;O++)E(K.location+O,At/K.locationSize,wt,yt,ee*Dt,(ne+At/K.locationSize*O)*Dt,Jt)}else{if(st.isInstancedBufferAttribute){for(let rt=0;rt<K.locationSize;rt++)m(K.location+rt,st.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let rt=0;rt<K.locationSize;rt++)p(K.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let rt=0;rt<K.locationSize;rt++)E(K.location+rt,At/K.locationSize,wt,yt,At*Dt,At/K.locationSize*rt*Dt,Jt)}}else if(z!==void 0){let yt=z[$];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(K.location,yt);break;case 3:i.vertexAttrib3fv(K.location,yt);break;case 4:i.vertexAttrib4fv(K.location,yt);break;default:i.vertexAttrib1fv(K.location,yt)}}}}y()}function T(){I();for(let F in n){let k=n[F];for(let N in k){let B=k[N];for(let X in B){let Q=B[X];for(let z in Q)h(Q[z].object),delete Q[z];delete B[X]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let k=n[F.id];for(let N in k){let B=k[N];for(let X in B){let Q=B[X];for(let z in Q)h(Q[z].object),delete Q[z];delete B[X]}}delete n[F.id]}function x(F){for(let k in n){let N=n[k];for(let B in N){let X=N[B];if(X[F.id]===void 0)continue;let Q=X[F.id];for(let z in Q)h(Q[z].object),delete Q[z];delete X[F.id]}}}function S(F){for(let k in n){let N=n[k],B=F.isInstancedMesh===!0?F.id:0,X=N[B];if(X!==void 0){for(let Q in X){let z=X[Q];for(let $ in z)h(z[$].object),delete z[$];delete X[Q]}delete N[B],Object.keys(N).length===0&&delete n[k]}}}function I(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function _1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function y1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==$n&&x!==Vn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:v,maxSamples:T,samples:b}}function v1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,E=y*4,v=m.clippingState||null;l.value=v,v=h(g,d,E,f);for(let T=0;T!==E;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,v=f;E!==_;++E,v+=4)o.copy(u[E]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var ux=256,M1=3,b1=20,Px=256,Lx=16,S1=3,w1=new L,T1=new Zt,gu=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=w1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(T1));let p=new ta(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ux,Ol(t))}_fromTexture(t,e){t.mapping===Bs||t.mapping===ur?this._setSize(t.image.length===0?ux:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mu(t,!1,!1),n=Math.log2(t)-M1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A1(),this._integrationMaterial=E1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lx);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-S1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Px*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function A1(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Px}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E1(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function R1(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function C1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===El||f===Rl)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new no(g.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===El||f===Rl,_=f===Bs||f===ur;if(g||_){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new gu(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new gu(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===El?d.mapping=Bs:f===Rl&&(d.mapping=ur),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function I1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function P1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,E=p.count>=65535?qo:Xo,v=new E(Math.ceil(y/3)*6,1),T=v.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,I=0;S<y;S+=3){let C=x[S+0],F=x[S+1],k=x[S+2];T[I++]=C,T[I++]=F,T[I++]=F,T[I++]=k,T[I++]=k,T[I++]=C}}else{m=p.version;for(let x=0,S=0;x<y;x+=3){let I=x+0,C=x+1,F=x+2;T[S++]=I,T[S++]=C,T[S++]=C,T[S++]=F,T[S++]=F,T[S++]=I}}v.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,v)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function L1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function D1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function N1(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=a.attributes.position.count*E,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*T*4*u),x=new nl(b,v,T,u);x.type=Vn,x.needsUpdate=!0;let S=E*4;for(let C=0;C<u;C++){let F=p[C],k=m[C],N=y[C],B=v*T*4*C;for(let X=0;X<F.count;X++){let Q=X*S;f===!0&&(s.fromBufferAttribute(F,X),b[B+Q+0]=s.x,b[B+Q+1]=s.y,b[B+Q+2]=s.z,b[B+Q+3]=0),g===!0&&(s.fromBufferAttribute(k,X),b[B+Q+4]=s.x,b[B+Q+5]=s.y,b[B+Q+6]=s.z,b[B+Q+7]=0),_===!0&&(s.fromBufferAttribute(N,X),b[B+Q+8]=s.x,b[B+Q+9]=s.y,b[B+Q+10]=s.z,b[B+Q+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new $t(v,T)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function U1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var F1={[Ef]:"LINEAR_TONE_MAPPING",[Rf]:"REINHARD_TONE_MAPPING",[Cf]:"CINEON_TONE_MAPPING",[If]:"ACES_FILMIC_TONE_MAPPING",[Lf]:"AGX_TONE_MAPPING",[Df]:"NEUTRAL_TONE_MAPPING",[Pf]:"CUSTOM_TONE_MAPPING"};function O1(i,t,e,n,s,r){let o=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new en;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let u=new dh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ze(h,u),f=new Os(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,E=[],v=!1,T=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<E.length;S++){let I=E[S];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){E=b,v=E.length>0&&E[0].isRenderPass===!0;let x=o.width,S=o.height;E.length>0&&a===null&&(a=new Sn(x,S,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(x,S,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(C=>C.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Bi(x,S),r===!0&&(c.format=os,c.type=to)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let C=0;C<E.length;C++){let F=E[C];F.setSize&&F.setSize(x,S),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===rs&&E.length===0)return!1;if(y=x,x!==null){let S=x.width,I=x.height;(o.width!==S||o.height!==I)&&this.setSize(S,I)}return v===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=rs,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=m,p=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let I=o,C=a;for(let F=0;F<E.length;F++){let k=E[F];k.enabled!==!1&&(k.render(b,C,I,S),k.needsSwap!==!1&&(I=C,C=C===a?l:a))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,u.defines={},ge.getTransfer(g)===Le&&(u.defines.SRGB_TRANSFER="");let F=F1[_];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Dx=new fn,Nx=new Bi(1,1),Ux=new pl(1),Fx=new nl,Ox=new lh,kx=new dl,dx=[],fx=[],px=new Float32Array(16),mx=new Float32Array(9),gx=new Float32Array(4);function la(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dx[s];if(r===void 0&&(r=new Float32Array(s),dx[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _u(i,t){let e=fx[t];e===void 0&&(e=new Int32Array(t),fx[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function V1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;gx.set(n),i.uniformMatrix2fv(this.addr,!1,gx),mn(e,n)}}function H1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;mx.set(n),i.uniformMatrix3fv(this.addr,!1,mx),mn(e,n)}}function W1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;px.set(n),i.uniformMatrix4fv(this.addr,!1,px),mn(e,n)}}function X1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function Z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function yu(i){return i.version===0&&(i.compareFunction=Xf,i.needsUpdate=!0),i}function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yu(Nx):r=Dx,e.setTexture2D(t||r,s)}function tw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ox,s)}function ew(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yu(Ux):r=kx,e.setTextureCube(t||r,s)}function nw(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fx,s)}function iw(i){switch(i){case 5126:return k1;case 35664:return B1;case 35665:return z1;case 35666:return G1;case 35674:return V1;case 35675:return H1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return K1;case 5125:return Z1;case 36294:return J1;case 36295:return $1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return tw;case 35680:case 36300:case 36308:case 36293:return ew;case 36289:case 36303:case 36311:case 36292:return nw}}function sw(i,t){i.uniform1fv(this.addr,t)}function rw(i,t){let e=la(t,this.size,2);i.uniform2fv(this.addr,e)}function ow(i,t){let e=la(t,this.size,3);i.uniform3fv(this.addr,e)}function aw(i,t){let e=la(t,this.size,4);i.uniform4fv(this.addr,e)}function lw(i,t){let e=la(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cw(i,t){let e=la(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hw(i,t){let e=la(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uw(i,t){i.uniform1iv(this.addr,t)}function dw(i,t){i.uniform2iv(this.addr,t)}function fw(i,t){i.uniform3iv(this.addr,t)}function pw(i,t){i.uniform4iv(this.addr,t)}function mw(i,t){i.uniform1uiv(this.addr,t)}function gw(i,t){i.uniform2uiv(this.addr,t)}function xw(i,t){i.uniform3uiv(this.addr,t)}function _w(i,t){i.uniform4uiv(this.addr,t)}function yw(i,t,e){let n=this.cache,s=t.length,r=_u(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yu(Nx):o=Dx;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function vw(i,t,e){let n=this.cache,s=t.length,r=_u(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ox,r[o])}function Mw(i,t,e){let n=this.cache,s=t.length,r=_u(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yu(Ux):o=kx;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function bw(i,t,e){let n=this.cache,s=t.length,r=_u(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fx,r[o])}function Sw(i){switch(i){case 5126:return sw;case 35664:return rw;case 35665:return ow;case 35666:return aw;case 35674:return lw;case 35675:return cw;case 35676:return hw;case 5124:case 35670:return uw;case 35667:case 35671:return dw;case 35668:case 35672:return fw;case 35669:case 35673:return pw;case 5125:return mw;case 36294:return gw;case 36295:return xw;case 36296:return _w;case 35678:case 36198:case 36298:case 36306:case 35682:return yw;case 35679:case 36299:case 36307:return vw;case 35680:case 36300:case 36308:case 36293:return Mw;case 36289:case 36303:case 36311:case 36292:return bw}}var rp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iw(e.type)}},op=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sw(e.type)}},ap=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},np=/(\w+)(\])?(\[|\.)?/g;function xx(i,t){i.seq.push(t),i.map[t.id]=t}function ww(i,t,e){let n=i.name,s=n.length;for(np.lastIndex=0;;){let r=np.exec(n),o=np.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xx(e,c===void 0?new rp(a,i,t):new op(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ap(a),xx(e,u)),e=u}}}var oa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ww(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function _x(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tw=37297,Aw=0;function Ew(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var yx=new oe;function Rw(i){ge._getMatrix(yx,ge.workingColorSpace,i);let t=`mat3( ${yx.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case tl:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vx(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ew(i.getShaderSource(t),a)}else return r}function Cw(i,t){let e=Rw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iw={[Ef]:"Linear",[Rf]:"Reinhard",[Cf]:"Cineon",[If]:"ACESFilmic",[Lf]:"AgX",[Df]:"Neutral",[Pf]:"Custom"};function Pw(i,t){let e=Iw[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fu=new L;function Lw(){ge.getLuminanceCoefficients(fu);let i=fu.x.toFixed(4),t=fu.y.toFixed(4),e=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bl).join(`
`)}function Nw(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Uw(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bl(i){return i!==""}function Mx(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bx(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fw=/^[ \t]*#include +<([\w\d./]+)>/gm;function lp(i){return i.replace(Fw,Ow)}function Ow(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lp(e)}var kw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sx(i){return i.replace(kw,Bw)}function Bw(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wx(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var zw={[Al]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function Gw(i){return zw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vw={[ur]:"ENVMAP_MODE_REFRACTION"};function Hw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ww={[Af]:"ENVMAP_BLENDING_MULTIPLY",[O0]:"ENVMAP_BLENDING_MIX",[k0]:"ENVMAP_BLENDING_ADD"};function Xw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ww[i.combine]||"ENVMAP_BLENDING_NONE"}function qw(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Gw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Hw(e),u=Xw(e),d=Dw(e),f=Nw(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bl).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Bl).join(`
`),p.length>0&&(p+=`
`)):(_=[wx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bl).join(`
`),p=[wx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?fe.tonemapping_pars_fragment:"",e.toneMapping!==rs?Pw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Cw("linearToOutputTexel",e.outputColorSpace),Lw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bl).join(`
`)),o=lp(o),o=Mx(o,e),o=bx(o,e),a=lp(a),a=Mx(a,e),a=bx(a,e),o=Sx(o),a=Sx(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+o,E=m+p+a,v=_x(s,s.VERTEX_SHADER,y),T=_x(s,s.FRAGMENT_SHADER,E);s.attachShader(g,v),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(T)||"",B=F.trim(),X=k.trim(),Q=N.trim(),z=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,T);else{let K=vx(s,v,"vertex"),st=vx(s,T,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+K+`
`+st)}else B!==""?Kt("WebGLProgram: Program Info Log:",B):(X===""||Q==="")&&($=!1);$&&(C.diagnostics={runnable:z,programLog:B,vertexShader:{log:X,prefix:_},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(v),s.deleteShader(T),x=new oa(s,g),S=Uw(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Tw)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Aw++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=T,this}var Yw=0,cp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hp(t),e.set(t,n)),n}},hp=class{constructor(t){this.id=Yw++,this.code=t,this.usedTimes=0}};function Kw(i){return i===dr||i===Nl||i===Ul}function Zw(i,t,e,n,s,r){let o=new il,a=new cp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,I,C,F,k){let N=C.fog,B=F.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||X,Q),$=d[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,yt=st!==void 0?st.length:0,At=0;B.morphAttributes.position!==void 0&&(At=1),B.morphAttributes.normal!==void 0&&(At=2),B.morphAttributes.color!==void 0&&(At=3);let le,Z,wt,Dt;if($){let Ct=cs[$];le=Ct.vertexShader,Z=Ct.fragmentShader}else{le=x.vertexShader,Z=x.fragmentShader;let Ct=a.getVertexShaderStage(x),de=a.getFragmentShaderStage(x);a.update(x,Ct,de),wt=Ct.id,Dt=de.id}let Jt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),ee=F.isInstancedMesh===!0,ne=F.isBatchedMesh===!0,O=!!x.map,Y=!!x.matcap,et=!!z,nt=et&&z.isPMREMTexture===!0,dt=!!x.aoMap,ut=!!x.lightMap,Et=!!x.bumpMap&&x.wireframe===!1,ft=!!x.normalMap,Nt=!!x.displacementMap,kt=!!x.emissiveMap,ot=!!x.metalnessMap,Tt=!!x.roughnessMap,Ut=x.anisotropy>0,P=x.clearcoat>0,ae=x.diffuseRoughness>0,Vt=x.dispersion>0,Qt=x.retroreflectivity>0,at=x.iridescence>0,me=x.sheen>0,Ft=x.transmission>0,Lt=Ut&&!!x.anisotropyMap,R=P&&!!x.clearcoatMap,M=P&&!!x.clearcoatNormalMap,G=P&&!!x.clearcoatRoughnessMap,lt=ae&&!!x.diffuseRoughnessMap,it=at&&!!x.iridescenceMap,mt=at&&!!x.iridescenceThicknessMap,xt=me&&!!x.sheenColorMap,j=me&&!!x.sheenRoughnessMap,tt=!!x.specularMap,gt=!!x.specularColorMap,Ot=!!x.specularIntensityMap,D=Ft&&!!x.transmissionMap,J=Ft&&!!x.thicknessMap,ct=!!x.gradientMap,pt=!!x.alphaMap,bt=x.alphaTest>0,Rt=!!x.alphaHash,ie=!!x.extensions,ht=rs;x.toneMapped&&(Jt===null||Jt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let he=nt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xt={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:le,fragmentShader:Z,defines:x.defines,customVertexShaderID:wt,customFragmentShaderID:Dt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:ne,batchingColor:ne&&F._colorsTexture!==null,instancing:ee,instancingColor:ee&&F.instanceColor!==null,instancingMorph:ee&&F.morphTexture!==null,outputColorSpace:Jt===null?i.outputColorSpace:Jt.isXRRenderTarget===!0?Jt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:O,matcap:Y,envMap:et,envMapMode:et&&z.mapping,envMapPMREM:nt,envMapMaxLod:nt?he.length-1:null,envMapSize:nt?he[0].width:null,aoMap:dt,lightMap:ut,bumpMap:Et,normalMap:ft,displacementMap:Nt,emissiveMap:kt,normalMapObjectSpace:ft&&x.normalMapType===W0,normalMapTangentSpace:ft&&x.normalMapType===cu,packedNormalMap:ft&&x.normalMapType===cu&&Kw(x.normalMap.format),metalnessMap:ot,roughnessMap:Tt,anisotropy:Ut,anisotropyMap:Lt,clearcoat:P,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:ae,diffuseRoughnessMap:lt,dispersion:Vt,retroreflection:Qt,iridescence:at,iridescenceMap:it,iridescenceThicknessMap:mt,sheen:me,sheenColorMap:xt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:gt,specularIntensityMap:Ot,transmission:Ft,transmissionMap:D,thicknessMap:J,gradientMap:ct,opaque:x.transparent===!1&&x.blending===na&&x.alphaToCoverage===!1,alphaMap:pt,alphaTest:bt,alphaHash:Rt,combine:x.combine,mapUv:O&&f(x.map.channel),aoMapUv:dt&&f(x.aoMap.channel),lightMapUv:ut&&f(x.lightMap.channel),bumpMapUv:Et&&f(x.bumpMap.channel),normalMapUv:ft&&f(x.normalMap.channel),displacementMapUv:Nt&&f(x.displacementMap.channel),emissiveMapUv:kt&&f(x.emissiveMap.channel),metalnessMapUv:ot&&f(x.metalnessMap.channel),roughnessMapUv:Tt&&f(x.roughnessMap.channel),anisotropyMapUv:Lt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:gt&&f(x.specularColorMap.channel),specularIntensityMapUv:Ot&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:pt&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ft||Ut),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(O||pt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&ft===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:At,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:O&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===Le,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===Le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=d[x.type],I;if(S){let C=cs[S];I=ix.clone(C.uniforms)}else I=x.uniforms;return I}function E(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new qw(i,S,x,s),c.push(I),h.set(S,I)),I}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:b}}function Jw(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $w(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ax(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,_,p,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=m),t++,y}function l(d,f,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let E=a(d,f,g,_,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(d,f,g,_,p,m){let y=a(d,f,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||$w),n.length>1&&n.sort(f||Tx),s.length>1&&s.sort(f||Tx)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function jw(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ax,i.set(n,[o])):s>=r.length?(o=new Ax,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Zt};break;case"SpotLight":e={position:new L,direction:new L,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function tT(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var eT=0;function nT(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iT(i){let t=new Qw,e=tT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Gt,o=new Gt;function a(c){let h=0,u=0,d=0,f=0,g=0,_=0,p=0,m=0,y=0,E=0,v=0,T=0,b=0,x=0,S=0,I=0;c.sort(nT);for(let F=0,k=c.length;F<k;F++){let N=c[F],B=N.color,X=N.intensity,Q=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===dr?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*X,u+=B.g*X,d+=B.b*X;else if(N.isSunLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,st=e.get(N);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=st,n.sunShadowMap[g]=z;let yt=K.getViewportCount();for(let At=0;At<yt;At++)n.sunShadowMatrix[_+At]=K.getMatrix(At),n.sunShadowCascade[_+At]=K._cascadeData[At];_+=yt,g++}n.sun[f]=$,f++}else if(N.isDirectionalLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,st=e.get(N);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize=K.mapSize,n.directionalShadow[p]=st,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=N.shadow.matrix,T++}n.directional[p]=$,p++}else if(N.isSpotLight){let $=t.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(B).multiplyScalar(X),$.distance=Q,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[y]=$;let K=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,K.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[y]=K.matrix,N.castShadow){let st=e.get(N);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize=K.mapSize,n.spotShadow[y]=st,n.spotShadowMap[y]=z,x++}y++}else if(N.isRectAreaLight){let $=t.get(N);$.color.copy(B).multiplyScalar(X),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=$,E++}else if(N.isPointLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let K=N.shadow,st=e.get(N);st.shadowIntensity=K.intensity,st.shadowBias=K.bias,st.shadowNormalBias=K.normalBias,st.shadowRadius=K.radius,st.shadowMapSize=K.mapSize,st.shadowCameraNear=K.camera.near,st.shadowCameraFar=K.camera.far,n.pointShadow[m]=st,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=N.shadow.matrix,b++}n.point[m]=$,m++}else if(N.isHemisphereLight){let $=t.get(N);$.skyColor.copy(N.color).multiplyScalar(X),$.groundColor.copy(N.groundColor).multiplyScalar(X),n.hemi[v]=$,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==y||C.rectAreaLength!==E||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==T||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=p,C.pointLength=m,C.spotLength=y,C.rectAreaLength=E,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=T,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=S,n.version=eT++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let v=c[y];if(v.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(v.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Ex(i){let t=new iT(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sT(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ex(i),t.set(s,[a])):r>=o.length?(a=new Ex(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var rT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,aT=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],lT=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Rx=new Gt,kl=new L,ip=new L;function cT(i,t,e){let n=new ts,s=new $t,r=new $t,o=new Re,a=new fh,l=new ph,c={},h=e.maxTextureSize,u={[ss]:Gn,[Gn]:ss,[Jn]:Jn},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:rT,fragmentShader:oT}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new en;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let m=this.type;this.render=function(b,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===_0&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Al);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(jr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(X=>X.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,X=b.length;B<X;B++){let Q=b[B],z=Q.shadow;if(z===void 0){Kt("WebGLShadowMap:",Q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=K,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ea){if(Q.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Sn(s.x,s.y,{format:dr,type:jn,minFilter:Je,magFilter:Je,generateMipmaps:!1}),z.map.texture.name=Q.name+".shadowMap",z.map.depthTexture=new Bi(s.x,s.y,Vn),z.map.depthTexture.name=Q.name+".shadowMapDepth",z.map.depthTexture.format=ji,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ve,z.map.depthTexture.magFilter=Ve}else Q.isPointLight?(z.map=new no(s.x),z.map.depthTexture=new pl(s.x,li)):(z.map=new Sn(s.x,s.y),z.map.depthTexture=new Bi(s.x,s.y,li)),z.map.depthTexture.name=Q.name+".shadowMap",z.map.depthTexture.format=ji,this.type===Al?(z.map.depthTexture.compareFunction=K?Wf:Hf,z.map.depthTexture.minFilter=Je,z.map.depthTexture.magFilter=Je):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ve,z.map.depthTexture.magFilter=Ve);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let st=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Q.isPointLight!==!0&&z.updateMatrices(Q,S);let yt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let At=0;At<st;At++){let le=z.getCamera(At);if(Q.isPointLight){let Z=z.camera,wt=z.matrix,Dt=Q.distance||Z.far;Dt!==Z.far&&(Z.far=Dt,Z.updateProjectionMatrix()),kl.setFromMatrixPosition(Q.matrixWorld),Z.position.copy(kl),ip.copy(Z.position),ip.add(aT[At]),Z.up.copy(lT[At]),Z.lookAt(ip),Z.updateMatrixWorld(),wt.makeTranslation(-kl.x,-kl.y,-kl.z),Rx.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Rx,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,At),i.clear();else{At===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(At);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(o)}n=z.getFrustum(At),v(x,S,le,Q,yt,this.type)}z.isPointLightShadow!==!0&&this.type===ea&&y(z,S),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,C,F)};function y(b,x){let S=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Sn(s.x,s.y,{format:dr,type:jn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function E(b,x,S,I){let C=null,F=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)C=F;else if(C=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=C.uuid,N=x.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let X=B[N];X===void 0&&(X=C.clone(),B[N]=X,x.addEventListener("dispose",T)),C=X}if(C.visible=x.visible,C.wireframe=x.wireframe,I===ea?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=S}return C}function v(b,x,S,I,C,F){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===ea)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let B=t.update(b),X=b.material;if(Array.isArray(X)){let Q=B.groups;for(let z=0,$=Q.length;z<$;z++){let K=Q[z],st=X[K.materialIndex];if(st&&st.visible){let yt=E(b,st,I,F);b.onBeforeShadow(i,b,x,S,B,yt,K),i.renderBufferDirect(S,null,B,yt,b,K),b.onAfterShadow(i,b,x,S,B,yt,K)}}}else if(X.visible){let Q=E(b,X,I,F);b.onBeforeShadow(i,b,x,S,B,Q,null),i.renderBufferDirect(S,null,B,Q,b,null),b.onAfterShadow(i,b,x,S,B,Q,null)}}let N=b.children;for(let B=0,X=N.length;B<X;B++)v(N[B],x,S,I,C,F)}function T(b){b.target.removeEventListener("dispose",T);for(let S in c){let I=c[S],C=b.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function hT(i,t){function e(){let D=!1,J=new Re,ct=null,pt=new Re(0,0,0,0);return{setMask:function(bt){ct!==bt&&!D&&(i.colorMask(bt,bt,bt,bt),ct=bt)},setLocked:function(bt){D=bt},setClear:function(bt,Rt,ie,ht,he){he===!0&&(bt*=ht,Rt*=ht,ie*=ht),J.set(bt,Rt,ie,ht),pt.equals(J)===!1&&(i.clearColor(bt,Rt,ie,ht),pt.copy(J))},reset:function(){D=!1,ct=null,pt.set(-1,0,0,0)}}}function n(){let D=!1,J=!1,ct=null,pt=null,bt=null;return{setReversed:function(Rt){if(J!==Rt){let ie=t.get("EXT_clip_control");Rt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),J=Rt;let ht=bt;bt=null,this.setClear(ht)}},getReversed:function(){return J},setTest:function(Rt){Rt?rt(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Rt){ct!==Rt&&!D&&(i.depthMask(Rt),ct=Rt)},setFunc:function(Rt){if(J&&(Rt=ex[Rt]),pt!==Rt){switch(Rt){case Qc:i.depthFunc(i.NEVER);break;case th:i.depthFunc(i.ALWAYS);break;case eh:i.depthFunc(i.LESS);break;case ko:i.depthFunc(i.LEQUAL);break;case nh:i.depthFunc(i.EQUAL);break;case ih:i.depthFunc(i.GEQUAL);break;case sh:i.depthFunc(i.GREATER);break;case rh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Rt}},setLocked:function(Rt){D=Rt},setClear:function(Rt){bt!==Rt&&(bt=Rt,J&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){D=!1,ct=null,pt=null,bt=null,J=!1}}}function s(){let D=!1,J=null,ct=null,pt=null,bt=null,Rt=null,ie=null,ht=null,he=null;return{setTest:function(Xt){D||(Xt?rt(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Xt){J!==Xt&&!D&&(i.stencilMask(Xt),J=Xt)},setFunc:function(Xt,Ct,de){(ct!==Xt||pt!==Ct||bt!==de)&&(i.stencilFunc(Xt,Ct,de),ct=Xt,pt=Ct,bt=de)},setOp:function(Xt,Ct,de){(Rt!==Xt||ie!==Ct||ht!==de)&&(i.stencilOp(Xt,Ct,de),Rt=Xt,ie=Ct,ht=de)},setLocked:function(Xt){D=Xt},setClear:function(Xt){he!==Xt&&(i.clearStencil(Xt),he=Xt)},reset:function(){D=!1,J=null,ct=null,pt=null,bt=null,Rt=null,ie=null,ht=null,he=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,E=null,v=null,T=null,b=null,x=null,S=new Zt(0,0,0),I=0,C=!1,F=null,k=null,N=null,B=null,X=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(K)[1]),z=$>=1):K.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),z=$>=2);let st=null,yt={},At=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Z=new Re().fromArray(At),wt=new Re().fromArray(le);function Dt(D,J,ct,pt){let bt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(D,Rt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<ct;ie++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(J+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return Rt}let Jt={};Jt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Jt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Jt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Jt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(ko),ft(!1),Nt(vf),rt(i.CULL_FACE),ut(jr);function rt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ee(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ne(D,J){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[D]===J?!1:(i.bindFramebuffer(D,J),d[D]=J,!0)}function O(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function Y(D,J){let ct=g,pt=!1;if(D){ct=f.get(J),ct===void 0&&(ct=[],f.set(J,ct));let bt=D.textures;if(ct.length!==bt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,ie=bt.length;Rt<ie;Rt++)ct[Rt]=i.COLOR_ATTACHMENT0+Rt;ct.length=bt.length,pt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ct)}function et(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let nt={[Qr]:i.FUNC_ADD,[v0]:i.FUNC_SUBTRACT,[M0]:i.FUNC_REVERSE_SUBTRACT};nt[b0]=i.MIN,nt[S0]=i.MAX;let dt={[w0]:i.ZERO,[T0]:i.ONE,[A0]:i.SRC_COLOR,[wf]:i.SRC_ALPHA,[L0]:i.SRC_ALPHA_SATURATE,[I0]:i.DST_COLOR,[R0]:i.DST_ALPHA,[E0]:i.ONE_MINUS_SRC_COLOR,[Tf]:i.ONE_MINUS_SRC_ALPHA,[P0]:i.ONE_MINUS_DST_COLOR,[C0]:i.ONE_MINUS_DST_ALPHA,[D0]:i.CONSTANT_COLOR,[N0]:i.ONE_MINUS_CONSTANT_COLOR,[U0]:i.CONSTANT_ALPHA,[F0]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(D,J,ct,pt,bt,Rt,ie,ht,he,Xt){if(D===jr){p===!0&&(ee(i.BLEND),p=!1);return}if(p===!1&&(rt(i.BLEND),p=!0),D!==y0){if(D!==m||Xt!==C){if((y!==Qr||T!==Qr)&&(i.blendEquation(i.FUNC_ADD),y=Qr,T=Qr),Xt)switch(D){case na:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mf:i.blendFunc(i.ONE,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",D);break}else switch(D){case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bf:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sf:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",D);break}E=null,v=null,b=null,x=null,S.set(0,0,0),I=0,m=D,C=Xt}return}bt=bt||J,Rt=Rt||ct,ie=ie||pt,(J!==y||bt!==T)&&(i.blendEquationSeparate(nt[J],nt[bt]),y=J,T=bt),(ct!==E||pt!==v||Rt!==b||ie!==x)&&(i.blendFuncSeparate(dt[ct],dt[pt],dt[Rt],dt[ie]),E=ct,v=pt,b=Rt,x=ie),(ht.equals(S)===!1||he!==I)&&(i.blendColor(ht.r,ht.g,ht.b,he),S.copy(ht),I=he),m=D,C=!1}function Et(D,J){D.side===Jn?ee(i.CULL_FACE):rt(i.CULL_FACE);let ct=D.side===Gn;J&&(ct=!ct),ft(ct),D.blending===na&&D.transparent===!1?ut(jr):ut(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let pt=D.stencilWrite;a.setTest(pt),pt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(D){F!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),F=D)}function Nt(D){D!==g0?(rt(i.CULL_FACE),D!==k&&(D===vf?i.cullFace(i.BACK):D===x0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),k=D}function kt(D){D!==N&&(z&&i.lineWidth(D),N=D)}function ot(D,J,ct){D?(rt(i.POLYGON_OFFSET_FILL),(B!==J||X!==ct)&&(B=J,X=ct,o.getReversed()&&(J=-J,ct=-ct),i.polygonOffset(J,ct))):ee(i.POLYGON_OFFSET_FILL)}function Tt(D){D?rt(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Ut(D){D===void 0&&(D=i.TEXTURE0+Q-1),st!==D&&(i.activeTexture(D),st=D)}function P(D,J,ct){ct===void 0&&(st===null?ct=i.TEXTURE0+Q-1:ct=st);let pt=yt[ct];pt===void 0&&(pt={type:void 0,texture:void 0},yt[ct]=pt),(pt.type!==D||pt.texture!==J)&&(st!==ct&&(i.activeTexture(ct),st=ct),i.bindTexture(D,J||Jt[D]),pt.type=D,pt.texture=J)}function ae(){let D=yt[st];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Vt(){try{i.compressedTexImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function at(){try{i.texSubImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function me(){try{i.texSubImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){se("WebGLState:",D)}}function M(){try{i.texStorage3D(...arguments)}catch(D){se("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function lt(){try{i.texImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function it(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function mt(D,J){u[D]!==J&&(i.pixelStorei(D,J),u[D]=J)}function xt(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function j(D){wt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),wt.copy(D))}function tt(D,J){let ct=c.get(J);ct===void 0&&(ct=new WeakMap,c.set(J,ct));let pt=ct.get(D);pt===void 0&&(pt=i.getUniformBlockIndex(J,D.name),i.uniformBlockBinding(J,pt,pt),ct.set(D,pt))}function gt(D,J,ct){let bt=c.get(J).get(D);l[bt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,ct),l[bt]=ct)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},st=null,yt={},d={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,E=null,v=null,T=null,b=null,x=null,S=new Zt(0,0,0),I=0,C=!1,F=null,k=null,N=null,B=null,X=null,Z.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:ee,bindFramebuffer:ne,getBoundFramebuffer:O,drawBuffers:Y,useProgram:et,setBlending:ut,setMaterial:Et,setFlipSided:ft,setCullFace:Nt,setLineWidth:kt,setPolygonOffset:ot,setScissorTest:Tt,activeTexture:Ut,bindTexture:P,unbindTexture:ae,compressedTexImage2D:Vt,compressedTexImage3D:Qt,texImage2D:G,texImage3D:lt,pixelStorei:mt,getParameter:it,updateUBOMapping:tt,uniformBlockBinding:gt,texStorage2D:R,texStorage3D:M,texSubImage2D:at,texSubImage3D:me,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Lt,scissor:xt,viewport:j,reset:Ot}}function uT(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return p?new OffscreenCanvas(R,M):Go("canvas")}function y(R,M,G){let lt=1,it=Lt(R);if((it.width>G||it.height>G)&&(lt=G/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let mt=Math.floor(lt*it.width),xt=Math.floor(lt*it.height);d===void 0&&(d=m(mt,xt));let j=M?m(mt,xt):d;return j.width=mt,j.height=xt,j.getContext("2d").drawImage(R,0,0,mt,xt),Kt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+mt+"x"+xt+")."),j}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function E(R){return R.type===Vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,M,G,lt,it,mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;lt&&(xt=t.get("EXT_texture_norm16"),xt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&xt&&(j=xt.R16_EXT),G===i.SHORT&&xt&&(j=xt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),M===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&xt&&(j=xt.RG16_EXT),G===i.SHORT&&xt&&(j=xt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(G===i.UNSIGNED_SHORT&&xt&&(j=xt.RGB16_EXT),G===i.SHORT&&xt&&(j=xt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let tt=mt?tl:ge.getTransfer(it);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=tt===Le?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xt&&(j=xt.RGBA16_EXT),G===i.SHORT&&xt&&(j=xt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,M){let G;return R?M===null||M===li||M===to?G=i.DEPTH24_STENCIL8:M===Vn?G=i.DEPTH32F_STENCIL8:M===sa&&(G=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===li||M===to?G=i.DEPTH_COMPONENT24:M===Vn?G=i.DEPTH_COMPONENT32F:M===sa&&(G=i.DEPTH_COMPONENT16),G}function S(R,M){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ve&&R.minFilter!==Je?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function I(R){let M=new WeakRef(R);n.get(R).__ref=M,g.add(M),_.register(R,M,M)}function C(R){let M=n.get(R).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function F(R){N(R.target)}function k(R){B(R.target)}function N(R){R.removeEventListener("dispose",F),C(R),Q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",k),C(R),$(R)}function X(){for(let R of g){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):N(M))}g.clear(),u.clear()}function Q(R){let M=n.get(R);if(M.__webglInit===void 0)return;let G=R.source,lt=f.get(G);if(lt){let it=lt[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&z(R),Object.keys(lt).length===0&&f.delete(G)}n.remove(R)}function z(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let G=R.source,lt=f.get(G);delete lt[M.__cacheKey],o.memory.textures--}function $(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&N(G),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let mt=0;mt<M.__webglFramebuffer[it].length;mt++)i.deleteFramebuffer(M.__webglFramebuffer[it][mt]);else i.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)i.deleteFramebuffer(M.__webglFramebuffer[it]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let lt=R.textures;for(let it=0,mt=lt.length;it<mt;it++){let xt=n.get(lt[it]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(lt[it])}n.remove(R)}let K=0;function st(){K=0}function yt(){return K}function At(R){K=R}function le(){let R=K;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function Z(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function wt(R,M){let G=n.get(R);if(R.isVideoTexture&&me(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let lt=R.image;if(lt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(G,R,M);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function Dt(R,M){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ut(G,R,M);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function Jt(R,M){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){ut(G,R,M);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function rt(R,M){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Et(G,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}let ee={[gi]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},ne={[Ve]:i.NEAREST,[ia]:i.NEAREST_MIPMAP_NEAREST,[Cl]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[wh]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},O={[q0]:i.NEVER,[Xf]:i.ALWAYS,[Y0]:i.LESS,[Hf]:i.LEQUAL,[K0]:i.EQUAL,[Wf]:i.GEQUAL,[Z0]:i.GREATER,[J0]:i.NOTEQUAL};function Y(R,M){let G=M.magFilter,lt=M.minFilter;if(M.type===Vn&&M.format!==ji&&M.format!==os&&t.has("OES_texture_float_linear")===!1&&((G!==Ve||lt!==Ve&&lt!==ia)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ve,lt=lt!==Ve&&lt!==Je&&M.mipmaps.length>0?ia:Ve),i.texParameteri(R,i.TEXTURE_WRAP_S,ee[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ee[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ee[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ne[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ne[lt]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,O[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ve||M.minFilter!==Cl&&M.minFilter!==vi||M.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function et(R,M){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",F),I(M));let lt=M.source,it=f.get(lt);it===void 0&&(it={},f.set(lt,it));let mt=Z(M);if(mt!==R.__cacheKey){it[mt]===void 0&&(it[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[mt].usedTimes++;let xt=it[R.__cacheKey];xt!==void 0&&(it[R.__cacheKey].usedTimes--,xt.usedTimes===0&&z(M)),R.__cacheKey=mt,R.__webglTexture=it[mt].texture}return G}function nt(R,M,G){return Math.floor(Math.floor(R/G)/M)}function dt(R,M,G,lt){let mt=R.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,G,lt,M.data);else{mt.sort((Ot,D)=>Ot.start-D.start);let xt=0;for(let Ot=1;Ot<mt.length;Ot++){let D=mt[xt],J=mt[Ot],ct=D.start+D.count,pt=nt(J.start,M.width,4),bt=nt(D.start,M.width,4);J.start<=ct+1&&pt===bt&&nt(J.start+J.count-1,M.width,4)===pt?D.count=Math.max(D.count,J.start+J.count-D.start):(++xt,mt[xt]=J)}mt.length=xt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ot=0,D=mt.length;Ot<D;Ot++){let J=mt[Ot],ct=Math.floor(J.start/4),pt=Math.ceil(J.count/4),bt=ct%M.width,Rt=Math.floor(ct/M.width),ie=pt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,bt,Rt,ie,ht,G,lt,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function ut(R,M,G){let lt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(lt=i.TEXTURE_3D);let it=et(R,M),mt=M.source;e.bindTexture(lt,R.__webglTexture,i.TEXTURE0+G);let xt=n.get(mt);if(mt.version!==xt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ht=ge.getPrimaries(ge.workingColorSpace),he=M.colorSpace===zs?null:ge.getPrimaries(M.colorSpace),Xt=M.colorSpace===zs||ht===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let tt=y(M.image,!1,s.maxTextureSize);tt=Ft(M,tt);let gt=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type),D=b(M.internalFormat,gt,Ot,M.normalized,M.colorSpace,M.isVideoTexture);Y(lt,M);let J,ct=M.mipmaps,pt=M.isVideoTexture!==!0,bt=xt.__version===void 0||it===!0,Rt=mt.dataReady,ie=S(M,tt);if(M.isDepthTexture)D=x(M.format===os,M.type),bt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,D,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,D,tt.width,tt.height,0,gt,Ot,null));else if(M.isDataTexture)if(ct.length>0){pt&&bt&&e.texStorage2D(i.TEXTURE_2D,ie,D,ct[0].width,ct[0].height);for(let ht=0,he=ct.length;ht<he;ht++)J=ct[ht],pt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,J.width,J.height,gt,Ot,J.data):e.texImage2D(i.TEXTURE_2D,ht,D,J.width,J.height,0,gt,Ot,J.data);M.generateMipmaps=!1}else pt?(bt&&e.texStorage2D(i.TEXTURE_2D,ie,D,tt.width,tt.height),Rt&&dt(M,tt,gt,Ot)):e.texImage2D(i.TEXTURE_2D,0,D,tt.width,tt.height,0,gt,Ot,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,D,ct[0].width,ct[0].height,tt.depth);for(let ht=0,he=ct.length;ht<he;ht++)if(J=ct[ht],M.format!==Mi)if(gt!==null)if(pt){if(Rt)if(M.layerUpdates.size>0){let Xt=ep(J.width,J.height,M.format,M.type);for(let Ct of M.layerUpdates){let de=J.data.subarray(Ct*Xt/J.data.BYTES_PER_ELEMENT,(Ct+1)*Xt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Ct,J.width,J.height,1,gt,de)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,tt.depth,gt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,D,J.width,J.height,tt.depth,0,J.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,tt.depth,gt,Ot,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,D,J.width,J.height,tt.depth,0,gt,Ot,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pt&&bt&&e.texStorage2D(i.TEXTURE_2D,ie,D,ct[0].width,ct[0].height);for(let ht=0,he=ct.length;ht<he;ht++)J=ct[ht],M.format!==Mi?gt!==null?pt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,D,J.width,J.height,0,J.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,J.width,J.height,gt,Ot,J.data):e.texImage2D(i.TEXTURE_2D,ht,D,J.width,J.height,0,gt,Ot,J.data)}else if(M.isDataArrayTexture)if(pt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,D,tt.width,tt.height,tt.depth),Rt)if(M.layerUpdates.size>0){let ht=ep(tt.width,tt.height,M.format,M.type);for(let he of M.layerUpdates){let Xt=tt.data.subarray(he*ht/tt.data.BYTES_PER_ELEMENT,(he+1)*ht/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,tt.width,tt.height,1,gt,Ot,Xt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,gt,Ot,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,tt.width,tt.height,tt.depth,0,gt,Ot,tt.data);else if(M.isData3DTexture)pt?(bt&&e.texStorage3D(i.TEXTURE_3D,ie,D,tt.width,tt.height,tt.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,gt,Ot,tt.data)):e.texImage3D(i.TEXTURE_3D,0,D,tt.width,tt.height,tt.depth,0,gt,Ot,tt.data);else if(M.isFramebufferTexture){if(bt)if(pt)e.texStorage2D(i.TEXTURE_2D,ie,D,tt.width,tt.height);else{let ht=tt.width,he=tt.height;for(let Xt=0;Xt<ie;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,D,ht,he,0,gt,Ot,null),ht>>=1,he>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ht){ht.appendChild(tt),u.add(M),ht.onpaint=de=>{let cn=de.changedElements;for(let Ci of u)cn.includes(Ci.image)&&(Ci.needsUpdate=!0)},ht.requestPaint();return}let he;try{he=ht.getElementImageDefaultSize(tt)}catch(de){if(de.name!=="InvalidStateError")throw de;ht.requestPaint();return}let Xt=Math.ceil(he.width),Ct=Math.ceil(he.height);if(Xt===0||Ct===0)return;(bt||R.__width!==Xt||R.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Xt,R.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Xt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(pt&&bt){let ht=Lt(ct[0]);e.texStorage2D(i.TEXTURE_2D,ie,D,ht.width,ht.height)}for(let ht=0,he=ct.length;ht<he;ht++)J=ct[ht],pt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,gt,Ot,J):e.texImage2D(i.TEXTURE_2D,ht,D,gt,Ot,J);M.generateMipmaps=!1}else if(pt){if(bt){let ht=Lt(tt);e.texStorage2D(i.TEXTURE_2D,ie,D,ht.width,ht.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Ot,tt)}else e.texImage2D(i.TEXTURE_2D,0,D,gt,Ot,tt);E(M)&&M.mipmapsAutoUpdate===!0&&v(lt),xt.__version=mt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Et(R,M,G){if(M.image.length!==6)return;let lt=et(R,M),it=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let mt=n.get(it);if(it.version!==mt.__version||lt===!0){e.activeTexture(i.TEXTURE0+G);let xt=ge.getPrimaries(ge.workingColorSpace),j=M.colorSpace===zs?null:ge.getPrimaries(M.colorSpace),tt=M.colorSpace===zs||xt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let gt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ot=M.image[0]&&M.image[0].isDataTexture,D=[];for(let Ct=0;Ct<6;Ct++)!gt&&!Ot?D[Ct]=y(M.image[Ct],!0,s.maxCubemapSize):D[Ct]=Ot?M.image[Ct].image:M.image[Ct],D[Ct]=Ft(M,D[Ct]);let J=D[0],ct=r.convert(M.format,M.colorSpace),pt=r.convert(M.type),bt=b(M.internalFormat,ct,pt,M.normalized,M.colorSpace),Rt=M.isVideoTexture!==!0,ie=mt.__version===void 0||lt===!0,ht=it.dataReady,he=S(M,J);Y(i.TEXTURE_CUBE_MAP,M);let Xt;if(M.isDepthTexture){if(bt=x(M.format===os,M.type),ie)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,J.width,J.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,J.width,J.height,0,ct,pt,null)}else if(gt){Rt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,bt,J.width,J.height);for(let Ct=0;Ct<6;Ct++){Xt=D[Ct].mipmaps;for(let de=0;de<Xt.length;de++){let cn=Xt[de];M.format!==Mi?ct!==null?Rt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de,0,0,cn.width,cn.height,ct,cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de,bt,cn.width,cn.height,0,cn.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de,0,0,cn.width,cn.height,ct,pt,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de,bt,cn.width,cn.height,0,ct,pt,cn.data)}}}else{if(Xt=M.mipmaps,Rt&&ie){Xt.length>0&&he++;let Ct=Lt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,bt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ot){Rt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,D[Ct].width,D[Ct].height,ct,pt,D[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,D[Ct].width,D[Ct].height,0,ct,pt,D[Ct].data);for(let de=0;de<Xt.length;de++){let Ci=Xt[de].image[Ct].image;Rt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de+1,0,0,Ci.width,Ci.height,ct,pt,Ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de+1,bt,Ci.width,Ci.height,0,ct,pt,Ci.data)}}else{Rt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ct,pt,D[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,ct,pt,D[Ct]);for(let de=0;de<Xt.length;de++){let cn=Xt[de];Rt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de+1,0,0,ct,pt,cn.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de+1,bt,ct,pt,cn.image[Ct])}}}E(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),mt.__version=it.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ft(R,M,G,lt,it,mt){let xt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),tt=b(G.internalFormat,xt,j,G.normalized,G.colorSpace),gt=n.get(M),Ot=n.get(G);if(Ot.__renderTarget=M,!gt.__hasExternalTextures){let D=Math.max(1,M.width>>mt),J=Math.max(1,M.height>>mt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,mt,tt,D,J,M.depth,0,xt,j,null):e.texImage2D(it,mt,tt,D,J,0,xt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),at(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,it,Ot.__webglTexture,0,Qt(M)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,it,Ot.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(R,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let lt=M.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,mt=x(M.stencilBuffer,it),xt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(M),mt,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(M),mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,mt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,R)}else{let lt=M.textures;for(let it=0;it<lt.length;it++){let mt=lt[it],xt=r.convert(mt.format,mt.colorSpace),j=r.convert(mt.type),tt=b(mt.internalFormat,xt,j,mt.normalized,mt.colorSpace);at(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(M),tt,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(M),tt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,tt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(R,M,G){let lt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(M.depthTexture);it.__renderTarget=M;let mt=lt?M.depthTexture.image[0]:M.depthTexture.image;(!it.__webglTexture||mt.width!==M.width||mt.height!==M.height)&&(mt.width=M.width,mt.height=M.height,M.depthTexture.needsUpdate=!0),lt?rt(M.depthTexture,0):wt(M.depthTexture,0);let xt=it.__webglTexture,j=Qt(M),tt=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,gt=M.depthTexture.format===os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ji)at(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,tt,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,tt,xt,0);else if(M.depthTexture.format===os)at(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,tt,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,tt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(R){let M=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),lt){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=lt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let lt=0;lt<6;lt++)kt(M.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?kt(M.__webglFramebuffer[0],R,0):kt(M.__webglFramebuffer,R,0);else if(G){M.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[lt]),M.__webglDepthbuffer[lt]===void 0)M.__webglDepthbuffer[lt]=i.createRenderbuffer(),Nt(M.__webglDepthbuffer[lt],R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=M.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Nt(M.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(R,M,G){let lt=n.get(R);M!==void 0&&ft(lt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ot(R)}function Ut(R){let M=R.texture,G=n.get(R),lt=n.get(M);R.addEventListener("dispose",k),I(R);let it=R.textures,mt=R.isWebGLCubeRenderTarget===!0,xt=it.length>1;if(xt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=M.version,o.memory.textures++),mt){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let tt=0;tt<M.mipmaps.length;tt++)G.__webglFramebuffer[j][tt]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xt)for(let j=0,tt=it.length;j<tt;j++){let gt=n.get(it[j]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&at(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let tt=it[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let gt=r.convert(tt.format,tt.colorSpace),Ot=r.convert(tt.type),D=b(tt.internalFormat,gt,Ot,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),J=Qt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Y(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)ft(G.__webglFramebuffer[j][tt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else ft(G.__webglFramebuffer[j],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let j=0,tt=it.length;j<tt;j++){let gt=it[j],Ot=n.get(gt),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Ot.__webglTexture),Y(D,gt),ft(G.__webglFramebuffer,R,gt,i.COLOR_ATTACHMENT0+j,D,0),E(gt)&&v(D)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,lt.__webglTexture),Y(j,M),M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)ft(G.__webglFramebuffer[tt],R,M,i.COLOR_ATTACHMENT0,j,tt);else ft(G.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,j,0);E(M)?v(j):M.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ot(R)}function P(R){let M=R.textures;for(let G=0,lt=M.length;G<lt;G++){let it=M[G];if(E(it)&&it.mipmapsAutoUpdate===!0){let mt=T(R),xt=n.get(it).__webglTexture;e.bindTexture(mt,xt),v(mt),e.unbindTexture()}}}let ae=[];function Vt(R){if(R.samples>0){if(at(R)===!1){let M=R.textures,G=R.width,lt=R.height,it=i.COLOR_BUFFER_BIT,mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(R),j=M.length>1;if(j)for(let gt=0;gt<M.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<M.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Ot=n.get(M[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,G,lt,0,0,G,lt,it,i.NEAREST),l===!0&&(ae.length=0,ae.push(i.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ae.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let gt=0;gt<M.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Ot=n.get(M[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Qt(R){return Math.min(s.maxSamples,R.samples)}function at(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function me(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ft(R,M){let G=R.colorSpace,lt=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==kn&&G!==zs&&(ge.getTransfer(G)===Le?(lt!==Mi||it!==$n)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",G)),M}function Lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=st,this.getTextureUnits=yt,this.setTextureUnits=At,this.setTexture2D=wt,this.setTexture2DArray=Dt,this.setTexture3D=Jt,this.setTextureCube=rt,this.rebindTextures=Tt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=at,this.dispose=X}function dT(i,t){function e(n,s=zs){let r,o=ge.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===Ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uf)return i.BYTE;if(n===Ff)return i.SHORT;if(n===sa)return i.UNSIGNED_SHORT;if(n===Th)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===Bf)return i.ALPHA;if(n===zf)return i.RGB;if(n===Mi)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Rh)return i.RED;if(n===Ch)return i.RED_INTEGER;if(n===dr)return i.RG;if(n===Ih)return i.RG_INTEGER;if(n===Ph)return i.RGBA_INTEGER;if(n===Il||n===Pl||n===Ll||n===Dl)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Il)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lh||n===Dh||n===Nh||n===Uh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fh||n===Oh||n===kh||n===Bh||n===zh||n===Nl||n===Gh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fh||n===Oh)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bh)return r.COMPRESSED_R11_EAC;if(n===zh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nl)return r.COMPRESSED_RG11_EAC;if(n===Gh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vh||n===Hh||n===Wh||n===Xh||n===qh||n===Yh||n===Kh||n===Zh||n===Jh||n===$h||n===jh||n===Qh||n===tu||n===eu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$h)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qh)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nu||n===iu||n===su)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nu)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===iu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ru||n===ou||n===Ul||n===au)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ru)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,up=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ml(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:fT,fragmentShader:pT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new xl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dp=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new up,m={},y=e.getContextAttributes(),E=null,v=null,T=[],b=[],x=new $t,S=null,I=null,C=new dn;C.viewport=new Re;let F=new dn;F.viewport=new Re;let k=[C,F],N=new Mh,B=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let wt=T[Z];return wt===void 0&&(wt=new Wo,T[Z]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(Z){let wt=T[Z];return wt===void 0&&(wt=new Wo,T[Z]=wt),wt.getGripSpace()},this.getHand=function(Z){let wt=T[Z];return wt===void 0&&(wt=new Wo,T[Z]=wt),wt.getHandSpace()};function Q(Z){let wt=b.indexOf(Z.inputSource);if(wt===-1)return;let Dt=T[wt];Dt!==void 0&&(Dt.update(Z.inputSource,Z.frame,c||o),Dt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<T.length;Z++){let wt=b[Z];wt!==null&&(b[Z]=null,T[Z].disconnect(wt))}B=null,X=null,p.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,v=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Jt=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=y.stencil?os:ji,Jt=y.stencil?to:li);let ee={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ee),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Sn(d.textureWidth,d.textureHeight,{format:Mi,type:$n,depthTexture:new Bi(d.textureWidth,d.textureHeight,Jt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Sn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Z){for(let wt=0;wt<Z.removed.length;wt++){let Dt=Z.removed[wt],Jt=b.indexOf(Dt);Jt>=0&&(b[Jt]=null,T[Jt].disconnect(Dt))}for(let wt=0;wt<Z.added.length;wt++){let Dt=Z.added[wt],Jt=b.indexOf(Dt);if(Jt===-1){for(let ee=0;ee<T.length;ee++)if(ee>=b.length){b.push(Dt),Jt=ee;break}else if(b[ee]===null){b[ee]=Dt,Jt=ee;break}if(Jt===-1)break}let rt=T[Jt];rt&&rt.connect(Dt)}}function K(Z,wt){wt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(wt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let wt=Z.near,Dt=Z.far;p.texture!==null&&(p.depthNear>0&&(wt=p.depthNear),p.depthFar>0&&(Dt=p.depthFar)),N.near=F.near=C.near=wt,N.far=F.far=C.far=Dt,(B!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,X=N.far),N.layers.mask=Z.layers.mask|6,C.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let Jt=Z.parent,rt=N.cameras;K(N,Jt);for(let ee=0;ee<rt.length;ee++)K(rt[ee],Jt);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),st(Z,N,Jt)};function st(Z,wt,Dt){Dt===null?Z.matrix.copy(wt.matrixWorld):(Z.matrix.copy(Dt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(wt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(wt.projectionMatrix),Z.projectionMatrixInverse.copy(wt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Zr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Z){return m[Z]};let yt=null;function At(Z,wt){if(h=wt.getViewerPose(c||o),g=wt,h!==null){let Dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Jt=!1;Dt.length!==N.cameras.length&&(N.cameras.length=0,Jt=!0);for(let O=0;O<Dt.length;O++){let Y=Dt[O],et=null;if(f!==null)et=f.getViewport(Y);else{let dt=u.getViewSubImage(d,Y);et=dt.viewport,O===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let nt=k[O];nt===void 0&&(nt=new dn,nt.layers.enable(O),nt.viewport=new Re,k[O]=nt),nt.matrix.fromArray(Y.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Y.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(et.x,et.y,et.width,et.height),O===0&&(N.matrix.copy(nt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Jt===!0&&N.cameras.push(nt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let O=u.getDepthInformation(Dt[0]);O&&O.isValid&&O.texture&&p.init(O,s.renderState)}if(rt&&rt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let O=0;O<Dt.length;O++){let Y=Dt[O].camera;if(Y){let et=m[Y];et||(et=new ml,m[Y]=et);let nt=u.getCameraImage(Y);et.sourceTexture=nt}}}}for(let Dt=0;Dt<T.length;Dt++){let Jt=b[Dt],rt=T[Dt];Jt!==null&&rt!==void 0&&rt.update(Jt,wt,c||o)}yt&&yt(Z,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),g=null}let le=new Cx;le.setAnimationLoop(At),this.setAnimationLoop=function(Z){yt=Z},this.dispose=function(){}}},mT=new Gt,Bx=new oe;Bx.set(-1,0,0,0,1,0,0,0,1);function gT(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,jf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),E=y.envMap,v=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(mT.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Bx),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xT(i,t,e,n){let s={},r={};function o(y,E){let v=E.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,E){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let T=E.program;n.updateUBOMapping(y,T);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let E=i.createBuffer(),v=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,x=v.length;b<x;b++){let S=v[b];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)h(S[I],b,I,T);else h(S,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,v,T){if(d(y,E,v,T)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let C=x[I],F=_(C,!0);u(C,y.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,E,v){typeof y=="number"||typeof y=="boolean"?E[v]=y:y.isMatrix3?(E[v]=y.elements[0],E[v+1]=y.elements[1],E[v+2]=y.elements[2],E[v+3]=0,E[v+4]=y.elements[3],E[v+5]=y.elements[4],E[v+6]=y.elements[5],E[v+7]=0,E[v+8]=y.elements[6],E[v+9]=y.elements[7],E[v+10]=y.elements[8],E[v+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-v),v):y.toArray(E,v)}function d(y,E,v,T){let b=y.value,x=E+"_"+v;if(Array.isArray(b)){T[x]===void 0&&(T[x]=[]);let S=T[x],I=!1;for(let C=0;C<b.length;C++)f(b[C],S,C)===!0&&(I=!0);return I}return f(b,T,x)}function f(y,E,v){if(E[v]===void 0)return typeof y=="number"||typeof y=="boolean"?E[v]=y:ArrayBuffer.isView(y)?E[v]=y.slice():E[v]=y.clone(),!0;{let T=E[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let E=y.uniforms,v=0,T=16;for(let x=0,S=E.length;x<S;x++){let I=Array.isArray(E[x])?E[x]:[E[x]];for(let C=0,F=I.length;C<F;C++){let k=I[C],N=Array.isArray(k.value)?k.value:[k.value],B=Array.isArray(E[x])||Array.isArray(k.value),X=v;for(let z=0,$=N.length;z<$;z++){let K=N[z],st=_(K,B),yt=v%T,At=yt%st.boundary,le=yt+At;v+=At,le!==0&&T-le<st.storage&&(v+=T-le),z===0&&(X=v),v+=st.storage}let Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((v-X)/Float32Array.BYTES_PER_ELEMENT),k.__offset=X}}let b=v%T;return b>0&&(v+=T-b),y.__size=v,y.__cache={},this}function _(y,E){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let E=y.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var _T=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function yT(){return ls===null&&(ls=new Qi(_T,16,16,dr,jn),ls.name="DFG_LUT",ls.minFilter=Je,ls.magFilter=Je,ls.wrapS=fi,ls.wrapT=fi,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var xu=class{constructor(t={}){let{canvas:e=j0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$n}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,p=new Set([Ph,Ih,Ch]),m=new Set([$n,li,sa,to,Ah,Eh]),y=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,x=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,k=null,N=null,B=null,X=null;this._outputColorSpace=Ke;let Q=0,z=0,$=null,K=-1,st=null,yt=new Re,At=new Re,le=null,Z=new Zt(0),wt=0,Dt=e.width,Jt=e.height,rt=1,ee=null,ne=null,O=new Re(0,0,Dt,Jt),Y=new Re(0,0,Dt,Jt),et=!1,nt=new ts,dt=new ch,ut=!1,Et=!1,ft=new Gt,Nt=new L,kt=new Re,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Ut(){return $===null?rt:1}let P=n;function ae(w,U){return e.getContext(w,U)}let Vt,Qt,at,me,Ft,Lt,R,M,G,lt,it,mt,xt,j,tt,gt,Ot,D,J,ct,pt,bt,Rt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),P===null){let U="webgl2";if(P=ae(U,w),P===null)throw ae(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(w){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),se("WebGLRenderer: "+w.message),w}function ie(){Vt=new I1(P),Vt.init(),pt=new dT(P,Vt),Qt=new y1(P,Vt,t,pt),at=new hT(P,Vt),Qt.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),N=P.createFramebuffer(),B=P.createFramebuffer(),X=P.createFramebuffer(),me=new D1(P),Ft=new Jw,Lt=new uT(P,Vt,at,Ft,Qt,pt,me),R=new C1(C),M=new LM(P),bt=new x1(P,M),G=new P1(P,M,me,bt),lt=new U1(P,G,M,bt,me),D=new N1(P,Qt,Lt),tt=new v1(Ft),it=new Zw(C,R,Vt,Qt,bt,tt),mt=new gT(C,Ft),xt=new jw,j=new sT(Vt),Ot=new g1(C,R,at,lt,g,l),gt=new cT(C,lt,Qt),Rt=new xT(P,me,Qt,at),J=new _1(P,Vt,me),ct=new L1(P,Vt,me),me.programs=it.programs,C.capabilities=Qt,C.extensions=Vt,C.properties=Ft,C.renderLists=xt,C.shadowMap=gt,C.state=at,C.info=me}_!==$n&&(I=new O1(_,e.width,e.height,a,s,r));let ht=new dp(C,P);this.xr=ht,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(w){w===void 0||w===rt||(rt=w,this.setSize(Dt,Jt,!1))},this.getSize=function(w){return w.set(Dt,Jt)},this.setSize=function(w,U,q=!0){if(ht.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=w,Jt=U,e.width=Math.floor(w*rt),e.height=Math.floor(U*rt),q===!0&&(e.style.width=w+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Dt*rt,Jt*rt).floor()},this.setDrawingBufferSize=function(w,U,q){Dt=w,Jt=U,rt=q,e.width=Math.floor(w*q),e.height=Math.floor(U*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(_===$n){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(yt)},this.getViewport=function(w){return w.copy(O)},this.setViewport=function(w,U,q,V){w.isVector4?O.set(w.x,w.y,w.z,w.w):O.set(w,U,q,V),at.viewport(yt.copy(O).multiplyScalar(Ut()).round())},this.getScissor=function(w){return w.copy(Y)},this.setScissor=function(w,U,q,V){w.isVector4?Y.set(w.x,w.y,w.z,w.w):Y.set(w,U,q,V),at.scissor(At.copy(Y).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(w){at.setScissorTest(et=w)},this.setOpaqueSort=function(w){ee=w},this.setTransparentSort=function(w){ne=w},this.getClearColor=function(w){return w.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,q=!0){let V=0;if(w){let H=!1;if($!==null){let vt=$.texture.format;H=p.has(vt)}if(H){let vt=$.texture.type,Bt=m.has(vt),Mt=Ot.getClearColor(),Pt=Ot.getClearAlpha(),jt=Mt.r,re=Mt.g,Me=Mt.b;Bt?(y[0]=jt,y[1]=re,y[2]=Me,y[3]=Pt,P.clearBufferuiv(P.COLOR,0,y)):(E[0]=jt,E[1]=re,E[2]=Me,E[3]=Pt,P.clearBufferiv(P.COLOR,0,E))}else V|=P.COLOR_BUFFER_BIT}U&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),I!==null&&I.dispose(),Ot.dispose(),xt.dispose(),j.dispose(),Lt.dispose(),Ft.dispose(),R.dispose(),lt.dispose(),G.dispose(),bt.dispose(),Rt.dispose(),it.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ug),ht.removeEventListener("sessionend",dg),Nr.stop()};function he(w){w.preventDefault(),el("WebGLRenderer: Context Lost."),F=!0}function Xt(){el("WebGLRenderer: Context Restored."),F=!1;let w=me.autoReset,U=gt.enabled,q=gt.autoUpdate,V=gt.needsUpdate,H=gt.type;ie(),me.autoReset=w,gt.enabled=U,gt.autoUpdate=q,gt.needsUpdate=V,gt.type=H}function Ct(w){se("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function de(w){let U=w.target;U.removeEventListener("dispose",de),cn(U)}function cn(w){Ci(w),Ft.remove(w)}function Ci(w){let U=Ft.get(w).programs;U!==void 0&&(U.forEach(function(q){it.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&it.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,q,V,H,vt){U===null&&(U=ot);let Bt=H.isMesh&&H.matrixWorld.determinantAffine()<0,Mt=Ry(w,U,q,V,H);at.setMaterial(V,Bt);let Pt=q.index,jt=1;if(V.wireframe===!0){if(Pt=G.getWireframeAttribute(q),Pt===void 0)return;jt=2}let re=q.drawRange,Me=q.attributes.position,Ht=re.start*jt,ye=(re.start+re.count)*jt;vt!==null&&(Ht=Math.max(Ht,vt.start*jt),ye=Math.min(ye,(vt.start+vt.count)*jt)),Pt!==null?(Ht=Math.max(Ht,0),ye=Math.min(ye,Pt.count)):Me!=null&&(Ht=Math.max(Ht,0),ye=Math.min(ye,Me.count));let Qe=ye-Ht;if(Qe<0||Qe===1/0)return;bt.setup(H,V,Mt,q,Pt);let Ge,ke=J;if(Pt!==null&&(Ge=M.get(Pt),ke=ct,ke.setIndex(Ge)),H.isMesh)V.wireframe===!0?(at.setLineWidth(V.wireframeLinewidth*Ut()),ke.setMode(P.LINES)):ke.setMode(P.TRIANGLES);else if(H.isLine){let An=V.linewidth;An===void 0&&(An=1),at.setLineWidth(An*Ut()),H.isLineSegments?ke.setMode(P.LINES):H.isLineLoop?ke.setMode(P.LINE_LOOP):ke.setMode(P.LINE_STRIP)}else H.isPoints?ke.setMode(P.POINTS):H.isSprite&&ke.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))ke.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let An=H._multiDrawStarts,zt=H._multiDrawCounts,Un=H._multiDrawCount,Ie=Pt?M.get(Pt).bytesPerElement:1,Ur=Ft.get(V).currentProgram.getUniforms();for(let En=0;En<Un;En++)Ur.setValue(P,"_gl_DrawID",En),ke.render(An[En]/Ie,zt[En])}else if(H.isInstancedMesh)ke.renderInstances(Ht,Qe,H.count);else if(q.isInstancedBufferGeometry){let An=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,zt=Math.min(q.instanceCount,An);ke.renderInstances(Ht,Qe,zt)}else ke.render(Ht,Qe)};function hg(w,U,q,V){k!==null&&w.isNodeMaterial&&k.setObject(V,w),ut===!0&&tt.setState(w,q,!1),w.transparent===!0&&w.side===Jn&&w.forceSinglePass===!1?(w.side=Gn,w.needsUpdate=!0,Da(w,U,V),w.side=ss,w.needsUpdate=!0,Da(w,U,V),w.side=Jn):Da(w,U,V)}this.compile=function(w,U,q=null){q===null&&(q=w),k!==null&&k.renderStart(w,U,q),b=j.get(q),b.init(U),S.push(b),q.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),w!==q&&w.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Et=this.localClippingEnabled,ut=tt.init(this.clippingPlanes,Et),ut===!0&&tt.setGlobalState(this.clippingPlanes,U),k!==null&&gt.render(b.state.shadowsArray,q,U);let V=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let vt=H.material;if(vt)if(Array.isArray(vt))for(let Bt=0;Bt<vt.length;Bt++){let Mt=vt[Bt];hg(Mt,q,U,H),V.add(Mt)}else hg(vt,q,U,H),V.add(vt)}),b=S.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(w,U,q=null){let V=this.compile(w,U,q);return new Promise(H=>{function vt(){if(V.forEach(function(Bt){let Pt=Ft.get(Bt).currentProgram;(Pt===void 0||Pt.isReady())&&V.delete(Bt)}),V.size===0){H(w);return}setTimeout(vt,10)}Vt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Sd=null;function Ay(w){Sd&&Sd(w)}function ug(){Nr.stop()}function dg(){Nr.start()}let Nr=new Cx;Nr.setAnimationLoop(Ay),typeof self<"u"&&Nr.setContext(self),this.setAnimationLoop=function(w){Sd=w,ht.setAnimationLoop(w),w===null?Nr.stop():Nr.start()},ht.addEventListener("sessionstart",ug),ht.addEventListener("sessionend",dg),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(w,U);let q=ht.enabled===!0&&ht.isPresenting===!0,V=I!==null&&($===null||q)&&I.begin(C,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(U),U=ht.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,U,$),b=j.get(w,S.length),b.init(U),b.state.textureUnits=Lt.getTextureUnits(),S.push(b),ft.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?dt.setFromArrayCamera(U):nt.setFromProjectionMatrix(ft,pi,U.reversedDepth),Et=this.localClippingEnabled,ut=tt.init(this.clippingPlanes,Et),T=xt.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Bt=C.xr.getDepthSensingMesh();Bt!==null&&wd(Bt,U,-1/0,C.sortObjects)}wd(w,U,0,C.sortObjects),T.finish(),k!==null&&k.updateLights(b.state.lightsArray),C.sortObjects===!0&&T.sort(ee,ne),Tt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Tt&&Ot.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ut===!0&&tt.beginShadows();let H=b.state.shadowsArray;if(gt.render(H,w,U),ut===!0&&tt.endShadows(),(V&&I.hasRenderPass())===!1){let Bt=T.opaque,Mt=T.transmissive;if(b.setupLights(),U.isArrayCamera){let Pt=U.cameras;if(Mt.length>0)for(let jt=0,re=Pt.length;jt<re;jt++){let Me=Pt[jt];pg(Bt,Mt,w,Me)}Tt&&Ot.render(w);for(let jt=0,re=Pt.length;jt<re;jt++){let Me=Pt[jt];fg(T,w,Me,Me.viewport)}}else Mt.length>0&&pg(Bt,Mt,w,U),Tt&&Ot.render(w),fg(T,w,U)}$!==null&&z===0&&(Lt.updateMultisampleRenderTarget($),Lt.updateRenderTargetMipmap($)),V&&I.end(C),w.isScene===!0&&w.onAfterRender(C,w,U),bt.resetDefaultState(),K=-1,st=null,S.pop(),S.length>0?(b=S[S.length-1],Lt.setTextureUnits(b.state.textureUnits),ut===!0&&tt.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,k!==null&&k.renderEnd()};function wd(w,U,q,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Bt=U.isArrayCamera?dt:nt;if(!w.frustumCulled||w.intersectsFrustum(Bt)){V&&kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ft);let Mt=lt.update(w),Pt=w.material;Pt.visible&&T.push(w,Mt,Pt,q,kt.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Bt=U.isArrayCamera?dt:nt;if(!w.frustumCulled||w.intersectsFrustum(Bt)){let Mt=lt.update(w),Pt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),kt.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),kt.copy(Mt.boundingSphere.center)),kt.applyMatrix4(w.matrixWorld).applyMatrix4(ft)),Array.isArray(Pt)){let jt=Mt.groups;for(let re=0,Me=jt.length;re<Me;re++){let Ht=jt[re],ye=Pt[Ht.materialIndex];ye&&ye.visible&&T.push(w,Mt,ye,q,kt.z,Ht,U)}}else Pt.visible&&T.push(w,Mt,Pt,q,kt.z,null,U)}}}let vt=w.children;for(let Bt=0,Mt=vt.length;Bt<Mt;Bt++)wd(vt[Bt],U,q,V)}function fg(w,U,q,V){let{opaque:H,transmissive:vt,transparent:Bt}=w;b.setupLightsView(q),ut===!0&&tt.setGlobalState(C.clippingPlanes,q),V&&at.viewport(yt.copy(V)),H.length>0&&gc(H,U,q),vt.length>0&&gc(vt,U,q),Bt.length>0&&gc(Bt,U,q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function pg(w,U,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Ht=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Sn(1,1,{generateMipmaps:!0,type:Ht?jn:$n,minFilter:vi,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let vt=b.state.transmissionRenderTarget[V.id],Bt=V.viewport||yt;vt.setSize(Bt.z*C.transmissionResolutionScale,Bt.w*C.transmissionResolutionScale);let Mt=C.getRenderTarget(),Pt=C.getActiveCubeFace(),jt=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(Z),wt=C.getClearAlpha(),wt<1&&C.setClearColor(16777215,.5),C.clear(),Tt&&Ot.render(q);let re=C.toneMapping;C.toneMapping=rs;let Me=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),ut===!0&&tt.setGlobalState(C.clippingPlanes,V),gc(w,q,V),Lt.updateMultisampleRenderTarget(vt),Lt.updateRenderTargetMipmap(vt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ye=0,Qe=U.length;ye<Qe;ye++){let Ge=U[ye],{object:ke,geometry:An,material:zt,group:Un}=Ge;if(zt.side===Jn&&ke.layers.test(V.layers)){let Ie=zt.side;zt.side=Gn,zt.needsUpdate=!0,mg(ke,q,V,An,zt,Un),zt.side=Ie,zt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Lt.updateMultisampleRenderTarget(vt),Lt.updateRenderTargetMipmap(vt))}C.setRenderTarget(Mt,Pt,jt),C.setClearColor(Z,wt),Me!==void 0&&(V.viewport=Me),C.toneMapping=re}function gc(w,U,q){let V=U.isScene===!0?U.overrideMaterial:null;for(let H=0,vt=w.length;H<vt;H++){let Bt=w[H],{object:Mt,geometry:Pt,group:jt}=Bt,re=Bt.material;re.allowOverride===!0&&V!==null&&(re=V),Mt.layers.test(q.layers)&&mg(Mt,U,q,Pt,re,jt)}}function mg(w,U,q,V,H,vt){k!==null&&H.isNodeMaterial&&k.setObject(w,H),w.onBeforeRender(C,U,q,V,H,vt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(C,U,q,V,w,vt),H.transparent===!0&&H.side===Jn&&H.forceSinglePass===!1?(H.side=Gn,H.needsUpdate=!0,C.renderBufferDirect(q,U,V,H,w,vt),H.side=ss,H.needsUpdate=!0,C.renderBufferDirect(q,U,V,H,w,vt),H.side=Jn):C.renderBufferDirect(q,U,V,H,w,vt),w.onAfterRender(C,U,q,V,H,vt)}function gg(w){let U=0;for(let q of w)q.texture!==null&&U++;return U}function Da(w,U,q){U.isScene!==!0&&(U=ot);let V=Ft.get(w),H=b.state.lights,vt=b.state.shadowsArray,Bt=H.state.version,Mt=it.getParameters(w,H.state,vt,U,q,b.state.lightProbeGridArray),Pt=it.getProgramCacheKey(Mt),jt=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let re=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=R.get(w.envMap||V.environment,re),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,jt===void 0&&(w.addEventListener("dispose",de),jt=new Map,V.programs=jt,V.programVariants=new Map);let Me=jt.get(Pt);if(Me!==void 0){if(V.currentProgram===Me&&V.lightsStateVersion===Bt)return _g(w,Mt),Me}else Mt.uniforms=it.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,q,Mt),w.onBeforeCompile(Mt,C),Me=it.acquireProgram(Mt,Pt),jt.set(Pt,Me),V.uniforms=Mt.uniforms;let Ht=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=tt.uniform),_g(w,Mt),V.needsLights=Iy(w),V.lightsStateVersion=Bt,V.needsLights&&(Ht.ambientLightColor.value=H.state.ambient,Ht.sunLights.value=H.state.sun,Ht.sunLightShadows.value=H.state.sunShadow,Ht.directionalLights.value=H.state.directional,Ht.directionalLightShadows.value=H.state.directionalShadow,Ht.spotLights.value=H.state.spot,Ht.spotLightShadows.value=H.state.spotShadow,Ht.rectAreaLights.value=H.state.rectArea,Ht.ltc_1.value=H.state.rectAreaLTC1,Ht.ltc_2.value=H.state.rectAreaLTC2,Ht.pointLights.value=H.state.point,Ht.pointLightShadows.value=H.state.pointShadow,Ht.hemisphereLights.value=H.state.hemi,Ht.sunShadowMatrix.value=H.state.sunShadowMatrix,Ht.sunShadowCascade.value=H.state.sunShadowCascade,Ht.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ht.spotLightMatrix.value=H.state.spotLightMatrix,Ht.spotLightMap.value=H.state.spotLightMap,Ht.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=gg(b.state.lightProbeGridArray),V.currentProgram=Me,V.uniformsList=null,Me}function Ey(w,U,q,V,H){let vt=Ft.get(w),Bt=vt.currentProgram.id+","+V+","+H,Mt=vt.programVariants.get(Bt);return Mt===void 0?(Mt=Da(w,U,q),vt.programVariants.set(Bt,Mt)):(vt.currentProgram=Mt,vt.uniformsList=null,vt.outputColorSpace=V,vt.toneMapping=H),Mt}function xg(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=oa.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function _g(w,U){let q=Ft.get(w);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Ry(w,U,q,V,H){U.isScene!==!0&&(U=ot),Lt.resetTextureUnits();let vt=U.fog,Bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,Mt=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ge.workingColorSpace,Pt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,jt=R.get(V.envMap||Bt,Pt),re=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Me=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ht=!!q.morphAttributes.position,ye=!!q.morphAttributes.normal,Qe=!!q.morphAttributes.color,Ge=rs;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ge=C.toneMapping);let ke=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,An=ke!==void 0?ke.length:0,zt=Ft.get(V),Un=b.state.lights;if(ut===!0&&(Et===!0||w!==st)){let We=w===st&&V.id===K;tt.setState(V,w,We)}let Ie=!1,Ur=!1;V.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Un.state.version||H.isBatchedMesh&&zt.batching===!1||!H.isBatchedMesh&&zt.batching===!0||H.isBatchedMesh&&zt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&zt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&zt.instancing===!1||!H.isInstancedMesh&&zt.instancing===!0||H.isSkinnedMesh&&zt.skinning===!1||!H.isSkinnedMesh&&zt.skinning===!0||H.isInstancedMesh&&zt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&zt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&zt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&zt.instancingMorph===!1&&H.morphTexture!==null||zt.envMap!==jt||V.fog===!0&&zt.fog!==vt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==tt.numPlanes||zt.numIntersection!==tt.numIntersection)||zt.vertexAlphas!==re||zt.vertexTangents!==Me||zt.morphTargets!==Ht||zt.morphNormals!==ye||zt.morphColors!==Qe||zt.morphTargetsCount!==An||zt.numLightProbeGrids!==gg(b.state.lightProbeGridArray)?Ie=!0:(zt.outputColorSpace!==Mt||zt.toneMapping!==Ge)&&(Ur=!0):(Ie=!0,zt.__version=V.version);let En=zt.currentProgram;(Ie===!0||Ur===!0)&&(En=Ur===!0?Ey(V,U,H,Mt,Ge):Da(V,U,H),k&&V.isNodeMaterial&&k.onUpdateProgram(V,En,zt));let xc=!1,Qs=!1,Fr=!1,Ae=En.getUniforms(),vn=zt.uniforms;if(at.useProgram(En.program)&&(xc=!0,Qs=!0,Fr=!0),V.id!==K&&(K=V.id,Qs=!0),xc||st!==w){at.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ae.setValue(P,"projectionMatrix",w.projectionMatrix),Ae.setValue(P,"viewMatrix",w.matrixWorldInverse);let un=Ae.map.cameraPosition;un!==void 0&&un.setValue(P,Nt.setFromMatrixPosition(w.matrixWorld)),Qt.logarithmicDepthBuffer&&Ae.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ae.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),st!==w&&(st=w,Qs=!0,Fr=!0)}if(zt.needsLights&&(Un.state.sunShadowMap.length>0&&Ae.setValue(P,"sunShadowMap",Un.state.sunShadowMap,Lt),Un.state.directionalShadowMap.length>0&&Ae.setValue(P,"directionalShadowMap",Un.state.directionalShadowMap,Lt),Un.state.spotShadowMap.length>0&&Ae.setValue(P,"spotShadowMap",Un.state.spotShadowMap,Lt),Un.state.pointShadowMap.length>0&&Ae.setValue(P,"pointShadowMap",Un.state.pointShadowMap,Lt)),H.isSkinnedMesh){Ae.setOptional(P,H,"bindMatrix"),Ae.setOptional(P,H,"bindMatrixInverse");let We=H.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ae.setValue(P,"boneTexture",We.boneTexture,Lt))}H.isBatchedMesh&&(Ae.setOptional(P,H,"batchingTexture"),Ae.setValue(P,"batchingTexture",H._matricesTexture,Lt),Ae.setOptional(P,H,"batchingIdTexture"),Ae.setValue(P,"batchingIdTexture",H._indirectTexture,Lt),Ae.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&Ae.setValue(P,"batchingColorTexture",H._colorsTexture,Lt));let Ii=q.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&D.update(H,q,En),(Qs||zt.receiveShadow!==H.receiveShadow)&&(zt.receiveShadow=H.receiveShadow,Ae.setValue(P,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(vn.envMapIntensity.value=U.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=yT()),Qs){if(Ae.setValue(P,"toneMappingExposure",C.toneMappingExposure),zt.needsLights&&Cy(vn,Fr),vt&&V.fog===!0&&mt.refreshFogUniforms(vn,vt),mt.refreshMaterialUniforms(vn,V,rt,Jt,b.state.transmissionRenderTarget[w.id]),zt.needsLights&&zt.numLightProbeGrids>0){let We=v,un=0;for(let Ki of b.state.lightProbeGridArray)Ki.texture!==null&&(We.textures[un]=Ki.texture,We.min[un]=Ki.boundingBox.min,We.max[un]=Ki.boundingBox.max,We.resolution[un]=Ki.resolution,We.intensity[un]=Ki.intensity,un++);for(let Ki in We)We[Ki].length=un;vn.probesSH.value=We.textures,vn.probesMin.value=We.min,vn.probesMax.value=We.max,vn.probesResolution.value=We.resolution,vn.probesIntensity.value=We.intensity}oa.upload(P,xg(zt),vn,Lt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(oa.upload(P,xg(zt),vn,Lt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ae.setValue(P,"center",H.center),Ae.setValue(P,"modelViewMatrix",H.modelViewMatrix),Ae.setValue(P,"normalMatrix",H.normalMatrix),Ae.setValue(P,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let We=V.uniformsGroups;for(let un=0,Ki=We.length;un<Ki;un++){let vg=We[un];Rt.update(vg,En),Rt.bind(vg,En)}}return En}function Cy(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Iy(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,U,q){let V=Ft.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ft.get(w.texture).__webglTexture=U,Ft.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let q=Ft.get(w);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,q=0){$=w,Q=U,z=q;let V=null,H=!1,vt=!1;if(w){let Mt=Ft.get(w);if(Mt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(P.FRAMEBUFFER,Mt.__webglFramebuffer),yt.copy(w.viewport),At.copy(w.scissor),le=w.scissorTest,at.viewport(yt),at.scissor(At),at.setScissorTest(le),K=-1;return}else if(Mt.__webglFramebuffer===void 0)Lt.setupRenderTarget(w);else if(Mt.__hasExternalTextures)Lt.rebindTextures(w,Ft.get(w.texture).__webglTexture,Ft.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let re=w.depthTexture;if(Mt.__boundDepthTexture!==re){if(re!==null&&Ft.has(re)&&(w.width!==re.image.width||w.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(vt=!0);let jt=Ft.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(jt[U])?V=jt[U][q]:V=jt[U],H=!0):w.samples>0&&Lt.useMultisampledRTT(w)===!1?V=Ft.get(w).__webglMultisampledFramebuffer:Array.isArray(jt)?V=jt[q]:V=jt,yt.copy(w.viewport),At.copy(w.scissor),le=w.scissorTest}else yt.copy(O).multiplyScalar(rt).round(),At.copy(Y).multiplyScalar(rt).round(),le=et;if(q!==0&&(V=N),at.bindFramebuffer(P.FRAMEBUFFER,V)&&at.drawBuffers(w,V),at.viewport(yt),at.scissor(At),at.setScissorTest(le),H){let Mt=Ft.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,q)}else if(vt){let Mt=U;for(let Pt=0;Pt<w.textures.length;Pt++){let jt=Ft.get(w.textures[Pt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pt,jt.__webglTexture,q,Mt)}}else if(w!==null&&q!==0){let Mt=Ft.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mt.__webglTexture,q)}K=-1};function yg(w){let U=Ft.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Qt.textureFormatReadable(w.format),U.__typeReadable=Qt.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,q,V,H,vt,Bt,Mt=0){if(!(w&&w.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let jt=at.getBoundFramebuffer(P.READ_FRAMEBUFFER);at.bindFramebuffer(P.READ_FRAMEBUFFER,Pt);try{let re=w.textures[Mt],Me=re.format,Ht=re.type;w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt);let ye=yg(re);if(ye.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&q>=0&&q<=w.height-H&&P.readPixels(U,q,V,H,pt.convert(Me),pt.convert(Ht),vt)}finally{at.bindFramebuffer(P.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(w,U,q,V,H,vt,Bt,Mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(U>=0&&U<=w.width-V&&q>=0&&q<=w.height-H){let jt=at.getBoundFramebuffer(P.READ_FRAMEBUFFER);at.bindFramebuffer(P.READ_FRAMEBUFFER,Pt);let re=w.textures[Mt],Me=re.format,Ht=re.type;w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt);let ye=yg(re);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Qe),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),P.readPixels(U,q,V,H,pt.convert(Me),pt.convert(Ht),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(P.READ_FRAMEBUFFER,jt);let Ge=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tx(P,Ge,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Qe),P.deleteSync(Ge),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,q=0){let V=Math.pow(2,-q),H=Math.floor(w.image.width*V),vt=Math.floor(w.image.height*V),Bt=U!==null?U.x:0,Mt=U!==null?U.y:0;Lt.setTexture2D(w,0),at.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Bt,Mt,H,vt),at.unbindTexture()},this.copyTextureToTexture=function(w,U,q=null,V=null,H=0,vt=0){let Bt,Mt,Pt,jt,re,Me,Ht,ye,Qe,Ge=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(q!==null)Bt=q.max.x-q.min.x,Mt=q.max.y-q.min.y,Pt=q.isBox3?q.max.z-q.min.z:1,jt=q.min.x,re=q.min.y,Me=q.isBox3?q.min.z:0;else{let Ae=Math.pow(2,-H);Bt=Math.floor(w.width*Ae),Mt=Math.floor(w.height*Ae),w.isDataArrayTexture?Pt=Ge.depth:w.isData3DTexture?Pt=Math.floor(Ge.depth*Ae):Pt=1,jt=0,re=0,Me=0}V!==null?(Ht=V.x,ye=V.y,Qe=V.z):(Ht=0,ye=0,Qe=0);let ke=pt.convert(U.format),An=pt.convert(U.type),zt;U.isData3DTexture?(Lt.setTexture3D(U,0),zt=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Lt.setTexture2DArray(U,0),zt=P.TEXTURE_2D_ARRAY):(Lt.setTexture2D(U,0),zt=P.TEXTURE_2D),at.activeTexture(P.TEXTURE0),at.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),at.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),at.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Un=at.getParameter(P.UNPACK_ROW_LENGTH),Ie=at.getParameter(P.UNPACK_IMAGE_HEIGHT),Ur=at.getParameter(P.UNPACK_SKIP_PIXELS),En=at.getParameter(P.UNPACK_SKIP_ROWS),xc=at.getParameter(P.UNPACK_SKIP_IMAGES);at.pixelStorei(P.UNPACK_ROW_LENGTH,Ge.width),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ge.height),at.pixelStorei(P.UNPACK_SKIP_PIXELS,jt),at.pixelStorei(P.UNPACK_SKIP_ROWS,re),at.pixelStorei(P.UNPACK_SKIP_IMAGES,Me);let Qs=w.isDataArrayTexture||w.isData3DTexture,Fr=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let Ae=Ft.get(w),vn=Ft.get(U),Ii=Ft.get(Ae.__renderTarget),We=Ft.get(vn.__renderTarget);at.bindFramebuffer(P.READ_FRAMEBUFFER,Ii.__webglFramebuffer),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let un=0;un<Pt;un++)Qs&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.get(w).__webglTexture,H,Me+un),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.get(U).__webglTexture,vt,Qe+un)),P.blitFramebuffer(jt,re,jt+Bt,re+Mt,Ht,ye,Ht+Bt,ye+Mt,P.DEPTH_BUFFER_BIT,P.NEAREST);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Ft.has(w)){let Ae=Ft.get(w),vn=Ft.get(U);at.bindFramebuffer(P.READ_FRAMEBUFFER,B),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,X);for(let Ii=0;Ii<Pt;Ii++)Qs?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ae.__webglTexture,H,Me+Ii):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ae.__webglTexture,H),Fr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vn.__webglTexture,vt,Qe+Ii):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vn.__webglTexture,vt),H!==0?P.blitFramebuffer(jt,re,jt+Bt,re+Mt,Ht,ye,Ht+Bt,ye+Mt,P.COLOR_BUFFER_BIT,P.NEAREST):Fr?P.copyTexSubImage3D(zt,vt,Ht,ye,Qe+Ii,jt,re,Bt,Mt):P.copyTexSubImage2D(zt,vt,Ht,ye,jt,re,Bt,Mt);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Fr?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(zt,vt,Ht,ye,Qe,Bt,Mt,Pt,ke,An,Ge.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(zt,vt,Ht,ye,Qe,Ge.width,Ge.height,Pt,ke,Ge.data):P.texSubImage3D(zt,vt,Ht,ye,Qe,Bt,Mt,Pt,ke,An,Ge):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,vt,Ht,ye,Bt,Mt,ke,An,Ge.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,vt,Ht,ye,Ge.width,Ge.height,ke,Ge.data):P.texSubImage2D(P.TEXTURE_2D,vt,Ht,ye,Bt,Mt,ke,An,Ge);at.pixelStorei(P.UNPACK_ROW_LENGTH,Un),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ie),at.pixelStorei(P.UNPACK_SKIP_PIXELS,Ur),at.pixelStorei(P.UNPACK_SKIP_ROWS,En),at.pixelStorei(P.UNPACK_SKIP_IMAGES,xc),vt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&P.generateMipmap(zt),at.unbindTexture()},this.initRenderTarget=function(w){Ft.get(w).__webglFramebuffer===void 0&&Lt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Lt.setTextureCube(w,0):w.isData3DTexture?Lt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Lt.setTexture2DArray(w,0):Lt.setTexture2D(w,0),at.unbindTexture()},this.resetState=function(){Q=0,z=0,$=null,at.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var zl=we(Fn(),1),fp=[];function Gl(i){if(fp[i])return fp[i];let t=64,e=new Uint8Array(t*t*4);for(let s=0;s<t*t;s++){let r=(s%t-32)/32,o=(Math.floor(s/t)-32)/32,a=Math.sin(s*12.98)*43758.54%1,l=Math.sin(9*r+2*Math.cos(o*7))+Math.cos(10*o+3*r)+.65*Math.sin(16*(r-o)),h=i>0&&l+.36*a<i*.62-3?[111,68,46]:[69,157,191];for(let u=0;u<3;u++)e[s*4+u]=h[u]+a*18+l*6;e[s*4+3]=255}let n=new Qi(e,t,t);return n.colorSpace=Ke,n.magFilter=n.minFilter=Je,n.needsUpdate=!0,fp[i]=n}function zx(){let i=[];for(let s=0;s<=12;s++){let r=s*Math.PI/28;i.push(new $t(.006*Math.sin(r),.0026*(1-Math.cos(r))))}i.push(new $t(.006,.0026),new $t((0,zl.shaftRadius)(.005),.005));let t=new gl(i,32),{position:e,uv:n}=t.attributes;for(let s=0;s<e.count;s++)n.setXY(s,.5+e.getX(s)/.0122,.5+e.getZ(s)/.0122);return t}var pp=[[.083,.177],[.19,.353],[.365,.55],[.646,.772],[.815,1.027],[1.447,1.548]];function Gx(i,t){for(let[e,n]of[[!0,"CueButt"],[!1,"CueShaft"]]){let s=[],r=[],o=[];for(let[c,h]of pp)if(h<.575===e)for(let u=0;u<4;u++){let d=s.length/3;for(let f=0;f<=24;f++){let g=Math.PI*f/24,_=c+(h-c)*(.5-.5*Math.cos(g)),p=(0,zl.shaftRadius)(_)+14e-5;for(let m=0;m<=8;m++){let y=zl.TAU*u/4+(m/4-1)*.52*Math.sin(g),E=Math.sin(y),v=Math.cos(y);if(s.push(p*E,_,p*v),r.push(E,-.00625,v),f&&m){let T=d+f*9+m;o.push(T-10,T-9,T,T-10,T,T-1)}}}}let a=new en;a.setAttribute("position",new Ne(s,3)),a.setAttribute("normal",new Ne(r,3)),a.setIndex(o);let l=new ze(a,t[n]);l.name="Splices"+n,l.receiveShadow=!0,i.add(l)}}var Vx={cue:[[520,.34,.014],[1190,.52,.009],[2160,.41,.005],[3530,.18,.0026]],ball:[[780,.27,.013],[1630,.57,.009],[2760,.46,.005],[4210,.21,.0024]],rail:[[123,.55,.032],[272,.39,.017]],pocket:[[91,.66,.051],[166,.39,.031]]},mp=new WeakMap;function Hx(i,t,e,n=!1){if(!i||e<.04)return;mp.has(i)||mp.set(i,{});let s=mp.get(i);if(!s[t]){let a=i.sampleRate,l=i.createBuffer(1,Math.ceil(a*Vx[t][0][2]*7),a),c=l.getChannelData(0),h=0;for(let u=0;u<c.length;u++){let d=u/a,f=Math.random()*2-1;h+=.25*(f-h);let g=t==="cue"||t==="ball"?(f-h)*.33*Math.exp(-d/.0013):h*.38*Math.exp(-d/.004);for(let[_,p,m]of Vx[t])g+=p*Math.sin(2*Math.PI*_*d)*Math.exp(-d/m);c[u]=g*.55}s[t]=l}let r=i.createBufferSource(),o=i.createGain();r.buffer=s[t],r.playbackRate.value=(n?1.19:.95)+Math.min(8,e)*.012,o.gain.value=Math.min(.32,.048*e),r.connect(o).connect(i.destination),r.start()}var Xm=we(Vl(),1),Te=we(Gs(),1);var zi=we(Fn(),1);var r_=we(Vl(),1),A=i=>document.getElementById(i);function io(i,t){let e=i.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}function Xl(i){let t=i.clientWidth,e=i.clientHeight,n=Math.min(devicePixelRatio||1,2),s=i.getContext("2d");return(i.width!==Math.round(t*n)||i.height!==Math.round(e*n))&&(i.width=Math.round(t*n),i.height=Math.round(e*n)),s.setTransform(n,0,0,n,0,0),s.clearRect(0,0,t,e),[s,t,e]}function Sp(i,t,e,n,...s){let r=i.createRadialGradient(t,e,0,t,e,n);return s.forEach((o,a)=>r.addColorStop(a/(s.length-1),o)),r}function gn(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,zi.TAU),i.fill()}function bu(i,t,e,n,s){i.save(),i.translate(t,e),i.scale(n,n),gn(i,0,0,1,Sp(i,-.28,-.43,1.51,...s?["#fff2ae","#ffcf4c","#e99b16","#945412","#423522"]:["#fffffa","#faf7e9","#e3ded0","#a19e92","#494d45"])),i.save(),i.scale(1,.32),gn(i,-.3,-1.92,.22,"#ffffffcd"),gn(i,.29,-1.92,.14,"#fff9"),i.restore(),i.restore()}function WT(i,t,e){let[n,s,r,o,a]=(0,r_.finishFor)(i,t);function l(c,h,u,d=-1,f=1){e([[c,d],[c,f],[h,f],[h,d]],u)}l(0,zi.stick,n),l(.006,.034,"#fff0cf"),l(.034,.038,o),l(.038,.041,r),l(.004,.006,"#4d3023"),l(0,.004,"#4289aa");for(let c=0;c<7;c++){let h=.052+.041*c,u=-.87+.244*c;e([[h,u],[h+.11,u+.048],[.73,u+.017],[.57,u-.02]],"#32190031")}l(.48,zi.stick,s);for(let[c,h]of pp)for(let[u,d]of[[1,h<.575?s:n],[.72,h<.575?n:s]])e(Array.from({length:48},(f,g)=>{let _=zi.TAU*g/48;return[(c+h)/2+(h-c)*.5*u*Math.cos(_),.82*u*Math.sin(_)]}),d);l(1.05,1.43,r);for(let c=1.054;c<1.427;c+=.008)e([[c,-1],[c+.002,-1],[c+.009,1],[c+.007,1]],"#ffffff23");for(let c of[.061,.617,.786,1.03,1.43,1.558])l(c,c+.018,r),l(c+.002,c+.005,o),l(c+.01,c+.015,a);for(let c of[.707,.918,1.502])e([[c-.049,0],[c,-.62],[c+.049,0],[c,.62]],o),e([[c-.029,0],[c,-.39],[c+.029,0],[c,.39]],a);l(1.575,zi.stick,"#171514");for(let[c,h,u]of[[-1,-.72,"#190a034d"],[-.65,-.19,"#fffada47"],[-.51,-.39,"#ffffff8a"],[.13,1,"#1c080528"],[.5,1,"#10050848"],[.81,1,"#0c090862"]])l(0,zi.stick,u,c,h)}function wp(i,t,e){i.width=900,i.height=62;let n=i.getContext("2d");WT(t,e,(s,r)=>{n.beginPath();for(let[o,a]of s)n.lineTo(8+884*o/zi.stick,31+1600*(0,zi.shaftRadius)(o)*a);n.closePath(),n.fillStyle=r,n.fill()})}var us=we(Vl(),1);var XT={seat:'<path d="M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M5 18v2m14-2v2"/><path d="M7 14v-2a2.5 2.5 0 0 0-5 0v3a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-3a2.5 2.5 0 0 0-5 0v2Z"/>',tumbler:'<path d="M3 4h18l-2 15a2 2 0 0 1-2 1.7H7A2 2 0 0 1 5 19L3 4Zm1.5 8h4m7 0h4m-13 5.5h11"/><rect x="9" y="8.5" width="6" height="6" rx="1" transform="rotate(22 12 11.5)"/>',settings:'<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="18" r="2"/>',play:'<path d="M7 4 20 12 7 20Z" fill="currentColor" stroke="none"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3.3 3.3 0 0 1 0 6.3M18 14a5.5 5.5 0 0 1 4 5.4"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',hanger:'<path d="M9.3 6a2.7 2.7 0 1 1 3.4 2.6c-.7.2-.7.7-.7 1.8L2.5 17a1.2 1.2 0 0 0 .7 2h17.6a1.2 1.2 0 0 0 .7-2L12 10.4"/>',next:'<path d="m9 6 6 6-6 6"/>',prev:'<path d="m15 6-6 6 6 6"/>',arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="M21 12H4m7-7-7 7 7 7"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1M5 12h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1M8 15.4h8"/>',dice:'<rect x="3" y="3" width="18" height="18" rx="4" transform="rotate(-12 12 12)"/><g fill="currentColor" stroke="none" transform="rotate(-12 12 12)"><circle cx="8" cy="8" r="1.3"/><circle cx="16" cy="16" r="1.3"/><circle cx="8" cy="16" r="1.3"/><circle cx="16" cy="8" r="1.3"/><circle cx="12" cy="12" r="1.3"/></g>',close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5L20 6"/>',night:'<path d="M20.9 14.2A9.2 9.2 0 0 1 9.8 3.1a9.1 9.1 0 1 0 11.1 11.1Z"/><path d="M17 3v5m-2.5-2.5h5"/>',day:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.5v3m0 15v3M1.5 12h3m15 0h3M4.6 4.6l2.1 2.1m10.6 10.6 2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>',sound:'<path d="M11 4 5 9H2v6h3l6 5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',muted:'<path d="M11 4 5 9H2v6h3l6 5ZM16 9l6 6m-6 0 6-6"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',rotate:'<path d="M7.5 6.5C4.3 7.3 2 9 2 11s2 3.6 5.5 4.4m9-8.8C19.7 7.3 22 9 22 11c0 3-4.4 5-10 5m2.8-3.1L11.6 16l3.2 3.1"/>',smoke:'<path d="M2 14h15v4H2zm4 0v4m14-4v4M16 4c-2 2-1 4 1 4s3 1 3 3m-1-8c0 3 3 2 3 6"/>',camera:'<rect x="2" y="6" width="20" height="14" rx="3"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13" r="4"/>',eye:'<path d="M1 12c3-5 6-7 11-7s8 2 11 7c-3 5-6 7-11 7S4 17 1 12Z"/><circle cx="12" cy="12" r="3.1"/>',cue:'<path d="M19.7 2.8 3 18l3 3L21.2 4.3Zm-12 11 2.4 2.5"/><circle cx="17.5" cy="17.5" r="3.5"/>',help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.4 8.6a2.7 2.7 0 1 1 4 2.8c-1.5.8-1.5 1.3-1.5 2.1M12 17h.01"/>',reset:'<path d="M4 10a8.5 8.5 0 1 1 1.5 8M4 4v6h6"/>',more:'<path d="M4 12h.1m7.9 0h.1m7.9 0h.1" stroke-width="4"/>',map:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="1.6"/><path d="M15 10h.2M18 12h.2M15 14h.2"/>',fast:'<path d="m2 5 9 7-9 7Zm10 0 9 7-9 7Z"/>',save:'<path d="M4 6v14h16V6l-3-3H4Zm4-3v6h8V3M8 20v-7h8v7"/>',down:'<path d="M6 9l6 6 6-6"/>',up:'<path d="M6 15l6-6 6 6"/>'},ql=i=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+XT[i]+"</svg>";function o_(i=document){i.querySelectorAll("[data-icon]").forEach(t=>{t.innerHTML=ql(t.dataset.icon)})}function ds(i,t){try{return JSON.parse(localStorage.getItem("club68:"+i))??t}catch{return t}}function fs(i,t){try{return localStorage.setItem("club68:"+i,JSON.stringify(t)),!0}catch{return!1}}var qT={face:{face:"\u041B\u0438\u0446\u043E",tone:"\u041A\u043E\u0436\u0430",hair:"\u041F\u0440\u0438\u0447\u0451\u0441\u043A\u0430",dye:"\u0412\u043E\u043B\u043E\u0441\u044B",beard:"\u0411\u043E\u0440\u043E\u0434\u0430",moustache:"\u0423\u0441\u044B",glasses:"\u041E\u0447\u043A\u0438",earring:"\u0421\u0435\u0440\u044C\u0433\u0438"},clothes:{top:"\u0412\u0435\u0440\u0445",color:"\u0426\u0432\u0435\u0442 \u0432\u0435\u0440\u0445\u0430",pants:"\u0411\u0440\u044E\u043A\u0438",wash:"\u0426\u0432\u0435\u0442 \u0431\u0440\u044E\u043A",shoes:"\u041E\u0431\u0443\u0432\u044C"},cue:{skin:"\u041E\u0442\u0434\u0435\u043B\u043A\u0430",shaft:"\u0414\u0440\u0435\u0432\u043A\u043E",butt:"\u0422\u0443\u0440\u043D\u044F\u043A",wrap:"\u041E\u0431\u043C\u043E\u0442\u043A\u0430",metal:"\u0412\u0441\u0442\u0430\u0432\u043A\u0438"}},YT=["shaft","butt","wrap","metal"],Su=i=>i==="skin"?us.woods.map(t=>t[0]):us.options[i],Tp=()=>Object.fromEntries(YT.map(i=>[i,0])),Ap={dye:["\u0428\u043E\u043A\u043E\u043B\u0430\u0434","\u041A\u0430\u0448\u0442\u0430\u043D","\u0420\u044B\u0436\u0438\u0439","\u0411\u043B\u043E\u043D\u0434","\u0421\u0435\u0434\u043E\u0439","\u0412\u0438\u0448\u043D\u044F","\u0421\u043B\u0438\u0432\u0430","\u041F\u0435\u043F\u0435\u043B\u044C\u043D\u044B\u0439"],tone:["\u041C\u0435\u0434\u043E\u0432\u044B\u0439","\u0421\u0432\u0435\u0442\u043B\u044B\u0439","\u041A\u0430\u0440\u0430\u043C\u0435\u043B\u044C","\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0439","\u0422\u0451\u043C\u043D\u044B\u0439"],color:["\u0418\u0437\u0443\u043C\u0440\u0443\u0434","\u0412\u0438\u0448\u043D\u044F","\u0421\u0430\u043F\u0444\u0438\u0440","\u0413\u0440\u0430\u0444\u0438\u0442","\u041A\u043E\u0440\u0438\u0446\u0430","\u0428\u0430\u0444\u0440\u0430\u043D","\u0421\u0438\u0440\u0435\u043D\u044C","\u0421\u043B\u043E\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0441\u0442\u044C","\u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u0441\u0438\u043D\u0438\u0439","\u041C\u0430\u0440\u0441\u0430\u043B\u0430"],wash:["\u0421\u0438\u043D\u0438\u0435","\u0414\u0436\u0438\u043D\u0441\u043E\u0432\u044B\u0435","\u0425\u0430\u043A\u0438","\u0427\u0451\u0440\u043D\u044B\u0435","\u041F\u0435\u0441\u043E\u0447\u043D\u044B\u0435","\u0422\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u0430"]},wu=class{constructor(t){let e=ds("style",null);this.look=(0,us.appearance)(e?.look);let n=0;try{n=["\u041E\u0440\u0435\u0445 \xB7 \u043B\u0430\u0442\u0443\u043D\u044C","\u042D\u0431\u0435\u043D \xB7 \u043F\u043B\u0430\u0442\u0438\u043D\u0430","\u041F\u0430\u043B\u0438\u0441\u0430\u043D\u0434\u0440 \xB7 \u0440\u0443\u0431\u0438\u043D","\u0413\u0440\u0430\u0444\u0438\u0442 \xB7 \u043D\u0435\u0444\u0440\u0438\u0442"].indexOf(localStorage.getItem("club68:wood"))}catch{}this.skin=(0,us.skinId)(e?.skin??n),this.turn=0,this.preview=-10,this.tab="clothes",this.draft=null;for(let s of A("tabs").children)s.onclick=()=>{this.tab=s.dataset.tab,this.fields()};A("leaveWardrobe").onclick=()=>{this.cancel(),t()},A("saveStyle").onclick=()=>{this.look=this.draft.look,this.skin=this.draft.skin,this.save(),this.cancel(),t(!0)},A("randomStyle").onclick=()=>{let s=r=>Math.floor(Math.random()*Su(r).length);for(let r in us.options)this.draft.look[r]=s(r);this.draft.skin=s("skin"),this.fields()},A("turnLeft").onclick=()=>this.turn-=Math.PI/4,A("turnRight").onclick=()=>this.turn+=Math.PI/4,A("previewAction").onclick=()=>this.toggleSmoke(),A("wood").onclick=()=>this.picker(),A("shut").onclick=()=>A("case").close()}save(){return fs("style",{look:this.look,skin:this.skin})}get selected(){return this.draft??this}open(){this.turn=0,this.draft={look:{...this.look},skin:this.skin},this.fields()}cancel(){this.draft=null,this.preview=-10,this.turn=0}toggleSmoke(){let t=performance.now()/1e3;this.preview=t-this.preview<4.6?-10:t}set(t,e){let n=this.draft;t==="skin"?(n.skin=e,Object.assign(n.look,Tp())):n.look[t]=e,this.refresh()}fields(){let t=A("options");t.replaceChildren();for(let e of A("tabs").children)e.setAttribute("aria-pressed",String(e.dataset.tab===this.tab));if(this.tab==="cue"){let e=document.createElement("div");e.className="cueSample",e.innerHTML='<canvas aria-label="\u041E\u0431\u0440\u0430\u0437\u0435\u0446 \u043A\u0438\u044F"></canvas>',t.append(e)}for(let[e,n]of Object.entries(qT[this.tab])){let s=document.createElement("div");s.className="setting",s.dataset.field=e,s.innerHTML="<span>"+n+'</span><div class="row"></div>';let r=s.lastChild;if(Ap[e])r.classList.add("swatches"),Su(e).forEach((o,a)=>{let l=document.createElement("button");l.className="swatch",l.setAttribute("aria-label",n+" \xB7 "+Ap[e][a]),l.title=Ap[e][a],l.style.setProperty("--swatch",o),l.onclick=()=>this.set(e,a),r.append(l)});else{let o=document.createElement("span");o.className="value",o.setAttribute("aria-live","polite");for(let a of[-1,1]){let l=document.createElement("button");l.className="stepper",l.setAttribute("aria-label",n+(a<0?" \xB7 \u041D\u0430\u0437\u0430\u0434":" \xB7 \u0412\u043F\u0435\u0440\u0451\u0434")),l.innerHTML=ql(a<0?"prev":"next"),l.onclick=()=>{let c=Su(e).length,h=e==="skin"?this.draft.skin:this.draft.look[e];this.set(e,(h+a+c)%c)},r.append(l),a<0&&r.append(o)}}t.append(s)}t.scrollTop=0,this.refresh()}refresh(){let{look:t,skin:e}=this.draft;for(let n of A("options").querySelectorAll("[data-field]")){let s=n.dataset.field,r=s==="skin"?e:t[s],o=n.querySelector(".value");o?o.textContent=Su(s)[r]:n.querySelectorAll("button").forEach((a,l)=>a.setAttribute("aria-pressed",String(l===r)))}this.tab==="cue"&&wp(A("options").querySelector("canvas"),e,t)}picker(){let t=A("woods");t.replaceChildren(),us.woods.forEach(([e],n)=>{let s=document.createElement("button"),r=document.createElement("canvas");s.textContent=e,s.setAttribute("aria-pressed",String(n===this.skin)),s.append(r),t.append(s),wp(r,n,Tp()),s.onclick=()=>{this.skin=n,Object.assign(this.look,Tp()),this.save(),A("case").close()}}),A("case").showModal()}};function Yl(i,t){let e="score:"+i,n=ds(e,null);return t==null?n:n==null||(i==="darts"?t>n:t<n)?(fs(e,t),t):n}var Rp=we(Fn(),1),ps=we(Gs(),1),Tu=Math.PI*2,l_=["#bc5547","#529a8b","#e2a947"],Cp="#ffd17c",Kl="#fffae9",a_="#88f0cf",c_="#0d211fde",Ep=()=>performance.now()*.001,h_=i=>Math.floor(i/60)+"\u2236"+String(Math.floor(i%60)).padStart(2,"0"),u_={jukebox:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0443",wash:"\u0423\u043C\u044B\u0442\u044C\u0441\u044F",darts:"\u0412\u0437\u044F\u0442\u044C 3 \u0434\u0440\u043E\u0442\u0438\u043A\u0430",urinal:"\u041F\u0438\u0441\u0441\u0443\u0430\u0440",wc:"\u0422\u0443\u0430\u043B\u0435\u0442"},KT={wash:["\u0423\u043C\u044B\u0442\u044C\u0441\u044F","\u0417\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0432\u0441\u0435\u043C \u043A\u0430\u043F\u043B\u044F\u043C \u043D\u0430 \u043B\u0438\u0446\u0435. \u041D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],urinal:["\u0422\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u0438\u0446\u0435\u043B","\u0414\u0435\u0440\u0436\u0438 \u0431\u0435\u043B\u0443\u044E \u0442\u043E\u0447\u043A\u0443 \u0432\u043D\u0443\u0442\u0440\u0438 \u0434\u0432\u0438\u0436\u0443\u0449\u0435\u0433\u043E\u0441\u044F \u043A\u043E\u043B\u044C\u0446\u0430, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430."],wc:["\u0421\u043C\u044B\u0432","\u041D\u0430\u0436\u043C\u0438, \u043A\u043E\u0433\u0434\u0430 \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u043F\u043E\u043F\u0430\u0434\u0451\u0442 \u0432 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440. \u041D\u0443\u0436\u043D\u043E \u0442\u0440\u0438 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F."]};function Ip(i,t,e){let n=A("catalog"),s=i==="jukebox",r=s?ps.records:ps.drinks;A("catalogTitle").textContent=s?"\u041F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438":"\u0411\u0430\u0440\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430",A("catalogKicker").textContent=s?"Club 68   /   33\u2153 \u043E\u0431/\u043C\u0438\u043D":"Club 68   /   \u041D\u0430 \u043B\u044C\u0434\u0443",A("catalogNote").textContent=s?"\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C \u043F\u0440\u043E\u0437\u0432\u0443\u0447\u0438\u0442 \u0434\u043B\u044F \u0432\u0441\u0435\u0433\u043E \u0437\u0430\u043B\u0430. \u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043E\u0442 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u0434\u043E \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0430.":"\u0411\u0430\u0440\u043C\u0435\u043D \u043F\u0440\u0438\u0433\u043E\u0442\u043E\u0432\u0438\u0442 \u043D\u0430\u043F\u0438\u0442\u043E\u043A. \u041A\u043E\u0433\u0434\u0430 \u043E\u043D \u043F\u043E\u0434\u0432\u0438\u043D\u0435\u0442 \u0441\u0442\u0430\u043A\u0430\u043D, \u0437\u0430\u0431\u0435\u0440\u0438 \u0435\u0433\u043E \u043A\u043B\u0430\u0432\u0438\u0448\u0435\u0439 Q \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0443 \u0441\u0442\u043E\u0439\u043A\u0438.";let o=A("catalogList");o.replaceChildren();let a=()=>{n.close(),e()};A("closeCatalog").onclick=a,n.oncancel=l=>{l.preventDefault(),a()},n.onkeydown=l=>{l.repeat||!/^Digit[1-4]$/.test(l.code)||(l.preventDefault(),o.children[+l.code.at(-1)-1]?.click())},r.forEach((l,c)=>{let h=document.createElement("button");h.dataset.choice=c,h.style.setProperty("--label",s?l_[c]:"#"+l.color.toString(16).padStart(6,"0"));let u=s?l.genre+" \xB7 "+h_(l.duration):l.label;h.innerHTML='<span class="'+(s?"album":"pourIcon")+'"></span><span><strong>'+l.name+"</strong><i>"+u+"</i></span><kbd>"+(c+1)+"</kbd>",h.onclick=()=>{n.close(),t(c),e()},o.append(h)}),n.showModal()}function d_(i,t,e){let n=A("serviceInfo"),s=A("recordInfo");if(n.hidden=!i,i){let r=e-i.start,o=ps.drinks[i.kind].name;A("serviceName").textContent!==o&&(A("serviceName").textContent=o);let a=r<0?"\u0412 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \xB7 "+Math.ceil(-r/1e3)+" \u0441":r<ps.serving?r<2150?"\u0411\u043E\u043A\u0430\u043B":r<4450?"\u041D\u0430\u043B\u0438\u0432\u0430\u0435\u0442":r<6140?"\u0414\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 \u043B\u0451\u0434":"\u041F\u043E\u0434\u0430\u0451\u0442":"\u0413\u043E\u0442\u043E\u0432\u043E \xB7 Q";A("serviceTime").textContent!==a&&(A("serviceTime").textContent=a)}if(s.hidden=!t,t){let r=ps.records[t.track],o=(e-t.start-ps.recordChange)/1e3;A("recordName").textContent!==r.name&&(A("recordName").textContent=r.name,s.firstElementChild.style.setProperty("--label",l_[t.track]));let a=o<0?"\u0421\u043C\u0435\u043D\u0430 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438":h_(Math.min(r.duration,o));A("recordTime").textContent!==a&&(A("recordTime").textContent=a)}}function Gi(i,t,e,n,s,r,o=2){i.beginPath(),i.arc(t,e,Math.max(0,n),0,Tu),s&&(i.fillStyle=s,i.fill()),r&&(i.lineWidth=o,i.strokeStyle=r,i.stroke())}function ZT(i,t,e,n=14){Gi(i,t,e,n,"#0c17154d",Kl,1.4),Gi(i,t,e,2.7,Cp,c_,1),i.strokeStyle=Kl,i.lineWidth=1.5;for(let s=0;s<4;s++){let r=Math.cos(s*Tu/4),o=Math.sin(s*Tu/4);i.beginPath(),i.moveTo(t+r*(n-5),e+o*(n-5)),i.lineTo(t+r*(n+5),e+o*(n+5)),i.stroke()}}function JT(i,t,e,n,s=17,r=Kl){i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.font="750 "+s+'px "Manrope Variable", sans-serif',i.fillText(n,t,e)}var Au=class{constructor(t){this.cb=t;let e=this.el=A("arcade"),n=this.canvas=A("activityBoard");this.ctx=n.getContext("2d"),A("stopActivity").onclick=A("finishActivity").onclick=()=>this.close(),A("retryActivity").onclick=()=>this.open(this.kind),e.oncancel=r=>{r.preventDefault(),this.close()},e.onkeydown=r=>{if(!(!this.kind||this.done)&&(r.code==="Space"&&(r.preventDefault(),r.repeat||this.press(Ep())),r.key.startsWith("Arrow"))){r.preventDefault();let o=r.shiftKey?.012:.05;this.x+=o*((r.key==="ArrowRight")-(r.key==="ArrowLeft")),this.y+=o*((r.key==="ArrowDown")-(r.key==="ArrowUp"))}},e.onkeyup=r=>{r.code==="Space"&&(this.held=null)};let s=r=>{let o=(r.clientX-innerWidth*.5)/this.r,a=(r.clientY-innerHeight*.5)/this.r;this.kind==="wash"&&this.held!=null&&this.wipe(this.x,this.y,o,a),this.x=o,this.y=a};n.onpointermove=s,n.onpointerdown=r=>{r.button!==0||this.done||!this.kind||(n.setPointerCapture(r.pointerId),s(r),this.press(Ep()))},n.onpointerup=r=>{s(r),this.held=null},n.onpointercancel=()=>{this.held=null},n.oncontextmenu=r=>r.preventDefault()}open(t){this.kind=t,this.el.dataset.game=t,this.done=!1,this.start=Ep(),this.held=null,this.lastHit=-3,this.x=this.y=this.progress=this.mistakes=this.count=0,this.r=Math.min(innerWidth,innerHeight)*.26,this.drops=Array.from({length:12},(e,n)=>{let s=n/12*Tu;return{x:Math.cos(s)*(n%2?.485:.281),y:Math.sin(s)*(n%2?.58:.31)+.17}}),A("activityResult").hidden=!0,A("activityKicker").textContent="\u041A\u043B\u0443\u0431 68   /   \u0423\u0431\u043E\u0440\u043D\u0430\u044F",[A("activityName").textContent,A("activityGuide").textContent]=KT[t],this.best=Yl(t),A("activityBest").textContent=this.best?"\u041B\u0443\u0447\u0448\u0438\u0439 \xB7 "+this.format(this.best):"",this.score(""),this.el.open||this.el.showModal()}close(){this.kind&&(this.kind=null,this.held=null,this.el.close(),this.cb.closed())}pose(t){return this.kind?{kind:this.kind,time:(t-this.start)%36}:null}score(t){A("activityScore").textContent=t,A("activityProgress").style.width=100*(0,Rp.clamp)(this.progress,0,1)+"%"}format(t){return t.toFixed(1)+" \u0441"}finish(t){this.done=!0;let e=Yl(this.kind,t);A("activityResult").hidden=!1,A("activityTotal").textContent=this.kind==="wash"?"\u0421 \u0447\u0438\u0441\u0442\u043E\u0433\u043E \u043B\u0438\u0446\u0430":"\u0413\u043E\u0442\u043E\u0432\u043E",A("activitySummary").textContent=this.format(t)+(this.best===null||this.best!==e?" \xB7 \u041B\u0438\u0447\u043D\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434":" \xB7 \u041B\u0443\u0447\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 "+this.format(e)),this.cb.sound(2.4,894,.16)}press(t){if(!(this.done||!this.kind||this.held!=null)&&(this.held=t,this.kind==="wash"&&this.wipe(this.x,this.y,this.x,this.y),this.kind==="wc")){if(t-this.lastHit<.25)return;let{pointer:e,goal:n,half:s}=this.gauge(t),r=Math.abs(Math.atan2(Math.sin(e-n),Math.cos(e-n)));this.lastHit=t,this.miss=r>s,this.miss?this.mistakes++:this.count++,this.cb.sound(2,this.miss?124:683,.095),this.count===3&&this.finish(t-this.start+this.mistakes*.75)}}wipe(t,e,n,s){let r=n-t,o=s-e;for(let a of this.drops){if(a.clear)continue;let l=(0,Rp.clamp)(((a.x-t)*r+(a.y-e)*o)/(r*r+o*o||1),0,1);Math.hypot(a.x-t-r*l,a.y-e-o*l)<.195&&(a.clear=!0,this.count++,this.cb.sound(1.2,465+this.count*29,.066))}}gauge(t){return{pointer:(t-this.start)*(1.96+.38*this.count)-Math.PI/2,goal:[.36,3.83,1.69][this.count],half:.48-this.count*.065}}wash(t,e,n){for(let s of this.drops)if(!s.clear){let r=s.x*e,o=s.y*e;Gi(t,r,o,Math.max(9,e*.069),"#63c4d2bc","#d1fdff",1.6),Gi(t,r-3,o-3,3,"#fff")}if(this.held!=null){Gi(t,this.x*e,this.y*e,.18*e,"#c7efff38",Kl);for(let s=0;s<7;s++){let r=n*2.7+s*2.4;Gi(t,(this.x+.14*Math.cos(r))*e,(this.y+.14*Math.sin(r))*e,2+s*.4,"#ceebf5cc")}}this.progress=this.count/12,this.score("\u041A\u0430\u043F\u043B\u0438  "+this.count+" / 12"),this.count===12&&this.finish(n-this.start)}urinal(t,e,n,s){let r=n-this.start,o=.52*Math.sin(1.4*r),a=.141+.342*Math.sin(2.42*r),l=Math.hypot(o-this.x,a-this.y)<.265;l&&(this.progress+=s/3.5),Gi(t,o*e,a*e,.265*e,l?"#63e1ae55":"#11292366",l?a_:Cp,3),Gi(t,o*e,a*e,.106*e,null,"#fff8",1),ZT(t,this.x*e,this.y*e,10),this.score("\u0412 \u043A\u043E\u043B\u044C\u0446\u0435  "+Math.round(Math.min(1,this.progress)*100)+" %"),this.progress>=1&&this.finish(r)}toilet(t,e,n){let{pointer:s,goal:r,half:o}=this.gauge(n),a=.64*e;Gi(t,0,0,a+23,c_,"#ecd18cb3"),Gi(t,0,0,a,null,"#d7e8d327",15),t.beginPath(),t.arc(0,0,a,r-o,r+o),t.lineWidth=15,t.strokeStyle=a_,t.stroke(),Gi(t,a*Math.cos(s),a*Math.sin(s),9,Kl,Cp),JT(t,0,0,n-this.lastHit<.28?this.miss?"\u041C\u0438\u043C\u043E":"\u041F\u043E\u043F\u0430\u043B":"\u0421\u043C\u044B\u0442\u044C",Math.max(14,.14*e)),this.progress=this.count/3,this.score("\u041F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F  "+this.count+" / 3")}tick(t,e){if(!this.kind)return;let n=innerWidth,s=innerHeight,r=this.r=Math.min(n,s)*.26,o=this.ctx,a=Math.min(2,devicePixelRatio||1);if((this.canvas.width!==Math.round(n*a)||this.canvas.height!==Math.round(s*a))&&(this.canvas.width=Math.round(n*a),this.canvas.height=Math.round(s*a)),o.setTransform(a,0,0,a,n*a/2,s*a/2),o.clearRect(-n/2,-s/2,n,s),this.done){o.fillStyle="#06161066",o.fillRect(-n/2,-s/2,n,s);return}this.kind==="urinal"&&this.urinal(o,r,t,e),this.kind==="wash"&&this.wash(o,r,t),this.kind==="wc"&&this.toilet(o,r,t)}};var Vs=we(ca(),1);var ha=new L,Pp=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Eu=class{constructor(t,e){this.sound=t,this.message=e,this.sight=A("dartSight"),this.slots=[...A("dartSeries").children],this.hits=0}render(t,e,n,s,r,o){let a=this.sight;if(!t){a.hidden=!0;return}this.key!==t.taken&&(this.key=t.taken,this.hits=0);let l=!o&&(0,Vs.canThrow)(t,n),c=t.remaining>0&&(0,Vs.dartPlan)(s);a.hidden=!c,c&&(ha.copy(c.to).project(r),a.hidden=Math.abs(ha.x)>1||Math.abs(ha.y)>1||ha.z>1,a.style.left=50*(1+ha.x)+"%",a.style.top=50*(1-ha.y)+"%",a.classList.toggle("on-board",c.score>0),a.classList.toggle("busy",!l)),A("throwDart").disabled=!l||!c,A("returnDarts").disabled=o||!t.remaining||t.last!==null&&n-t.last<Vs.releaseTime;let h=Math.hypot(Vs.board.x-s.x,Vs.board.z-s.y),u=t.remaining?c?h.toFixed(1).replace(".",",")+" \u043C":s.y>5.4?"\u0412\u044B\u0439\u0434\u0438 \u0432 \u0437\u0430\u043B":"\u041E\u0442\u043E\u0439\u0434\u0438 \u043D\u0430 \u0448\u0430\u0433":"\u0421\u0435\u0440\u0438\u044F";Pp(A("dartDistance"),u);let d=0,f=0,g=e.filter(_=>_.id===t.id);for(let[_,p]of this.slots.entries()){let m=g[_],y=m&&n>=m.start+m.duration;y&&(d+=m.score,f++),p.classList.toggle("ready",l&&_===g.length),Pp(p,y?String(m.score):m?"\u2026":"\xB7")}if(Pp(A("dartTotal"),d+" \u043E\u0447\u043A."),f>this.hits&&!t.cancelled){this.hits=f;let _=g[f-1].score;if(this.sound(2,_?310:122,.09),f===3){let p=Yl("darts",d);this.message("\u0414\u0430\u0440\u0442\u0441 \xB7 "+d+" \u043E\u0447\u043A. \xB7 \u0420\u0435\u043A\u043E\u0440\u0434 "+p,3.3)}}}};var Zs=we(ca(),1);var ua=we(Gs(),1),f_=we(Fn(),1),Ru=class{constructor(){this.buffers=new Map}update(t,e,n,s,r,o){if(!t)return;let a=n?(s-n.start-ua.recordChange)/1e3:0,l=n&&ua.records[n.track],c=l?l.id+"-"+n.start:null;if(c!==this.key&&(this.source&&(this.level.gain.setTargetAtTime(0,t.currentTime,.046),this.source.stop(t.currentTime+.24),this.source=null),this.key=c,this.finished=!1),!l||o&&!this.source||this.finished)return;if(!this.buffers.has(l.id)){let _=Uint8Array.from(atob(e[l.id+".mp3"]),p=>p.charCodeAt(0)).buffer;this.buffers.set(l.id,null),t.decodeAudioData(_).then(p=>this.buffers.set(l.id,p)).catch(p=>{console.warn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0443",p),this.finished=!0})}let h=this.buffers.get(l.id);if(!h||a<0||t.state!=="running")return;if(this.source&&Math.abs(t.currentTime-this.origin-a)>.45&&(this.source.stop(),this.source=null),!this.source){if(a>=h.duration){this.finished=!0;return}let _=this.source=t.createBufferSource();_.buffer=h,this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.Q.value=-.8,this.level=t.createGain(),this.level.gain.value=0,_.connect(this.filter).connect(this.level).connect(t.destination),_.onended=()=>{this.source===_&&(this.finished=!0,this.source=null),_.disconnect()},this.origin=t.currentTime-a,_.start(0,a)}let u=ua.fixtures.jukebox,d=Math.hypot(r.x-u.x,r.y-u.y),f=r.y>5.85,g=o?0:(f?.095:(0,f_.clamp)(.93-.058*d,.25,.86))*[.68,1,1.08][n.track];this.filter.frequency.setTargetAtTime(f?1150:16500,t.currentTime,.19),this.level.gain.setTargetAtTime(g,t.currentTime,.091)}};var ln=we(pr(),1);var fa=we(Fn(),1),mr=we(pr(),1),Pu=class{constructor(){this.clear()}clear(){this.index=-1,this.kind=0,this.time=-1,this.phase="",this.queued="",this.tx=this.ty=this.x=this.y=this.speed=this.angle=this.sips=0}take(t,e=0){this.clear(),this.index=t,this.kind=e,this.time=0,this.phase="raise"}sip(){this.phase==="raise"?this.queued="sip":this.phase==="hold"&&(this.phase="sip")}put(){this.phase==="raise"||this.phase==="sip"?this.queued="lower":this.phase==="hold"&&(this.phase="lower",this.time=mr.sipEnd)}move(t,e,n){if(this.phase!=="hold"&&this.phase!=="raise"||!Number.isFinite(t)||!Number.isFinite(e))return;let s=(0,fa.clamp)(t/n,-1.2,1.2),r=(0,fa.clamp)(e/n,-1.2,1.2),o=this.tx*r-this.ty*s,a=Math.max(1,Math.hypot(this.tx+s,this.ty+r));this.tx=(this.tx+s)/a,this.ty=(this.ty+r)/a,this.speed=(0,fa.clamp)(this.speed+2.25*o,-10.6,10.6)}step(t){if(!this.phase)return;if(this.phase!=="hold"&&(this.time+=t),(this.phase==="raise"&&this.time>=mr.holdTime||this.phase==="sip"&&this.time>=mr.sipEnd)&&(this.phase==="sip"&&this.sips++,this.phase="hold",this.time=mr.holdTime,this.queued==="lower"||this.sips===3?this.put():this.queued==="sip"&&this.sip(),this.queued=""),this.time>=mr.drinkTime){this.clear();return}let e=this.phase==="hold"||this.phase==="raise",n=e?3.7:14,s=1-Math.exp(-t*21);this.x+=(this.tx-this.x)*s,this.y+=(this.ty-this.y)*s,this.tx*=Math.exp(-t*n),this.ty*=Math.exp(-t*n);let r=e?1.26:3.3,o=Math.exp(-r*t);this.angle=(this.angle+this.speed*(1-o)/r)%fa.TAU,this.speed*=o}pose(){let{index:t,time:e,phase:n,x:s,y:r,speed:o,angle:a,sips:l}=this;return{bar:t,drink:e,kind:this.kind,swirl:{phase:n,x:s,y:r,speed:o,angle:a,sips:l}}}};var Up=class{constructor(){this.reset()}reset(){this.locked=null,this.peak=0}sample(t,e,n,s,r=1){let{clientX:o,clientY:a,timeStamp:l}=t,c=this.locked!==e,h=c||l-this.time>180,u=e?t.movementX:o-this.x,d=e?t.movementY:a-this.y;if(this.x=o,this.y=a,this.time=l,this.locked=e,c&&!e)return null;let f=Math.max(Math.abs(u),Math.abs(d))*Math.max(1,r);if(!f||!Number.isFinite(f))return null;let g=e&&f>24&&(Math.abs(o+u-n/2)<2&&Math.abs(a+d-s/2)<2||Math.abs(o+u)<2&&Math.abs(a+d)<2),_=h?96:Math.min(192,Math.max(128,this.peak*3));return g||f>_?(this.peak=0,null):(this.peak=f,[u,d])}},Lu=class{constructor(t,e,n){this.scene=t,this.wanted=e,this.changed=n,this.motion=new Up,this.raw=!0,this.waiting=!1,this.pending=null,document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===t&&(this.pending=null),this.motion.reset(),n()}),document.addEventListener("pointerlockerror",()=>{this.pending&&!this.pending.promise&&(this.pending=null,n())})}release(){this.pending=null,this.waiting=!!this.scene.requestPointerLock,this.motion.reset(),document.pointerLockElement===this.scene&&document.exitPointerLock()}request(){if(this.pending||document.pointerLockElement||!this.scene.requestPointerLock||document.hidden||!document.hasFocus()||!this.wanted())return;this.waiting=!1,this.motion.reset();let t=this.pending={},e=n=>{this.pending===t&&(this.pending=null,this.raw&&(n.name==="NotSupportedError"||n.name==="TypeError")?(this.raw=!1,this.request()):this.changed())};try{t.promise=this.raw?this.scene.requestPointerLock({unadjustedMovement:!0}):this.scene.requestPointerLock(),t.promise?.catch(e)}catch(n){e(n)}}};var oA=new Float64Array(1),n3=new Int32Array(oA.buffer);function Fp(i,t){if(t===Vf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===ra||t===Fl){let e=i.getIndex();if(e===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===ra)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function Du(i){let t=new Map,e=new Map,n=i.clone();return x_(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function x_(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)x_(i.children[n],t.children[n],e)}var Nu=class extends is{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Hp(e)}),this.register(function(e){return new Wp(e)}),this.register(function(e){return new Xp(e)}),this.register(function(e){return new tm(e)}),this.register(function(e){return new em(e)}),this.register(function(e){return new nm(e)}),this.register(function(e){return new Yp(e)}),this.register(function(e){return new Kp(e)}),this.register(function(e){return new Zp(e)}),this.register(function(e){return new Jp(e)}),this.register(function(e){return new Vp(e)}),this.register(function(e){return new $p(e)}),this.register(function(e){return new qp(e)}),this.register(function(e){return new Qp(e)}),this.register(function(e){return new jp(e)}),this.register(function(e){return new zp(e)}),this.register(function(e){return new Uu(e,_e.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Uu(e,_e.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new im(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ks.extractUrlBase(t);o=ks.resolveURL(c,this.path)}else o=ks.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new jo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===b_){try{o[_e.KHR_BINARY_GLTF]=new sm(t)}catch(u){s&&s(u);return}r=JSON.parse(o[_e.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new um(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case _e.KHR_MATERIALS_UNLIT:o[u]=new Gp;break;case _e.KHR_DRACO_MESH_COMPRESSION:o[u]=new rm(r,this.dracoLoader);break;case _e.KHR_TEXTURE_TRANSFORM:o[u]=new om;break;case _e.KHR_MESH_QUANTIZATION:o[u]=new am;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function aA(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function $e(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var _e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zp=class{constructor(t){this.parser=t,this.name=_e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new Zt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],kn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new hr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fs(h),c.distance=u;break;case"spot":c=new Sl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),gs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Gp=class{constructor(){this.name=_e.KHR_MATERIALS_UNLIT}getMaterialType(){return ai}extendParams(t,e,n){let s=[];t.color=new Zt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],kn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Ke))}return Promise.all(s)}},Vp=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Hp=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new $t(r,r)}return Promise.all(s)}},Wp=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Xp=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_DISPERSION}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},qp=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Yp=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_SHEEN}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new Zt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],kn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ke)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Kp=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Zp=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_VOLUME}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new Zt().setRGB(r[0],r[1],r[2],kn),Promise.all(s)}},Jp=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_IOR}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},$p=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_SPECULAR}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new Zt().setRGB(r[0],r[1],r[2],kn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ke)),Promise.all(s)}},jp=class{constructor(t){this.parser=t,this.name=_e.EXT_MATERIALS_BUMP}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},Qp=class{constructor(t){this.parser=t,this.name=_e.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return $e(this.parser,t,this.name)!==null?zn:null}extendMaterialParams(t,e){let n=$e(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},tm=class{constructor(t){this.parser=t,this.name=_e.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},em=class{constructor(t){this.parser=t,this.name=_e.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},nm=class{constructor(t){this.parser=t,this.name=_e.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Uu=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},im=class{constructor(t){this.name=_e.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Si.TRIANGLES&&c.mode!==Si.TRIANGLE_STRIP&&c.mode!==Si.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let _=new Gt,p=new L,m=new Wt,y=new L(1,1,1),E=new yi(g.geometry,g.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,T),l.SCALE&&y.fromBufferAttribute(l.SCALE,T),E.setMatrixAt(T,_.compose(p,m,y));let v=null;for(let T in l)if(T==="_COLOR_0"){let b=l[T];E.instanceColor=new _i(b.array,b.itemSize,b.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(v===null){let x=E.geometry;v=new en,v.name=x.name;for(let S in x.attributes)v.setAttribute(S,x.attributes[S]);for(let S in x.morphAttributes)v.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let S of x.groups)v.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),E.geometry=v}let b=l[T];v.setAttribute(T,new _i(b.array,b.itemSize,b.normalized))}tn.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),f.push(E)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},b_="glTF",Jl=12,__={JSON:1313821514,BIN:5130562},sm=class{constructor(t){this.name=_e.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Jl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==b_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Jl,r=new DataView(t,Jl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===__.JSON){let c=new Uint8Array(t,Jl+o,a);this.content=n.decode(c)}else if(l===__.BIN){let c=Jl+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rm=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_e.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=cm[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=cm[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],f=pa[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}u(f)},a,c,kn,d)})})}},om=class{constructor(){this.name=_e.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},am=class{constructor(){this.name=_e.KHR_MESH_QUANTIZATION}},Fu=class extends es{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,_=g-c,p=-2*f+3*d,m=f-d,y=1-p,E=m-d+u;for(let v=0;v!==a;v++){let T=o[_+v+a],b=o[_+v+l]*h,x=o[g+v+a],S=o[g+v]*h;r[v]=y*T+E*b+p*x+m*S}return r}},lA=new Wt,lm=class extends Fu{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return lA.fromArray(r).normalize().toArray(r),r}},Si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},y_={9728:Ve,9729:Je,9984:ia,9985:wh,9986:Cl,9987:vi},v_={33071:fi,33648:Bo,10497:gi},Op={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cm={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cA={CUBICSPLINE:void 0,LINEAR:Kr,STEP:Yr},kp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hA(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ps({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ss})),i.DefaultMaterial}function so(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function gs(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function uA(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function dA(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fA(i){let t,e=i.extensions&&i.extensions[_e.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Bp(e.attributes):t=i.indices+":"+Bp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Bp(i.targets[n]);return t}function Bp(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function hm(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pA(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var mA=new Gt,um=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new aA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new cr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return so(r,a,s),gs(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[_e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ks.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Op[s.type],a=pa[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new bn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Op[s.type],c=pa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,p;if(f&&f!==u){let m=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,E=e.cache.get(y);E||(_=new c(a,m*f,s.count*f/h),E=new Yo(_,f/h),e.cache.add(y,E)),p=new Ko(E,l,d%f/h,g)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),p=new bn(_,l,g);if(s.sparse!==void 0){let m=Op.SCALAR,y=pa[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new y(o[1],E,s.sparse.count*m),b=new c(o[2],v,s.sparse.count*l);a!==null&&(p=new bn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,S=T.length;x<S;x++){let I=T[x];if(p.setX(I,b[x*l]),l>=2&&p.setY(I,b[x*l+1]),l>=3&&p.setZ(I,b[x*l+2]),l>=4&&p.setW(I,b[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=y_[d.magFilter]||Je,h.minFilter=y_[d.minFilter]||vi,h.wrapS=v_[d.wrapS]||gi,h.wrapT=v_[d.wrapT]||gi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ve&&h.minFilter!==Je,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let o=s.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,g){e.parse(d,f,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let _=f;e.isImageBitmapLoader===!0&&(_=function(p){let m=new fn(p);m.needsUpdate=!0,f(m)}),e.load(ks.resolveURL(d,r.path),_,void 0,g)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),gs(d,o),d.userData.mimeType=o.mimeType||pA(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_e.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[_e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Jo,Kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new or,Kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Ps}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[_e.KHR_MATERIALS_UNLIT]){let u=s[_e.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Zt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],kn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ke)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Jn);let h=r.alphaMode||kp.OPAQUE;if(h===kp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===kp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ai&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new $t(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ai&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ai){let u=r.emissiveFactor;a.emissive=new Zt().setRGB(u[0],u[1],u[2],kn)}return r.emissiveTexture!==void 0&&o!==ai&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ke)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),gs(u,r),e.associations.set(u,{materials:t}),r.extensions&&so(s,u,r),u})}createUniqueName(t){let e=Oe.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[_e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return M_(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=fA(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[_e.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=M_(new en,c,e),c.mode===Si.TRIANGLE_STRIP?d=d.then(f=>Fp(f,Fl)):c.mode===Si.TRIANGLE_FAN&&(d=d.then(f=>Fp(f,ra))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?hA(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],p=o[f],m,y=c[f];if(p.mode===Si.TRIANGLES||p.mode===Si.TRIANGLE_STRIP||p.mode===Si.TRIANGLE_FAN||p.mode===void 0){let E=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");E&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=E&&v?new al(_,y):new ze(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Si.LINES)m=new cl(_,y);else if(p.mode===Si.LINE_STRIP)m=new Is(_,y);else if(p.mode===Si.LINE_LOOP)m=new hl(_,y);else if(p.mode===Si.POINTS)m=new ul(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&dA(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),gs(m,r),p.extensions&&so(s,m,p),e.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&so(s,u[0],r),u[0];let d=new Xe;r.extensions&&so(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new dn(uu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),gs(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Gt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ll(a,l)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let E=0,v=d.length;E<v;E++){let T=d[E],b=f[E],x=g[E],S=_[E],I=p[E];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let C=n._createAnimationTracks(T,b,x,S,I);if(C)for(let F=0;F<C.length;F++)m.push(C[F])}let y=new ns(r,void 0,m);return gs(y,s),y})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,mA)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new L().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Zo:c.length>1?h=new Xe:c.length===1?h=c[0]:h=new tn,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),gs(h,r),r.extensions&&so(n,h,r),r.matrix!==void 0){let u=new Gt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Xe;n.name&&(r.name=s.createUniqueName(n.name)),gs(r,n),n.extensions&&so(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Du(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Kn||d instanceof fn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}gr[r.path]===gr.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let h;switch(gr[r.path]){case gr.weights:h=Ds;break;case gr.rotation:h=Ns;break;case gr.translation:case gr.scale:h=lr;break;default:n.itemSize===1?h=Ds:h=lr;break}let u=s.interpolation!==void 0?cA[s.interpolation]:Kr,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let _=new h(l[f]+"."+gr[r.path],e.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=hm(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Ns?lm:Fu;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gA(i,t,e){let n=t.attributes,s=new Bn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let h=hm(pa[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=hm(pa[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Yn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function M_(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=cm[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return ge.workingColorSpace!==kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ge.workingColorSpace}" not supported.`),gs(i,t),gA(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?uA(i,t.targets,e):i})}var $l=[[0,0],[-1.16,0],[1.16,0],[-5.22,0],[5.22,0],[-5.22,-1.16],[5.22,1.16],[-5.22,1.16],[5.22,-1.16]],Ou=class{constructor(t){this.group=new Xe;let e=t.animations.find(r=>r.name==="Air"),n=r=>e.tracks.find(o=>o.name===r).createInterpolant();this.duration=e.duration,this.paths=Array.from({length:3},(r,o)=>({position:n("Mote"+o+".position"),scale:n("Mote"+o+".scale")}));let s=t.scene.getObjectByName("FineDust0");this.night=new yi(s.geometry,new ai({color:16770748,transparent:!0,opacity:.43,depthWrite:!1}),this.paths.length*$l.length),this.night.instanceMatrix.setUsage(Yf),this.night.frustumCulled=!1,this.group.add(this.night),this.dust=Array.from({length:4},(r,o)=>{let a=t.scene.getObjectByName("Specks"+o),l=new ai({color:a.material.color,transparent:!0,opacity:.59,depthWrite:!1}),c=new ze(a.geometry,l);return this.group.add(c),{mesh:c,drift:n("Drift"+o+".position")}}),this.matrix=new Gt,this.position=new L,this.scale=new L}update(t,e,n){for(let{mesh:l,drift:c}of this.dust)l.visible=e,e&&l.position.fromArray(c.evaluate(t%this.duration));if(this.night.visible=!e,e)return;let{position:s,scale:r,matrix:o}=this,a=0;for(let l=0;l<$l.length;l++){let[c,h]=$l[l],u=(t*.73+l*1.271)%this.duration;for(let d=0;d<this.paths.length;d+=n?2:1){let f=this.paths[d];r.fromArray(f.scale.evaluate(u)),!(r.x<.18)&&(s.fromArray(f.position.evaluate(u)),s.x+=c,s.y+=2.095,s.z+=h,o.makeScale(r.x,r.y,r.z).setPosition(s),this.night.setMatrixAt(a++,o))}}this.night.count=a,this.night.instanceMatrix.needsUpdate=!0}};var oo=we(Vl(),1),xr=we(Gs(),1),ci=we(pr(),1),Vu=we(ca(),1),E_=new L(0,-1,0),wi=new L(0,1,0),Ql=new L(0,0,1),lo=new L(1,0,0),jl=new Wt().setFromAxisAngle(lo,-Math.PI/2),tc=new L(0,-.077,.002),xA=new Wt(-.5,-.5,.5,.5),_A=new L(.027,-.081,.037),S_=new L(-.034,-.132,.024),w_=new L(-.071,-.092,.009),yA=new Wt().setFromAxisAngle(wi,-.51),R_=i=>qt(.15+(i-.1)*1.28,.15,1),zu=i=>new Wt().setFromAxisAngle(wi,Math.PI/2-i),ro=(i,t,e)=>i+(t-i)*e,Dn=i=>i*i*(3-2*i),Ti=.9,ma=1.68,xm=i=>.298*Dn(qt((i-.49)/.84,0,1)),dm=["Walk","WalkLeft","StepLeft","BackLeft","WalkBack","BackRight","StepRight","WalkRight"],ku=/^(Head|Eyes|Spine|Neck|LeftArm|LeftFore|LeftHand|SmokeControl|SipControl|GlassControl|Vapour\d+)\./,T_=["SitSofa","SitStool"],A_={chalk:"Chalk",wash:"Splash",darts:"Throw",wc:"Pause",urinal:"Pause"},Bu=/^(Head|Eyes|Spine|Neck|RightArm|RightFore|RightHand|LeftArm|LeftFore|LeftHand|ChalkControl|DartControl|SpareControl|DartIndex|DartThumb|DartFingers)\./,fm=/^Left(Arm|Fore|Hand)\./,pm=/^(DartControl|SpareControl)\./;function Hu(i,t){let e=i.getObjectByName(t);for(let n of[...e.children]){if(!n.userData.joint||n.userData.flex)continue;let r=(n.isMesh?[n]:n.children).map(a=>new ze(a.geometry,a.material)),o=r.length===1?r[0]:new Xe().add(...r);o.name=n.name,o.userData={...n.userData},n.removeFromParent(),e.add(o),e.getObjectByName(o.userData.joint).attach(o)}}function vA(i,t=.024,e=Ba(i,i.angle,i.side,i.lift)){let{x:n,y:s,z:r,c:o,s:a,flat:l,tilt:c,angle:h}=e;t=t>0?t*e.draw/Id:t*e.follow/.066;let u=new L(n,Ti+r,s),d=new L(-o*l,c,-a*l),f=zu(i.angle),{correction:g,back:_}=e.stance,p=R_(h),m=new L(e.stance.x,0,e.stance.y),y=qt(g*(1.35+p),-.72,.84),E=zu(i.angle+y),v=u.clone().addScaledVector(d,t),T=f.clone().multiply(new Wt().setFromAxisAngle(lo,h)),b=f.multiply(yA).multiply(new Wt().setFromAxisAngle(lo,Math.max(.34,h))).multiply(xA),x=(I,C,F)=>u.clone().addScaledVector(d,I).sub(C.clone().applyQuaternion(F)),S={stance:m,rotation:E,axis:d,tip:v,handRotation:T,bridgeRotation:b,pull:t,raised:p,follow:e.follow,draw:e.draw,grip:x(qt(_-e.offset-.079+Math.min(0,g)*.365,.56,1.423)+t,tc,T),bridge:x(e.bridge,_A,b)};if(i.table>0){let I=new Wt().setFromAxisAngle(wi,Math.PI/2);for(let C of[m,v,S.grip,S.bridge])C.applyQuaternion(I),C.x+=xr.tables[i.table];d.applyQuaternion(I);for(let C of[E,T,b])C.premultiply(I)}return S}function MA(i){let t=i.find(o=>o.name==="RailAim"),e=i.find(o=>o.name==="TakeAim"),n=(o,a)=>o.tracks.find(l=>l.name===a).createInterpolant(),s=o=>{let a=n(t,o+".quaternion"),l=new Wt().fromArray(a.evaluate(0)),c=new Wt().fromArray(a.evaluate(t.duration));return h=>l.clone().slerp(c,h)},r=o=>{let a=n(e,o+".position"),l=n(e,o+".quaternion");return{pos:a,rot:l}};return{spine:s("Spine"),neck:s("Neck"),hips:new L().fromArray(n(t,"Hips.position").evaluate(0)),grip:r("TakeGrip"),bridge:r("TakeBridge"),blend:n(e,"TakeGrip.scale"),duration:e.duration}}function bA(i,t,e){let{tip:n,axis:s,grip:r,bridge:o,pull:a,follow:l,draw:c}=t,h=t.rotation.clone().multiply(e.spine(t.raised)),u=e.hips.clone().add(i.Spine.position).applyQuaternion(t.rotation).add(t.stance),d=F=>F.position.clone().applyQuaternion(h),f=d(i.LeftArm),g=d(i.RightArm),_=i.Head.position.clone().applyQuaternion(e.neck(t.raised)).add(i.Neck.position).applyQuaternion(h).addScaledVector(wi,.1),p=r.clone().addScaledVector(s,-a),m=new L,y=new Wt,E=.596,v,T=(F,k,N,B,X,Q)=>{m.copy(F).applyQuaternion(y).add(u).sub(k);let z=m.dot(s),$=m.lengthSq()-z*z,K=Math.sqrt(Math.max(0,E**2-$)),st=z-K-N,yt=z+K-B,At=qt(st<=yt?qt(0,st,yt):(st+yt)/2,X,Q),le=$+Math.max((z-At-N)**2,(z-At-B)**2),Z=Math.sqrt($+(z-qt(z,At+N,At+B))**2);return v+=At**2+1500*Math.max(0,Math.sqrt(le)-E,.142-Z)**2,At},b=1/0,x=0,S=0,I=0;function C(F){y.setFromAxisAngle(wi,F);let k=m.copy(_).applyQuaternion(y).add(u).sub(n).cross(s).length();v=3400*Math.max(0,.19-k)**2+.008*F*F;let N=T(f,o,0,0,0,.315),B=T(g,p,-l,c,-.25,.12);v<b&&(b=v,x=F,S=N,I=B)}if(C(0),b>=1e-8){for(let k=1;k<=16;k++)C(k*.06),C(-k*.06);let F=x;for(let k=-5;k<=5;k++)C(F+.01*k)}return{turn:x,leftShift:S,rightShift:I}}function SA(i,t,e,n,s){let r=e*t.duration,[o,a,l]=t.blend.evaluate(r),c=s.clone().multiply(i.rotation.clone().invert()),h=(u,d,f)=>{let g=new L().fromArray(u.pos.evaluate(r)).applyQuaternion(s).add(n),_=new Wt().fromArray(u.rot.evaluate(r)).premultiply(s);d.sub(i.stance).applyQuaternion(c).add(n).lerp(g,1-o),f.premultiply(c).slerp(_,1-a)};return h(t.grip,i.grip,i.handRotation),h(t.bridge,i.bridge,i.bridgeRotation),l}function mm(i,t,e){let n=i.parent.getWorldQuaternion(new Wt).invert().multiply(t);i.quaternion.slerp(n,e),i.updateWorldMatrix(!1,!1)}function gm(i,t,e){let n=E_.clone().applyQuaternion(i);return new Wt().setFromUnitVectors(n,e.clone().sub(t).normalize()).multiply(i)}function C_(i,t,e,n,s,r=0){let o=i.getWorldPosition(new L),a=n.clone().sub(o),l=t.position.length(),c=e.position.length(),h=qt(a.length(),Math.abs(l-c)+1e-4,l+c-1e-4);a.normalize();let u=(l*l-c*c+h*h)/(2*h),d=s.clone().sub(o);d.addScaledVector(a,-a.dot(d)).normalize();let f=Math.sqrt(Math.max(0,l*l-u*u)),g=o.clone().addScaledVector(a,u);if(f>1e-4&&g.y+d.y*f<r){let p=wi.clone().addScaledVector(a,-a.y),m=qt((r-g.y)/Math.max(1e-5,f*p.length()),-1,1);p.normalize(),d.addScaledVector(p,-d.dot(p)).normalize().multiplyScalar(Math.sqrt(1-m*m)).addScaledVector(p,m)}g.addScaledVector(d,f);let _=o.clone().addScaledVector(a,h);return{shoulder:o,elbow:g,end:_}}function ao(i,t,e,n,s,r,o=1,a=null,l=0){let{shoulder:c,elbow:h,end:u}=C_(i,t,e,n,s,l);mm(i,gm(i.getWorldQuaternion(new Wt),c,h),o);let d=gm(r,h,u);if(a){let f=a.clone().applyQuaternion(d.clone().invert());d.multiply(new Wt().setFromAxisAngle(wi,Math.atan2(-f.z,f.x)))}mm(t,d,o),mm(e,r,o)}var wA=new L(.054,-.122,.027),TA=new L(-.026,-.088,.017),AA=new Wt().setFromAxisAngle(Ql,-1.26);function EA(i,t,e,n,s,r,o){let{time:a,remaining:l}=t.act,c=a*1e3>=Vu.releaseTime,h=Dn(qt((a-.53)/.084,0,1)),u=(_,p,m,y,E)=>{let v=p.position.clone();v.z*=(0,Vu.dartReach)(t.pitch)/.7,v.applyQuaternion(r).add(s);let T=r.clone().multiply(p.quaternion),b=.078*p.scale.x,x=T.clone().multiply(m),S=v.addScaledVector(Ql.clone().applyQuaternion(T),-b).sub(y.clone().applyQuaternion(x)),I=i[_+"Hand"],C=lo.clone().applyQuaternion(x);return ao(i[_+"Arm"],i[_+"Fore"],I,S,E.applyQuaternion(n).add(e),x,1,C),F=>{let k=I.localToWorld(y.clone().addScaledVector(lo,.011*F)),N=T.clone();if(F){let X=wi.clone().applyQuaternion(x);N.premultiply(new Wt().setFromAxisAngle(X,-.104*F))}return{position:k.addScaledVector(Ql.clone().applyQuaternion(N),b),direction:N}}},d=u("Right",i.DartControl,jl,wA,new L(-.48,1.16,.19))(0);if(c||o.push(d),l<2)return;if(l===2&&h===1){o.push(d);return}let f=u("Left",i.SpareControl,AA,TA,new L(.48,1.07,.041)),g=f(l===3?1-.65*Dn(qt((a-.435)/.093,0,1)):0);h>0&&(g.position.lerp(d.position,h),g.direction.slerp(d.direction,h)),o.push(g),l===3&&o.push(f(Dn(qt((a-.61)/.18,0,1))-1))}function RA(i,t,e,n){let s={x:t.x,y:t.z,a:0},r=(0,xr.nearTable)(s);if(r<0)return;let o=(0,xr.onCloth)(r,s),a=(0,xr.atTable)(r,{x:qt(o.x,-Ce-yo,Ce+yo),y:qt(o.y,-Be-yo,Be+yo)}),l=new L(a.x,0,a.y),c=t.clone().sub(l);if(c.lengthSq()<1e-8||c.lengthSq()>1.4**2)return;c.normalize();let h=b=>c.dot(b)-c.dot(l),u=(b,x,S)=>new L(b,x,S).applyQuaternion(e).add(t),d=Ti+Ld,f=i.LeftHand.getWorldPosition(new L);if(f.y<d+.19){let b=i.LeftHand.getWorldQuaternion(new Wt),x=f.clone().addScaledVector(E_.clone().applyQuaternion(b),.155),S=Dn(qt((.19-Math.min(h(f),h(x)))/.112,0,1));if(S>0){f.y=ro(f.y,d+.19,S);let I=i.LeftFore.getWorldPosition(new L).lerp(u(.57,1.03,-.12).addScaledVector(c,.25),S);ao(i.LeftArm,i.LeftFore,i.LeftHand,f,I,b,1,null,d+.124*S)}}let g=i.RightHand.getWorldQuaternion(new Wt),_=Ql.clone().applyQuaternion(g).negate(),p=i.RightHand.localToWorld(tc.clone()),m=_o-n;if(_.y>=0||p.y+m*_.y>d+.018)return;let y=Math.max(0,.082-h(p)),E=_.dot(c),v=E<0?Math.max(0,-E-(h(p)+y-.027)/Math.max(.01,m)):0;if(!y&&!v)return;if(p.addScaledVector(c,y),v){let b=E+v,x=_.clone().addScaledVector(c,-E).setLength(Math.sqrt(1-b*b)).addScaledVector(c,b);g.premultiply(new Wt().setFromUnitVectors(_,x))}p.sub(tc.clone().applyQuaternion(g));let T=i.RightFore.getWorldPosition(new L).lerp(u(-.46,1.17,-.37).addScaledVector(c,.16),Dn(qt((v+y)*8,0,1)));ao(i.RightArm,i.RightFore,i.RightHand,p,T,g,1,null,d+.122)}function CA(i,t,e){let n="Vapour"+e,s=t.tracks.find(o=>o.name===n+".position"),r=new Pn({transparent:!0,depthWrite:!1,uniforms:{life:{value:0},phase:{value:e*1.72}},vertexShader:`
      varying vec3 n;
      varying vec3 eye;
      void main(){
        n=normalMatrix*normal;
        vec4 p=modelViewMatrix*vec4(position,1.);
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 n;
      varying vec3 eye;
      uniform float life;
      uniform float phase;
      void main(){
        vec3 N=normalize(n);
        float edge=max(0.,dot(N,normalize(eye)));
        float swirl=sin(5.*N.x+phase+sin(7.*N.y-4.*life))*.13;
        float falloff=smoothstep(.03,1.,edge+swirl);
        float density=.235*falloff*falloff*(1.-smoothstep(.37,1.,life));
        gl_FragColor=vec4(.81,.845,.87,density);
      }`});return i.material=r,{mesh:i,name:n,t:(62+e*4)/30,track:s.createInterpolant(),anchor:null}}function Vi(i,t){return new Zt(i).multiplyScalar(t)}var Gu=class{constructor(t,e,n,s){this.group=new Xe,this.body=Du(t.scene),this.cue=e.clone(),this.shadow=n,this.group.add(this.body,this.cue,this.shadow),this.footShadows=["LeftFoot","RightFoot"].map(a=>{let l=n.clone();return l.material=n.material.clone(),l.scale.set(.144,1,.225),this.group.add(l),{disc:l,joint:a}}),this.mixer=new Tl(this.body),this.reference=MA(t.animations),this.actions={};let r=(a,l,c)=>{let h=this.mixer.clipAction(new ns(l,a.duration,c)).play();h.paused=!0,this.actions[l]=h};for(let a of t.animations)if(a.name==="Idle"||dm.includes(a.name)||T_.includes(a.name))r(a,a.name,a.tracks.filter(l=>!ku.test(l.name)&&!Bu.test(l.name))),r(a,a.name+"Grip",a.tracks.filter(l=>!ku.test(l.name)&&Bu.test(l.name))),r(a,a.name+"Upper",a.tracks.filter(l=>ku.test(l.name))),a.name==="Idle"&&r(a,"FreeArm",a.tracks.filter(l=>fm.test(l.name)));else if(a.name==="Throw")r(a,"Throw",a.tracks.filter(l=>Bu.test(l.name)&&!fm.test(l.name)&&!pm.test(l.name))),r(a,"Stock",a.tracks.filter(l=>fm.test(l.name))),r(a,"DartTips",a.tracks.filter(l=>pm.test(l.name)));else if(a.name==="TakeDarts")r(a,"TakeDarts",a.tracks.filter(l=>pm.test(l.name)));else if(Object.values(A_).includes(a.name))r(a,a.name,a.tracks.filter(l=>Bu.test(l.name)));else if(a.name==="Smoke"||a.name==="Drink"||a.name==="Swirl")r(a,a.name,a.tracks.filter(l=>ku.test(l.name)));else if(a.name==="RailAim"){let l=a.tracks.filter(h=>/^(Spine|Neck|Head)\.quaternion$/.test(h.name)).map(h=>h.clone()),c=_l.makeClipAdditive(new ns(a.name,a.duration,l));this.actions.RailAim=this.mixer.clipAction(c).play(),this.actions.RailAim.paused=!0}else r(a,a.name,a.tracks);this.parts=[],this.heldDarts=[],this.gaitWeights=dm.map(()=>0),this.bones={},this.materials={},this.body.traverse(a=>{if(a.isBone&&(this.bones[a.name]=a),a.userData.joint&&this.parts.push(a),a.isMesh){let l=a.material.name;a.material=this.materials[l]??=s(a.material.clone()),a.material.userData.fibers||(a.material.vertexColors=!1),a.castShadow=!a.material.transparent,a.receiveShadow=!0,a.frustumCulled=!1}}),this.cue.traverse(a=>{if(!a.isMesh)return;let l=a.material.name;a.material=this.materials[l]??=s(a.material.clone()),a.castShadow=!0,a.receiveShadow=!0}),this.cue.traverse(a=>{a.isMesh&&a.material===this.materials.Chalk&&(a.geometry=zx())}),this.materials.Chalk.color.set(16777215),this.materials.Chalk.roughness=.9,this.materials.Chalk.map=Gl(0),Gx(this.cue,this.materials);let o=t.animations.find(a=>a.name==="Smoke");this.puffs=Array.from({length:7},(a,l)=>CA(this.body.getObjectByName("Puff"+l),o,l)),this.poseJoints=["Head","Spine","LeftArm","LeftFore","LeftHand","RightArm","RightFore","RightHand"].map(a=>({joint:this.bones[a],rest:this.bones[a].quaternion.clone()})),this.previousPosition=new L,this.aimWeight=0,this.stride=0,this.lastAim=null}dress(t,e){let n=JSON.stringify(t)+":"+e;if(this.lastStyle===n)return;this.lastStyle=n;let s=oo.options.tone[t.tone],r=oo.options.dye[t.dye],o=oo.options.color[t.color],a=oo.options.wash[t.wash],l={Skin:s,WarmSkin:Vi(s,.53),Mouth:Vi(s,.23),Hair:r,HairLight:Vi(r,1.48),HairFade:Vi(r,1.36),Strands:Vi(r,1.39),Coils:Vi(r,1.45),Brow:Vi(r,t.dye===3||t.dye===4?.175:.64),Jacket:o,Trim:Vi(o,.32),Trousers:a,Pockets:Vi(a,1.4),Knit:Vi(o,.41),KnitBand:Vi(o,.75)},c=(0,oo.finishFor)(e,t);["Shaft","Butt","Binding","Ferrule","Point"].forEach((h,u)=>{l["Cue"+h]=c[u]});for(let[h,u]of Object.entries(l))this.materials[h]?.color.set(u);this.materials.HairFade?.scalp?.set(s)}update(t,e,n,{first:s=!1,menu:r=!1,snap:o=!1,rebind:a=!1}={}){if(this.glass=null,this.heldDarts.length=0,this.group.visible=!!t,!t)return;if(a){this.fit=this.lastAim=this.lastLine=null,this.actions.RailAim.enabled=!1,this.stride=0;for(let ot of this.puffs)ot.anchor=null}this.dress(t.look,t.skin),this.materials.Chalk.map=Gl(t.wear??0);let l=t.aim,c=l&&this.lastAim&&["x","y","angle","side","lift","table"].every(ot=>l[ot]===this.lastAim[ot]),h=l&&(c?this.lastLine:(l.pool?Fa.eight:Fa).lineOfCue(l,l.angle,l.side,l.lift)),u=!l||Dd(h)<=_o-Cd,d=s||u?l:null,f=d?.stroke,g=f!=null&&f>=0,_=n/.46;this.aimWeight=o?+!!d:qt(this.aimWeight+(d?_:-_),0,1),g&&(this.aimWeight=Math.max(this.aimWeight,Math.min(1,f/(qn-2/30)))),d&&(c||(this.fit=null),this.lastAim={...d},this.lastLine=h);let p=Dn(this.aimWeight),m=this.lastAim,y=!d&&t.act&&A_[t.act.kind],E=y==="Chalk",v=y==="Throw"&&!!this.bones.DartControl;this.dartOwner=v?t.id:null;let T=y?t.act.time:0,b=v?1:y?Dn(qt((E?Math.min(T,2.6-T):T)*3.9,0,1)):0,x=!y&&!d&&t.drink>=0&&t.drink<ci.drinkTime&&!!ci.barSpots[t.bar],S=!y&&!x&&!d&&t.smoke>=0&&t.smoke<4.6,I=t.walking&&!r&&!t.sit,C=a?1:1-Math.exp(-n*17),F=(Math.atan2(t.left||0,t.forward??1)*4/Math.PI+8)%8,k=.327-.156*Math.abs(t.left||0);I&&(this.stride+=n*(t.speed||(0,ci.walkSpeed)(t.forward??1,t.slow))*.8/(4*k));let N=Math.min(1,this.aimWeight*5),B=S?qt(Math.min(t.smoke,4.6-t.smoke)*8,0,1):0,X=x?qt(Math.min(t.drink,ci.drinkTime-t.drink)*6,0,1):0,Q=t.sit?Dn(qt(t.sitTime/.23,0,1)):0,z=(ot,Tt,Ut)=>{let P=this.actions[ot];P.enabled=Ut>1e-4,P.enabled&&(P.time=Math.min(P.getClip().duration,Math.max(0,Tt)),P.setEffectiveWeight(Ut))},$=(ot,Tt,Ut)=>{z(ot,Tt,Ut*(1-N)),z(ot+"Grip",Tt,Ut*(1-N)*(1-b)),z(ot+"Upper",Tt,Ut*(1-N)*(1-B-X)*(1-b))},K=1;for(let ot=0;ot<8;ot++){let Tt=Math.abs(ot-F),Ut=I?Math.max(0,1-Math.min(Tt,8-Tt)):0,P=this.gaitWeights[ot]=ro(this.gaitWeights[ot],Ut,C);K-=P,$(dm[ot],this.stride%.8,P*(1-Q))}$("Idle",e%4.8,Math.max(0,K)*(1-Q));for(let ot of T_)$(ot,t.sitTime,t.sit===ot?Q:0);z("Smoke",S?t.smoke:0,B);let st=!v||t.act.remaining===1?0:t.act.remaining===3?1:1-Dn(qt((T-.59)/.276,0,1));z("Stock",T,st),z("FreeArm",e%4.8,v?1-st:0);let yt=v&&t.act.pickup!=null,At=v&&t.act.remaining===1?Dn(qt((T-.37)/.415,0,1)):0,le=this.actions.TakeDarts?yt?1:At:0;this.actions.TakeDarts&&z("TakeDarts",yt?t.act.pickup*this.actions.TakeDarts.getClip().duration:0,le),z("DartTips",T,v?1-le:0);for(let ot of["Chalk","Splash","Throw","Pause"]){let Tt=this.actions[ot].getClip().duration,Ut=ot==="Throw"?Math.min(Tt,T):T%Tt;z(ot,Ut,y===ot?b:0)}let Z=x&&t.swirl,wt=Z?(Math.atan2(Z.y,Z.x)/Pi+1)%1:0,Dt=Z?Math.min(1,Math.hypot(Z.x,Z.y))*Dn(qt(1-Math.min(Math.abs(t.drink-ci.holdTime),Math.abs(t.drink-ci.sipEnd))*4,0,1)):0;z("Drink",x?t.drink:0,X*(1-Dt)),z("Swirl",wt*this.actions.Swirl.getClip().duration,X*Dt);let Jt=g?Dn(qt((this.aimWeight-.48)/.52,0,1)):0;z("TakeAim",this.aimWeight*this.reference.duration,N*(1-Jt)),z("Stroke",f??0,N*Jt),m&&z("RailAim",.5,N*R_(this.lastLine.angle));let rt=this.bones;for(let{joint:ot,rest:Tt}of this.poseJoints)ot.quaternion.copy(Tt);this.mixer.update(0);for(let{joint:ot,rest:Tt}of this.poseJoints)Tt.copy(ot.quaternion);let ee=t.bodyAngle??t.a;(!y||v)&&!S&&!x&&!r&&(t.sit&&rt.Head.rotateY(qt(Math.atan2(Math.sin(ee-t.a),Math.cos(ee-t.a)),-1.2,1.2)),rt.Head.rotateX((1-p)*qt(t.pitch-.14,-.43,.67)));let ne=m&&p>0?vA(m,rt.DrawControl.position.z,this.lastLine):null,O=this.body.position.set(t.x,0,t.y),Y=this.body.quaternion.copy(zu(ee));ne&&(O.lerp(ne.stance,p),Y.slerp(ne.rotation,p)),this.body.updateMatrixWorld(!0),this.shadow.position.set(O.x,.0136,O.z),this.shadow.scale.set(.465,1,.39),this.shadow.rotation.set(0,IA(Y),0);let et=E?ro(.61,rt.ChalkControl.position.z,b):.61;if(ne){let{turn:ot,leftShift:Tt,rightShift:Ut}=this.fit??=bA(rt,ne,this.reference);rt.Spine.quaternion.premultiply(new Wt().setFromAxisAngle(wi,ot*p)),rt.Spine.updateWorldMatrix(!1,!0),ne.bridge.addScaledVector(ne.axis,Tt),ne.grip.addScaledVector(ne.axis,Ut);let P=tc.clone().applyQuaternion(ne.handRotation).add(ne.grip).sub(ne.tip).dot(ne.axis),ae=p===1?1:SA(ne,this.reference,this.aimWeight,O,Y);et=ro(.61,P,ae);let Vt=Dn(qt(this.aimWeight*7,0,1)),Qt=(Lt,R,M)=>new L(Lt,R,M).applyQuaternion(Y).add(O),at=Qt(-.29,ro(1,1.58,p),-.34),me=Qt(.85,ro(.97,1.42,p),ro(-.22,.49,p)),Ft=lo.clone().applyQuaternion(Y).lerp(wi.clone().addScaledVector(ne.axis,.58),p);if(p<1){let Lt=rt.RightArm.getWorldPosition(new L),R=Math.min(.134,1-this.aimWeight),M=ne.grip.distanceTo(Lt);if(M<R){let G=new L(-1,.74,-.23).normalize().applyQuaternion(Y);ne.grip.addScaledVector(G,R*Dn(1-M/R))}}ao(rt.RightArm,rt.RightFore,rt.RightHand,ne.grip,at,ne.handRotation,Vt,null,1.065),ao(rt.LeftArm,rt.LeftFore,rt.LeftHand,ne.bridge,me,ne.bridgeRotation,Vt,Ft,1.065)}let nt=s&&S&&!ne,dt,ut;if(nt||s&&x||v){let ot=v?zu(t.a):Y.clone();dt=new L(0,ma+(t.eyeOffset||0),xm(t.pitch)).applyQuaternion(ot).add(O),ut=ot.multiply(new Wt().setFromAxisAngle(lo,v?t.pitch:Math.min(t.pitch,1.26)))}if(v&&EA(rt,t,O,Y,dt,ut,this.heldDarts),nt&&B===1){let ot=rt.SmokeControl,Tt=qt((ot.scale.x-.001)/.999,0,1);if(Tt>1e-4){let Ut=ut.clone().multiply(ot.quaternion),P=ot.position.clone().applyQuaternion(ut).add(dt),ae=P.clone().sub(S_.clone().applyQuaternion(Ut)),Vt=new L(.57,1.09+(t.eyeOffset||0),.22).applyQuaternion(Y).add(O),{elbow:Qt,end:at}=C_(rt.LeftArm,rt.LeftFore,rt.LeftHand,ae,Vt),me=gm(Ut,Qt,at).rotateTowards(Ut,Math.PI/4);ae.copy(P).sub(S_.clone().applyQuaternion(me)),ao(rt.LeftArm,rt.LeftFore,rt.LeftHand,ae,Vt,me,Tt)}}let Et=x&&t.drink>=23/30&&t.drink<=111/30;if(x&&!Et&&(t.drink<23/30||Math.hypot(t.x-ci.barSpots[t.bar].x,t.y-ci.barSpots[t.bar].y)<.12)&&(this.glass={index:t.bar,kind:t.kind||0,fill:1-.27*(t.swirl?.sips||0)}),x&&X===1){let ot=rt.GlassControl,Tt=rt.SipControl,Ut=qt((ot.scale.x-.001)/.999,0,1),P=Dn(qt((ot.position.y-1.277)/.16,0,1)),ae=ot.position.clone().applyQuaternion(Y).add(O);ae.y+=P*(t.eyeOffset||0);let Vt=Y.clone().multiply(ot.quaternion);if(s){let Ft=qt((Tt.scale.x-.001)/.999,0,1);ae.lerp(Tt.position.clone().applyQuaternion(ut).add(dt),Ft)}let Qt=Vt.clone().multiply(jl),at=ae.sub(w_.clone().applyQuaternion(Qt));if(s){let Ft=rt.LeftArm.getWorldPosition(new L),Lt=at.distanceTo(Ft),R=rt.LeftFore.position.length()+rt.LeftHand.position.length()-.08;if(Lt>R){let M=R+.04*(1-Math.exp((R-Lt)/.04));at.lerp(Ft,1-M/Lt)}}let me=new L(.596,1.202+(t.eyeOffset||0),-.1).applyQuaternion(Y).add(O);if(Ut>0&&ao(rt.LeftArm,rt.LeftFore,rt.LeftHand,at,me,Qt,Ut),Et){let Ft=rt.LeftHand.localToWorld(w_.clone()),Lt=rt.LeftHand.getWorldQuaternion(new Wt).multiply(jl.clone().invert()),R=Z?.phase==="lower"?0:qt((1-ot.scale.y)/.31,0,1),M=1-.27*((Z?.sips||0)+R);this.glass={index:t.bar,kind:t.kind||0,fill:M,swirl:Z,matrix:new Gt().makeRotationFromQuaternion(Lt).setPosition(Ft)}}}!r&&!y&&p<.72&&RA(rt,O,Y,et),this.cue.visible=!y||E;let ft=rt.RightHand.localToWorld(tc.clone());rt.RightHand.getWorldQuaternion(this.cue.quaternion).multiply(jl);let Nt=wi.clone().applyQuaternion(this.cue.quaternion);Nt.y<-.01&&(et=qt(_o-(ft.y-.026)/-Nt.y,et,_o)),this.cue.position.copy(ft).addScaledVector(Nt,-et),!u&&ne&&p===1&&(this.cue.position.copy(ne.tip),this.cue.quaternion.copy(ne.handRotation).multiply(jl));for(let{disc:ot,joint:Tt}of this.footShadows){if(ot.visible=!s||!ne,!ot.visible)continue;let Ut=rt[Tt],P=Ql.clone().applyQuaternion(Ut.getWorldQuaternion(new Wt));Ut.getWorldPosition(ot.position),ot.material.uniforms.amount.value=.74*qt((.236-ot.position.y)/.13,0,1),ot.position.addScaledVector(P,.059),ot.position.y=.0139,ot.rotation.y=Math.atan2(P.x,P.z)}let kt=st>.5?5:p>.36?1:S?2:x&&t.drink>=19/30&&t.drink<=115/30?3:E&&b>.16?4:0;for(let ot of this.parts){let{slot:Tt,variant:Ut,joint:P}=ot.userData,ae=Tt==="darts"?v:ot.name==="Grip"?!v:Tt==="hand"?Ut===kt:Tt==="vapour"?S&&t.smoke>2:!Tt||t.look[Tt]===Ut;s&&!P.startsWith("Vapour")&&(ae=ae&&(ne?/^Left(Arm|Fore|Hand)$/.test(P):!/^(Head|Eyes|Neck)$/.test(P))),ot.visible=ae&&(!s||u)}for(let ot of this.puffs){let Tt=(t.smoke-ot.t)/1.7;if(ot.mesh.visible=S&&Tt>0&&Tt<1,!ot.mesh.visible){ot.anchor=null;continue}(!ot.anchor||Tt<ot.life)&&(ot.rotation=nt?ut:Y.clone(),ot.anchor=nt?dt.clone().sub(wi.clone().multiplyScalar(ma).applyQuaternion(ut)):O.clone().setY(rt.Hips.position.y-.933),ot.velocity=O.clone().sub(this.previousPosition).divideScalar(Math.max(.001,n)),(o||!I||ot.velocity.length()>3)&&ot.velocity.set(0,0,0)),ot.life=Tt,ot.mesh.material.uniforms.life.value=Tt,rt[ot.name].position.fromArray(ot.track.evaluate(t.smoke)).applyQuaternion(ot.rotation).add(ot.anchor).addScaledVector(ot.velocity,.49*(1-Math.exp(-Tt*1.7/.49))).sub(O).applyQuaternion(Y.clone().invert())}this.previousPosition.copy(O)}};function IA(i){return 2*Math.atan2(i.y,i.w)}function I_(i){let t=i.children.find(u=>u.name.startsWith("SideMatchTable")&&u.position.x>4);if(!t)throw Error("Missing right-hand table");let e=new Xe;e.name="EightTable",e.rotation.y=Math.PI/2,e.position.x=5.22,i.add(e);let{A:n,B:s,rails:r,holes:o}=Fa.eight;function a(u,d,f,g,_,p="Wood"){let m=new Ps({color:_,roughness:.48});m.name=p;let y=new ze(u,m);y.position.set(d,Ti+g,f),e.add(y)}function l(u,d,f,g,_,p,m,y){a(new ar(g,p,_),u,d,f,m,y)}let c=4726807,h=12423254;for(let u of[-1,1])for(let d of[-1,1])l(u*1.08,d*.48,-.52,.185,.76,.185,c),l(u*1.08,d*.48,-.818,.19,.023,.19,h);l(0,0,-.139,2*n+.18,.245,2*s+.18,c),l(0,0,-.205,2*n+.19,.011,2*s+.19,h),l(0,0,-.012,2*n+.09,.024,2*s+.09,1206406,"Cloth"),l(-n/2,0,16e-5,.0015,25e-5,2*s,9025215);for(let{x:u,y:d,X:f,Y:g,n:_,m:p}of r){let T=function(b,x,S,I,C,F){l(m-b*_,y-b*p,S,E+Math.abs(_)*x,I,v+Math.abs(p)*x,C,F)},m=(u+f)/2,y=(d+g)/2,E=Math.abs(f-u),v=Math.abs(g-d);T(.024,.048,.019,.042,873322,"Cloth"),T(.096,.096,.008,.075,c),T(.132,.003,.046,.001,h);for(let b of[-.25,0,.25])l(m-.09*_+b*E,y-.09*p+b*v,.046,.011,.001,.011,16640708)}for(let[u,d,f]of o)a(new $o(f+.014,f+.014,.008,36),u,d,.004,3547420),a(new $o(f,f,.002,36),u,d,.008,461584);return e.visible=!1,{g:e,old:t}}var _m=we(Fn(),1),Qn=we(Fn(),1);var Hs=we(Fn(),1),PA=Hs.R*2+8e-4,ec=1/120,LA=(2*Hs.R)**2;function DA(i,t,e,n){let s=i.distanceToSquared(e.position);if(s<LA)return!0;if(t.path===e.path||s>.34**2||e.position.x<-1.989)return!1;let r=Math.min(e.t+.22,e.path.stops[0]);for(let o=e.t+ec;o<=r;o+=ec)if(n.fromArray(e.path.pos.evaluate(o)),i.distanceToSquared(n)<(2*Hs.R+5e-4)**2)return!0;return!1}function NA(i,t){let e=a=>i.tracks.find(l=>l.name==="Route"+t+"."+a),n=e("position"),s=n.createInterpolant(),r=e("quaternion").createInterpolant();return{stops:Array.from({length:16},(a,l)=>{let c=-.56+l*PA;for(let h=1;h<n.times.length;h++){let u=n.values[3*h+2];if(n.values[3*h]<-1.989&&u<=c+1e-6){let d=n.values[3*h-1],f=(0,Hs.clamp)((d-c)/(d-u),0,1);return n.times[h-1]+f*(n.times[h]-n.times[h-1])}}throw Error("Missing tray stop "+t+"/"+l)}),pos:s,rot:r}}var Wu=class{constructor(t){let e=t.animations.find(n=>n.name==="Travel");this.routes=Array.from({length:6},(n,s)=>NA(e,s)),this.reset()}reset(){this.items=new Map,this.arrived=0,this.acc=0}drop(t){if(this.items.has(t.id))return;let e=this.routes[t.pocket],n=new Wt().fromArray(t.orientation),s=[...this.items.values()].some(r=>r.path===e&&r.t<.15);this.items.set(t.id,{id:t.id,path:e,t:0,order:t.order,slot:null,waiting:s,start:new L(t.x,.9+Hs.R,t.y),position:new L(t.x,.9+Hs.R,t.y),base:n.clone(),quaternion:n.clone()})}snapshot(){let t=new Map;for(let[e,n]of this.items)t.set(e,{...n,position:n.position.clone(),quaternion:n.quaternion.clone()});return{items:t,acc:this.acc,arrived:this.arrived}}resume(t){Object.assign(this,t)}restore(t,e){this.reset();let n=t.filter(o=>o.dead).sort((o,a)=>o.order-a.order);if(!n.length)return;let r=n[0].potted;for(let o of n)Number.isFinite(r)&&this.advance(Math.min(12,(o.potted-r)*.001)),this.drop(o),r=o.potted;this.advance(e&&r?(0,Hs.clamp)((e-r)*.001,0,12):12)}advance(t){if(this.arrived===this.items.size)return;let e=[...this.items.values()];this.acc+=t;let n=new L,s=new L;for(;this.acc+1e-8>=ec;){this.acc-=ec,e.sort((r,o)=>r.path.stops[0]-r.t-(o.path.stops[0]-o.t)||r.order-o.order);for(let r=0;r<e.length;r++){let o=e[r];if(o.slot!==null)continue;let a=o.path.stops[this.arrived],l=Math.min(a,o.t+ec);n.fromArray(o.path.pos.evaluate(l)),l<.145&&n.lerp(o.start,1-l/.145);let c=!1;for(let h=0;h<r;h++){let u=e[h];if(u.slot===null&&DA(n,o,u,s)){c=!0;break}}c||(o.waiting=!1,o.t=l,o.position.copy(n),o.quaternion.fromArray(o.path.rot.evaluate(l)).multiply(o.base),l>=a&&(o.slot=this.arrived++))}if(this.arrived===e.length){this.acc=0;break}}}};var Xu=class{constructor(t,e){this.id=e,this.returns=new Wu(t),this.clear()}clear(){this.rev=-1,this.engine=this.pool?_m.default.eight:_m.default,this.q=this.engine.rack(),this.aim=this.run=null,this.returns.reset()}receive(t,e){if(this.aim=t.aim,t.rev===this.rev||!t.q)return;let n=t.last;this.rev=t.rev,this.run=null,n&&t.opening&&t.wait?(this.q=(0,Qn.copyBalls)(t.opening),this.pool||this.returns.restore(this.q,n.started),this.run={a:n,player:t.players[n.me],end:t.q,elapsed:0,ticks:0,hit:!1},this.advance(e,0)):(this.q=t.q,this.pool||this.returns.restore(this.q,e))}advance(t,e,n){let s=this.run;if(!s){this.returns.advance(e);return}let{a:r}=s,o=Math.max(s.elapsed,(t-r.started)*.001);if(o<Qn.strokeEnd&&n?.set(s.player,{...r,angle:r.aimAngle??r.angle,table:this.id,stroke:o}),!s.hit&&(this.returns.advance(Math.min(o,Qn.contactTime)-s.elapsed),o>=Qn.contactTime)){s.hit=!0;let c=this.q.find(h=>h.id===r.id);this.engine.strike(c,r.angle,r.speed,r.side,r.lift)}if(s.elapsed=o,!s.hit)return;let a=Math.min(r.steps,Math.floor((o-Qn.contactTime)/Qn.dt)),l=0;for(;s.ticks<a;)s.ticks++,l++,this.engine.step(this.q,c=>{this.returns.advance(l*Qn.dt),l=0,this.pool||this.returns.drop(c)});this.returns.advance(l*Qn.dt),s.ticks===r.steps&&(this.run=null,this.q=s.end,!this.pool&&(!r.contact||o>Qn.contactTime+r.steps*Qn.dt+.15)&&this.returns.restore(this.q,t))}};var Xs=we(Gs(),1);var Yu=we(pr(),1),_r=we(Fn(),1),Nn=we(Gs(),1),nc=we(ca(),1),P_=[12010041,3373424,13732917],UA=i=>i*i*(3-2*i),FA=/^(OldDisc|Disc|Pickup|Gripper)$/,L_=/^(Machine|OldDisc|Disc|Pickup|Gripper|Staff|Tap|Volley|DoorWest|DoorEast)$/,OA=i=>Yu.barSpots[i].x-Yu.layout.coasterLeft,kA=new L(0,0,1),D_=new Wt().setFromAxisAngle(new L(1,0,0),Math.PI/2);function co(i,t,e){let n=i.animations.find(r=>r.name===t),s=[];for(let r of n.tracks){let[o,a]=r.name.split(".");if(!e(o))continue;let l=i.scene.getObjectByName(o);s.push({value:l[a],sampler:r.createInterpolant()})}return r=>{let o=(0,_r.clamp)(r,0,n.duration);for(let a of s)a.value.fromArray(a.sampler.evaluate(o))}}var qu=class{constructor(t,e,n){this.group=t.scene,Hu(this.group,"Service"),this.colors={};let s=o=>this.group.getObjectByName(o);this.group.traverse(o=>{o.isMesh&&(this.colors[o.material.name]=o.material=e(o.material),o.receiveShadow=!0)}),this.staff=s("Staff"),this.machine=s("Machine"),this.tap=s("Tap"),this.tap.position.set(-2.509,1.112,7.42),this.bottle=s("BottleGuide"),this.water=s("Stream"),this.glass=s("ServeGlass"),s("GlassProxy").visible=!1,this.cubes=[s("CubeA"),s("CubeB")],this.idle=co(t,"Tend",o=>!L_.test(o)),this.pour=co(t,"Serve",o=>!L_.test(o)),this.swap=co(t,"Select",o=>FA.test(o)),this.spray=co(t,"Water",o=>o==="Tap"),this.needle=s("Pickup"),this.arm=s("Gripper"),this.old=s("OldDisc"),this.vinyl=s("Disc");let r=n.getObjectByName("Spindle");this.swap(Nn.recordChange*.001),r.getWorldQuaternion(this.machine.quaternion),r.getWorldPosition(this.machine.position).sub(this.vinyl.position.clone().applyQuaternion(this.machine.quaternion)),this.door=co(t,"OpenDoor",o=>o==="DoorWest"||o==="DoorEast"),this.leaf=s("DoorEast"),this.doorTime=0,this.hold=0,this.door(0),this.volley=s("Volley"),this.flight=co(t,"Flight",o=>o==="Volley"),this.dart=s("Dart"),this.dart.removeFromParent(),this.dartPieces=[],this.inHand=new Map,n.getObjectByName("DartRack")&&(this.recover=co(t,"RecoverDart",o=>o==="Volley"),this.sockets=[0,1,2].map(o=>n.getObjectByName("DartSocket"+o).getWorldPosition(new L)),this.setCapacity(12)),this.staff.position.set(0,0,-4.88),this.previousX=0,this.start=0}bartender(t,e,n){let s=t.find(u=>e>=u.start&&e<u.start+Nn.serving),r=s?(e-s.start)*.001:0,o=s?.start;this.order!==o&&(this.order=o,this.previousX=this.staff.position.x,this.start=e);let a=s?r:(e-this.start)*.001,l=s?OA(s.spot):0,c=UA((0,_r.clamp)(a/(s?.97:2.4),0,1));this.staff.position.x=this.previousX+(l-this.previousX)*c,this.staff.position.y=.016*Math.abs(Math.sin(c*4*Math.PI)),s?this.pour(r):this.idle(n%6),this.bottle.visible=!!s&&r>1.05&&r<5.12,this.water.visible=!!s&&r>2.27&&r<4.17;for(let u of this.cubes)u.visible=!!s&&r>4.67&&r<6.12;s&&(this.colors.Pour.color.set(Nn.drinks[s.kind].color),this.colors.Pour.emissive.set(Nn.drinks[s.kind].color).multiplyScalar(.18),this.colors.Decanter.color.set(Nn.drinks[s.kind].color).multiplyScalar(.47));let h=[];for(let u of t){let d=(e-u.start)*.001;if(d<1.064)continue;let f;if(d<Nn.serving*.001){if(!s||s.id!==u.id)continue;f=new Gt().makeTranslation(...this.glass.getWorldPosition(new L).toArray())}h.push({index:u.spot,kind:u.kind,matrix:f,ice:d>=6.12,fill:d>=Nn.serving*.001?1:(0,_r.clamp)(this.glass.scale.x,0,1)})}return h}turntable(t,e){let n=t?e-t.start:0;if(this.swap(t?n*.001:0),this.old.visible=!!t&&t.previous>=0&&n<2050,this.vinyl.visible=!!t&&n>=2170,this.arm.visible=!!t&&n<=Nn.recordChange,!t){this.needle.rotation.y=1.38;return}if(this.colors.LabelB.color.set(P_[t.track]),this.old.visible&&this.colors.LabelA.color.set(P_[t.previous]),n>Nn.recordChange){this.vinyl.rotateY(-(n-Nn.recordChange)*Math.PI/900);let s=(0,_r.clamp)((n-Nn.recordChange)/(Nn.records[t.track].duration*1e3),0,1);this.needle.rotateY(-.39*s)}}setCapacity(t){for(let e of this.dartPieces)e.removeFromParent(),e.dispose();this.capacity=t,this.dartPieces=[],this.dart.traverse(e=>{if(!e.isMesh)return;let n=new yi(e.geometry,e.material,t);n.frustumCulled=!1,n.count=0,this.group.add(n),this.dartPieces.push(n)})}board({darts:t,dartSets:e},n,s,r){if(!this.sockets||!e.length&&this.rackOnly)return;this.rackOnly=!e.length;let o=new Map(e.map(p=>[p.id,p])),a=3*(o.size+1);a>this.capacity&&this.setCapacity(Math.max(a,this.capacity*2));let l=new Gt,c=0,h=(p,m)=>{l.makeRotationFromQuaternion(m).setPosition(p);for(let y of this.dartPieces)y.setMatrixAt(c,l);c++};if(!o.has(r)&&e.every(p=>n-p.taken>640&&(!p.returnAt||n<p.returnAt)))for(let p of this.sockets)h(p,D_);let d=(p,m,y,E)=>{this.recover(E*.6);let v=this.volley.position;p.lerp(this.sockets[y],v.z),p.y+=v.y,p.x+=v.x*(y-1),m.slerp(D_,v.z),h(p,m)};for(let p of s){if(!p.group.visible||!p.heldDarts.length)continue;let m=o.get(p.dartOwner);if(m){this.inHand.set(m.id,p.heldDarts.slice());for(let y of p.heldDarts)h(y.position,y.direction)}}for(let[p,m]of this.inHand){let y=o.get(p);if(!y){this.inHand.delete(p);continue}if(!y.cancelled)continue;let E=(0,_r.clamp)((n-y.returnAt)/nc.resetTime,0,1),v=3-t.filter(T=>T.id===p).length;m.forEach(({position:T,direction:b},x)=>{x>=m.length-v&&d(T.clone(),b.clone(),3-m.length+x,E)})}let f=new L,g=new L,_=new Wt;for(let p of t){if(n<p.start)continue;let m=(0,nc.dartFlight)(p,n);if(f.set(m.x,m.y,m.z),g.set(m.vx,m.vy,m.vz).normalize(),this.flight(m.t),_.setFromUnitVectors(kA,g).multiply(this.volley.quaternion),p.returnAt&&n>=p.returnAt){let y=p.slot*50,E=(0,_r.clamp)((n-p.returnAt-y)/(nc.resetTime-100),0,1);d(f,_,p.slot,E)}else h(f,_)}for(let p of this.dartPieces)p.count=c,p.instanceMatrix.needsUpdate=!0}entrance(t,e){t.some(n=>n&&Math.hypot(n.x,n.y-5.87)<2.06)?this.hold=.43:this.hold=Math.max(0,this.hold-e),this.doorTime=(0,_r.clamp)(this.doorTime+(this.hold?e:-e),0,.7),this.door(this.doorTime)}get doorGap(){return Math.max(0,this.leaf.position.x-.529)}update(t,e,n,s,r,o=[]){return this.entrance(s,r),this.turntable(t.record,e),this.board(t,e,o,s[0]?.id),this.tap.visible=s.some(a=>a?.act?.kind==="wash"),this.tap.visible&&(this.spray(n%1.6),this.tap.position.set(-2.509,1.112,7.42)),this.bartender(t.orders,e,n)}};function U_(i){let e=document.createElement("canvas");e.width=e.height=256*4;let n=e.getContext("2d",{alpha:!1});n.fillStyle=n.strokeStyle="#fff",n.lineJoin="round",n.lineWidth=6;for(let r=1;r<i.length;r++){let o=i[r].children,a=u=>o.find(d=>d.material.name===u).geometry,{index:l,attributes:{position:c}}=a("PipDigit"),h=256/(2*a("PipInk").boundingBox.max.x);n.setTransform(1,0,0,1,256*(r%4+.5),256*(Math.floor(r/4)+.5)),n.beginPath();for(let u=0;u<l.count;u+=3){let d=l.getX(u),f=l.getX(u+1),g=l.getX(u+2);c.getY(d)<0||(n.moveTo(c.getX(d)*h,c.getZ(d)*h),n.lineTo(c.getX(f)*h,c.getZ(f)*h),n.lineTo(c.getX(g)*h,c.getZ(g)*h),n.closePath())}n.fill(),n.stroke()}let s=new fl(e);return s.anisotropy=4,s}var BA=`
  vec3 ray=normalize(-vViewPosition);
  float along=dot(ballCentre,ray);
  vec3 axis=ray*along-ballCentre;
  float radius=ballRadius;
  float distanceToAxis=length(axis);
  float width=max(.000001,length(vec2(dFdx(distanceToAxis),dFdy(distanceToAxis))));
  float coverage=clamp(.5+(radius-distanceToAxis)/width,0.,1.);
  if(coverage<=0.)discard;
  float front=sqrt(max(0.,radius*radius-dot(axis,axis)));
  normal=normalize(axis-front*ray);
  diffuseColor.a*=coverage;
  gl_FragDepth=depthRange.x+depthRange.y/(ray.z*(along-front));
`,zA=`
  vec3 n=printFrame*(vec4(normal,0.)*viewMatrix).xyz;
  vec2 spot=vec2(n.x,n.y*sign(n.z))/spotRadius;
  float d=length(spot);
  float aa=max(.0001,length(vec2(dFdx(d),dFdy(d))));
  float mask=clamp(.5+(1.-d)/aa,0.,1.);
  vec2 uv=atlasCell+clamp(.5+.5*spot,.015,.985)*.25;
  float digit=smoothstep(.15,.83,texture2D(numberMask,uv).r);
  vec3 enamel=gl_FragColor.rgb;
  if(poolKind>1.5 && poolKind<2.5)enamel=mix(enamel,vec3(.96,.95,.90),smoothstep(.535,.56,abs(n.y)));
  if(poolKind>.5)mask=poolKind>2.5?0.:mask;
  vec3 ink=vec3(.026,.030,.045)+enamel*(.075+.13*smoothstep(.7,1.,enamel.b));
  vec3 paper=mix(vec3(1.,.992,.957),min(vec3(1.),enamel),.26);
  gl_FragColor.rgb=mix(enamel,poolKind>.5?mix(paper,ink,digit):mix(ink,paper,digit),mask);
`,ym=new Wt().setFromAxisAngle(new L(1,0,0),-Math.PI/2),vm=new Gt,Ku=new Wt,Mm=new Wt,N_=new L,GA=new L,VA=new Wt().setFromEuler(new xi(-.37,-.115,0)),Zu=class{constructor(t,e,n,s){this.id=e,this.ball=t.children.find(l=>l.material.name===(e?"Ball":"BreakBall")),t.removeFromParent();let r=s.material(this.ball.material.clone());this.ball.material=r,this.base=r.color.clone(),this.ball.name=t.name,this.offset=ym.clone(),this.start=ym.clone(),this.settled=1,this.tilt=new Wt().setFromEuler(new xi(.126*Math.sin(e*1.12),.168*Math.sin(e*4.74),.063*Math.cos(e*3.79))),this.aimWeight=0;let o=this.uniforms={ballRadius:{value:.034},poolKind:{value:0},numberMask:{value:n},atlasCell:{value:new $t(e%4/4,(3-Math.floor(e/4))/4)},printFrame:{value:new oe},depthRange:{value:new $t},spotRadius:{value:0},padding:{value:0}},a=r.onBeforeCompile;r.transparent=!0,r.onBeforeCompile=l=>{a(l),Object.assign(l.uniforms,o),l.vertexShader=`varying vec3 ballCentre; uniform float padding;
`+l.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          ballCentre=modelViewMatrix[3].xyz;
          transformed*=1.+padding;`),l.fragmentShader=`
        varying vec3 ballCentre;
        uniform mat3 printFrame;
        uniform sampler2D numberMask;
        uniform vec2 atlasCell,depthRange;
        uniform float spotRadius,ballRadius,poolKind;
      `+l.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
`+BA).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
`+zA)},r.customProgramCacheKey=()=>"club-ball"}style(t,e){let n=this.uniforms;n.ballRadius.value=e,n.poolKind.value=t?this.id?this.id>8?2:1:3:0,t?this.ball.material.color.set(Mo(this.id)):this.ball.material.color.copy(this.base)}update(t,e,n,s,r,o=!1){let{ball:a,uniforms:l}=this,{near:c,far:h}=t,u=-GA.copy(a.position).applyMatrix4(t.matrixWorldInverse).z,d=be*e*t.projectionMatrix.elements[5]/Math.max(u,c);if(l.depthRange.value.set(h/(h-c),c*h/(h-c)),l.padding.value=.008+1.6/Math.max(3,d),l.spotRadius.value=this.id?qt(.415+2.6/d,.44,.6):.078,this.aimWeight+=qt(+o-this.aimWeight,-r*3,r*3),!this.id||!s)this.offset.copy(ym),this.settled=1;else if(n)this.start.copy(this.offset),this.settled=0;else{N_.setFromMatrixColumn(t.matrixWorld,1),vm.lookAt(t.position,a.position,N_),Mm.setFromRotationMatrix(vm).multiply(Ku.slerpQuaternions(this.tilt,VA,this.aimWeight)),Mm.premultiply(Ku.copy(a.quaternion).invert()),this.settled=Math.min(1,this.settled+r/.36);let f=this.settled;this.offset.slerpQuaternions(this.start,Mm,f*f*(3-2*f))}Ku.multiplyQuaternions(a.quaternion,this.offset),l.printFrame.value.setFromMatrix4(vm.makeRotationFromQuaternion(Ku)).transpose()}};var HA=new Os(-1,1,1,-1,0,1),bm=class extends en{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}},WA=new bm,Ju=class{constructor(t){this._mesh=new ze(WA,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,HA)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Hi;function XA(){if(Hi)return Hi;let i=256,t=new Uint8Array(i*i*4),e=68;function n(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5}let s=Array.from({length:i},n);for(let r=0;r<i;r++){let o=r*Math.PI*2/i;for(let a=0;a<i;a++){let l=a*Math.PI*2/i,c=(r*i+a)*4,h=a+1.6*Math.sin(o+Math.sin(4*l))+.83*Math.sin(2*o+9*l),u=Math.floor(h),d=h-u,f=s[u&255]*(1-d)+s[u+1&255]*d,g=Math.sin(22*l+3*Math.sin(21*o))+Math.sin(22*o+3*Math.sin(13*l)),_=n();t[c]=132+129*f+33*Math.sin(h*.71)+29*_,t[c+1]=130+166*_+41*f,t[c+2]=130+34*g+98*_,t[c+3]=255}}return Hi=new Qi(t,i,i),Hi.wrapS=Hi.wrapT=gi,Hi.generateMipmaps=!0,Hi.minFilter=vi,Hi.magFilter=Je,Hi.anisotropy=4,Hi.needsUpdate=!0,Hi}function F_(i){i.map=XA(),i.roughness=i.name==="HairFade"?.6:i.name==="Coils"?.7:.54,i.scalp=new Zt(12285523)}function O_(i,t){let e=t.userData.fibers,n={short:"g",curl:"b",long:"r"}[e];i.uniforms.scalp={value:t.scalp},i.fragmentShader=`uniform vec3 scalp;
`+i.fragmentShader.replace("#include <map_fragment>",`
      vec3 detail = texture2D(map,vMapUv).rgb;
      float strand = detail.${n};
      ${e==="short"?`
        float cutLength = 1.-smoothstep(.41,.78,vMapUv.y);
        strand = mix(strand,detail.r,cutLength);
      `:""}
      diffuseColor.rgb *= .32+strand*1.35;
      ${e==="short"?`
        float fade = smoothstep(.67,1.,vMapUv.y);
        float stubble = fade*fade*(.085+.28*strand);
        diffuseColor.rgb = mix(diffuseColor.rgb,scalp,stubble);
      `:""}
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor += (.5-strand)*.32;
    `)}var k_=`
float sunMask(vec3 p) {
  float d=7.245-p.x;
  vec2 pane=vec2(p.z-.28*d,p.y+.336*d);
  pane.x-=3.377*clamp(floor(pane.x/3.377+.5),-1.,1.);
  float edge=.018+.009*max(d,0.);
  float arch=length(vec2(pane.x,max(0.,pane.y-2.69)));
  float mask=(1.-smoothstep(1.087-edge,1.087+edge,arch))*smoothstep(1.-edge,1.+edge,pane.y);
  float horizontal=abs(mod(pane.y-1.57+.28,.56)-.28);
  float vertical=abs(mod(pane.x+.1925,.385)-.1925);
  mask*=smoothstep(.007,.036+edge,vertical);
  mask*=mix(smoothstep(.011,.042+edge,horizontal),1.,step(2.77,pane.y));
  return mask*step(0.,d)*(1.-smoothstep(5.42,5.86,p.z));
}`,qA=`
varying vec3 clubPosition;
uniform float daylight;
uniform float clubMenu;
uniform float surfaceType;
`+k_+`
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float lampPool(vec3 p,vec3 center,vec3 shape) {
  vec3 d=(p-center)*shape;
  return 1./(1.+dot(d,d)*2.);
}
vec3 clubLight(vec3 light, vec3 base, vec3 normal) {
  vec3 p=clubPosition;
  vec3 w=abs(p);
  vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz);
  float lampX=mix(3.535,6.77,step(5.15,w.x));
  float lampZ=mix(1.693,4.995,step(3.34,w.z));
  float brass=lampPool(w,vec3(lampX,2.4,5.34),vec3(1.65,.86,1.65))
             +lampPool(w,vec3(6.96,2.4,lampZ),vec3(1.8,.89,1.65));
  float alcove=lampPool(p,vec3(0.,2.46,-5.18),vec3(.39,.8,1.07));
  float wall=p.z<0.?brass+alcove:brass;
  float nearby=length(vec2(w.x-5.22,max(0.,w.z-1.16)));
  float pool=1.-smoothstep(.29,1.93,nearby);
  float table=1.-smoothstep(.24,2.08,length(vec2(max(0.,w.x-1.16),w.z)));
  float hot=max(0.,1.-abs(p.y-.94)*.39);
  float lower=1.-smoothstep(.28,.92,p.y);
  vec3 warm=vec3(1.,.51,.18);
  light+=base*warm*(wall*1.77+pool*hot*1.14+table*hot*.29)*(1.-daylight*.64);
  if(p.z>5.68){
    float wash=lampPool(p,vec3(-2.42,1.86,7.42),vec3(.62,.69,.78));
    light+=base*vec3(.92,.79,.64)*(.52+1.53*wash)*smoothstep(5.68,6.21,p.z);
  }
  light+=base*vec3(.164,.286,.51)*exp(-abs(w.x-6.92)*1.02);
  if(daylight>.0)light+=base*vec3(1.,.65,.31)*sunMask(p)*daylight*(.43+max(0.,dot(N,normalize(vec3(1.,.336,-.28))))*1.72);
  if(surfaceType==1.) {
    // Milled wood and brushed metal keep a little life at glancing angles.
    float vein=sin(p.x*21.+p.z*249.+2.*sin(p.x*4.+p.z*39.));
    light*=1.+.037*vein;
  }
  if(surfaceType==2.) {
    float edge=w.x<3.?min(1.775-w.x,.8875-w.z):min(1.775-w.z,.8875-abs(w.x-5.22));
    light*=.69+.31*smoothstep(0.,.068,edge);
    float weave=hash(floor(p.xz*1490.));
    light*=.94+.115*weave;
  }
  if(surfaceType==3.) {
    // Paired reflections of the overhead diffusers on polished ivory.
    vec3 R=reflect(normalize(p-cameraPosition),N);
    float stripe=length(vec2(max(0.,abs(R.x)-.24),R.z-.17));
    light+=vec3(1.,.92,.74)*(.91*(1.-smoothstep(.11,.19,stripe)))*step(.45,R.y);
    light+=vec3(.2,.3,.34)*pow(1.-abs(dot(N,normalize(cameraPosition-p))),4.);
  }
  if(surfaceType==4.) {
    float rim=pow(1.-abs(dot(N,normalize(cameraPosition-p))),3.);
    #ifdef CLUB_HAIR
      light+=vec3(.41,.30,.23)*rim*(.087+clubMenu*.21);
    #else
      light+=vec3(.54,.31,.16)*rim*(.23+clubMenu*.69);
    #endif
    light+=base*clubMenu*.14;
  }
  if(surfaceType!=4.){
    float shade=(1.-smoothstep(.82,1.23,w.z))*(1.-smoothstep(1.54,2.12,w.x));
    shade+= (1.-smoothstep(.81,1.22,abs(w.x-5.22)))*(1.-smoothstep(1.47,2.18,w.z));
    light*=1.-lower*shade*.57;
    light*=.79+.21*smoothstep(.0,.48,p.y)+.11*daylight;
  }
  if(surfaceType>2.5)light=light*(1.+light*.195)/(1.+light*.76);
  return light;
}
`,$u=class{constructor(t,e){this.scene=t,t.fog=new sl(2497826,.043),this.day={value:0},this.menu={value:0},this.hemi=new Ml(16770758,9008240,1.17),this.key=new hr(16769461,1.48),this.rim=new hr(10468095,.73),this.rim.position.set(1.1,2,-3),t.add(this.hemi,this.key,this.key.target,this.rim),this.tableLights=[-1.16,0,1.16].map(n=>{let s=new Fs(16773324,2.18,3.8,2);return s.position.set(n,2.04,0),t.add(s),s}),this.portrait=new Fs(16768952,0,4.6,2),this.portrait.position.set(-.58,2.34,3.49),t.add(this.portrait),this.bar=new Fs(16755282,5.1,4.3,2),this.bar.position.set(0,2.58,-4),t.add(this.bar),e.shadowMap.enabled=!1,this.setup("night",!1)}setup(t,e){let n=t+"/"+e;if(this.type===n)return;this.type=n;let s=t==="day";this.day.value=+s,this.menu.value=+!!e,this.hemi.color.set(s?16775656:16769729),this.hemi.groundColor.set(s?11908011:10192009),this.hemi.intensity=s?2.12:1.04,this.key.position.set(...s?[10,4.36,-2.8]:[-2.2,6.3,3.2]),this.key.target.position.set(0,1,0),this.key.intensity=s?1.67:.96,this.key.color.set(s?16770997:16766373),this.rim.intensity=s?.77:1.04,this.portrait.intensity=e?s?2.9:5.4:0;for(let r of this.tableLights)r.intensity=s?1.04:2.52;this.bar.intensity=s?2.2:5.41,this.scene.fog.color.set(s?16374177:3153962),this.scene.fog.density=s?.019:.042}material(t,e=!1){if(t.userData.club)return t;t.userData.club=!0;let n=e?4:/^(Oak|Walnut|TableWood|Burl|Edge|Wenge|Brass)/.test(t.name)?1:t.name==="Cloth"?2:/^(Ball|BreakBall)$/.test(t.name)?3:0;["Haze","Glass","Tint","Crystal","CutGlass","Ice","Frost"].includes(t.name)&&(t.depthWrite=!1);let s=t.name==="Whisky"||t.name==="Honey",r=t.userData.fibers;return r&&(F_(t),t.defines={...t.defines,CLUB_HAIR:1}),t.onBeforeCompile=o=>{r&&O_(o,t),t.userData.pbr&&(o.uniforms.clubLevel={value:t.userData.level},o.fragmentShader=`uniform float clubLevel;
`+o.fragmentShader.replace("#include <map_fragment>",`
          vec3 grain=texture2D(map,vMapUv).rgb;
          float fiber=clamp(dot(grain,vec3(.2126,.7152,.0722))/clubLevel,.22,2.4);
          diffuseColor.rgb*=mix(1.,fiber,.77);
        `)),o.uniforms.daylight=this.day,o.uniforms.clubMenu=this.menu,o.uniforms.surfaceType={value:n},o.vertexShader=(s?`attribute vec3 wave;
`:"")+`varying vec3 clubPosition;
`+o.vertexShader.replace("#include <project_vertex>",`
          #ifdef USE_INSTANCING
            ${s?`
              // Keep the free surface level. The lower ring remains on the
              // heavy base while the top follows gravity up to the rim.
              vec3 vertical=vec3(instanceMatrix[0].y,instanceMatrix[1].y,instanceMatrix[2].y);
              float slope=dot(vertical.xz-wave.xy*length(instanceMatrix[1].xyz),transformed.xz)/max(.11,vertical.y);
              float hollow=wave.z*.006*(dot(transformed.xz,transformed.xz)/.0016-.5);
              float level=clamp(.011-slope+hollow,-.044,.060);
              transformed.y=mix(-.046,level,(transformed.y+.046)/.057);
            `:""}
            clubPosition=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
          #else
            clubPosition=(modelMatrix*vec4(transformed,1.)).xyz;
          #endif
          #include <project_vertex>
        `),o.fragmentShader=qA+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=clubLight(outgoingLight,diffuseColor.rgb,normal);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>r?"club-hair-"+r:s?"club-liquid":"club-surface",t}},YA=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,B_=`
varying vec2 vUv;
uniform sampler2D frame;
uniform sampler2D depth;
uniform float daylight;
uniform float clubMenu;
uniform float focus;
uniform float nearPlane;
uniform float farPlane;
uniform vec2 pixel;
uniform vec3 eye;
uniform mat4 worldFromClip;
float distanceAt(vec2 uv) {
  return nearPlane*farPlane/(farPlane-texture2D(depth,uv).r*(farPlane-nearPlane));
}
float noise(vec2 p) {
  return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
}
`,KA=B_+k_+`
void main(){
  vec2 uv=vUv;
  vec2 r=pixel*max(2.2,.0033/pixel.y);
  vec3 glow=texture2D(frame,uv).rgb*.2;
  for(int i=0;i<8;i++){
    float a=6.283185*float(i)/8.;
    glow+=texture2D(frame,uv+vec2(cos(a),sin(a))*r).rgb*.1;
  }
  float shafts=0.;
  if(daylight>.01){
    vec4 farPoint=worldFromClip*vec4(uv*2.-1.,1.,1.);
    vec3 ray=farPoint.xyz/farPoint.w-eye;
    vec3 dir=normalize(ray);
    float len=min(14.,length(ray)*min(1.,distanceAt(uv)/farPlane));
    // Only the air inside the room scatters. At the window this also
    // prevents a long sky ray from putting a grid of dots over the city.
    if(dir.x>.001)len=min(len,max(0.,(7.245-eye.x)/dir.x));
    if(dir.y>.001)len=min(len,max(0.,(4.62-eye.y)/dir.y));
    if(dir.y<-.001)len=min(len,max(0.,-eye.y/dir.y));
    float seed=noise(gl_FragCoord.xy);
    const int steps=28;
    float sun=0.;
    for(int i=0;i<steps;i++){
      vec3 p=eye+dir*((float(i)+seed)*len/float(steps));
      sun+=sunMask(p)*smoothstep(-2.,6.9,p.x);
    }
    float g=pow(max(0.,dot(dir,normalize(vec3(1.,.336,-.28)))),5.);
    shafts=sun*len/float(steps)*(.087+.13*g);
  }
  gl_FragColor=vec4(glow,shafts);
}`,ZA=B_+`
uniform sampler2D mist;
void main(){
  vec2 uv=vUv;
  vec3 rgb=texture2D(frame,uv).rgb;
  vec4 light=texture2D(mist,uv);
  if(clubMenu>.5){
    float blur=smoothstep(.21,1.62,distanceAt(uv)-focus);
    rgb=mix(rgb,light.rgb,blur*.935);
  }
  rgb+=max(vec3(0.),light.rgb-.7)*vec3(.143,.113,.076)*(1.-daylight*.67);
  rgb+=vec3(1.,.68,.315)*light.a;
  vec2 center=uv-.5;
  rgb*=1.-.39*dot(center,center);
  rgb=max(vec3(0.),rgb);
  rgb=rgb*(1.+rgb*.195)/(1.+rgb*.76);
  rgb=pow(rgb,vec3(1.035));
  rgb+=(noise(gl_FragCoord.xy)-.5)*.0034;
  gl_FragColor=sRGBTransferOETF(vec4(max(rgb,vec3(0.)),1.));
}`,JA=`
varying vec2 vUv;
uniform sampler2D plate;
uniform sampler2D depth;
void main(){
  gl_FragColor=texture2D(plate,vUv);
  gl_FragDepth=texture2D(depth,vUv).r;
}`,ju=class{constructor(t,e){this.renderer=t;let n=t.extensions.has("EXT_color_buffer_float");this.target=new Sn(1,1,{...n?{type:jn}:{},depthTexture:new Bi(1,1,li),samples:0}),this.mist=new Sn(1,1,{depthBuffer:!1,...n?{type:jn}:{}}),this.plate=new Sn(1,1,{depthBuffer:!1}),this.cameraMatrix=new Gt,this.projection=new Gt,this.lights=e,this.uniforms={mist:{value:this.mist.texture},plate:{value:this.plate.texture},frame:{value:this.target.texture},depth:{value:this.target.depthTexture},daylight:e.day,clubMenu:e.menu,focus:{value:3.74},pixel:{value:new $t},eye:{value:new L},worldFromClip:{value:new Gt},nearPlane:{value:0},farPlane:{value:0}};let s=(r,o=!1)=>new Ju(new Pn({uniforms:this.uniforms,vertexShader:YA,fragmentShader:r,depthWrite:o,depthTest:o}));this.scatter=s(KA),this.film=s(ZA),this.backdrop=s(JA,!0),t.domElement.addEventListener("webglcontextrestored",()=>{this.cached=null})}size(t,e,n=!1,s=!1){let r=s?Math.min(4,this.renderer.capabilities.maxSamples):0;this.target.samples!==r&&(this.target.dispose(),this.target.samples=r);let o=n?6:4;this.target.setSize(t,e),this.mist.setSize(Math.ceil(t/o),Math.ceil(e/o)),this.plate.setSize(t,e),this.uniforms.pixel.value.set(1/t,1/e),this.cached=null}render(t,e,n,s,r){let o=this.renderer,a=this.uniforms;(this.cached!==this.lights.type||!this.cameraMatrix.equals(e.matrixWorld)||!this.projection.equals(e.projectionMatrix))&&(this.cached=this.lights.type,this.cameraMatrix.copy(e.matrixWorld),this.projection.copy(e.projectionMatrix),r.visible=!1,s.visible=!0,o.setRenderTarget(this.target),o.render(t,e),a.focus.value=n,a.eye.value.copy(e.position),a.nearPlane.value=e.near,a.farPlane.value=e.far,a.worldFromClip.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),o.setRenderTarget(this.mist),this.scatter.render(o),o.setRenderTarget(this.plate),this.film.render(o),o.setRenderTarget(null),r.visible=!0,s.visible=!1),t.background=null,this.backdrop.render(o),o.autoClear=!1,o.render(t,e),o.autoClear=!0}};var xa=we(pr(),1),V_=we(Gs(),1),ic=we(Fn(),1),{coasterDepth:$A,coasterLeft:jA}=xa.layout,QA=(i,t,e)=>i+(t-i)*e,tE=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e,z_=i=>i*i*(3-2*i),G_=new L(0,1,0),ga=class{constructor(t){this.height={};for(let e of["SitStool","SitSofa"])this.height[e]=t.find(n=>n.name===e).tracks.find(n=>n.name==="Hips.position").createInterpolant()}sample(t,e,n=!1){if(!t||t.aim)return this.last=this.from=null,t;let s=xa.seats[t.seat],r=s,o=s?"seat"+t.seat:"walk";if(n||!this.last?(this.from=null,this.time=.7):o!==this.last.key&&(this.from=this.last,this.time=0),!r&&!this.from)return this.last={...t,key:o,bodyAngle:t.a},t;this.time+=e;let a={...t,key:o,x:r?.x??t.x,y:r?.y??t.y,bodyAngle:s?.a??t.a};if(s&&(a.sit=s.bar>=0?"SitStool":"SitSofa",a.sitTime=this.time<.7?this.time:.7+(this.time-.7)%4.8),this.from){let l=this.from,c=l.sit||s?.7:.45,h=(0,ic.clamp)(this.time/c,0,1),u=z_(h);if(h<1){for(let d of["x","y","pitch"])a[d]=QA(l[d],a[d],u);for(let d of["a","bodyAngle"])a[d]=tE(l[d],a[d],z_(Math.min(1,h*1.35)));!s&&l.sit&&(a.sit=l.sit,a.sitTime=Math.min(.7,l.sitTime)*(1-h))}else this.from=null}return a.sit&&(a.eyeOffset=this.height[a.sit].evaluate(a.sitTime)[1]-.933),this.last=a,a}},Qu=class{constructor(t,e,n){let s=n.find(r=>r.name==="Swirl");this.ice=["IceA","IceB"].map(r=>{let o=c=>s.tracks.find(h=>h.name===r+"."+c).createInterpolant(),a=o("position"),l=o("quaternion");return c=>{let h=(c/ic.TAU%1+1)%1*s.duration;return{position:new L().fromArray(a.evaluate(h)),rotation:new Wt().fromArray(l.evaluate(h))}}}),this.group=new Xe,this.rest=xa.barSpots.map(r=>new Gt().makeTranslation(r.x-jA,1.277,-$A)),this.none=new Gt().makeTranslation(0,-12,0),this.capacity=16,this.tints=V_.drinks.map(r=>new Zt(r.color)),this.pieces=[];for(let r of["Tumbler","Bourbon","IceCube0","IceCube1"]){let o=t.getObjectByName(r);o.removeFromParent(),o.traverse(a=>{if(!a.isMesh)return;let l=new yi(a.geometry,e(a.material),this.capacity);l.count=0,r==="Bourbon"&&(l.material.color.setScalar(a.material.name==="Honey"?1.25:.84),l.material.emissive.set(0),l.geometry.setAttribute("wave",new _i(new Float32Array(this.capacity*3),3)),l.setColorAt(0,this.tints[0])),l.renderOrder=r.startsWith("IceCube")?1:2,l.frustumCulled=!1,this.group.add(l),this.pieces.push({mesh:l,name:r})})}this.group.visible=!1}set(t,{matrix:e,fill:n,swirl:s,kind:r=0,ice:o=!0,index:a}){e??=this.rest[a];let l=s?.angle||0,c=(s?.speed||0)/10.6,h=.165*(s?.x||0)+.16*c*Math.sin(l),u=.165*(s?.y||0)-.16*c*Math.cos(l),d=e.clone().multiply(new Gt().makeTranslation(0,-.046*(1-n),0)).scale(new L(1,n,1)),f=G_.clone().applyQuaternion(new Wt().setFromRotationMatrix(e).invert()),g=h-f.x/Math.max(.35,f.y),_=u-f.z/Math.max(.35,f.y),p=new Wt().setFromUnitVectors(G_,new L(-g,1,-_).normalize()),m=this.ice.map(y=>{let{position:E,rotation:v}=y(l),T=E.x*g+E.z*_;return E.y=(0,ic.clamp)(E.y-.057*(1-n)+T,-.03,.04),v.premultiply(p),e.clone().multiply(new Gt().makeRotationFromQuaternion(v).setPosition(E))});for(let{mesh:y,name:E}of this.pieces){let v=e;if(E==="Bourbon"){let T=y.geometry.attributes.wave;T.setXYZ(t,h,u,c*c),T.needsUpdate=!0,y.setColorAt(t,this.tints[r]),y.instanceColor.needsUpdate=!0,v=n<=.002?this.none:d}else E.startsWith("IceCube")&&(v=o?m[Number(E.at(-1))]:this.none);y.setMatrixAt(t,v),y.instanceMatrix.needsUpdate=!0}}update(t,e=[]){let n=e.slice();for(let s of t)s.glass&&n.push(s.glass);if(this.group.visible=n.length>0,n.length>this.capacity){for(;n.length>this.capacity;)this.capacity*=2;for(let s of this.pieces){let r=s.mesh,o=s.mesh=new yi(r.geometry,r.material,this.capacity);s.name==="Bourbon"&&o.geometry.setAttribute("wave",new _i(new Float32Array(3*this.capacity),3)),o.renderOrder=r.renderOrder,o.frustumCulled=!1,this.group.remove(r),this.group.add(o),r.dispose()}}for(let s of this.pieces)s.mesh.count=n.length;for(let s=0;s<n.length;s++)this.set(s,n[s])}};var W_=we(pr(),1),Sm={x:.91,y:1.812,a:2.08,pitch:0,walking:!1,smoke:-1},yr=180/Math.PI,Ws=(i,t,e)=>i+(t-i)*e,eE=(i,t,e)=>i+e*Math.atan2(Math.sin(t-i),Math.cos(t-i)),ed=i=>i*i*(3-2*i),td=new Wt().setFromAxisAngle(new L(0,1,0),Mn/2);async function nE(i,t){let e=Uint8Array.from(atob(window.clubModels[t+".glb"]),r=>r.charCodeAt(0)),n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),s=await new Response(n).arrayBuffer();return i.parseAsync(s,"")}async function iE(i){let t=new Map,e=new Set;function n(s){return t.has(s)||t.set(s,new cr().loadAsync("data:image/jpeg;base64,"+window.clubModels[s+".jpg"]).then(r=>(r.wrapS=r.wrapT=gi,r.flipY=!1,r.anisotropy=4,s.endsWith("_diff")&&(r.colorSpace=Ke),r))),t.get(s)}i.traverse(s=>{s.isMesh&&s.material.userData.pbr&&e.add(s.material)}),await Promise.all([...e].map(async s=>{let{pbr:r,strength:o}=s.userData;[s.map,s.normalMap,s.roughnessMap]=await Promise.all(["diff","nor_gl","rough"].map(a=>n(r+"_"+a))),s.normalScale.set(o,o),s.roughness=Math.min(1,s.roughness*1.72)}))}async function X_(i){let t=new xu({canvas:i,alpha:!1,antialias:!1}),e=new Nu,[n,s,r,o,a,l]=await Promise.all([...["Hall","Player","Mechanisms","Service"].map(d=>nE(e,d)),...["Day","Night"].map(d=>new cr().loadAsync("data:image/jpeg;base64,"+window.clubModels[d+".jpg"]))]);await iE(n.scene);let c=Object.fromEntries(Object.entries(window.clubModels).filter(([d])=>d.endsWith(".mp3")));delete window.clubModels;let h={};for(let[d,f]of Object.entries({day:a,night:l})){f.colorSpace=Ke;let g=new no(t.capabilities.maxCubemapSize>=1024?1024:512);g.fromEquirectangularTexture(t,f),h[d]=g.texture,f.dispose()}let u=new Tm(t,n,s,r,h,o);return u.records=c,u}function H_(i,t){let e=new Pn({uniforms:{amount:{value:t}},transparent:!0,side:Jn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-.65,polygonOffsetUnits:-2,vertexShader:"varying vec2 v; void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; uniform float amount; void main(){float a=1.-smoothstep(.085,1.,length(v));gl_FragColor=vec4(.001,.002,.003,a*amount);}"});return new ze(i,e)}function sE(i,{x:t,y:e,z:n},s,r){let o=s&&t<-1.989&&Math.abs(n)<.714,a=qt((e-Ti+r)/(2*r),0,1);i.visible=o||a>0,i.visible&&(i.rotation.x=o?-.035:0,i.position.set(t+.002,o?e-r+.0015:Ti+94e-5,n+.002),i.material.uniforms.amount.value=o?.69:.76*ed(a))}function rE(i,t,e=!1,n=0){let s=Math.cos(i.a),r=Math.sin(i.a),o=i.x,a=i.y,l=i.pitch;i.act?.kind==="chalk"&&!i.act.steady&&!e&&(l=Ws(l,.51,ed(qt(Math.min(i.act.time,2.6-i.act.time)*3.6,0,1))));let c=xm(l);if(e){let h=W_.seats[i.seat],u=h;if(u){let v=h?.bar===-1,T=h?.a??-Mn/2,b=Math.sin(i.a-T),x=(u.x>0?-1:1)*(v?.86:.72)+.52*b,S=qt(u.x+x,-6.76,6.76)-u.x,I=Math.sin(T)*(v?1.86:1.32),C=(v?1.59:1.74)+qt((l-.18)*.54,-.22,.39);return{x:u.x+S,y:u.y+I,h:C,a:Math.atan2(-I,-S),pitch:Math.atan2(C-(v?.9:1.338),sn(S,I)),fov:qt(2*Math.atan(.86/t)*yr,55,78)}}let d=-2.12*s+.875*r,f=-2.12*r-.875*s,g=1;for(let[v,T,b]of[[o,d,a>5.42?2.72:6.83],[a,f,f>0?9.86:5.48]])Math.abs(T)>1e-4&&(g=Math.min(g,(b-Math.sign(T)*v)/Math.abs(T)));let _=Math.min(.984,n-.066);if(Math.abs(f)>1e-4){let v=Math.max(0,((f>0?5.48:6.075)-a)/f),T=Math.min(g,((f>0?6.075:5.48)-a)/f);if(T>v){let b=Math.max(Math.abs(o+v*d),Math.abs(o+T*d));g=Ws(v,g,ed(qt((_-b)/.12,0,1)))}}else a>5.48&&a<6.075&&(g=qt((_-Math.sign(d)*o)/Math.abs(d),0,g));let p=d*d+f*f;for(let[v,T]of $l){let b=qt(((v-o)*d+(T-a)*f)/p,0,g),x=(o+b*d-v)**2+(a+b*f-T)**2;x<.54**2&&b>.49&&(g=Math.min(g,b-Math.sqrt((.54**2-x)/p)))}let m=l>.01?qt(.746/Math.tan(l),.23,5.75):5.75,y=(m+c)*s-g*d,E=(m+c)*r-g*f;return{x:o+g*d,y:a+g*f,h:ma+.558*g,a:Math.atan2(E,y),pitch:Math.atan2(m*Math.tan(l)+.558*g,sn(y,E)),fov:qt(2*Math.atan(.86/t)*yr,64,82),hideBody:g<.24}}return{x:o+c*s,y:a+c*r,h:ma+(i.eyeOffset||0),a:i.a,pitch:l,fov:qt(2*Math.atan(.901/t)*yr,50,82)}}function Am(i,t,e,n){if(!i.aim)return rE(i,t,e,n);let s=i.aim,o=Ba(s,s.angle,s.side??0,s.lift??0).angle-Math.asin(Pd),a=.685*Math.cos(o)-(s.height-be)*Math.sin(o),l=Ti+be+.685*Math.sin(o)+(s.height-be)*Math.cos(o),c=qt(2*Math.atan(.73/t)*yr,42,64);return(0,Xs.atTable)(s.table,{x:s.x-a*Math.cos(s.angle),y:s.y-a*Math.sin(s.angle),h:l,a:s.angle,pitch:Math.atan2(l-Ti-be,a)-Math.atan(.354*Math.tan(c/yr/2)),fov:c})}var wm=class{constructor(t,e,n){this.clips=t,this.group=e,this.create=n,this.guests=new Map,this.free=[],this.frustum=new ts,this.clip=new Gt,this.bounds=new Bn}sample(t,e,n,s){for(let r of this.guests.values())r.pose=null;for(let r of t){let o=this.guests.get(r.id);o||(o={motion:new ga(this.clips)},this.guests.set(r.id,o)),o.pose=o.motion.sample(r,e,n),s.push(o.pose)}}visible({pose:t,actor:e},n){if(t.aim||e?.aimWeight)return!0;let s=e?.23:.3;if(n.y<2.04&&(n.x-t.x)**2+(n.z-t.y)**2<s*s)return!1;if(t.smoke>=0)return!0;let r=(t.act||t.sit?1.85:1.16)+(e?.28:0);return this.bounds.min.set(t.x-r,-.04,t.y-r),this.bounds.max.set(t.x+r,2.52,t.y+r),this.frustum.intersectsBox(this.bounds)}update(t,e,n,s){if(this.guests.size){this.frustum.setFromProjectionMatrix(this.clip.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let[r,o]of this.guests)o.visible=o.pose&&this.visible(o,e.position),!o.visible&&o.actor&&(o.actor.update(null,n,s),o.actor.group.removeFromParent(),this.free.push(o.actor),o.actor=null),o.pose||this.guests.delete(r);for(let[r,o]of this.guests){if(!o.visible)continue;let a=!o.actor;a&&(o.actor=this.free.pop()||this.create(),o.actor.id=r,this.group.add(o.actor.group)),o.actor.update(o.pose,n+.851*r,s,{snap:a,rebind:a}),t.push(o.actor)}}}},Tm=class{constructor(t,e,n,s,r,o){this.renderer=t,this.skies=r,this.canvas=t.domElement,this.scene=new rl,this.lights=new $u(this.scene,t),this.pass=new ju(t,this.lights),this.camera=new dn(55,1,.014,45),this.tables=Xs.tables.map((_,p)=>new Xu(s,p)),this.select(0),this.previewBalls=Br(),this.menuZoom=0,this.menuOffset=0,this.projected=[],this.rackGroup=new Xe,this.fixed=new Xe,this.moving=new Xe,this.moving.add(this.rackGroup),this.scene.add(this.fixed,this.moving);let a=(_,p=!1)=>(_.traverse(m=>{m.isMesh&&(m.material=this.lights.material(m.material),m.castShadow=p,m.receiveShadow=!0)}),_),l=_=>e.scene.getObjectByName(_),c=l("ShadowDisc").geometry;this.cue=l("Cue"),this.ring=l("FocusRing"),this.ring.removeFromParent(),this.cue.removeFromParent(),l("ShadowDisc").removeFromParent(),this.moving.add(this.ring),this.numberAssist=!0;let h=Array.from({length:16},(_,p)=>l("Ball"+String(p).padStart(2,"0"))),u=U_(h);for(let _ of h)_.removeFromParent();for(let _ of this.tables)_.models=h.map((p,m)=>{let y=new Zu(p.clone(),m,u,this.lights),E=y.ball;this.rackGroup.add(E);let v=H_(c,.73);return v.renderOrder=-1,v.scale.set(.061,1,.061),this.rackGroup.add(v),{ball:E,shade:v,print:y}});this.bar=new Qu(e.scene,_=>this.lights.material(_),n.animations),this.service=new qu(o,_=>this.lights.material(_),e.scene),this.empty=(0,Xs.emptyClub)(),this.moving.add(this.bar.group,this.service.group);let{g:d,old:f}=I_(e.scene);this.east={right:d,old:f},this.fixed.add(a(e.scene)),d.traverse(_=>{_.isMesh&&(_.castShadow=!0)}),l("MatchTable").traverse(_=>{_.isMesh&&(_.castShadow=!0)});let g=a(s.scene.getObjectByName("BallReturn"),!0);this.fixed.add(g);for(let _ of[-1,1]){let p=g.clone();p.position.x=5.22*_,p.rotation.y=Mn/2,_>0&&(this.east.tray=p),this.fixed.add(p)}Hu(n.scene,"Player"),this.createActor=()=>new Gu(n,this.cue,H_(c,.81),_=>this.lights.material(_,!0)),this.actors=[this.createActor()],this.moving.add(this.actors[0].group),this.lounge=[new ga(n.animations),new ga(n.animations)],this.visitors=new wm(n.animations,this.moving,this.createActor),this.lines=new Xe,this.lineMats=[16764759,12648432].map(_=>new or({color:_,transparent:!0,opacity:.91})),this.air=new Ou(s),this.moving.add(this.lines,this.air.group),this.fixed.updateMatrixWorld(!0),this.fixed.traverse(_=>{_.matrixAutoUpdate=!1}),this.setQuality(11e5,!1,!1)}eastMode(t){let{right:e,old:n}=this.east;e.visible=!!t,n.visible=this.east.tray.visible=!t;let s=this.tables[2];s.pool!==!!t&&(s.pool=!!t,s.clear())}select(t){this.table=t,this.returns=this.tables[Math.max(0,t)].returns,this.projected=[]}sync(t){this.eastMode(t.tables[2].pool),this.select(t.table);for(let e of this.tables)e.id!==this.table&&e.receive(t.tables[e.id],t.now)}offline(){this.select(0);for(let t of this.tables)t.clear()}setQuality(t,e,n){this.pixels===t&&this.high===e&&this.eco===n||(this.pixels=t,this.high=e,this.eco=n,this.resize())}resize(){let t=this.canvas.clientWidth,e=this.canvas.clientHeight;if(!t||!e)return;let n=Math.min(this.high?2:1.25,window.devicePixelRatio||1,Math.sqrt(this.pixels/(t*e)));this.renderer.setSize(Math.max(1,Math.floor(t*n)),Math.max(1,Math.floor(e*n)),!1),this.pass.size(this.canvas.width,this.canvas.height,this.eco,this.high),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.width=t,this.height=e}cameraMenu(t,e){let n=this.camera,s=this.width<=680&&this.height>this.width,o=t.zoom?1:0;this.menuZoom=Ws(this.menuZoom,o,1-Math.exp(-9*e)),Math.abs(this.menuZoom-o)<25e-5&&(this.menuZoom=o);let a=this.menuZoom,l=s?t.wardrobe?0:.146:t.wardrobe?.156:.188;this.menuOffset=Ws(this.menuOffset,l,1-Math.exp(-10*e)),Math.abs(this.menuOffset-l)<1e-4&&(this.menuOffset=l);let c=this.menuOffset,h=Ws(3.83,1.42,a),u=Ws(s?.91:.874,s?1.687:1.586,a),d=Sm;n.position.set(d.x-.363*h,u+Ws(.207,.052,a),d.y+.932*h),n.lookAt(d.x,u,d.y),n.fov=s?Ws(t.wardrobe?71:59,58,a):35,n.setViewOffset(this.width,this.height,-this.width*c,s?this.height*(t.wardrobe?.232:.15):0,this.width,this.height),this.focus=h}cameraGame(t,e){let n=t.watching&&t.peer?t.peer:t.local,s=this.camera,r=t.third&&!t.watching&&!n.aim,o=Am(n,s.aspect,r,this.service.doorGap),a=t.station;if(a){let m=Math.min(1,s.aspect);a==="wash"&&Object.assign(o,{x:-2.69,y:7.42,h:1.629,a:0,pitch:.039,fov:2*Math.atan(.785/m)*yr}),(a==="wc"||a==="urinal")&&Object.assign(o,{a:n.a,pitch:n.pitch,x:n.x,y:n.y,h:ma,fov:2*Math.atan(.52/m)*yr})}this.closeToWall=o.hideBody;let l=n.seat>=0,c=a||(t.watching?"guest":"own")+(n.aim?"cue":r?l?"lounge":"rear":"walk");if(this.cameraMode!==c&&(this.from=a?null:this.lastCamera,this.transition=0,this.cameraMode=c),this.transition+=e,this.from&&this.transition<.434){let m=ed(this.transition/.434);for(let y of["x","y","h","pitch","fov"])o[y]=Ws(this.from[y],o[y],m);o.a=eE(this.from.a,o.a,m)}this.lastCamera=o;let{x:h,y:u,h:d,a:f,pitch:g,fov:_}=o;s.position.set(h,d,u);let p=Math.cos(g);s.lookAt(h+p*Math.cos(f),d-Math.sin(g),u+p*Math.sin(f)),s.fov=_,s.clearViewOffset(),this.focus=1}forecasts(t){if(t===this.previous)return;this.previous=t;for(let n of this.lines.children)n.geometry.dispose();if(this.lines.clear(),!t)return;let e=(n,s)=>{let r=new en;r.setAttribute("position",new Ne(n.flatMap(([o,a])=>[o,Ti+.0019,a]),3)),this.lines.add(new Is(r,this.lineMats[s]))};for(let{points:n,gold:s}of t.paths)e(n,s?0:1);t.end&&e(Array.from({length:49},(n,s)=>[t.end[0]+be*Math.cos(Mn*s/24),t.end[1]+be*Math.sin(Mn*s/24)]),0)}balls(t,e,n,s,r,o){let a=t.id,l=!r&&a===this.table,c=({ball:f,shade:g},_)=>{sE(g,f.position,_,t.pool?.028575:.034),a&&(f.position.applyQuaternion(td),f.position.x+=Xs.tables[a],f.quaternion.premultiply(td),g.position.applyQuaternion(td),g.position.x+=Xs.tables[a],g.quaternion.premultiply(td))};for(let{ball:f,shade:g}of t.models)f.visible=g.visible=!1;let h=this.camera,u=this.height/(2*Math.tan(h.fov/yr/2)),d=new L;for(let f of e){let g=t.models[f.id],{ball:_,shade:p,print:m}=g;if(f.dead){let I=t.returns.items.get(f.id);I&&!I.waiting&&(_.visible=!0,_.position.copy(I.position),_.quaternion.copy(I.quaternion),p.rotation.set(0,0,0),c(g,!0),m.update(h,this.canvas.height,I.slot===null,this.numberAssist,o));continue}let{x:y,y:E}=n?.id===f.id&&!(n.stroke>=qn)?n:f;_.visible=!0;let v=t.pool,T=v?.028575:.034;if(_.position.set(y,Ti+T,E),_.scale.setScalar(T/.034),m.style(v,T),p.scale.set(T*1.79,1,T*1.79),_.quaternion.fromArray(f.orientation),p.rotation.set(0,0,0),c(g,!1),m.update(h,this.canvas.height,f.u||f.v||f.i||f.j||f.k,!r&&this.numberAssist,o,n?.id===f.id&&this.cameraMode.endsWith("cue")),!l)continue;s===f.id&&(this.ring.visible=!0,this.ring.scale.setScalar(T/.034),this.ring.position.copy(_.position),this.ring.position.y=Ti+.0021),d.copy(_.position).applyMatrix4(h.matrixWorldInverse);let b=-d.z;if(b<.05)continue;d.applyMatrix4(h.projectionMatrix);let x=(d.x+1)*this.width/2,S=(1-d.y)*this.height/2;this.projected.push({x,y:S,r:be*u/b,d:b,o:f})}l&&this.projected.sort((f,g)=>f.d-g.d)}pick(t,e){return(this.projected.find(n=>sn(n.x-t,n.y-e)<n.r)||this.projected.find(n=>sn(n.x-t,n.y-e)<10))?.o}render(t,e,n){let{theme:s,menu:r,watching:o}=t,a=r!==this.wasMenu,c=(r?[t.local]:[t.local,t.peer]).map((_,p)=>{let m=this.lounge[p],y=m.id!==_?.id;return m.id=_?.id,y&&p===0&&(this.actors[0].fit=null),r?_:m.sample(_,n,a||y)}),[h,u]=c;this.visitors.sample(r?[]:t.others||[],n,a,c),this.lights.setup(s,r),this.scene.background=this.skies[s],this.scene.backgroundIntensity=s==="day"?1.42:1.13,this.air.update(e,s==="day",this.eco),this.wasMenu=r,r?(this.cameraMode=this.lastCamera=null,this.cameraMenu(t,a?2:n)):this.cameraGame({...t,local:h,peer:u},n),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0);let d=r?{...Sm,look:h.look,skin:h.skin,a:Sm.a+t.turn,smoke:t.previewSmoke}:h,f=t.station?t.station==="wash":t.third&&!h.aim&&!this.closeToWall;if(this.actors[0].update(d,e,n,{first:!r&&!o&&!f,menu:r,snap:a}),this.actors.length=1,u){let _=this.opponent??=this.createActor();_.group.parent||this.moving.add(_.group);let p=_.id!==u.id;_.update(u,e+.851,n,{first:o,snap:a||p,rebind:p}),_.id=u.id,this.actors.push(_)}else this.opponent?.group.parent&&(this.opponent.group.removeFromParent(),this.opponent.id=null);this.visitors.update(this.actors,this.camera,e,n);let g=this.service.update(t.club||this.empty,t.stamp??e*1e3,e,c,n,this.actors);this.bar.update(this.actors,g),this.projected=[],this.ring.visible=!1;for(let _ of this.tables){let p=this.table===_.id;this.balls(_,r&&!_.pool?this.previewBalls:p?t.q:_.q,r?null:p?h.aim||u?.aim:_.aim,t.highlight,r,n)}this.lines.position.x=Xs.tables[this.table]||0,this.lines.rotation.y=this.table>0?Mn/2:0,this.forecasts(r?null:t.trace),this.pass.render(this.scene,this.camera,this.focus,this.fixed,this.moving)}};var q_={auto:"\u0418\u0433\u0440\u0430 \u0441\u0430\u043C\u0430 \u0441\u043D\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 3D \u043F\u0440\u0438 \u043F\u0440\u043E\u0441\u0430\u0434\u043A\u0430\u0445 \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0435\u0433\u043E \u043F\u0440\u0438 \u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u043E\u0442\u0435 \u043A\u0430\u0434\u0440\u043E\u0432.",eco:"\u0414\u043B\u044F \u0441\u043B\u0430\u0431\u043E\u0439 \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u044B \u0438\u043B\u0438 \u0438\u0433\u0440\u044B \u043E\u0442 \u0431\u0430\u0442\u0430\u0440\u0435\u0438. \u041C\u0435\u043D\u044C\u0448\u0435 \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439 \u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432. \u041D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0439 \u043B\u0438\u043C\u0438\u0442 \u2014 30 \u043A\u0430\u0434\u0440\u043E\u0432/\u0441.",normal:"\u0424\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0434\u043E 1,1 \u043C\u043B\u043D \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439. \u0418\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0447\u0451\u0442\u043A\u0438\u043C \u043F\u0440\u0438 \u043B\u044E\u0431\u043E\u043C \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435.",high:"\u0414\u043E 2,1 \u043C\u043B\u043D \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439 \u0438 \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043B\u0430. \u0428\u0430\u0440\u044B \u0438 \u043D\u043E\u043C\u0435\u0440\u0430 \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u043B\u044E\u0431\u043E\u043C \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435."},nd=[32e4,52e4,76e4,11e5],oE={eco:52e4,normal:11e5,high:21e5},id=class{constructor(t){this.world=t;let e=ds("graphics",{});this.quality=Object.hasOwn(q_,e.quality)?e.quality:"auto",this.cap=e.cap===30?30:60,this.autoCap=e.autoCap??e.cap==null,this.level=nd.length-1,this.ready=0,this.shown=!!e.fps,this.numbers=e.numbers!==!1,this.rate=0,A("graphics").onclick=A("quickGraphics").onclick=()=>A("video").showModal(),A("closeVideo").onclick=A("applyVideo").onclick=()=>A("video").close();for(let n of A("quality").children)n.onclick=()=>{this.quality=n.dataset.quality,this.autoCap&&(this.cap=this.quality==="eco"?30:60),this.level=nd.length-1,this.apply()};for(let n of A("frameCap").children)n.onclick=()=>{this.autoCap=!1,this.cap=+n.dataset.rate,this.apply()};A("fpsToggle").onchange=()=>{this.shown=A("fpsToggle").checked,this.apply()},A("numberAssist").onchange=()=>{this.numbers=A("numberAssist").checked,this.apply()},this.apply(),document.addEventListener("visibilitychange",()=>{this.rate=this.ready=0})}apply(){let{quality:t,cap:e,shown:n,numbers:s}=this,r=oE[t]??nd[this.level];this.world.setQuality(r,t==="high",r<=52e4),this.world.numberAssist=s;for(let o of A("quality").children)o.setAttribute("aria-pressed",String(t===o.dataset.quality));for(let o of A("frameCap").children)o.setAttribute("aria-pressed",String(e===+o.dataset.rate));A("qualityHelp").textContent=q_[t],A("fpsToggle").checked=n,A("numberAssist").checked=s,A("fps").hidden=!n,this.size(),this.good=0,this.rate=0,fs("graphics",{quality:t,cap:e,autoCap:this.autoCap,fps:n,numbers:s})}size(){let{width:t,height:e}=this.world.canvas;this.dimensions=t+" \xD7 "+e,A("renderSize").textContent=this.dimensions}frameRate(t,e){return e?8:t?this.cap:24}paint(t,e,n){if(document.hidden||(e!==this.rate&&(this.start=this.ready=t,this.rate=e,this.count=this.changes=this.callbacks=0,this.shown&&(A("fps").textContent="\u2026 FPS \xB7 \u043B\u0438\u043C\u0438\u0442 "+e+" \xB7 "+this.dimensions)),this.callbacks++,t+65e-5<this.ready))return!1;this.ready+=1/e,this.ready<=t&&(this.ready=t+1/e),this.count++,n&&this.changes++;let s=t-this.start;if(s>=1){let r=(this.count-1)/s;if(this.shown){let o=Math.round((this.callbacks-1)/s),a=o<this.cap-3?" \xB7 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 "+o:"";A("fps").textContent=Math.round(r)+" FPS \xB7 \u043B\u0438\u043C\u0438\u0442 "+e+a+" \xB7 "+this.dimensions}this.quality==="auto"&&e>=30&&s<2&&(r<e*.79&&this.level>0?(this.level--,this.apply()):r>e*.955&&this.changes>this.count*.65?++this.good>=9&&this.level<nd.length-1&&(this.level++,this.apply()):this.good=0),this.start=t,this.count=this.callbacks=1,this.changes=0}return!0}};function aE(i,t,e,n,s,r){let o=i.filter(m=>!m.dead).map(m=>({...m})),a=o.find(m=>m.id===t.id),l=[a.x,a.y];vo(a,e,n,s,r);function c(m){Ud(m),m.x+=Rn*m.u,m.y+=Rn*m.v}function h(m){if(Math.abs(m.x)<Ce-be&&Math.abs(m.y)<Be-be)return!1;for(let y of Rd)if(Fd(m,y)>0)return!0;return Math.abs(m.x)>Ce+.002||Math.abs(m.y)>Be+.002}let u=null;t:for(let m=0;m<40/Rn;m++){c(a);for(let y of o)if(!(y===a||Math.abs(y.x-a.x)>2*be||Math.abs(y.y-a.y)>2*be)&&(o.indexOf(y)<o.indexOf(a)?yc(y,a):yc(a,y))>0){u=y;break t}if(h(a)||!tr([a]))break}let d=[a.x,a.y],f=[{gold:!0,points:[l,d]}];if(!u)return{paths:f,end:d};let g=o.filter(m=>m!==a&&m!==u),_=[a,u].map(m=>({o:m,gold:m===a,points:[[m.x,m.y]],length:0,done:!1}));function p(m,y){return(m.x-y.x)**2+(m.y-y.y)**2<4*be*be-1e-14}for(let m=0;m<.28/Rn;m++){for(let y of _)if(!y.done){let E=y.o,v=E.x,T=E.y;if(c(E),g.some(S=>p(E,S))){y.points.push([v,T]),y.done=!0;continue}y.done=h(E)||!tr([E]);let b=sn(E.x-v,E.y-T),x=.32-y.length;b>=x&&(E.x=v+(E.x-v)*x/b,E.y=T+(E.y-T)*x/b,y.done=!0),y.length+=Math.min(x,b),(m%5===4||y.done||m+1>=.28/Rn)&&y.points.push([E.x,E.y])}if(_.every(y=>y.done)||p(a,u))break}for(let m of _)m.length>.004&&m.points.length>1&&f.push({gold:m.gold,points:m.points});return{paths:f,end:d,hit:u.id}}function lE(i,t,e){if(!e)return;let n=([o,a])=>[o*t,a*t];i.save(),i.lineJoin=i.lineCap="round";for(let{gold:o,points:a}of e.paths){i.strokeStyle=o?"#ffd166ed":"#c3fff4f5",i.lineWidth=t?1.8:2,i.beginPath();for(let l of a)i.lineTo(...n(l));i.stroke()}let[s,r]=e.end;i.beginPath(),i.arc(t*s,t*r,Math.max(2.4,t*be),0,Pi),i.strokeStyle="#ffdb83d9",i.lineWidth=1.3,i.stroke(),i.restore()}var sd="",vr=null,Em,_a=null;function Y_(i,t,e,n,s,r,o,a,l){let c=a?[o,e,n,s,r,t.id,...i.flatMap(p=>[p.id,p.x,p.y,p.dead])].join("|"):"";if(sd===c)return o?_a:vr&&{paths:vr.map(p=>({gold:p.cue,points:p.points}))};if(sd=c,vr=_a=null,clearTimeout(Em),!c)return null;if(o)return _a=aE(i,t,e,n,s,r),_a;let h=ka(i),u=e,d=h[i.indexOf(t)];vo(d,u,n,s,r);let f=h.map(p=>({cue:p===d,points:[[p.x,p.y]],sunk:p.dead})),g=0;function _(){if(c!==sd)return;let p=performance.now(),m=!0;do{let[y,E,v]=Ga(h);g++,(y||E||v||g%5===0)&&h.forEach((T,b)=>{let x=f[b],S=x.points,[I,C]=S[S.length-1];!x.sunk&&((T.x-I)**2+(T.y-C)**2>1e-4||v&&T.dead||(y||E)&&(T.x!==I||T.y!==C))&&S.push([T.x,T.y]),x.sunk=T.dead}),m=tr(h)}while(m&&g<40/Rn&&performance.now()-p<5);if(m&&g<40/Rn){Em=setTimeout(_,0);return}h.forEach((y,E)=>f[E].points.push([y.x,y.y])),vr=f.filter(y=>y.points.length>2).sort((y,E)=>y.cue-E.cue),l({paths:vr.map(y=>({gold:y.cue,points:y.points}))})}Em=setTimeout(_,60)}function K_(i,t,e,n){if(n){e.textContent=_a?"\u0414\u043E \u043A\u0430\u0441\u0430\u043D\u0438\u044F":"",lE(i,t,_a);return}if(e.textContent=sd?vr?"\u041F\u0440\u043E\u0433\u043D\u043E\u0437":"\u0420\u0430\u0441\u0447\u0451\u0442\u2026":"",!!vr){i.save(),i.lineJoin="round",i.lineCap="round";for(let{cue:s,points:r,sunk:o}of vr){let a=s?"#ffcd57":"#d5fff1bf";i.strokeStyle=a,i.lineWidth=s?1.8:1.05,i.beginPath();for(let[d,f]of r)i.lineTo(d*t,f*t);i.stroke();let l=0,c=r[0];for(let d of r){let f=t*(d[0]-c[0]),g=t*(d[1]-c[1]),_=sn(f,g);_<1||(c=d,l+=_,!(l<29)&&(l=-34,i.save(),i.translate(d[0]*t,d[1]*t),i.rotate(Math.atan2(g,f)),i.fillStyle=a,i.beginPath(),i.moveTo(3,0),i.lineTo(-3,-2.5),i.lineTo(-3,2.5),i.closePath(),i.fill(),i.restore()))}let[h,u]=r[r.length-1];i.beginPath(),i.arc(h*t,u*t,Math.max(2.2,t*be),0,Pi),i.strokeStyle=o?"#ff826e":a,i.stroke()}i.restore()}}var Z_=A("map"),rd=A("tip"),Rm=[],J_=0;function $_(i,t){let e=14,n=null;for(let s of Rm){let r=sn(i-s.x,t-s.y);r<e&&(e=r,n=s.o)}return n}function Cm(i,t,e,n,s,r){if(!Z_.clientWidth)return;let[o,a,l]=Xl(Z_),c=Math.min((a-23)/(2*Ce),(l-22)/(2*Be));o.translate(a/2,l/2);function h(g,_,p){o.fillStyle=p,o.fillRect(-g,-_,2*g,2*_)}h(c*Ce+7,c*Be+7,"#ad7a47"),h(c*Ce+6,c*Be+6,"#533728"),h(c*Ce+3,c*Be+3,"#083e34"),h(c*Ce,c*Be,"#196653");for(let[g,_]of kr)gn(o,c*g,c*_,4,"#061410");K_(o,c,A("legend"),r);let u=t.aim||e?.aim,d=u?.stroke>=qn?null:u;d&&(o.save(),o.translate(d.x*c,d.y*c),o.rotate(d.angle),o.fillStyle="#ffcf80",o.beginPath(),o.moveTo(-8,0),o.lineTo(-21,-4),o.lineTo(-21,4),o.fill(),o.restore()),Rm=[];for(let g of i)if(!g.dead){let _=d?.id===g.id?d:g,p=c*_.x,m=c*_.y,y=Math.max(be*c,2.4);Rm.push({o:g,x:p+a/2,y:m+l/2}),n?.ball===g.id&&gn(o,p,m,y+3,"#ff5539"),g.id===s&&(gn(o,p,m,y+3,"#ffbf57"),gn(o,p,m,y+1.6,"#163730")),gn(o,p,m,y+.38,"#152e25"),gn(o,p,m,y-.18,Ee?Mo(g.id):g.id?"#fff9df":"#ffb82c"),Ee&&g.id>8&&(o.fillStyle="#fff",o.fillRect(p-y*.73,m-y*.22,1.46*y,.44*y))}function f(g,_){if(!g||g.aim)return;let p=Math.max(1,Math.abs(g.x)/(Ce+8/c),Math.abs(g.y)/(Be+8/c));o.save(),o.translate(c*g.x/p,c*g.y/p),o.rotate(g.a),o.strokeStyle="#11221f",o.lineWidth=1.5,o.fillStyle=_,o.beginPath(),o.moveTo(6,0),o.lineTo(-4,-4),o.lineTo(-2,0),o.lineTo(-4,4),o.closePath(),o.stroke(),o.fill(),o.restore()}f(e,"#b1e3ff"),f(t,"#ffd168")}function Im(i,t,e){if(!rd.clientWidth)return;let[n,s,r]=Xl(rd),o=s/2,a=r/2,l=J_=Math.min(o,a)-5;bu(n,o,a,l,!Ee&&!i.id),n.strokeStyle="#26312a66",n.beginPath(),n.moveTo(o-l,a),n.lineTo(o+l,a),n.moveTo(o,a-l),n.lineTo(o,a+l),n.stroke(),n.setLineDash([3,3]),n.beginPath(),n.arc(o,a,l/2,0,Pi),n.stroke(),n.setLineDash([]),gn(n,o+t*l,a-e*l,7,"#fffae7"),gn(n,o+t*l,a-e*l,5,"#b03722"),A("spin").textContent=[e>.025?"\u041D\u0430\u043A\u0430\u0442":e<-.025?"\u041E\u0442\u0442\u044F\u0436\u043A\u0430":"",t>.025?"\u041F\u0440\u0430\u0432\u044B\u0439":t<-.025?"\u041B\u0435\u0432\u044B\u0439":""].filter(Boolean).join(" \xB7 ")||"\u0426\u0435\u043D\u0442\u0440",A("offset").textContent="X "+(t*be*1e3).toFixed(1)+` \u043C\u043C
Y `+(e*be*1e3).toFixed(1)+" \u043C\u043C"}function j_(i,t){i-=rd.clientWidth/2,t=rd.clientHeight/2-t;let e=Math.max(J_,2*sn(i,t),1);return[i/e,t/e]}var od=A("editor"),Mr=A("board"),ho,ya,uo,cE=A("edTrain").textContent,Ze=[],br=!1,sc,qs=!1;function Pm(i,t,e,n,s=!1){uo=s,ho=ya=(Ce-be-.002)/(Ee?20:25),A("edHome").textContent=uo?"\u0421 \u0440\u0443\u043A\u0438 \xB7 \u0432\u044B\u0431\u0435\u0440\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u0442\u043E\u0447\u043A\u0443 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435":Ee?"\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0431\u0435\u043B\u044B\u0439 \u0432 \u0434\u043E\u043C\u0435 \u0441\u043B\u0435\u0432\u0430":"\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0436\u0451\u043B\u0442\u044B\u0439 \u0432 \u0434\u043E\u043C\u0435 \u0441\u043B\u0435\u0432\u0430",A("edTrain").textContent=Ee?"\u041F\u0435\u0440\u0432\u044B\u0439 \u0448\u0430\u0440 \u2014 \u0431\u0435\u043B\u044B\u0439. \u041A\u043B\u0438\u043A \u0441\u0442\u0430\u0432\u0438\u0442 \u0438 \u0443\u0431\u0438\u0440\u0430\u0435\u0442, \u041F\u041A\u041C \u043C\u0435\u043D\u044F\u0435\u0442 \u0431\u0438\u0442\u043E\u043A.":cE,qs=i,br=!1,Ze=i?t.filter(r=>!r.dead).map(({x:r,y:o,id:a})=>({x:r,y:o,id:a})):e?e.slice():[],A("edTitle").textContent=uo?"\u0411\u0438\u0442\u043E\u043A \u0441 \u0440\u0443\u043A\u0438":i?"\u0420\u0430\u0437\u0431\u043E\u0439 \xB7 \u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0431\u0438\u0442\u043A\u0430":"\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430",A("edHome").hidden=!i;for(let r of["edTrain","pick","clear","total","back"])A(r).hidden=i;A("back").hidden=i||!n,od.showModal(),fo()}function fo(){let[i,t,e]=Xl(Mr),n=sc=Math.min(t/(2*Ce+.2),e/(2*Be+.2)),s=n*be;i.translate(t/2,e/2);function r(o,a){i.fillStyle=a,i.fillRect(-(Ce+o)*n,-(Be+o)*n,(Ce+o)*2*n,(Be+o)*2*n)}r(.094,"#bd945c"),r(.089,"#533525"),r(.042,"#093a32"),r(0,Sp(i,0,0,n*2,"#26846a","#166653","#0a473d"));for(let[o,a,l]of kr)gn(i,o*n,a*n,(l+.009)*n,"#bf965f"),gn(i,o*n,a*n,l*n,"#081614");i.lineWidth=1,qs&&!uo&&(i.fillStyle="#ffdc7425",i.fillRect(-Ce*n,-Be*n,Ce*n/2,2*Be*n),i.strokeStyle="#ffdf8a",i.setLineDash([6,4]),i.beginPath(),i.moveTo(-Ce*n/2,-Be*n),i.lineTo(-Ce*n/2,Be*n),i.stroke(),i.setLineDash([]),i.strokeStyle="#ffdd8aa0",i.beginPath(),i.moveTo(Ze[0].x*n,Ze[0].y*n),i.lineTo(Ce*n/2,0),i.stroke());for(let o=-25;o<=25;o++)for(let a=-12;a<=12;a++){if(Math.abs(o*ho)>Ce-be||Math.abs(a*ya)>Be-be||qs&&!uo&&o*ho>=-Ce/2)continue;let l=o*ho*n,c=a*ya*n;i.strokeStyle=qs?o===-13||a===0?"#ffe5a7cc":"#ffeba55e":o===0||a===0?"#ddf5cf77":"#d5fae937",i.beginPath(),i.arc(l,c,s*.89,0,Pi),i.stroke(),o%5||a%4||gn(i,l,c,1.3,"#d9f3da80")}if(Ze.forEach(({x:o,y:a},l)=>{o*=n,a*=n,gn(i,o+1,a+2,s*1.03,"#031d1888"),l||(i.strokeStyle="#ffce62",i.lineWidth=2,i.beginPath(),i.arc(o,a,s+1.5,0,Pi),i.stroke()),bu(i,o,a,s,!Ee&&!l,l);let c=qs?Ze[l].id:l;Ee&&c&&(gn(i,o,a,s*.95,Mo(c)),c>8&&(i.fillStyle="white",i.fillRect(o-s*.78,a-s*.36,1.56*s,.72*s)),gn(i,o,a,s*.58,"white"),i.fillStyle="#111",i.font="bold "+s*.86+"px sans-serif",i.textAlign="center",i.fillText(c,o,a+s*.3))}),qs){A("play").disabled=!1,A("guide").textContent=uo?"\u0421 \u0440\u0443\u043A\u0438 \xB7 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0441\u0435\u0447\u0435\u043D\u0438\u0439":"\u0414\u043E \u043B\u0438\u043D\u0438\u0438 \u0434\u043E\u043C\u0430: "+Math.round((-Ce/2-Ze[0].x)*1e3)+" \u043C\u043C \xB7 \u041E\u0442 \u043E\u0441\u0438: "+Math.round(Math.abs(Ze[0].y)*1e3)+" \u043C\u043C";return}A("pick").setAttribute("aria-pressed",String(br)),A("play").disabled=!Ze.length,A("total").textContent=Ze.length+" / 16",A("guide").textContent=br?"\u041A\u043B\u0438\u043A\u043D\u0438 \u043F\u043E \u0448\u0430\u0440\u0443 \u0434\u043B\u044F \u0432\u044B\u0431\u043E\u0440\u0430":Ze.length?Ze.length===16?"\u0412\u0441\u0435 \u0448\u0430\u0440\u044B \u043D\u0430 \u0441\u0442\u043E\u043B\u0435":Ee?"\u0411\u0435\u043B\u044B\u0439 \u2014 \u0431\u0438\u0442\u043E\u043A":"\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u2014 \u0431\u0438\u0442\u043E\u043A":"\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0431\u0438\u0442\u043E\u043A"}A("pick").onclick=()=>{br=!br,fo()};A("clear").onclick=()=>{Ze=[],br=!1,fo()};A("cancel").onclick=()=>od.close();Mr.oncontextmenu=i=>i.preventDefault();Mr.onpointerdown=i=>{if(i.button!==0&&i.button!==2)return;let[t,e]=io(Mr,i),n=Math.round((t-Mr.clientWidth/2)/sc/ho),s=Math.round((e-Mr.clientHeight/2)/sc/ya);if(!qs&&(Math.abs(n*ho)>Ce-be||Math.abs(s*ya)>Be-be))return;let r=n*ho,o=s*ya,a=Ze.findIndex(l=>l.x===r&&l.y===o);if(qs){r=(t-Mr.clientWidth/2)/sc,o=(e-Mr.clientHeight/2)/sc,i.button===0&&(uo||r<-Ce/2)&&Math.abs(r)<=Ce-be&&Math.abs(o)<=Be-be&&!Ze.slice(1).some(l=>Math.hypot(r-l.x,o-l.y)<2*be)&&(Ze[0]={x:r,y:o,id:0},fo());return}br||i.button===2||i.shiftKey?a>=0&&([Ze[0],Ze[a]]=[Ze[a],Ze[0]],br=!1):a>=0?Ze.splice(a,1):Ze.length<16&&Ze.push({x:r,y:o}),fo()};function Q_(i,t){A("play").onclick=()=>{Ze.length&&(od.close(),i(qs,Ze.map(e=>({...e}))))},A("back").onclick=()=>{od.close(),t()}}var rc=we(Fn(),1),po=we(pr(),1),hE=72,Lm=(i,t,e)=>i+(t-i)*e,Dm=(i,t,e)=>i+e*Math.atan2(Math.sin(t-i),Math.cos(t-i));function uE(){return Array.from(crypto.getRandomValues(new Uint8Array(24)),i=>i.toString(16).padStart(2,"0")).join("")}async function Nm(i,t=!1){let e=new AbortController,n=setTimeout(()=>e.abort(),8e3);try{let s=await fetch("./api",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(i),signal:e.signal,keepalive:t});if(![200,409].includes(s.status))throw Error();let r=await s.json();if(r.error)throw Object.assign(Error(r.error),{rule:!0});if(!r.room)throw Error();return r}finally{clearTimeout(n)}}var Um=class{receive(t,e){let n=t.actor;if(!n||!t.peer){this.value=this.target=null;return}let s=t.aim?.close?t.aim:null,r=(0,rc.clamp)((t.now-n.at)*.001,0,20),o={...n,walking:n.walking&&r<.45,aim:s&&{...s}};this.smokeStart=n.smoke>=0?e-r-n.smoke:-10,this.drinkStart=n.drink>=0?e-r-n.drink:-10,this.received=e,this.target=o,(!this.value||Math.hypot(o.x-this.value.x,o.y-this.value.y)>3)&&(this.value={...o,aim:o.aim&&{...o.aim}});let a=this.value;a.look=o.look,a.kind=o.kind,a.act=o.act,a.skin=o.skin,a.slow=o.slow,a.speed=o.speed,a.left=o.left,a.forward=o.forward,a.walking=o.walking,a.seat=o.seat,a.bar=o.bar,o.swirl?!a.swirl||a.swirl===o.swirl?a.swirl={...o.swirl}:(a.swirl.phase=o.swirl.phase,a.swirl.sips=o.swirl.sips):a.swirl=null,(!s||a.aim?.id!==s.id||a.aim.table!==s.table)&&(a.aim=s&&{...s})}sample(t,e){let n=this.value,s=this.target;if(!n||!s)return null;let r=1-Math.exp(-e*17);for(let l of["x","y","pitch"])n[l]=Lm(n[l],s[l],r);if(n.a=Dm(n.a,s.a,r),n.aim&&s.aim){for(let l of["x","y","height","side","lift"])n.aim[l]=Lm(n.aim[l],s.aim[l],r);n.aim.angle=Dm(n.aim.angle,s.aim.angle,r)}let o=t-this.smokeStart;n.smoke=o>=0&&o<4.6?o:-1;let a=t-this.drinkStart;if(n.drink=-1,n.swirl){let{phase:l}=s.swirl;n.drink=l==="hold"?po.holdTime:l==="raise"?Math.min(po.holdTime,a):l==="sip"?Math.min(po.sipEnd,a):a<po.drinkTime?a:-1;for(let h of["x","y","speed"])n.swirl[h]=Lm(n.swirl[h],s.swirl[h],r);let c=(0,rc.clamp)(t-this.received,0,.19);n.swirl.angle=Dm(n.swirl.angle,s.swirl.angle+s.swirl.speed*c,r)}return n.act&&(n.act={...s.act,time:s.act.time+Math.min(t-this.received,.36)}),t-this.received>.45&&(n.walking=!1),n}},ad=class i{static async connect(t,e,n){let s=t&&localStorage.getItem("club68:"+t)||uE();t&&localStorage.setItem("club68:"+t,s);let r=await Nm({op:t?"join":"create",room:t,token:s,actor:e.presence(t?1:0),pool:e.pool,theme:n});return localStorage.setItem("club68:"+r.room,s),history.replaceState(null,"","#table="+r.room),new i(s,r,e)}constructor(t,e,n){this.key=t,this.hooks=n,this.room=e.room,this.id=e.id,this.remotes=new Map,this.receive(e),this.error="",this.sending=this.active=this.closed=!1}receive(t){let e=performance.now()/1e3;this.clock=t.now-e*1e3,this.table=t.table,this.me=t.me;let n=t.tables[this.table];this.peerId=n?.players[1-this.me],this.data={rev:0,turn:0,score:[0,0],again:[],win:null,peer:!1,...n,...t};let s=new Set,r=new Map;this.occupied=new Set;for(let[o,a]of t.tables.entries())a.aim&&r.set(a.players[a.turn],{...a.aim,table:o});for(let o of t.actors)s.add(o.id),o.seat>=0&&this.occupied.add(o.seat),this.remotes.has(o.id)||this.remotes.set(o.id,new Um),this.remotes.get(o.id).receive({actor:o,now:t.now,peer:!0,aim:r.get(o.id)},e);for(let o of this.remotes.keys())s.has(o)||this.remotes.delete(o)}sample(t,e,n){let s=[],r=null;for(let[o,a]of this.remotes){let l=a.sample(t,e),c=n.get(o);c&&c.stroke<rc.strokeEnd&&(l={...l,aim:c,skin:c.skin,look:c.look,smoke:-1}),this.peerId===o?r=l:s.push(l)}return{peer:r,others:s}}get allowed(){let t=this.data;return this.me>=0&&!this.error&&!this.sending&&t.peer&&!t.wait&&t.win===null&&t.turn===this.me}send(t,e={}){this.closed||this.sending||(this.queued={op:t,table:this.table,...e,rev:this.data.rev},this.sending=!0,this.wake(),this.hooks.changed())}changeTheme(t){this.theme=t,this.wake()}wake(){this.active||(clearTimeout(this.timer),this.poll())}async poll(){if(this.closed||this.active)return;this.active=!0;let t=performance.now(),e=this.queued||{op:"poll",table:this.table,rev:this.data.rev,aim:this.allowed?this.hooks.aim():null,theme:this.theme};this.queued=null;try{let n=await Nm({...e,versions:this.data.tables.map(o=>o.rev),room:this.room,token:this.key,actor:this.hooks.presence()});if(this.closed)return;let s=this.data;e.op!=="poll"&&(this.sending=!1);let r=!!this.error;this.error="",e.theme===this.theme&&(this.theme=null),this.receive(n),this.hooks.packet(this.data,s,r||e.op!=="poll")}catch(n){if(this.closed)return;e.op!=="poll"&&(this.sending=!1),this.error=n.rule?n.message:"\u0421\u0432\u044F\u0437\u044C \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u0430 \xB7 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u044E\u0441\u044C\u2026",this.hooks.changed()}finally{this.active=!1;let n=Math.max(15,hE-(performance.now()-t));this.closed||(this.timer=setTimeout(()=>this.poll(),this.queued?0:this.error?1250:document.hidden?390:this.data.actors.length?n:240))}}close(){return this.closed=!0,clearTimeout(this.timer),history.replaceState(null,"",location.pathname+location.search),Nm({room:this.room,token:this.key,op:"leave"},!0).catch(()=>{})}};var fd=!1,Ar=!1,ce=null,Ai=!1,Om=!1,qm=(i=0)=>Ee?{...(0,ln.startPlace)(i),x:5.22,y:i?-2.41:2.41,a:i?Mn/2:-Mn/2,pitch:i?.24:.4}:(0,ln.startPlace)(i);function Ia(i){Ar=i,Wi(A("eight"),i),Wi(A("russian"),!i),A("gameTitle").textContent=i?"\u0412\u041E\u0421\u042C\u041C\u0401\u0420\u041A\u0410":"\u041F\u0418\u0420\u0410\u041C\u0418\u0414\u0410",A("soloText").textContent=i?"\u0412\u0434\u0432\u043E\u0451\u043C \u0437\u0430 \u043E\u0434\u043D\u0438\u043C \u041F\u041A":"\u0418\u0433\u0440\u0430\u0442\u044C \u043E\u0434\u043D\u043E\u043C\u0443",A("kay").hidden=!i||!window.clubPartner||!!W}A("eight").onclick=()=>Ia(!0);A("russian").onclick=()=>Ia(!1);o_();var qe=A("scene"),ty=A("map"),ac=A("tip"),qi=A("power"),va=A("editor"),Xi=A("lobby"),go=A("forecast"),ay=[...A("rates").children],rn=matchMedia("(pointer:coarse)").matches,Cr=()=>document.body.dataset.screen,De=()=>Cr()==="game",Yi=()=>!!document.querySelector("dialog[open]"),ti=new wu(()=>ui("menu")),km=fE(),St,hi=!1,_t=qm(),on={},je=null,wn=null,ni=0,te=Br(),Ue=te[0],Yt="walk",Pe=0,Hn=0,ei=0,ys=.165,Wn=0,Xn=0,Sa=4,vs=!1,He=null,Ma=null,ve=null,Ir=null,wa=null,Er=null,ue=null,W=null,mo=null,Se=!1,lc=!1,Sr=null,Fm=!1,Ym=[],ba=[],hc=(0,Xm.themeId)(ds("theme","night")),Tn=-10,Bm=0,zm=null,nn=new Pu,ey=new Ru,wr=(0,Te.emptyClub)(),xn=-10,Pa=!1,Ta=!1,Rr=()=>W?.data.club||wr,Js=()=>performance.now()+(W?.clock||0),Km=()=>Rr().orders.find(i=>i.id===(W?.id||0)),_n=()=>Rr().dartSets.find(i=>i.id===(W?.id||0)),dE=new Eu(Ks,Ye),Zm=()=>{let i=_n();return i&&(W?.sending||i.last!=null&&Js()-i.last<Zs.releaseTime)},Tr=new Au({closed:()=>{yn(),Ri(!0),W?.wake()},sound:Ks}),_s=!!ds("muted",!1),xs=null,oc=0,ny=0,Pr=!0,iy=0,uc=0,cd,Ys=!1,hd=0,ud=0;function dc(){hd=ud=0}function ly(){let i=bs();document.body.classList.toggle("mouse-look",i),qe.classList.toggle("look",i),(!i||md()||Fe())&&dc(),A("crosshair").hidden=!i||Fe()||!!_n()}var Wi=(i,t)=>i.setAttribute("aria-pressed",String(!!t)),ii=()=>Yt==="walk"||Yt==="done"||Yt==="run"&&!He,Jm=()=>Ai&&ce?.turn===1&&ce.win===null,pd=()=>(!Jm()||Om)&&!Se&&!ue&&(!W||W.allowed),Fe=()=>nn.index>=0,Ms=()=>_t.seat>=0||Fe()||!!_n(),Ei=()=>De()&&Yt==="walk"&&pd()&&!Yi()&&!Ms(),cc=()=>Yt==="walk"&&pd()&&!ve&&(!Pe||ce?.hand)&&!Ms(),Lr=()=>Yt==="aim"&&pd(),an=()=>performance.now()/1e3;function fE(){let i=ds("sensitivity",{}),t={},e=["look","aim"];function n(s,r){let o=A(s+"Sensitivity");o.value=Number.isFinite(r)?r:o.defaultValue,t[s]=o.valueAsNumber;let a=o.value+"%";A(s+"Value").value=a,o.setAttribute("aria-valuetext",a)}for(let s of e)n(s,i[s]),A(s+"Sensitivity").oninput=r=>{n(s,r.target.valueAsNumber),fs("sensitivity",t)};return A("resetSensitivity").onclick=()=>{for(let s of e)n(s);fs("sensitivity",t)},t}function $s(){if(!_s)try{xs??=new AudioContext,xs.resume()}catch{}}for(let i of["keydown","pointerdown"])document.addEventListener(i,()=>{De()&&xs?.state!=="running"&&$s()},!0);function Ks(i,t,e){if(typeof t=="string"){!_s&&De()&&Hx(xs,t,i,Ee);return}if(!xs||_s||i<.04||!De())return;let n=xs.currentTime,s=xs.createOscillator(),r=xs.createGain();s.frequency.value=t,s.frequency.exponentialRampToValueAtTime(t*.48,n+e),r.gain.value=Math.min(.18,i*.04),r.gain.exponentialRampToValueAtTime(1e-4,n+e),s.connect(r).connect(xs.destination),s.start(n),s.stop(n+e)}function cy(){A("audio").innerHTML=ql(_s?"muted":"sound"),Wi(A("audio"),!_s),A("audio").title=_s?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"}A("audio").onclick=()=>{_s=!_s,fs("muted",_s),$s(),cy()};function fc(i,t=!1){hc=i,document.body.dataset.theme=i;for(let e of["day","night"])Wi(A(e),e===i);t&&(W?W.changeTheme(i):fs("theme",i))}for(let i of["day","night"])A(i).onclick=()=>fc(i,!0);function Ye(i,t=2){A("msg").textContent=i,Bm=t?an()+t:0}function $m(){je&&qe.hasPointerCapture(je.id)&&qe.releasePointerCapture(je.id),je=null}function yn(){dc(),on={},$m(),wn=null,_t.walking=!1,Pa=!1,si.motion.reset();for(let i of document.querySelectorAll("[data-walk]"))i.classList.remove("pressed")}function Aa(i){A("quick").hidden=!i,A("more").setAttribute("aria-expanded",String(i))}var bs=()=>De()&&ii()&&!Se&&!rn&&!Ys&&!Yi()&&A("quick").hidden,hy=()=>De()&&!Se&&!rn&&!Ys&&!Yi()&&A("quick").hidden&&(Yt!=="aim"||W?.sending)&&!He,si=new Lu(qe,hy,pe);function Dr(){si.release()}function Ri(i){dc(),Ys=!i,i&&document.activeElement instanceof HTMLElement&&document.activeElement.blur(),wn=null,$m(),qe.style.cursor="",i?si.request():Dr(),pe()}function jm(){si.motion.reset(),pe()}function uy(){yn(),Dr()}document.addEventListener("close",jm,!0);window.addEventListener("focus",jm);window.addEventListener("blur",uy);document.addEventListener("visibilitychange",()=>document.hidden?uy():jm());var md=()=>document.pointerLockElement===qe;function sy(i,t){let e=Math.min(40,t*.08),n=qt(1-Math.min(i,t-1-i)/e,0,1);return Math.sign(i-t/2)*n*n*620}document.addEventListener("mouseleave",dc);document.addEventListener("visibilitychange",dc);function ui(i){yn(),Aa(!1),document.body.dataset.screen=i,document.body.classList.toggle("has-session",hi),A("resume").hidden=!hi,A("solo").classList.toggle("primary",!hi),A("discipline").hidden=!!W,Ia(Ar),A("solo").hidden=!!W,A("practice").hidden=!!W,A("multiLabel").textContent=W?"\u041A\u043E\u043C\u043D\u0430\u0442\u0430":"\u041F\u043E \u0441\u0435\u0442\u0438",A("resume").disabled=!!W?.sending,Pr=!0,De()&&ii()&&!Se?Ri(!0):(Dr(),pe())}function dy(){W?.sending||(Yt==="aim"&&(Yt="walk"),Se=!1,Tn=-10,xn=-10,ui("menu"))}A("menuButton").onclick=dy;A("more").onclick=()=>Aa(A("quick").hidden);document.addEventListener("pointerdown",i=>{i.target.closest("#more,#quick")||Aa(!1)},!0);A("quick").addEventListener("click",()=>Aa(!1));A("resume").onclick=()=>{$s(),ui("game")};A("customize").onclick=()=>{ti.open(),ui("wardrobe")};A("help").onclick=A("info").onclick=A("how").onclick=()=>A("manual").showModal();A("closeHelp").onclick=()=>A("manual").close();function La(){W||(wr.dartSets=[],wr.darts=[]),_t=qm(W?.me===1?1:0),St.returns.reset(),fd=Ee,ce=Ee&&!ve?Ca.default.initial():null,te=Br(),Ue=te[0],Pe=Hn=Wn=Xn=ei=0,ys=.165,qi.value=4,Yt="walk",vs=!1,ue=He=wa=Er=null,Tn=xn=-10,mc(),Ye(""),A("last").textContent="",ni=0,yn()}function gd(i=!1){hi&&!ve&&Pe&&Yt!=="done"&&!confirm("\u041D\u0430\u0447\u0430\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u043F\u0430\u0440\u0442\u0438\u044E?")||($s(),ve=Ir=null,Ai=i,ba=[],St.offline(),St.eastMode(Ar),St.select(Ar?2:0),er(Ar),La(),Ai&&(go.checked=!1,A("slow").checked=!1),hi=!0,ui("game"))}A("solo").onclick=()=>gd();A("kay").onclick=()=>gd(!0);A("reset").onclick=()=>{if(ve){fy();return}Ia(Ee),gd(Ai)};function Qm(){return{pool:Ee,match:ce,duel:Ai,wear:ni,east:St.tables[2].pool,table:St.table,q:te,chosen:Ue,phase:Yt,shots:Pe,scored:Hn,place:{..._t},height:ys,yaw:ei,side:Wn,lift:Xn,lock:He,rate:Sa,layout:ve,firstShot:wa,lastShot:Er,beforeTraining:Ir,returns:St.returns.snapshot(),power:qi.value,slow:A("slow").checked,forecast:go.checked,last:A("last").textContent}}function tg(i){St.eastMode(i.east),St.select(i.table),er(i.pool),fd=Ee,ce=i.match,Ai=i.duel,St.returns.resume(i.returns),{q:te,chosen:Ue,phase:Yt,shots:Pe,scored:Hn,place:_t,height:ys,yaw:ei,side:Wn,lift:Xn,lock:He,rate:Sa,layout:ve,firstShot:wa,lastShot:Er,beforeTraining:Ir}=i,qi.value=i.power,A("slow").checked=i.slow,go.checked=i.forecast,A("last").textContent=i.last,ue=null,vs=!1,Tn=-10,mc(),ni=i.wear,Ye(""),yn()}function fy(){Ir?(tg(Ir),ui("game")):(ve=null,hi=!1,Ai=!1,La(),ui("menu"))}function pE(){if(ue||W)return;yn();let i=Ee,t=De()?Ee:Ar;er(t),Pm(!1,te,t===i?ve:null,!!ve),va.addEventListener("close",()=>{De()||er(fd)},{once:!0})}A("train").onclick=A("practice").onclick=pE;A("home").onclick=()=>{cc()&&(yn(),Pm(!0,te,ve,!1,!!Pe))};function eg(i){let t=i&&wa;i||(St.eastMode(Ee||St.tables[2].pool),St.select(Ee?2:St.table===2&&St.tables[2].pool?0:St.table)),La(),wa=t||null,t&&(_t={...t.place},ys=t.height),te=ve.map(({x:e,y:n},s)=>Nd(e,n,s)),Ue=te[0],hi=!0,ui("game")}Q_((i,t)=>{if(i){if(!cc())return;Ue=te[0],W?W.send("place",t[0]):Object.assign(Ue,t[0]);let e=(0,Te.onCloth)(St.table,_t);_t.a+=Math.atan2(t[0].y-e.y,t[0].x-e.x)-e.a,_t.pitch=Math.atan2(.725,sn(t[0].x-e.x,t[0].y-e.y)),Ri(!0);return}ve||(Ir=hi?{...Qm(),pool:fd}:null),Ai=!1,go.checked=!0,ve=t,eg(!1)},fy);A("repeat").onclick=()=>{ve&&!ue&&eg(!0)};function xd(){return{pool:Ee,table:St.table,skin:ti.skin,side:Wn,lift:Xn,id:Ue.id,x:Ue.x,y:Ue.y,angle:ei,height:ys,close:!0}}function ng(i){let t=i==null?_t:qm(i),e=an()-Tn,n=an()-xn,s=i==null&&((0,Zs.dartPose)(_n(),Js())||Tr.pose(an())||(n<2.6?{kind:"chalk",time:n}:null));return{...t,id:W?.id||0,act:s,look:ti.look,skin:ti.skin,smoke:i==null&&e<4.6?e:-1,...i==null&&Fe()?nn.pose():{drink:-1,bar:-1}}}function ig(i){let t=ng();t.act?.kind==="chalk"&&Ei()&&(t.act.steady=!0),t.wear=sg();let e=Js(),n=W&&Rr().dartSets.length?new Map(Rr().dartSets.map(o=>[o.id,o])):null,s=o=>{let a=n?.get(o.id);return a||o.act?.kind==="darts"?{...o,act:(0,Zs.dartPose)(a,e)}:o},r=Sr&&s({...Sr,wear:W?.data.wear?.[1-W.me]??0});if(Yt==="aim"&&(t.aim=xd(),t.act=null),He&&(t.aim={...He,stroke:Oa}),ue){let o=ue.mine?t:r;o&&(ue.elapsed<qn&&(o.wear=ue.aim.wear??0),o.aim=ue.elapsed<Oa||He?{...ue.aim,stroke:Math.min(Oa,ue.elapsed)}:null,o.aim&&(o.act=null,o.skin=ue.aim.skin,o.look=ue.aim.look||o.look,o.smoke=-1))}return De()||(t.look=ti.selected.look,t.skin=ti.selected.skin),{local:t,peer:r,others:Ym.map(s),club:Rr(),stamp:e,station:Tr.kind,menu:!De(),wardrobe:Cr()==="wardrobe",zoom:Cr()==="wardrobe"&&ti.tab==="face",turn:ti.turn,previewSmoke:i-ti.preview,theme:hc,watching:Se&&!!r,third:lc,q:te,highlight:Ei()?wn?.id??(!ve&&!Pe?0:null):null,trace:zm}}function sg(){return W?W.data.wear?.[W.me]??0:ni}function rg(){if(!Ei()||je||!A("quick").hidden||W&&!W.data.wear)return;yd();let i=A("chalkFx");i.hidden=!1;for(let t of i.getAnimations({subtree:!0}))t.currentTime=0;W?W.send("chalk"):(ni=0,pe(),Ye("\u041A\u0438\u0439 \u043D\u0430\u043C\u0435\u043B\u0435\u043D",1.2))}A("chalkFx").onanimationend=i=>{i.target===A("chalkFx")&&(i.target.hidden=!0)};A("touchChalk").onclick=()=>{rn&&rg()};function mE(){let i=A("chalk"),t=sg(),e=A("leather");if(i.hidden=!Ei()||!!(W&&!W.data.wear),i.hidden){A("chalkFx").hidden=!0;return}if(A("touchChalk").hidden=!rn,i.querySelector("kbd").hidden=rn,e.dataset.wear!==String(t)){let s=e.getContext("2d"),r=s.createImageData(64,64);r.data.set(Gl(t).image.data),s.putImageData(r,0,0),e.dataset.wear=String(t)}let n=t>2;i.classList.toggle("dry",n),i.title=n?"\u041D\u0430\u043A\u043B\u0435\u0439\u043A\u0430 \u0441\u0442\u0451\u0440\u043B\u0430\u0441\u044C \xB7 \u0432\u043E\u0437\u043C\u043E\u0436\u0435\u043D \u043A\u0438\u043A\u0441":"\u041F\u043E\u043C\u0435\u043B\u0438\u0442\u044C \u043A\u0438\u0439 \xB7 \u041F\u041A\u041C",A("chalkLabel").textContent=n?"\u041C\u0430\u043B\u043E \u043C\u0435\u043B\u0430":rn?"\u041C\u0435\u043B":"\u041F\u043E\u043C\u0435\u043B\u0438\u0442\u044C \u043A\u0438\u0439"}function pc(){Ma=Yt==="aim"?za(te,Ue,ei,Wn,Xn):null,A("warning").textContent=Ma?.reason||"",mE(),A("hit").disabled=!Lr()||!!Ma,A("height").textContent=Yt==="aim"?Math.round(Am({aim:xd()},St.camera.aspect).h*100)+" \u0441\u043C \xB7 "+(Math.atan2(Math.sin(ei),Math.cos(ei))*180/Mn).toFixed(2)+"\xB0":"",zm=Y_(te,Ue,ei,vc(+qi.value),Wn,Xn,!ve,Lr()&&go.checked&&!Ma&&!Ue.dead,i=>{ve&&(zm=i),Pr=!0}),Pr=!0}function _d(i){if(!Ei()||!i||i.dead||!te.includes(i))return;if(ce&&i.id!==0){Ye("\u0411\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0431\u0435\u043B\u044B\u043C");return}if(!ve&&!Pe&&i.id!==0){Ye("\u0414\u043B\u044F \u0440\u0430\u0437\u0431\u043E\u044F \u0432\u044B\u0431\u0435\u0440\u0438 \u0436\u0451\u043B\u0442\u044B\u0439 \u0448\u0430\u0440");return}let t=(0,Te.onCloth)(St.table,_t);ei=Math.atan2(i.y-t.y,i.x-t.x),Ue=i,xn=-10,Yt="aim",Dr(),Tn=-10,yn(),Ye(""),pe()}function dd(){if(!W?.sending){if(He)He=null,Yt==="hold"&&(Yt=ce?.win!=null||Hn===te.length?"done":"walk");else if(Yt==="aim")Yt="walk";else if(Yt==="run"&&!W)vs=!vs;else if(Yt==="done"&&!W){ve?eg(!0):(Ia(Ee),gd(Ai));return}yn(),ii()?Ri(!0):pe()}}A("stance").onclick=dd;function Gm(){if(Cr()==="wardrobe"){ti.toggleSmoke();return}if(!De()||Se||!ii()||Fe()||_n()||an()-xn<2.6)return;let i=an();Tn=i-Tn<4.6?-10:i,pe()}A("smoke").onclick=Gm;function mc(){nn.clear(),Ta=Pa=!1}var js=()=>De()&&ii()&&!Se&&!Yi()&&A("quick").hidden;function py(){return(0,ln.seatChoice)(_t,W?.occupied)}function og(){return(0,ln.barChoice)(_t)}function yd(){!js()||Ms()||(xn=an(),Tn=-10,Ks(.66,481,.088),pe(),W?.wake())}A("chalkAction").onclick=()=>Ei()?rg():yd();function my(i){if(!i||Fe())return;let t=ln.barSpots[i.spot];t.standing&&(_t.x=t.x,_t.y=t.y),yn(),Tn=xn=-10,_t.a=-Mn/2,_t.pitch=.45,nn.take(i.spot,i.kind),Ks(.75,1220,.1),pe()}function Ea(i){if($s(),W){let{op:t,...e}=i;if(W.sending){Ye("\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u043E\u0442\u0432\u0435\u0442\u0430 \u0437\u0430\u043B\u0430");return}W.send(t,e)}else try{let t=(0,Te.useClub)(wr,Js(),0,ng(),i,og());t&&my(t)}catch(t){Ye(t.message)}pe()}function vd(){let i=_n();if(!(!js()||!(0,Zs.canThrow)(i,Js())||W?.sending)){if(!(0,Zs.dartPlan)(_t)){Ye(_t.y>5.4?"\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u0432 \u0437\u0430\u043B":"\u041E\u0442\u043E\u0439\u0434\u0438 \u043D\u0430 \u0448\u0430\u0433 \u043E\u0442 \u0441\u0442\u0435\u043D\u044B");return}A("throwDart").disabled=!0,Ea({op:"dart"}),Ks(.78,448,.11)}}function gy(){let i=_n();!js()||!i?.remaining||W?.sending||Zm()||Ea({op:"returnDarts"})}A("throwDart").onclick=vd;A("returnDarts").onclick=gy;function xy(){let i=(0,Te.fixtureAt)(_t);if(!(!js()||!i||_t.seat>=0)){if(i!=="jukebox"&&Ms()){Ye("\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438 \u0440\u0443\u043A\u0438");return}if(yn(),$s(),Tn=xn=-10,i==="darts")Ea({op:"takeDarts"}),Ri(!0);else if(i==="jukebox"){let t=Rr().record;if(t&&Js()-t.start<Te.recordChange){Ye("\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0441\u043C\u0435\u043D\u044B \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438");return}let e=Te.fixtures.jukebox;_t.a=Math.atan2(e.y-_t.y,e.x-_t.x),_t.pitch=.157,Ip(i,n=>Ea({op:"record",track:n}),()=>Ri(!0))}else{let t={wash:[-1.819,7.42,Mn,.24],urinal:[-.76,8.925,Mn/2,.576],wc:[1.62,8.351,Mn/2,.66]}[i];[_t.x,_t.y,_t.a,_t.pitch]=t,Tr.open(i),W?.wake()}pe()}}A("use").onclick=xy;var ry="";function _y(){!W||W.table<0||W.sending||W.data.joined&&W.data.win===null&&!confirm("\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u044C \u0441\u0442\u043E\u043B? \u042D\u0442\u0430 \u043F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u0441\u044F.")||(Xi.open&&Xi.close(),W.send("withdraw"))}A("withdraw").onclick=_y;function yy(){let i=(0,Te.nearTable)(_t);if(!js()||Ms()||ve||ue||i<0)return;if(W){W.table===i?_y():W.table<0&&W.send("register",{table:i});return}if(i===St.table)return;let t=_t;ba[St.table]=Qm(),St.tables[St.table].q=te,St.select(i),er(St.tables[i].pool),ba[i]?tg(ba[i]):La(),_t=t,wn=null,pe(),Ye(Te.names[i]+" \u0441\u0442\u043E\u043B")}A("enroll").onclick=yy;function vy(){let i=js()&&!_n(),t=_t.seat>=0,e=i&&!t?py():-1,n=an()-xn<2.6,s=i&&!n&&(t||e>=0),r=Km(),o=r&&Js()-r.start>=Te.serving,a=og(),l=i&&!n&&(Fe()||a>=0),c=i&&!n&&!t&&(0,Te.fixtureAt)(_t),h=!!(c||l||Tr.kind||i&&r);A("match").classList.toggle("near-station",h);let u=i&&!c&&!l&&!ve&&!Ms()&&!ue?(0,Te.nearTable)(_t):-1,d=W?.data.tables[u],f=u>=0&&(W?W.table<0||u===W.table:u!==St.table),g=[s,l,t,ln.seats[e]?.bar>=0,nn.phase,nn.queued,u,f,d?.joined,W?.table,W?.sending,n,c,r?.start,o,a,Ta].join();g!==ry&&(ry=g,A("lounge").hidden=!s&&!l&&!f&&!c,A("use").hidden=!c,c&&(A("useLabel").textContent=u_[c]),A("enroll").hidden=!f,A("enroll").disabled=!!W?.sending||!!d?.joined&&W.table!==u,f&&(A("enrollLabel").textContent=(W?.table===u?"\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u044C \u0441\u0442\u043E\u043B":d?.joined?"\u0421\u0442\u043E\u043B \u0437\u0430\u043D\u044F\u0442":W?"\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F":"\u041A \u0441\u0442\u043E\u043B\u0443")+" \u2116 "+(u+1)),A("sit").hidden=!s,A("sitLabel").textContent=t?"\u0412\u0441\u0442\u0430\u0442\u044C":ln.seats[e]?.bar>=0?"\u0421\u0435\u0441\u0442\u044C \u043D\u0430 \u0441\u0442\u0443\u043B":"\u0421\u0435\u0441\u0442\u044C \u043D\u0430 \u0434\u0438\u0432\u0430\u043D",A("drink").hidden=!l,A("drinkLabel").textContent=Fe()?a===nn.index?"\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C":"\u0423\u0431\u0440\u0430\u0442\u044C \u0441\u0442\u0430\u043A\u0430\u043D":r?o?a===r.spot?"\u0412\u0437\u044F\u0442\u044C "+Te.drinks[r.kind].name.toLowerCase():"\u041A \u0441\u0432\u043E\u0435\u043C\u0443 \u0437\u0430\u043A\u0430\u0437\u0443":"\u0413\u043E\u0442\u043E\u0432\u0438\u0442\u0441\u044F\u2026":"\u041C\u0435\u043D\u044E \u0431\u0430\u0440\u0430",A("drink").disabled=nn.phase==="lower"||nn.queued==="lower"||!!W?.sending||!!r&&!o,A("swirl").hidden=!i||!Fe()||!rn,Wi(A("swirl"),Ta),A("sip").hidden=!i||!Fe()||A("drink").disabled,A("sip").disabled=nn.phase==="sip"||nn.queued==="sip")}function Md(){_t.seat=-1,uc=an(),wn=null,pe()}function My(){if(!js()||_n())return;if(_t.seat>=0){Md();return}if(an()-xn<2.6)return;let i=py(),t=ln.seats[i];t&&(yn(),Ye(""),Object.assign(_t,{seat:i,a:t.a,pitch:t.bar>=0?.43:.135,speed:0}),uc=an(),pe(),W?.wake())}function Vm(){if(!js()||_n()||an()-xn<2.6)return;if(Fe()){nn.put(),pe();return}let i=og(),t=ln.barSpots[i];if(!t)return;yn(),Ye(""),$s(),t.standing&&(_t.x=t.x,_t.y=t.y),_t.a=-Mn/2,_t.pitch=.284,_t.speed=0,Tn=-10;let e=Km();if(e){if(e.spot!==i){let n=ln.barSpots[e.spot];Ye((n.standing?"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E":"\u0421\u0442\u0443\u043B")+" "+(n.x<t.x?"\u0441\u043B\u0435\u0432\u0430":"\u0441\u043F\u0440\u0430\u0432\u0430")+" \xB7 "+Math.abs(n.x-t.x).toFixed(1)+" \u043C");return}Js()-e.start>=Te.serving&&Ea({op:"collect"});return}Ip("bar",n=>Ea({op:"order",kind:n}),()=>Ri(!0)),uc=an(),pe(),W?.wake()}function ag(){!Fe()||!js()||(nn.sip(),pe())}A("sit").onclick=My;A("drink").onclick=Vm;A("sip").onclick=ag;A("swirl").onclick=()=>{Ta=!Ta,pe()};function by(){!De()||!ii()||Se||(lc=!lc,pe())}A("perspective").onclick=by;function ld(){!W?.data.peer||W.sending||(Yt==="aim"&&(Yt="walk"),Se=!Se,yn(),Se?(Dr(),pe()):Ri(!0))}A("watch").onclick=ld;A("foldMap").onclick=()=>{let i=A("mapBox").classList.toggle("folded");A("foldMap").title=i?"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0443":"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043A\u0430\u0440\u0442\u0443",A("foldMap").setAttribute("aria-label",A("foldMap").title),Pr=!0};ay.forEach((i,t)=>i.onclick=()=>{Sa=2**(t+1),A("slow").checked=!0,pe()});A("slow").onchange=go.onchange=pe;qi.oninput=pe;document.querySelectorAll(".ticks button").forEach(i=>i.onclick=()=>{Lr()&&(qi.value=i.textContent,pe())});A("center").onclick=()=>{Lr()&&(Wn=Xn=0,pe())};function pe(){if(Pr=!0,!St)return;document.pointerLockElement===qe&&(si.waiting||!hy()||document.hidden||!document.hasFocus())&&Dr();let i=W?.data,t=W&&i.turn===W.me;i?.peer||(Se=!1);let e=Yt==="aim",n=ii()&&!Se,s=!Se&&_n();A("match").classList.toggle("carrying-darts",!!s),A("dartPanel").hidden=!s,s||(A("dartSight").hidden=!0);let r=Ee?Ue.id?"\u2116 "+Ue.id:"\u0411\u0435\u043B\u044B\u0439":Ue.id?"\u0411\u0435\u043B\u044B\u0439 \u2116 "+Ue.id:"\u0416\u0451\u043B\u0442\u044B\u0439";A("match").classList.toggle("aiming",e),!e&&!He&&(A("shotDock").scrollTop=0),A("match").classList.toggle("drinking",Fe()&&!Se),A("match").classList.toggle("slow-motion",!!He),A("powerBox").hidden=!e&&!He,A("spinBox").hidden=!e,A("slow").disabled=!!ue,ay.forEach((c,h)=>{Wi(c,A("slow").checked&&Sa===2**(h+1)),c.disabled=!!ue&&!He}),A("practice").disabled=!!ue,A("multi").disabled=!W&&!!ue,A("train").disabled=!!ue,A("repeat").hidden=!ve,A("repeat").disabled=!!ue,A("resetLabel").textContent=ve?Ir?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0432 \u0438\u0433\u0440\u0443":"\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0443":"\u041D\u043E\u0432\u0430\u044F \u0438\u0433\u0440\u0430",A("home").hidden=!cc(),A("home").textContent=Pe?"B \xB7 \u0421 \u0440\u0443\u043A\u0438":"B \xB7 \u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0432 \u0434\u043E\u043C\u0435";let o=W&&W.table<0;if(A("tables").hidden=!o,A("mapInner").hidden=!!o,A("gameType").textContent=e?r:ce?"\u041F\u0443\u043B \xB7 8":ve?"\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430":o?"\u0412 \u0437\u0430\u043B\u0435 \xB7 "+(i.actors.length+1):W?"\u0421\u0442\u043E\u043B \u2116 "+(W.table+1):"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u0438\u0433\u0440\u0430"+(St.table?" \xB7 \u2116 "+(St.table+1):""),A("stats").textContent="\u0423\u0434\u0430\u0440\u044B "+Pe+"   \xB7   \u0417\u0430\u0431\u0438\u0442\u043E "+Hn+" / "+te.length,ce){let c=ce.win??ce.turn,h=Ai?c?"\u041A\u0435\u0439":"\u0422\u044B":W?c===W.me?"\u0422\u044B":"\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A":"\u0418\u0433\u0440\u043E\u043A "+(c+1);A("stats").textContent=(ce.win!=null?"\u041F\u043E\u0431\u0435\u0434\u0430 \xB7 ":"\u0425\u043E\u0434 \xB7 ")+h+" \xB7 "+["\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0441\u0442\u043E\u043B","\u0426\u0435\u043B\u044C 1\u20137","\u0426\u0435\u043B\u044C 9\u201315"][ce.groups[c]]}A("selected").textContent=Ue.dead?"\u2014":r,A("mode").textContent=Se?"\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435":s?"\u0414\u0430\u0440\u0442\u0441":Fe()?Te.drinks[nn.kind].name+" \u0441\u043E \u043B\u044C\u0434\u043E\u043C":an()-xn<2.6?"\u041C\u0435\u043B\u0438\u043C \u043A\u0438\u0439":_t.seat>=0?ln.seats[_t.seat].bar>=0?"\u0423 \u0431\u0430\u0440\u0430":"\u041D\u0430 \u0434\u0438\u0432\u0430\u043D\u0435":{walk:"\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430",aim:"\u041F\u0440\u0438\u0446\u0435\u043B",stroke:"\u0417\u0430\u043C\u0430\u0445",run:He?"\u0421\u043B\u043E\u0443-\u043C\u043E \xD71/"+Sa:"\u0428\u0430\u0440\u044B \u0432 \u0438\u0433\u0440\u0435",hold:"\u0423\u0434\u0430\u0440 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D",done:ce?"\u041A\u043E\u043D\u0435\u0446 \u043F\u0430\u0440\u0442\u0438\u0438":"\u0421\u0442\u043E\u043B \u043E\u0447\u0438\u0449\u0435\u043D"}[Yt],A("strength").textContent=(+qi.value).toLocaleString("ru")+" \u0438\u0437 5",qi.disabled=!Lr(),A("online").hidden=!W,A("duel").hidden=!W||o,A("perspective").hidden=!n,A("chalkAction").hidden=!n||_t.seat>=0||Fe()||!!s,A("chalkAction").disabled=an()-xn<2.6,A("smoke").hidden=!n||Fe()||!!s,A("smoke").disabled=an()-xn<2.6,A("perspective").title=(lc?"\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043B\u0438\u0446\u0430":"\u041E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043B\u0438\u0446\u0430")+" \xB7 T",A("perspective").setAttribute("aria-label",A("perspective").title),Wi(A("perspective"),lc),Wi(A("smoke"),an()-Tn<4.6),A("watch").hidden=!i?.peer,A("watchLabel").textContent=Se?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F":"\u0413\u043B\u0430\u0437\u0430\u043C\u0438 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430",Wi(A("watch"),Se),A("joystick").hidden=!n,A("stance").hidden=Se||!(e||He||Yt==="done"||Yt==="run"&&!W),A("stance").disabled=!!W?.sending,A("stance").textContent=e?rn?"\u0412\u0441\u0442\u0430\u0442\u044C":"\u0412\u0441\u0442\u0430\u0442\u044C \xB7 Esc":He?"\u041A \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435":Yt==="done"?ve?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C":"\u041D\u043E\u0432\u0430\u044F \u0438\u0433\u0440\u0430":vs?"\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C":"\u0423\u0441\u043A\u043E\u0440\u0438\u0442\u044C \xD74";let a=ce?"\u0412\u044B\u0431\u0435\u0440\u0438 \u0431\u0435\u043B\u044B\u0439":ve||Pe?"\u0412\u044B\u0431\u0435\u0440\u0438 \u0431\u0438\u0442\u043E\u043A":"\u0412\u044B\u0431\u0435\u0440\u0438 \u0436\u0451\u043B\u0442\u044B\u0439 \u0448\u0430\u0440",l=rn?"\u0421\u0442\u0440\u0435\u043B\u043A\u0438 \u0434\u043B\u044F \u0445\u043E\u0434\u044C\u0431\u044B \xB7 \u0422\u044F\u043D\u0438 \u0434\u043B\u044F \u043E\u0431\u0437\u043E\u0440\u0430":Ys?"Tab \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043E\u0431\u0437\u043E\u0440\u0443":"WASD \u2014 \u0445\u043E\u0434\u0438\u0442\u044C \xB7 \u041B\u041A\u041C \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \xB7 Tab \u2014 \u043A\u0443\u0440\u0441\u043E\u0440";if(W&&(A("online").textContent="\u0417\u0430\u043B \xB7 "+(i.actors.length+1),A("withdraw").hidden=o,i.tables.forEach((c,h)=>{let u=A("tables").children[h];u.className=c.joined?"taken":c.players.length?"waiting":"",u.textContent=h+1+" \xB7 "+Te.names[h],u.dataset.score=c.joined?c.score.join(" : "):c.players.length?"1 / 2":"\u0421\u0432\u043E\u0431\u043E\u0434\u0435\u043D"}),A("score").textContent=i.score[W.me]+" : "+i.score[1-W.me],A("peer").textContent="\u0421\u0442\u043E\u043B \u2116 "+(W.table+1)+(i.joined?" \xB7 2 / 2":" \xB7 1 / 2"),A("turn").textContent=W.error||(ue?"\u0418\u0434\u0451\u0442 \u0443\u0434\u0430\u0440":i.win!==null?i.win===W.me?"\u041F\u043E\u0431\u0435\u0434\u0430!":"\u041F\u043E\u0431\u0435\u0434\u0438\u043B \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A":i.joined?i.peer?W.sending?"\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430\u2026":i.wait?"\u0428\u0430\u0440\u044B \u0432 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438":t?"\u0422\u0432\u043E\u0439 \u0445\u043E\u0434":"\u0425\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430":"\u041F\u0430\u0443\u0437\u0430":"\u0416\u0434\u0451\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430"),A("again").hidden=i.win===null||!!ue,A("again").disabled=i.again[W.me]||W.sending||!!i.wait,A("again").textContent=i.again[W.me]?"\u0416\u0434\u0451\u043C \u043E\u0442\u0432\u0435\u0442\u0430":i.again[1-W.me]?"\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u0440\u0435\u0432\u0430\u043D\u0448":"\u0420\u0435\u0432\u0430\u043D\u0448",W.allowed||(a=A("turn").textContent),o&&(a=W.error||"\u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u043C\u0443 \u0441\u0442\u043E\u043B\u0443",l=rn?"\u041D\u0430\u0436\u043C\u0438 \xAB\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F\xBB":"G \u2014 \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F \xB7 \u0412\u0442\u043E\u0440\u0430\u044F \u0437\u0430\u044F\u0432\u043A\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442 \u0438\u0433\u0440\u0443")),e&&(l=rn?"\u0422\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u0446\u0435\u043B\u0438\u0442\u044C\u0441\u044F":"\u2190 \u2192 \u2014 \u043F\u0440\u0438\u0446\u0435\u043B \xB7 Shift \u2014 \u0442\u043E\u0447\u043D\u0435\u0435"),ue&&(a=Yt==="stroke"?"\u0417\u0430\u043C\u0430\u0445":"\u0423\u0434\u0430\u0440 \u2116 "+Pe,W||(l=rn?"":He?"\u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u0432\u044B\u0439\u0442\u0438 \u0438\u0437 \u0441\u043B\u043E\u0443-\u043C\u043E":"\u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C")),Yt==="hold"&&(a="\u0423\u0434\u0430\u0440 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D",l=rn?"":"\u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u043A \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435"),Yt==="done"&&(a="\u0412\u0441\u0435 \u0448\u0430\u0440\u044B \u0437\u0430\u0431\u0438\u0442\u044B",l=""),Ms()&&ii()&&(a=ln.seats[_t.seat]?.bar===-1?"\u041D\u0430 \u0434\u0438\u0432\u0430\u043D\u0435":"\u0411\u0430\u0440\u043D\u0430\u044F \u0441\u0442\u043E\u0439\u043A\u0430",l=rn?"\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0434\u043B\u044F \u043E\u0431\u0437\u043E\u0440\u0430":Ys?"Tab \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043E\u0431\u0437\u043E\u0440\u0443":(_t.seat>=0?"WASD \u2014 \u0432\u0441\u0442\u0430\u0442\u044C":"WASD \u2014 \u043E\u0442\u043E\u0439\u0442\u0438")+" \xB7 T \u2014 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0438\u0434",Fe()&&(a=Te.drinks[nn.kind].name+" \u0441\u043E \u043B\u044C\u0434\u043E\u043C",l=rn?"\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0434\u043B\u044F \u0433\u043B\u043E\u0442\u043A\u0430 \xB7 \xAB\u041A\u0440\u0443\u0442\u0438\u0442\u044C\xBB \u2014 \u043B\u0451\u0434":Ys?"Tab \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043E\u0431\u0437\u043E\u0440\u0443":"\u041B\u041A\u041C \u2014 \u0433\u043B\u043E\u0442\u043E\u043A \xB7 \u0417\u0430\u0436\u043C\u0438 \u041F\u041A\u041C \u0438 \u043A\u0440\u0443\u0442\u0438 \u043B\u0451\u0434 \xB7 Q \u2014 \u0443\u0431\u0440\u0430\u0442\u044C"),an()-xn<2.6&&(a="\u041C\u0435\u043B\u0438\u043C \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0443",l="")),ce&&Yt==="done"&&(a=A("stats").textContent),ce&&Yt==="walk"&&!Ms()&&(!W||W.allowed)){let c=ce.groups[ce.turn],h=c?te.some(u=>!u.dead&&Ca.default.group(u.id)===c)?c===1?"1\u20137":"9\u201315":"\u2116 8":"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0441\u0442\u043E\u043B";a=Jm()?"\u0425\u043E\u0434 \u041A\u0435\u044F":ce.reason+" \xB7 "+h}ce&&W&&(A("peer").textContent=i.peer?["\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0441\u0442\u043E\u043B","\u0412\u0430\u0448\u0438 1\u20137","\u0412\u0430\u0448\u0438 9\u201315"][ce.groups[W.me]]:A("peer").textContent),cc()&&!rn&&(l="B \u2014 "+(Pe?"\u0441 \u0440\u0443\u043A\u0438":"\u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0432 \u0434\u043E\u043C\u0435")+" \xB7 "+l),Se&&(a="\u0413\u043B\u0430\u0437\u0430\u043C\u0438 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430",l=rn?"":"Esc \u0438\u043B\u0438 V \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0441\u0435\u0431\u0435"),bs()&&!document.pointerLockElement&&!si.pending&&qe.requestPointerLock&&(l="WASD \u0438\u043B\u0438 \u043A\u043B\u0438\u043A \u043F\u043E \u0441\u0442\u043E\u043B\u0443 \u2014 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u043E\u043B\u043D\u044B\u0439 \u043E\u0431\u0437\u043E\u0440 \xB7 Tab \u2014 \u043A\u0443\u0440\u0441\u043E\u0440"),!rn&&ve&&Er&&(l+=(l?"  \xB7  ":"")+"R \u2014 \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0443\u0434\u0430\u0440"),s&&(a=s.remaining?"\u0414\u0440\u043E\u0442\u0438\u043A\u0438 \u0432 \u0440\u0443\u043A\u0435 \xB7 "+s.remaining+" / 3":s.cancelled?"\u0412\u043E\u0437\u0432\u0440\u0430\u0442 \u0434\u0440\u043E\u0442\u0438\u043A\u043E\u0432":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0431\u0440\u043E\u0441\u043E\u043A",l=W?.error||(s.remaining?rn?"\u0422\u044F\u043D\u0438 \u0434\u043B\u044F \u043F\u0440\u0438\u0446\u0435\u043B\u0430 \xB7 \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0434\u043B\u044F \u0431\u0440\u043E\u0441\u043A\u0430":Ys?"Tab \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043E\u0431\u0437\u043E\u0440\u0443":"\u041B\u041A\u041C \u2014 \u0431\u0440\u043E\u0441\u043E\u043A \xB7 Shift \u2014 \u0442\u043E\u0447\u043D\u0435\u0435 \xB7 F \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C":"")),A("hint").textContent=a,bs()&&!md()&&!Fe()&&Yt==="walk"&&(l="\u0411\u0435\u0437 \u0437\u0430\u0445\u0432\u0430\u0442\u0430 \xB7 \u0423 \u043A\u0440\u0430\u044F \u2014 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \xB7 \u041B\u041A\u041C \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \xB7 Tab \u2014 \u043A\u0443\u0440\u0441\u043E\u0440"),A("controls").textContent=l,ly(),vy(),e&&Im(Ue,Wn,Xn),pc()}function gE(){Er={q:ka(te),id:Ue.id,shots:Pe,scored:Hn,returns:St.returns.snapshot(),wear:ni,yaw:ei,height:ys,place:{..._t},last:A("last").textContent},Pe||(wa={place:{..._t},height:ys})}function xE(){if(!(_n()||!ve||W||!Er&&Yt!=="stroke")){if(Yt==="stroke")Yt="aim";else{let i=Er,t=Yt==="aim",e=Yt==="walk"&&(Ms()||_t.x!==i.place.x||_t.y!==i.place.y||_t.a!==i.place.a||_t.pitch!==i.place.pitch);te=i.q,Ue=te.find(n=>n.id===(t?Ue.id:i.id)),Pe=i.shots,Hn=i.scored,A("last").textContent=i.last,!t&&!e&&(ei=i.yaw,ys=i.height,_t={...i.place}),Yt=e?"walk":"aim",Er=null,ni=i.wear,St.returns.resume(i.returns)}Yt==="aim"&&Dr(),ue=He=null,vs=!1,Tn=-10,mc(),yn(),Ye(""),pe()}}function lg(){if(Se)return;if(!W&&(Yt==="run"||Yt==="hold")){dd();return}if(!Lr())return;if(xn=-10,za(te,Ue,ei,Wn,Xn)){pc();return}$s();let i={...xd(),power:+qi.value};W?W.send("shoot",i):cg({...i,wear:ni,speed:vc(i.power)}),(W||!A("slow").checked)&&Ri(!0)}A("hit").onclick=lg;function cg(i,t=null){i={...i,table:St.table};let e=!W||i.me===W.me;t&&(i={...i,launch:i.angle,angle:i.aimAngle??i.angle});let n=te.find(r=>r.id===i.id);if(!n){t&&bd(t);return}Object.assign(n,{x:i.x,y:i.y}),e&&(Ue=n,Tn=-10,yn());let s=t?qt((t.now-i.started)/1e3,0,qn+i.steps*Rn):0;ue={aim:i,ball:n,mine:e,data:t,elapsed:0,ticks:0,carry:0,scored:Hn},Yt="stroke",vs=!1,pe(),s>0&&Sy(s)}function _E(){ve&&gE();let i=ue.aim;!W&&A("slow").checked&&(He={...i}),ce&&!W&&(ue.events=Ca.default.events(te,ce,!Pe)),Yt="run",Pe++,W||(i.slip=Ed(ni,i),ni=Math.min(Ad,ni+1)),vo(ue.ball,i.launch??i.angle+i.slip,i.speed,i.side,i.lift),i.slip&&Ye("\u041A\u0438\u043A\u0441",1.4),Ks(i.speed,"cue"),pe()}function oy(i){let t=0,e=0,n=0,s=0,r=o=>{St.returns.advance(s*Rn),s=0,St.returns.drop(o)};for(let o=0;o<i;o++){s++;let[a,l,c]=Ga(te,Ee?null:r,ue.events);if(t=Math.max(t,a),e=Math.max(e,l),n+=c,ue.ticks++,!W&&!tr(te))break}St.returns.advance(s*Rn),Ks(t,"ball"),Ks(e,"rail"),n&&Ks(4,"pocket"),Hn+=n,n&&pe()}function Sy(i){let t=ue;if(t.elapsed+=i,Yt==="stroke"){if(St.returns.advance(Math.min(i,qn-(t.elapsed-i))),t.elapsed<qn)return;_E(),i=t.elapsed-qn}if(W){let n=Math.min(t.aim.steps,Math.floor((t.elapsed-qn)/Rn));oy(n-t.ticks),t.ticks>=t.aim.steps&&bd(t.data);return}t.carry+=i*(He?1/Sa:vs?4:1);let e=Math.min(40*840-t.ticks,Math.floor(t.carry/Rn));if(oy(e),t.carry-=e*Rn,!tr(te)||t.ticks>=40*840){for(let s of te)s.u=s.v=s.i=s.j=s.k=0;let n=Hn-t.scored;A("last").textContent="\u0423\u0434\u0430\u0440 \u2116 "+Pe+" \xB7 "+t.aim.speed.toFixed(2)+" \u043C/\u0441 \xB7 \u0417\u0430\u0431\u0438\u0442\u043E "+n+(t.aim.slip?" \xB7 \u041A\u0438\u043A\u0441":""),n&&Ye("\u0417\u0430\u0431\u0438\u0442\u043E "+n,1.7),ce&&(ce.wear[ce.turn]=ni,Ca.default.finish(te,ce,t.events),ni=ce.wear[ce.turn],Hn=te.filter(s=>s.dead).length,Ue=te[0],Wn=Xn=0,A("last").textContent+=" \xB7 "+ce.reason),Yt=He?"hold":ce?.win!=null||Hn===te.length?"done":"walk",ue=null,vs=!1,pe()}}function Hm(){let i=W?Ee:Ar;A("poolRules").hidden=!i,A("rusRules").hidden=A("rusFoul").hidden=i,yn(),A("create").hidden=!!W||location.protocol==="file:",A("exitNet").hidden=A("share").hidden=!W,A("notice").textContent="",A("withdraw").hidden=!W||W.table<0,A("lobbyInfo").textContent=W?"\u0412 \u0437\u0430\u043B\u0435 "+(W.data.actors.length+1)+" \u0447\u0435\u043B. \u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043E\u0434\u043D\u043E\u043C\u0443 \u0438\u0437 \u0442\u0440\u0451\u0445 \u0441\u0442\u043E\u043B\u043E\u0432 \u0438 \u043D\u0430\u0436\u043C\u0438 G. \u041A\u043E\u0433\u0434\u0430 \u0437\u0430\u043F\u0438\u0448\u0443\u0442\u0441\u044F \u0434\u0432\u043E\u0435, \u043F\u0435\u0440\u0432\u044B\u043C \u0440\u0430\u0437\u0431\u0438\u0432\u0430\u0435\u0442 \u0442\u043E\u0442, \u043A\u0442\u043E \u0437\u0430\u043F\u0438\u0441\u0430\u043B\u0441\u044F \u0440\u0430\u043D\u044C\u0448\u0435.":location.protocol==="file:"?"\u0414\u043B\u044F \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0430\u0434\u0440\u0435\u0441 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043D\u043E\u0433\u043E \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u041A\u043B\u0443\u0431\u0430 68. \u0418\u0437 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043E\u0434\u0438\u043D\u043E\u0447\u043D\u0430\u044F \u0438\u0433\u0440\u0430.":"\u0421\u043E\u0437\u0434\u0430\u0439 \u0437\u0430\u043B \u0438 \u043F\u043E\u0434\u0435\u043B\u0438\u0441\u044C \u0441\u0441\u044B\u043B\u043A\u043E\u0439. \u0413\u043E\u0441\u0442\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E \u0433\u0443\u043B\u044F\u044E\u0442 \u043F\u043E \u043A\u043B\u0443\u0431\u0443. \u0417\u0430 \u0442\u0440\u0435\u043C\u044F \u0441\u0442\u043E\u043B\u0430\u043C\u0438 \u043C\u043E\u0433\u0443\u0442 \u043F\u0430\u0440\u0430\u043B\u043B\u0435\u043B\u044C\u043D\u043E \u0438\u0434\u0442\u0438 \u0442\u0440\u0438 \u043F\u0430\u0440\u0442\u0438\u0438.",Xi.open||Xi.showModal()}A("online").onclick=A("multi").onclick=Hm;A("dismiss").onclick=()=>Xi.close();A("copy").onclick=async()=>{A("invite").select();try{await navigator.clipboard.writeText(A("invite").value),A("notice").textContent="\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430"}catch{A("notice").textContent="\u041D\u0430\u0436\u043C\u0438 Ctrl+C, \u0447\u0442\u043E\u0431\u044B \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443"}};A("again").onclick=()=>W?.send("again");function bd(i,t=!1){let e=i.last;ue=He=null,Yt="walk",vs=!1,ce=i.state??null,te=i.q,Pe=i.shots,Hn=te.filter(n=>n.dead).length,!Ee&&(t||[...St.returns.items.keys()].some(n=>!te.some(s=>s.id===n&&s.dead)))&&St.returns.restore(te,i.now),Ue=te.find(n=>!n.dead&&n.id===e?.id)||te.find(n=>!n.dead)||te[0],Wn=Xn=0,Pe||(qi.value=4,Se=!1),A("last").textContent=e?"\u2116 "+Pe+" \xB7 "+(e.me===i.me?"\u0422\u044B":"\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A")+" \xB7 "+(e.contact?e.drops?"\u0417\u0430\u0431\u0438\u0442\u043E "+e.drops:"\u041C\u0438\u043C\u043E":"\u041D\u0435\u0442 \u043A\u0430\u0441\u0430\u043D\u0438\u044F \xB7 \u0448\u0442\u0440\u0430\u0444")+(e.slip?" \xB7 \u041A\u0438\u043A\u0441":""):"",ce&&(A("last").textContent=ce.reason),Ye(i.win!==null?i.win===i.me?"\u041F\u043E\u0431\u0435\u0434\u0430!":"\u041F\u043E\u0431\u0435\u0434\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430":"",i.win===null?0:3),pe()}function yE(i,t,e){if(!W)return;St.sync(i),i.collected&&my(i.collected);let n=t.table!==i.table;n&&(er(!!i.pool),ce=null,ue=He=wn=Sr=null,Se=!1,Yt="walk",Wn=Xn=Pe=Hn=0,te=Br(),Ue=te[0],A("last").textContent="",va.open&&va.close(),yn()),i.busySeat>=0&&i.busySeat===_t.seat?(Md(),Ye("\u041C\u0435\u0441\u0442\u043E \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u043E")):i.busyBar>=0&&i.busyBar===nn.index&&(mc(),pe(),Ye("\u042D\u0442\u043E\u0442 \u0441\u0442\u0430\u043A\u0430\u043D \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442")),i.chalked&&Ye("\u041A\u0438\u0439 \u043D\u0430\u043C\u0435\u043B\u0435\u043D",1.2);let s=!t.joined&&i.joined;(s||i.actors.length&&!t.actors.length)&&Xi.open&&Xi.close(),!W.theme&&hc!==i.theme&&fc(i.theme),i.table>=0&&(n||i.rev!==t.rev)?(va.open&&va.close(),!n&&i.last&&i.shots===Pe+1&&i.rev===t.rev+1&&!ue?cg(i.last,i):bd(i,!0)):(n||t.wear?.[W.me]!==i.wear?.[W.me]||e||s||t.peer!==i.peer||!!t.wait!=!!i.wait||t.again.join()!==i.again.join()||t.actors.length!==i.actors.length||i.tables.some((r,o)=>r.rev!==t.tables[o].rev||r.players.length!==t.tables[o].players.length))&&pe(),s&&Ye(i.me===0?"\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430\u0441\u044C \xB7 \u0422\u0432\u043E\u0439 \u0440\u0430\u0437\u0431\u043E\u0439":"\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430\u0441\u044C \xB7 \u0420\u0430\u0437\u0431\u0438\u0432\u0430\u0435\u0442 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A")}async function wy(i){if(!(W||ue||Fm)){Fm=!0,Hm(),A("notice").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026",A("create").disabled=A("dismiss").disabled=!0,Xi.oncancel=t=>t.preventDefault();try{W=await ad.connect(i,{presence:ng,pool:Ar,aim:()=>Yt==="aim"?xd():null,packet:yE,changed:pe},hc),A("invite").value=location.href,mo=hi?Qm():null,Ai=!1,er(!!W.data.pool),Ia(Ee),ve=Ir=null,hi&&(ba[St.table]=mo),St.offline(),La(),hi=!0,go.checked=!0,A("slow").checked=!1,fc(W.data.theme),document.body.classList.add("net");let t=W.data;if(St.sync(t),t.table>=0&&t.opening&&t.last?(te=t.opening,Ee||St.returns.restore(te,t.last.started),Ue=te.find(e=>e.id===t.last.id),Pe=t.shots-1,Hn=te.filter(e=>e.dead).length,cg(t.last,t)):t.table>=0&&bd(t,!0),t.self){let{x:e,y:n,a:s,pitch:r,seat:o=-1}=t.self;Object.assign(_t,{x:e,y:n,a:s,pitch:r,seat:o})}ui("game"),i||W.data.joined?Xi.close():Hm(),W.wake()}catch(t){A("notice").textContent=t.rule?t.message:"\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0438\u0433\u0440\u043E\u0432\u044B\u043C \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0430\u0434\u0440\u0435\u0441 \u0438 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430."}finally{Fm=!1,A("create").disabled=A("dismiss").disabled=!1,Xi.oncancel=null}}}A("create").onclick=()=>{$s(),wy(null)};A("exitNet").onclick=()=>{if(!(W.data.win===null&&W.data.joined&&!confirm("\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0437\u0430\u043B\u0430? \u0422\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u0441\u044F."))){W.close(),W=Sr=null,Ym=[],Se=!1,St.offline(),St.eastMode(mo?.east);for(let[i,t]of ba.entries())t&&(St.tables[i].q=t.q,St.tables[i].returns.resume(t.returns));Xi.close(),document.body.classList.remove("net"),hi=!!mo,mo?tg(mo):La(),mo=null,fc((0,Xm.themeId)(ds("theme","night"))),ui("menu")}};function Ra(i,t,e=!1,n=""){if(uc=an(),!De()){ti.turn+=i*.009;return}if(Se)return;if(ii()){if(Zm())return;if(Fe()&&(Pa||Ta||n==="mouse"&&Ys)){nn.move(i,t,qt(Math.min(innerWidth,innerHeight)*.092,36,92));return}let r=n==="mouse"?km.look/100:1;_n()&&(r*=e||on.Shift?.085:n==="touch"?.44:.68),_t.a+=i*.0046*r,_t.pitch=qt(_t.pitch+t*.004*r,-1.05,1.39),Pr=!0,wn=null;return}if(!Lr())return;let s=(e?.12:1)*(n==="mouse"?km.aim/100:1);ei+=i*37e-5*s,ys=qt(ys-t*46e-5*s,.108,.342),pc()}function vE(i){if(bs()&&!md()&&!Fe()&&(hd||ud)&&Ra(hd*i,ud*i,!1,"mouse"),Se)return;let t=+!!on.ArrowRight-!!on.ArrowLeft,e=+!!on.ArrowDown-!!on.ArrowUp;(t||e)&&Ra(t*i*(ii()?373:676),e*i*(ii()?312:630),on.Shift);let n=+!!on.KeyD-!!on.KeyA,s=+!!on.KeyW-!!on.KeyS;if(_t.walking=!1,!ii()||!(n||s)||Zm()||Fe()&&nn.phase==="raise"&&nn.time<.92)return;_t.seat>=0&&Md();let r=(0,ln.walkSpeed)(s,on.Shift),o=Math.cos(_t.a),a=Math.sin(_t.a),l=i*r/Math.max(1,sn(n,s)),c=_t.x,h=_t.y;(0,ln.walk)(_t,l*(s*o-n*a),l*(s*a+n*o),St.service.doorGap),_t.walking=_t.x!==c||_t.y!==h;let u=_t.x-c,d=_t.y-h,f=sn(u,d)||1;_t.left=(u*a-d*o)/f,_t.forward=(u*o+d*a)/f,_t.slow=!!on.Shift,_t.speed=_t.walking?f/i:0,wn=null}qe.onwheel=i=>{if(i.preventDefault(),!De())ti.turn+=i.deltaY*.004;else{let t=i.deltaMode?22:1;Ra(t*i.deltaX,t*i.deltaY,i.shiftKey)}};document.addEventListener("pointerdown",i=>{i.button!==2||!De()||Yi()||Fe()||(i.preventDefault(),i.stopPropagation(),Yt==="walk"&&(Ei()?rg():(!W||W.table<0)&&yd()))},!0);document.addEventListener("contextmenu",i=>{De()&&!Yi()&&i.preventDefault()});qe.oncontextmenu=i=>i.preventDefault();qe.onpointerdown=i=>{if(!(!St||i.isPrimary===!1&&(i.pointerType!=="touch"||je))){if(bs()){if(i.button===2&&Fe()){Pa=!0;return}if(i.button===0){if(si.waiting&&qe.requestPointerLock){Ri(!0);return}_n()?vd():Fe()?ag():_d(St.pick(St.width/2,St.height/2)),bs()&&!document.pointerLockElement&&Ri(!0)}return}qe.setPointerCapture(i.pointerId),je={id:i.pointerId,x:i.clientX,y:i.clientY,len:0,pick:i.button===0&&Ei(),dart:i.button===0&&!!_n()&&!Se,sip:i.button===0&&Fe()&&!Se,rev:W?.data.rev}}};qe.onpointermove=i=>{if(!St)return;if(bs()){if(i.pointerType!=="mouse"||si.waiting||document.hidden||!document.hasFocus())return;let n=document.pointerLockElement===qe;if(!n&&si.pending)return;!n&&!Fe()&&i.isTrusted&&(hd=sy(i.clientX,innerWidth),ud=sy(i.clientY,innerHeight));let s=i.getCoalescedEvents?.(),r=Pa?1:km.look/100;for(let o of s?.length?s:[i]){let a=si.motion.sample(o,n,St.width,St.height,r);a&&Ra(a[0],a[1],!1,"mouse")}return}if(!je||je.id!==i.pointerId){Ei()?(wn=St.pick(...io(qe,i)),!ve&&!Pe&&wn?.id!==0&&(wn=null),qe.style.cursor=wn?"pointer":""):qe.style.cursor="";return}if(i.pointerType==="mouse"&&!i.buttons){$m();return}let t=i.clientX-je.x,e=i.clientY-je.y;je.len+=sn(t,e),je.x=i.clientX,je.y=i.clientY,je.len>3&&(!De()||!ii()||rn||je.sip||je.dart)&&Ra(t,e,i.shiftKey,i.pointerType)};qe.onpointerleave=()=>{wn=null,qe.style.cursor="",si.motion.reset()};qe.onpointercancel=qe.onlostpointercapture=i=>{je?.id===i.pointerId&&(je=null)};qe.onpointerup=i=>{if(i.button===2&&(Pa=!1),!je||je.id!==i.pointerId)return;let t=je;if(je=null,t.dart&&t.len+sn(i.clientX-t.x,i.clientY-t.y)<=5){vd();return}if(t.sip&&t.len+sn(i.clientX-t.x,i.clientY-t.y)<=5){ag();return}!t.pick||t.len+sn(i.clientX-t.x,i.clientY-t.y)>4||t.rev!==W?.data.rev||_d(St.pick(...io(qe,i)))};ty.onpointerdown=i=>{if(i.button===0&&i.isPrimary!==!1&&Ei()){let t=ig(an());Cm(te,(0,Te.onCloth)(St.table,t.local),t.peer&&(0,Te.onCloth)(St.table,t.peer),Ma,t.highlight,!ve),_d($_(...io(ty,i)))}};function Ty(i){Lr()&&([Wn,Xn]=j_(...io(ac,i)),Im(Ue,Wn,Xn),pc())}ac.onpointerdown=i=>{ac.setPointerCapture(i.pointerId),Ty(i)};ac.onpointermove=i=>{ac.hasPointerCapture(i.pointerId)&&Ty(i)};for(let i of document.querySelectorAll("[data-walk]"))i.onpointerdown=t=>{t.preventDefault(),i.setPointerCapture(t.pointerId),on[i.dataset.walk]=!0,i.classList.add("pressed")},i.onpointerup=i.onlostpointercapture=i.onpointercancel=()=>{on[i.dataset.walk]=!1,i.classList.remove("pressed")};window.onkeydown=i=>{if(!(!St||Yi()||i.ctrlKey||i.altKey||i.metaKey)){if(!De()){i.key==="Escape"&&(Cr()==="wardrobe"?(ti.cancel(),ui("menu")):hi&&ui("game")),Cr()==="wardrobe"&&i.code==="KeyC"&&!i.repeat&&Gm();return}if(i.key==="Tab"&&ii()&&!Se){i.preventDefault(),i.repeat||(Aa(!1),Ri(Ys));return}if(i.key==="Escape"||i.code==="KeyF"){if(i.preventDefault(),i.repeat)return;A("quick").hidden?Se?ld():Yt==="aim"||He?dd():_n()?gy():i.code==="KeyF"&&(0,Te.fixtureAt)(_t)&&_t.seat<0?xy():_t.seat>=0?Md():Fe()?Vm():i.key==="Escape"&&dy():Aa(!1);return}if(i.code==="KeyB"&&!i.repeat&&!ve&&pd()&&(!Pe||ce?.hand)){Yt==="aim"&&(Yt="walk",pe()),cc()&&A("home").click();return}if(i.code==="KeyR"&&ve){i.preventDefault(),i.repeat||xE();return}if(i.code==="KeyV"&&!i.repeat){ld();return}if(i.code==="KeyE"&&!i.repeat){My();return}if(i.code==="KeyG"&&!i.repeat){yy();return}if(i.code==="KeyB"&&!i.repeat){yd();return}if(i.code==="KeyQ"&&!i.repeat){Vm();return}if(i.code==="KeyC"&&!i.repeat){Gm();return}if(i.code==="KeyT"&&!i.repeat){by();return}if(/^Key[WASD]$/.test(i.code)){i.preventDefault(),i.repeat||(Se&&ld(),(Yt==="aim"||He)&&dd(),bs()&&si.request()),on[i.code]=!0,on.Shift=i.shiftKey;return}if(i.key.startsWith("Arrow")||i.code==="Space"){if(i.preventDefault(),i.repeat)return;i.code==="Space"?_n()?vd():lg():(on[i.key]=!0,Ra(4*((i.key==="ArrowRight")-(i.key==="ArrowLeft")),8*((i.key==="ArrowDown")-(i.key==="ArrowUp")),i.shiftKey))}i.key==="Shift"&&(on.Shift=!0)}};window.onkeyup=i=>{on[i.key]=on[i.code]=!1};document.addEventListener("focusin",()=>{Yi()&&(yn(),Dr())});window.onresize=()=>{si.motion.reset(),St?.resize(),cd?.size(),pe(),va.open&&fo()};function Wm(i){let t=i/1e3,e=Math.max(0,t-oc),n=Math.min(.11,e);if(oc=t,Bm&&t>Bm&&Ye(""),!W&&(wr.orders.length||wr.record||wr.dartSets.length)&&(0,Te.tidy)(wr,i),De()&&A("dartPanel").hidden===!!(!Se&&_n())&&pe(),xn>-10&&t-xn>=2.6&&(xn=-10,pe()),De()&&!Yi()&&A("quick").hidden&&vE(n),W){let u=new Map;for(let d of St.tables)d.id!==W.table&&d.advance(t*1e3+W.clock,n,u);({peer:Sr,others:Ym}=W.sample(t,n,u))}else if(De())for(let u of St.tables)u.id!==St.table&&u.returns.advance(n);if((W||De())&&(ue?Sy(W?e:Math.min(e,.5)):St.table>=0&&St.returns.advance(n)),Tn>-10&&t-Tn>=4.6&&(Tn=-10,Wi(A("smoke"),!1)),Fe()){let u=nn.phase;nn.step(n),u!==nn.phase&&(Fe()||mc(),pe())}let s=Rr().record;if((s||ey.source)&&ey.update(xs,St.records,s,Js(),Se&&Sr?Sr:_t,_s||!De()||document.hidden),Tr.kind&&Tr.tick(t,n),Cr()==="wardrobe"){let u=t-ti.preview<4.6;A("previewAction").getAttribute("aria-pressed")!==String(u)&&Wi(A("previewAction"),u)}let r=_t.walking||t-uc<.72||Se&&Sr?.walking,o=cd.frameRate(De(),Yi()&&!Tr.kind);if(!cd.paint(t,o,r)){requestAnimationFrame(Wm);return}let a=Math.min(.18,t-iy);iy=t;let l=ig(t);if(De()&&(vy(),d_(Km(),s,l.stamp)),ly(),bs()){let u=Ei()?St.pick(St.width/2,St.height/2):null;wn=u&&(ve||Pe||u.id===0)?u:null,A("crosshair").classList.toggle("over",!!wn)}let c=wn?.id&&Ei()?wn.id:null,h=A("hoverNumber");h.hidden=!c,c&&h.textContent!=="\u2116 "+c&&(h.textContent="\u2116 "+c),De()&&!Tr.kind&&(Pr||t-ny>.05&&(ue||W||_t.walking))&&(ny=t,Pr=!1,St.table>=0&&Cm(te,(0,Te.onCloth)(St.table,l.local),l.peer&&(0,Te.onCloth)(St.table,l.peer),Ma,l.highlight,!ve)),St.render(l,t,a),De()&&dE.render(!Se&&_n(),Rr().darts,l.stamp,_t,St.camera,!!W?.sending),requestAnimationFrame(Wm)}window.club68={read(){return{screen:Cr(),phase:Yt,mouse:rn?"touch":md()?"locked":bs()?si.pending?"pending":"edge":"ui",discipline:Ee?"eight":"pyramid",training:!!ve,duel:Ai,shots:Pe,ready:!!(De()&&Jm()&&!Ms()&&Yt==="walk"&&!ue&&!Yi()),turn:ce?.turn,win:ce?.win,groups:ce?.groups?.slice(),hand:ce?.hand,reason:ce?.reason,wear:sg(),A:Ce,B:Be,R:be,pockets:kr.map(i=>i.slice()),balls:te.filter(i=>!i.dead).map(({id:i,x:t,y:e})=>({id:i,x:t,y:e}))}},shoot({shots:i,angle:t,power:e,side:n=0,lift:s=0,x:r,y:o,chalk:a=!1}={}){if(!this.read().ready||i!==Pe)throw Error("\u041D\u0435 \u0445\u043E\u0434 \u041A\u0435\u044F \u0438\u043B\u0438 \u043F\u043E\u0437\u0438\u0446\u0438\u044F \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C");if(![t,e,n,s].every(Number.isFinite)||Math.abs(t)>2*Mn||e<1||e>5||sn(n,s)>.5)throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0443\u0433\u043E\u043B, \u0441\u0438\u043B\u0443 \u0438 \u0441\u043C\u0435\u0449\u0435\u043D\u0438\u0435");let l={...te[0]};if(r!=null||o!=null){if(!ce.hand||!Ca.default.legal(te,r,o,!Pe))throw Error("\u041D\u0435\u043B\u044C\u0437\u044F \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0431\u0438\u0442\u043E\u043A");Object.assign(l,{x:r,y:o})}let c=za(te,l,t,n,s);if(c)throw Error(c.reason);Om=!0;try{a&&(ni=0),Object.assign(te[0],l),_d(te[0]),ei=t,Wn=n,Xn=s,qi.value=e,A("slow").checked=!1,pc(),lg()}finally{Om=!1}return this.read()}};async function ME(){fc(hc),cy(),St=await X_(qe),cd=new id(St),ui("menu"),oc=an(),St.render(ig(oc),oc,0),A("loading").hidden=!0,requestAnimationFrame(Wm);function i(){let t=/^#table=([a-f0-9]{24})$/.exec(location.hash);t&&location.protocol!=="file:"&&wy(t[1])}window.addEventListener("hashchange",i),i()}ME().catch(i=>{console.error(i),A("loading").innerHTML="<strong>\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u043B</strong><p>\u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E WebGL 2 \u0438 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B, \u0430 \u043F\u0430\u043F\u043A\u0430 public \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0440\u044F\u0434\u043E\u043C \u0441 \u0438\u0433\u0440\u043E\u0439.</p>"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
