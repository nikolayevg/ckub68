// Club 68. Generated from client/ by tools/build.cjs. Includes Three.js (MIT), see LICENSES.txt.
(()=>{var B_=Object.create;var Am=Object.defineProperty;var z_=Object.getOwnPropertyDescriptor;var V_=Object.getOwnPropertyNames;var G_=Object.getPrototypeOf,H_=Object.prototype.hasOwnProperty;var no=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var W_=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of V_(t))!H_.call(i,s)&&s!==e&&Am(i,s,{get:()=>t[s],enumerable:!(n=z_(t,s))||n.enumerable});return i};var le=(i,t,e)=>(e=i!=null?B_(G_(i)):{},W_(t||!i||!i.__esModule?Am(e,"default",{value:i,enumerable:!0}):e,i));var mn=no(($T,Om)=>{"use strict";var ds=.0011904761904761906,Im=Math.PI,X_=2*Im,Nn=(i,t,e)=>Math.max(t,Math.min(i,e)),Ti=Math.hypot,q_=9/30,Y_=19/30,qu=[],ua=[];function Em(i,t,e,n,s,r){qu.push({x:i,y:t,X:e,Y:n,n:s,m:r})}for(let i of[-1,1]){Em(i*1.775,-.8875+.055,i*1.775,.8875-.055,-i,0),ua.push([0,i*(.8875+.018),.048]);for(let t of[-1,1])Em(i*.042,t*.8875,i*(1.775-.055),t*.8875,0,-t),ua.push([i*(1.775-.012),t*(.8875-.012),.052])}var wi=1.6,Wu=.2,Yu=.138,Gl=.055,K_=Math.sqrt(1-Gl*Gl),Ku=i=>.006+.01*i/wi,Zu=.044,Hl=.148;function ha(i,t,e,n,s){let r=(o,a,l)=>Math.abs(a)<1e-10?1/0:(l+s+Math.sign(a)*o)/Math.abs(a);return Math.min(r(i,e,1.775),r(t,n,.8875))}function Rm(i,t,e,n,s,r){let o=Math.abs(t),a=e-.001+Math.sign(t)*i;if(a>o*(wi+Yu)+.02||o<1e-8)return r;function l(u){let d=Math.sin(u),f=Math.cos(u),g=(a/o+n*d)/f-s+.066,_=Ku(Nn(g,0,wi))+65e-5;return a*d+o*(n-(Zu-.034)*f)>=_*Ti(o*f,d)}if(l(r))return r;let c=r,h=1.35;for(let u=0;u<14;u++){let d=(c+h)/2;l(d)?h=d:c=d}return h}function Z_(i,t,e,n,s){let r=Nn(.15+(s-.1)*1.28,.15,1),o=Nn(ha(i,t,e,n,Hl)+.446,1.158-.47*r,1.884),a=.14+.045*r,l=i-e*o+n*a,c=t-n*o-e*a,h=1.931+.232*Nn((1.06-Math.abs(c))/.33,0,1),u=l-Nn(l,-h,1.931),d=c-Nn(c,-1.02,1.02),f=Ti(u,d),g=0,_=0;f>0&&f<.334?(g=u*(.334/f-1),_=d*(.334/f-1)):f||(g=l<-.116?-h-.334-l:2.265-l,_=Math.sign(c||1)*1.354-c,Math.abs(g)*(1+.59*Math.abs(e))<Math.abs(_)*(1+.59*Math.abs(n))?_=0:g=0);let m=g*n-_*e,p=o-g*e-_*n;return{x:l+g,y:c+_,correction:m,back:p,raised:r}}function Cm(i,t,e,n,s){let r=(l,c)=>Math.min(1.775-Math.abs(i-e*(s-c)+n*l),.8875-Math.abs(t-n*(s-c)-e*l)),o=Math.min(r(.074,-.055),r(-.042,.04),r(.076,.086)),a=Nn((.143-o)/.076,0,1);return .087+Zu*a*a*(3-2*a)}function Pm(i,t,e=0,n=0){let s=Math.cos(t),r=Math.sin(t),o=.034*Math.sqrt(1-e*e-n*n),a=n*.034,l=i.x-r*e*.034,c=i.y+s*e*.034,h=ha(l,c,s,r,0),u=ha(l,c,s,r,Hl),d=Math.max(Nn(h+.082,.177,.36),u-.46),f=Rm(c,r,.8875,a,o,Rm(l,s,1.775,a,o,Math.asin(Gl))),g=(B,H)=>Math.max(f,Math.asin((B-.034)/Ti(H,a))-Math.atan2(a,H)),_=Z_(l,c,s,r,g(Cm(l,c,s,r,d),d)),m=_.back-.91+.093*_.raised+.41*Math.abs(_.correction),p=Math.max(d,m),y=Cm(l,c,s,r,p),A=g(y,p),M=Math.sin(A),T=Math.cos(A),S=o*T-a*M,x=l-s*S,w=c-r*S,D=.034+o*M+a*T,C=Math.max(0,.052*T+.077*M-.075),F=Math.max(m,Math.min(p,(y-.034-a*T)/M)+C/M)-o,V=Math.min(Yu,F-.028),U=Math.max(0,Math.min(.066,(D-.0075)/M,ha(x,w,-s,-r,-.009)/T));return{x,y:w,z:D,c:s,s:r,angle:A,tilt:M,flat:T,bridge:F,draw:V,follow:U,stance:_,offset:S}}function Lm({x:i,y:t,c:e,s:n,flat:s}){return ha(i,t,e,n,Hl)/s}function J_(i,t,e,n,s){let r=Pm(t,e,n,s),{x:o,y:a,z:l,c,s:h,flat:u,tilt:d}=r,f=Lm(r),g=.01/wi;for(let _ of i){if(_.dead||_.id===t.id)continue;let m=_.x-o,p=_.y-a,y=.034-l,A=-(m*c+p*h)*u+y*d;for(let M of[Nn((A+g*(.034+.006))/(1-g*g),0,wi),Nn(A,wi,wi+r.draw)])if(Ti(m+c*M*u,p+h*M*u,y-M*d)<.034+Ku(Math.min(M,wi)))return{ball:_.id,reason:"\u041C\u0435\u0448\u0430\u0435\u0442 "+(_.id?"\u0448\u0430\u0440 \u2116 "+_.id:"\u0436\u0451\u043B\u0442\u044B\u0439 \u0448\u0430\u0440")+" \xB7 \u0441\u043C\u0435\u043D\u0438 \u0443\u0433\u043E\u043B \u0438\u043B\u0438 \u0442\u043E\u0447\u043A\u0443 \u0443\u0434\u0430\u0440\u0430"}}return f>wi-Wu?{reason:"\u041A\u0438\u0439 \u043D\u0435 \u0434\u043E\u0441\u0442\u0430\u0451\u0442 \xB7 \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 "+Math.ceil(100*(f-wi+Wu))+" \u0441\u043C \xB7 \u0437\u0430\u0439\u0434\u0438 \u0441 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0431\u043E\u0440\u0442\u0430"}:null}function Xu(i,t,e=0){let n=.211+e*1.19998,s=Math.sin(n),r=Math.cos(n),o=Math.sin(.535),a=Math.cos(.535),l=[s*o,s*a,r*o,r*a];return{x:i,y:t,id:e,orientation:l,u:0,v:0,i:0,j:0,k:0,dead:!1,banks:0}}function $_(i){return i.map(t=>({...t,orientation:t.orientation.slice()}))}function j_(){let i=[Xu(-.94075,0)],t=[1,10,2,6,15,7,9,4,12,3,8,14,5,11,13];for(let e=0;e<5;e++)for(let n=0;n<=e;n++)i.push(Xu(1.775/2+e*(.034+4e-5)*Math.sqrt(3),(2*n-e)*(.034+4e-5),t.shift()));return i}var Bi=2.5/.034**2;function Q_(i,t,e,n,s){let r=Math.cos(t),o=Math.sin(t),a=2.5*e/.034;Object.assign(i,{u:r*e,v:o*e,i:-o*a*s,j:r*a*s,k:-a*n})}function Dm(i){let t=i.u-.034*i.j,e=i.v+.034*i.i,n=Ti(t,e),s=.21*9.81*ds;if(n>1e-8){let r=Math.min(.2857142857142857,s/n);i.u-=t*r,i.v-=e*r,i.i-=.034*Bi*e*r,i.j+=.034*Bi*t*r}if(n<=s*3.5+1e-8){let r=Ti(i.u,i.v),o=r>0?Math.max(0,1-.015*9.81*ds/r):0;i.u*=o,i.v*=o,i.i=-i.v/.034,i.j=i.u/.034}i.k=Math.sign(i.k)*Math.max(0,Math.abs(i.k)-8*ds)}function Nm(i,t){let e=t.x-i.x,n=t.y-i.y,s=e*e+n*n;if(s>=4*.034*.034||!s)return 0;s=Math.sqrt(s),e/=s,n/=s;let r=(2*.034-s)/2;i.x-=e*r,i.y-=n*r,t.x+=e*r,t.y+=n*r;let o=i.u-t.u,a=i.v-t.v,l=o*e+a*n;if(l<=0)return 0;let c=.98*l,h=(-o*n+a*e+.034*(i.k+t.k))/7,u=.034*(n*(i.i+t.i)-e*(i.j+t.j))/5,d=Math.min(1,.052*c/(Ti(h,u)||1e-15));h*=d,u*=d;let f=e*c-n*h,g=n*c+e*h;i.u-=f,i.v-=g,t.u+=f,t.v+=g;for(let _ of[i,t])_.k-=Bi*.034*h,_.i-=Bi*.034*n*u,_.j+=Bi*.034*e*u;return l}function Um(i,t){let e=i.x-Nn(i.x,Math.min(t.x,t.X),Math.max(t.x,t.X)),n=i.y-Nn(i.y,Math.min(t.y,t.Y),Math.max(t.y,t.Y)),s=e*e+n*n;if(s>=.034*.034||!s)return 0;let r=t.x===t.X?i.y:i.x,o=t.x===t.X?t.y:t.x,a=t.x===t.X?t.Y:t.X,l=Math.min(r-Math.min(o,a),Math.max(o,a)-r),c=0;if(l<.008){let M=(e*i.v-n*i.u)/(l<=0?.034:Math.sqrt(s)),T=Math.sqrt(Math.max(0,i.u*i.u+i.v*i.v-M*M));c=Nn(1-l/.008,0,1)*Nn((T-2)/6,0,1)}let h=.034-.0025*c;if(s>=h*h)return 0;s=Math.sqrt(s),e/=s,n/=s,i.x+=e*(h-s),i.y+=n*(h-s);let u=i.u*e+i.v*n;if(u>=0)return 0;let d=.16*.034,f=Math.sqrt(.034*.034-d*d),g=e*i.i+n*i.j,_=e*i.j-n*i.i,m=-(1.79-.045*c)*u,p=-(i.v*e-i.u*n-f*i.k-d*g)/3.5,y=-(_+Bi*d*m)/(Bi*f),A=Math.min(1,.17*m/(Ti(p,y)||1e-15));return p*=A,y*=A,i.u+=e*m-n*p,i.v+=n*m+e*p,i.i+=Bi*(-e*d*p-n*(d*m+f*y)),i.j+=Bi*(-n*d*p+e*(d*m+f*y)),i.k-=Bi*f*p,-u>.015&&i.banks++,-u}function ty(i){let t=-i.i*ds/2,e=-i.k*ds/2,n=-i.j*ds/2;if(!(t||e||n))return;let s=i.orientation,[r,o,a,l]=s,c=1/Math.sqrt(1+t*t+e*e+n*n);s[0]=c*(r+l*t+e*a-n*o),s[1]=c*(o+l*e+n*r-t*a),s[2]=c*(a+l*n+t*o-e*r),s[3]=c*(l-t*r-e*o-n*a)}function Fm(i){let t=1/0,e=0;for(let n=0;n<ua.length;n++){let[s,r]=ua[n],o=(i.x-s)**2+(i.y-r)**2;o<t&&(t=o,e=n)}return e}function ey(i,t){let e=0,n=0,s=0;for(let r of i)r.dead||(Dm(r),ty(r),r.x+=ds*r.u,r.y+=ds*r.v);for(let r=0;r<i.length;r++){let o=i[r];if(!o.dead){for(let a=r+1;a<i.length;a++)i[a].dead||(e=Math.max(e,Nm(o,i[a])));if(!(Math.abs(o.x)<1.775-.034&&Math.abs(o.y)<.8875-.034)){for(let a of qu)n=Math.max(n,Um(o,a));(Math.abs(o.x)>1.775+.002||Math.abs(o.y)>.8875+.002)&&(o.dead=!0,o.pocket=Fm(o),o.order=i.reduce((a,l)=>a+Number(l.dead),0)-1,s++,t&&t(o))}}}return[e,n,s]}function ny(i){return i.some(t=>!t.dead&&(Ti(t.u,t.v)>1e-4||Ti(t.i,t.j)>.005))}var Hu=[1.35,2.67,3.96,5.86,8];function iy(i){let t=i-1,e=Math.min(3,Math.floor(t));return Hu[e]+(Hu[e+1]-Hu[e])*(t-e)}Om.exports={R:.034,A:1.775,B:.8875,dt:ds,contactTime:q_,strokeEnd:Y_,copyBalls:$_,pi:Im,TAU:X_,clamp:Nn,hyp:Ti,rails:qu,holes:ua,stick:wi,grip:Wu,drawBack:Yu,tilt:Gl,flat:K_,railWidth:Hl,railHeight:Zu,shaftRadius:Ku,lineOfCue:Pm,reachToRail:Lm,clearance:J_,ball:Xu,rack:j_,strike:Q_,cloth:Dm,pair:Nm,cushion:Um,step:ey,rolling:ny,speedAt:iy,pocketIndex:Fm}});var da=no((jT,km)=>{"use strict";var Ju={face:["\u041B\u0443\u043A\u0430","\u041C\u0430\u0440\u0430\u0442","\u041D\u0438\u043A","\u0420\u043E\u043C\u0430\u043D","\u041B\u0435\u0432"],tone:["#de976f","#f4bd96","#bb704c","#85432b","#583120"],hair:["\u041A\u0432\u0438\u0444\u0444","\u041A\u0440\u043E\u043F","\u041A\u0443\u0434\u0440\u0438","\u0428\u0430\u043F\u043A\u0430","\u041F\u0440\u043E\u0431\u043E\u0440","\u041F\u0443\u0447\u043E\u043A","\u0410\u0444\u0440\u043E","\u041F\u043E\u043C\u043F\u0430\u0434\u0443\u0440","\u0424\u0435\u0434\u043E\u0440\u0430","\u0401\u0436\u0438\u043A","\u0428\u0442\u043E\u0440\u043A\u0438","\u0412\u043E\u043B\u043D\u044B"],dye:["#2b2022","#60382a","#cd8843","#dfc89f","#b2b1ad","#753841","#372d50","#c2ab96"],beard:["\u0411\u0435\u0437 \u0431\u043E\u0440\u043E\u0434\u044B","\u042D\u0441\u043F\u0430\u043D\u044C\u043E\u043B\u043A\u0430","\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430","\u0429\u0435\u0442\u0438\u043D\u0430","\u041A\u043B\u0438\u043D\u043E\u043C","\u0411\u0430\u043A\u0435\u043D\u0431\u0430\u0440\u0434\u044B","\u0428\u043A\u0438\u043F\u0435\u0440\u0441\u043A\u0430\u044F"],moustache:["\u0411\u0435\u0437 \u0443\u0441\u043E\u0432","\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430","\u041A\u0430\u0440\u0430\u043D\u0434\u0430\u0448","\u0417\u0430\u043A\u0440\u0443\u0447\u0435\u043D\u043D\u044B\u0435","\u0428\u0435\u0432\u0440\u043E\u043D","\u041F\u043E\u0434\u043A\u043E\u0432\u0430"],glasses:["\u0411\u0435\u0437 \u043E\u0447\u043A\u043E\u0432","\u0422\u0451\u043C\u043D\u044B\u0435","\u041A\u0440\u0443\u0433\u043B\u044B\u0435","\u0410\u0432\u0438\u0430\u0442\u043E\u0440\u044B"],earring:["\u0411\u0435\u0437 \u0441\u0435\u0440\u0451\u0433","\u0421\u0435\u0440\u044C\u0433\u0438"],top:["\u0411\u043E\u043C\u0431\u0435\u0440 68","\u0416\u0438\u043B\u0435\u0442","\u041E\u043B\u0438\u043C\u043F\u0438\u0439\u043A\u0430","\u0424\u0443\u0442\u0431\u043E\u043B\u043A\u0430","\u0421\u043C\u043E\u043A\u0438\u043D\u0433","\u0412\u043E\u0434\u043E\u043B\u0430\u0437\u043A\u0430","\u041F\u043E\u043B\u043E","\u041A\u043E\u0441\u0443\u0445\u0430"],color:["#197661","#ab3536","#264e92","#242535","#8c583d","#e3ad49","#ae89bd","#ece0cb","#1e394a","#67253c"],pants:["\u0427\u0438\u043D\u043E\u0441\u044B","\u041A\u0430\u0440\u0433\u043E","\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0435","\u0421\u043E \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438"],wash:["#20293a","#4c627a","#625745","#17181f","#c4ac87","#663d36"],shoes:["\u041A\u0435\u0434\u044B","\u041B\u043E\u0444\u0435\u0440\u044B","\u0425\u0430\u0439\u0442\u043E\u043F\u044B","\u0427\u0435\u043B\u0441\u0438"],shaft:["\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442","\u041A\u043B\u0451\u043D","\u042F\u0441\u0435\u043D\u044C","\u0411\u0443\u043A","\u041A\u0430\u0440\u0431\u043E\u043D"],butt:["\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442","\u041E\u0440\u0435\u0445","\u042D\u0431\u0435\u043D","\u041F\u0430\u043B\u0438\u0441\u0430\u043D\u0434\u0440","\u041D\u0435\u0444\u0440\u0438\u0442"],wrap:["\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442","\u0422\u0430\u0431\u0430\u043A","\u0413\u0440\u0430\u0444\u0438\u0442","\u0411\u043E\u0440\u0434\u043E","\u0415\u043B\u044C"],metal:["\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442","\u041B\u0430\u0442\u0443\u043D\u044C","\u041F\u043B\u0430\u0442\u0438\u043D\u0430","\u0417\u043E\u043B\u043E\u0442\u043E","\u0411\u0438\u0440\u044E\u0437\u0430"]},$u=[["\u041E\u0440\u0435\u0445 \u0438 \u043B\u0430\u0442\u0443\u043D\u044C","#e0b371","#744125","#241718","#e7ba66","#fff1c6"],["\u042D\u0431\u0435\u043D \u0438 \u043F\u043B\u0430\u0442\u0438\u043D\u0430","#cbc1a7","#27252b","#14151a","#d2d7de","#7dacbd"],["\u041F\u0430\u043B\u0438\u0441\u0430\u043D\u0434\u0440 \u0438 \u0440\u0443\u0431\u0438\u043D","#dea270","#772736","#311720","#f0c083","#fae2cf"],["\u0413\u0440\u0430\u0444\u0438\u0442 \u0438 \u043D\u0435\u0444\u0440\u0438\u0442","#515b61","#123e3c","#101d20","#64d8bf","#e2f5e1"]];function sy(i){let t={};for(let e of Object.keys(Ju)){let n=e==="moustache"&&i?.moustache==null&&[1,2].includes(i?.beard)?1:i?.[e];t[e]=Number.isInteger(n)&&n>=0&&n<Ju[e].length?n:0}return t}var ry=i=>Number.isInteger(i)&&i>=0&&i<$u.length?i:0,oy=i=>i==="day"?"day":"night";function ay(i,t){return["shaft","butt","wrap","metal","metal"].map((e,n)=>$u[t[e]?t[e]-1:i][n+1])}km.exports={appearance:sy,options:Ju,woods:$u,skinId:ry,themeId:oy,finishFor:ay}});var ju=no((QT,ly)=>{ly.exports={stoolX:[.573,1.687,2.801],stoolDepth:3.245,barDepth:3.31,coasterDepth:3.84,coasterLeft:.178,jukeboxX:-3.015,jukeboxY:5.14,sofaX:5.15,cushionSpacing:.79,cushionDepth:4.985}});var io=no((tA,Hm)=>{"use strict";var zi={x:2.28,y:1.73,z:5.478,radius:.268},Wl=320,cy=200,Qu=900,hy=600,Bm=9.81,zm=i=>.7-Math.min(.25,Math.max(0,-i-.07)*.295),Vm=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];function Gm(i,t){let e=Math.hypot(i,t)*170;if(e>170)return 0;if(e<=6.35)return 50;if(e<=15.9)return 25;let n=Math.round(Math.atan2(i,-t)*10/Math.PI);return Vm[(n+20)%20]*(e>=162?2:e>=99&&e<=107?3:1)}function uy(i){if(i.y>5.4||!Number.isFinite(i.a+i.pitch+i.x+i.y))return null;let{a:t,pitch:e}=i,n=Math.cos(t),s=Math.sin(t),r=Math.cos(e),o=Math.sin(e),a=Math.max(0,Math.min(1,(e-.49)/.84)),l=.298*a*a*(3-2*a),c={x:i.x+n*l,y:1.68,z:i.y+s*l},h=n*r,u=-o,d=s*r,f=(w,D,C,F)=>D>0?(F-w)/D:D<0?(C-w)/D:1/0,g=Math.min(f(c.x,h,-7.33,7.33),f(c.z,d,-5.725,5.725),f(c.y,u,.012,4.59)),_=w=>({x:c.x+w*h,y:c.y+w*u,z:c.z+w*d}),m=!1;if(d>0){let w=(zi.z-c.z)/d,D=_(w);if(w>0&&w<=g&&Math.hypot(D.x-zi.x,D.y-zi.y)<.38)g=w,m=!0;else{let C=(5.551-c.z)/d,F=_(C);C>0&&C<g&&Math.abs(F.x-zi.x)<.72&&Math.abs(F.y-zi.y)<.81&&(g=C)}}if(u<0)for(let[w,D,C,F,V]of dy){let U=(V-c.y)/u;if(U<0||U>=g)continue;let B=_(U);Math.abs(B.x-w)<=C&&Math.abs(B.z-D)<=F&&(g=U,m=!1)}if(g<=.76)return null;let p=_(g),y=zm(e),A=y*r-.06*o,M={x:c.x+n*A-s*.092,y:c.y-y*o-.06*r,z:c.z+s*A+n*.092},T=Math.hypot(p.x-M.x,p.y-M.y,p.z-M.z),S=Math.max(55,Math.round(1e3*T/15.6)),x=m?Gm((zi.x-p.x)/zi.radius,(zi.y-p.y)/zi.radius):0;return{from:M,to:p,duration:S,score:x}}var dy=[[0,0,1.9,1.025,.91],[-5.22,0,1.025,1.9,.91],[5.22,0,1.025,1.9,.91],[0,-4.13,3.35,.46,1.17]];function fy(i,t){let{from:e,to:n,duration:s}=i,r=Math.max(0,Math.min(1,(t-i.start)/s)),o=.001*s,a=(n.x-e.x)/o,l=(n.z-e.z)/o,c=(n.y-e.y)/o+Bm*o*(.5-r);return{x:e.x+(n.x-e.x)*r,y:e.y+(n.y-e.y)*r+.5*Bm*o*o*r*(1-r),z:e.z+(n.z-e.z)*r,vx:a,vy:c,vz:l,t:r}}function py(i,t){return i?.remaining>0&&(i.last===null?t-i.taken>=Wl:t-i.last>=Qu)}function my(i,t){if(!i||i.cancelled)return null;if(i.last===null&&t<i.taken+Wl)return{kind:"darts",time:-1,remaining:i.remaining,pickup:Math.max(0,(t-i.taken)/Wl)};let e=i.last==null?1/0:Math.max(0,t-i.last);return e<Qu?{kind:"darts",time:e*.001,remaining:i.remaining+1}:i.remaining?{kind:"darts",time:-1,remaining:i.remaining}:null}function gy(i,t,e){t.returnAt=e;for(let n of i.darts)n.id===t.id&&(n.returnAt=e)}Hm.exports={board:zi,sectors:Vm,pickupTime:Wl,releaseTime:cy,routineTime:Qu,resetTime:hy,dartReach:zm,dartScore:Gm,dartPlan:uy,dartFlight:fy,canThrow:py,dartPose:my,returnDarts:gy}});var fs=no((eA,jm)=>{"use strict";var pa=[0,-5.22,5.22],Wm=ju(),{board:Xm,sectors:xy,releaseTime:_y,resetTime:qm,dartScore:yy,dartPlan:vy,canThrow:My,returnDarts:Ym}=io(),by=["\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];function Sy(i,t){return i>0?{...t,x:pa[i]+t.y,y:-t.x,...t.a!=null?{a:t.a-Math.PI/2}:{},...t.angle!=null?{angle:t.angle-Math.PI/2}:{}}:t}function Km(i,t){return i>0?{...t,x:-t.y,y:t.x-pa[i],...t.a!=null?{a:t.a+Math.PI/2}:{}}:t}function Zm(i,t){let{x:e,y:n}=Km(t,i);return Math.hypot(Math.max(0,Math.abs(e)-1.9),Math.max(0,Math.abs(n)-1.025))}function wy(i){let t=-1,e=1/0;for(let n=0;n<pa.length;n++){let s=Zm(i,n);if(s>1.17)continue;let r=(pa[n]-i.x)*Math.cos(i.a)-i.y*Math.sin(i.a),o=s+(r<0?.45:0);o<e&&(e=o,t=n)}return t}var Jm=[{name:"\u0412\u0438\u0441\u043A\u0438",label:"\u0414\u0443\u0431\u043E\u0432\u0430\u044F \u0431\u043E\u0447\u043A\u0430 \xB7 \u043B\u0451\u0434",color:12609305},{name:"\u041D\u0435\u0433\u0440\u043E\u043D\u0438",label:"\u0413\u043E\u0440\u044C\u043A\u0438\u0439 \u0430\u043F\u0435\u043B\u044C\u0441\u0438\u043D \xB7 \u043B\u0451\u0434",color:12790808},{name:"\u0414\u0436\u0438\u043D-\u0442\u043E\u043D\u0438\u043A",label:"\u041C\u043E\u0436\u0436\u0435\u0432\u0435\u043B\u044C\u043D\u0438\u043A \xB7 \u043B\u0451\u0434",color:12117718},{name:"\u041B\u0438\u043C\u043E\u043D\u0430\u0434",label:"\u041B\u0438\u043C\u043E\u043D \xB7 \u0431\u0435\u0437 \u0430\u043B\u043A\u043E\u0433\u043E\u043B\u044F",color:15912533}],td=[{id:"smoke",name:"\u041F\u043E\u0441\u043B\u0435 \u043F\u043E\u043B\u0443\u043D\u043E\u0447\u0438",genre:"\u0411\u0430\u043B\u043B\u0430\u0434\u0430 \xB7 \u0442\u0440\u0443\u0431\u0430 \u0441 \u0441\u0443\u0440\u0434\u0438\u043D\u043E\u0439",duration:78},{id:"linen",name:"\u0411\u0435\u043B\u044B\u0439 \u043B\u0451\u043D",genre:"\u0411\u043E\u0441\u0430\u043D\u043E\u0432\u0430 \xB7 \u0432\u0438\u0431\u0440\u0430\u0444\u043E\u043D",duration:83},{id:"carom",name:"\u041A\u0430\u0440\u0430\u043C\u0431\u043E\u043B\u044C",genre:"\u0421\u0432\u0438\u043D\u0433 \xB7 \u0442\u0435\u043D\u043E\u0440-\u0441\u0430\u043A\u0441\u043E\u0444\u043E\u043D",duration:86}],fa=7400,ed=4600,nd={jukebox:{x:Wm.jukeboxX,y:Wm.jukeboxY,reach:1.87},darts:{x:Xm.x,y:Xm.z,reach:1.65},wash:{x:-2.42,y:7.42,reach:1.24},urinal:{x:-.76,y:9.66,reach:1.35},wc:{x:1.62,y:9.43,reach:1.44}};function Xl(i,t){let e=nd[t];return!!e&&Math.hypot(i.x-e.x,i.y-e.y)<=e.reach&&(t!=="darts"||i.y<5.4&&Math.abs(i.x-e.x)<1.52)&&(t!=="wc"||i.x>.54)}function Ty(i){return Object.keys(nd).find(t=>Xl(i,t))}var Ay=()=>({orders:[],record:null,darts:[],dartSets:[]});function $m(i,t){if(i.orders=i.orders.filter(e=>t<e.start+fa+45e3),i.record&&t>i.record.start+ed+td[i.record.track].duration*1e3&&(i.record=null),i.dartSets.some(e=>e.returnAt&&t>=e.returnAt+qm)){let e=n=>!n.returnAt||t<n.returnAt+qm;i.darts=i.darts.filter(e),i.dartSets=i.dartSets.filter(e)}}function Ey(i,t,e,n,s,r){$m(i,t);let o=i.orders.find(c=>c.id===e),a=i.dartSets.find(c=>c.id===e),l=(c,h)=>{if(!c)throw Error(h)};if(a&&["order","collect"].includes(s.op))throw Error("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0435\u0440\u043D\u0438 \u0434\u0440\u043E\u0442\u0438\u043A\u0438");switch(s.op){case"order":{l(r>=0&&n.drink<0,"\u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u0441\u0442\u043E\u0439\u043A\u0435"),l(Number.isInteger(s.kind)&&Jm[s.kind],"\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043D\u0430\u043F\u0438\u0442\u043A\u0430"),l(!o,"\u0423 \u0442\u0435\u0431\u044F \u0443\u0436\u0435 \u0435\u0441\u0442\u044C \u0437\u0430\u043A\u0430\u0437"),l(!i.orders.some(h=>h.spot===r),"\u041C\u0435\u0441\u0442\u043E \u0437\u0430\u043D\u044F\u0442\u043E \xB7 \u043F\u043E\u0434\u043E\u0439\u0434\u0438 \u0447\u0443\u0442\u044C \u0431\u043B\u0438\u0436\u0435 \u043A \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0441\u0442\u043E\u0439\u043A\u0438");let c=Math.max(t,(i.orders.at(-1)?.start??-fa)+fa);i.orders.push({id:e,spot:r,kind:s.kind,start:c});break}case"collect":return l(o&&r===o.spot,"\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u043A \u0441\u0432\u043E\u0435\u043C\u0443 \u0437\u0430\u043A\u0430\u0437\u0443"),l(t>=o.start+fa,"\u0411\u0430\u0440\u043C\u0435\u043D \u0435\u0449\u0451 \u0433\u043E\u0442\u043E\u0432\u0438\u0442"),i.orders.splice(i.orders.indexOf(o),1),o;case"cancel":o&&i.orders.splice(i.orders.indexOf(o),1);break;case"record":l(Xl(n,"jukebox"),"\u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043C\u0443\u0437\u044B\u043A\u0430\u043B\u044C\u043D\u043E\u043C\u0443 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0443"),l(Number.isInteger(s.track)&&td[s.track],"\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0439 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438"),l(!i.record||t-i.record.start>=ed,"\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0441\u043C\u0435\u043D\u044B \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438"),i.record={id:e,start:t,track:s.track,previous:i.record?.track??-1};break;case"takeDarts":l(Xl(n,"darts"),"\u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043C\u0438\u0448\u0435\u043D\u0438"),l(!a,"\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u0443\u0436\u0435 \u0432\u0437\u044F\u0442"),l(!(n.drink>=0||n.seat>=0||n.act),"\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438 \u0440\u0443\u043A\u0438"),i.dartSets.push({id:e,taken:t,remaining:3,score:0,last:null,returnAt:0});break;case"returnDarts":l(a&&!a.returnAt,"\u0414\u0440\u043E\u0442\u0438\u043A\u0438 \u0443\u0436\u0435 \u0443 \u043C\u0438\u0448\u0435\u043D\u0438"),a.cancelled=!0,a.remaining=0,Ym(i,a,Math.max(1,t,a.landing||0));break;case"dart":{l(a?.remaining>0,"\u0412\u043E\u0437\u044C\u043C\u0438 \u0434\u0440\u043E\u0442\u0438\u043A\u0438 \u0443 \u043C\u0438\u0448\u0435\u043D\u0438"),l(My(a,t),"\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0431\u0440\u043E\u0441\u043A\u0430"),l(!(n.drink>=0||n.seat>=0),"\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438 \u0440\u0443\u043A\u0438");let c=vy(n);l(c,n.y>5.4?"\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u0432 \u0437\u0430\u043B":"\u041E\u0442\u043E\u0439\u0434\u0438 \u043D\u0430 \u0448\u0430\u0433 \u043E\u0442 \u0441\u0442\u0435\u043D\u044B");let h={id:e,slot:3-a.remaining,start:t+_y,returnAt:0,...c};i.darts.push(h),a.last=t,a.landing=h.start+h.duration,a.remaining--,a.score+=h.score,a.remaining||Ym(i,a,a.landing+1e3);break}default:throw Error("\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F")}}jm.exports={tables:pa,names:by,atTable:Sy,onCloth:Km,tableDistance:Zm,nearTable:wy,drinks:Jm,records:td,serving:fa,recordChange:ed,fixtures:nd,within:Xl,fixtureAt:Ty,sectors:xy,dartScore:yy,emptyClub:Ay,tidy:$m,useClub:Ey}});var ir=no((bC,bx)=>{"use strict";var{clamp:jh,TAU:Gf}=mn(),{within:Ew}=fs(),_i=ju(),nr=[],gl=[],Hf=[..._i.stoolX.map(i=>-i).reverse(),..._i.stoolX];for(let[i,t]of Hf.entries())i&&gl.push({x:(Hf[i-1]+t)/2,y:-_i.barDepth,standing:!0}),nr.push({x:t,y:-_i.barDepth,a:-Math.PI/2,bar:gl.length}),gl.push({x:t,y:-_i.barDepth,standing:!1});for(let i of[-1,1])for(let t of[-1,1])for(let e of[-1,0,1])nr.push({x:i*_i.sofaX+e*_i.cushionSpacing,y:t*(_i.cushionDepth-.055),a:-t*Math.PI/2,bar:-1});var vx=126/30,Rw=44/30,Cw=96/30;function Iw(i){return{phase:["raise","hold","sip","lower"].includes(i?.phase)?i.phase:"hold",x:os(i?.x,-1,1,0),y:os(i?.y,-1,1,0),speed:os(i?.speed,-10.6,10.6,0),angle:os(i?.angle,-Gf,Gf,0),sips:Number.isInteger(i?.sips)?jh(i.sips,0,3):0}}function Wf(i,t){let e=Number.isInteger(t)&&nr[t];if(!e)return!1;let n=Math.hypot(e.x-i.x,e.y-i.y);return e.bar>=0?n<=1.18:n<=1.75}function Pw(i,t=-1){let e=1/0,n=-1;for(let s=0;s<nr.length;s++){if((t instanceof Set?t.has(s):s===t)||!Wf(i,s))continue;let r=nr[s],o=r.x-i.x,a=r.y-i.y,l=Math.hypot(o,a),c=(o*Math.cos(i.a)+a*Math.sin(i.a))/Math.max(.001,l);if(l>1.22&&c<.34)continue;let h=l+(r.bar>=0?.58:1.55)*(1-c);h<e&&(e=h,n=s)}return n}function Lw(i,t=-1){if(nr[i.seat])return nr[i.seat].bar;if(Math.abs(i.x)>3.365||i.y>-2.22||i.y<-3.58)return-1;let e=-1,n=1.48;for(let[s,r]of gl.entries()){if(!r.standing||s===t)continue;let o=Math.hypot(r.x-i.x,r.y-i.y);o<n&&(n=o,e=s)}return e}var Ko=[[-2.235,2.1,-1.233,1.233],[-3.63,3.63,-5.8,-3.47],[1.2,3.34,5.16,5.8]];for(let i of[-1,1]){let t=i*5.22;Ko.push([t-1.23,t+1.23,-2.1,2.235]);for(let e of[-1,1]){let n=5.12*e;Ko.push([t-1.64,t+1.64,n-.678,n+.678]);let s=4.016*e;Ko.push([t-.681,t+.681,s-.62,s+.62])}Ko.push(i<0?[_i.jukeboxX-.898,_i.jukeboxX+.898,4.48,5.8]:[2.84,3.974,4.658,5.8])}Ko.push([-3,-1.89,6.53,8.36],[-1.42,-.1,9.12,10.2],[-1.94,-1.44,8.62,10.2],[.16,.71,7.77,10.2],[1,2.23,8.78,10.2]);function Qh(i,t){return(Math.abs(i)<=6.695&&t>=-5.112&&t<=5.4||Math.abs(i)<=.714&&t>5.4&&t<6.18||Math.abs(i)<=2.62&&t>=6.18&&t<=9.79)&&!Ko.some(([n,s,r,o])=>i>n&&i<s&&t>r&&t<o)&&!Hf.some(n=>(i-n)**2+(t+_i.stoolDepth)**2<.45**2)}function Dw(i=0){return{x:i?2.804:-2.95,y:0,a:i?Math.PI:0,pitch:i?.323:Math.atan2(.746,2.95-.53*1.775),walking:!1,slow:!1,seat:-1}}function Mx(i,t=!1){return 1.5*(i>0?1.64:i<0?1.33:1.16)*(t?.44:1)}function Nw(i,t,e,n=1/0){let s=jh(i.x+t,-6.695,6.695),r=jh(i.y+e,-5.112,9.79),o=(a,l)=>Math.abs(l-5.87)>=.26||Math.abs(a)+.23<=n;Qh(s,i.y)&&(o(s,i.y)||Math.abs(s)<Math.abs(i.x))&&(i.x=s),Qh(i.x,r)&&(o(i.x,r)||Math.abs(r-5.87)>Math.abs(i.y-5.87))&&(i.y=r)}function os(i,t,e,n){return Number.isFinite(i)?jh(i,t,e):n}function Uw(i,t,e=new Set,n=null){let s=Number.isFinite(i?.x)&&Number.isFinite(i?.y)&&Qh(i.x,i.y),r={x:s?i.x:t.x,y:s?i.y:t.y,a:Number.isFinite(i?.a)?i.a%Gf:t.a,pitch:os(i?.pitch,-1.05,1.39,t.pitch),left:os(i?.left,-1,1,0),forward:os(i?.forward,-1,1,0),walking:s&&i.walking===!0,slow:i?.slow===!0,speed:os(i?.speed,0,Mx(1),0),smoke:Number.isFinite(i?.smoke)&&i.smoke>=0&&i.smoke<4.6?i.smoke:-1,seat:-1,drink:-1,bar:-1};s&&!e.has(i.seat)&&Wf(r,i.seat)&&(r.seat=i.seat),s&&n&&Number.isFinite(i.drink)&&i.drink>=0&&i.drink<vx&&(r.drink=i.drink,r.bar=n.spot,r.kind=n.kind,r.smoke=-1,r.swirl=Iw(i.swirl));let o=i?.act;return o&&["wash","wc","urinal","chalk"].includes(o.kind)&&(o.kind==="chalk"||Ew(r,o.kind))&&r.drink<0&&r.seat<0&&(r.act={kind:o.kind,time:os(o.time,0,45,0)},r.smoke=-1),(r.seat>=0||r.act&&r.act.kind!=="chalk")&&(r.walking=!1,r.speed=0),r}bx.exports={startPlace:Dw,clear:Qh,walkSpeed:Mx,walk:Nw,readWalk:Uw,bounded:os,seats:nr,barSpots:gl,nearSeat:Wf,seatChoice:Pw,barChoice:Lw,drinkTime:vx,holdTime:Rw,sipEnd:Cw,layout:_i}});var Nt=le(mn(),1),jp=le(da(),1),_e=le(fs(),1);var Vi=le(mn(),1),Qm=le(da(),1),E=i=>document.getElementById(i);function Tr(i,t){let e=i.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}function ma(i){let t=i.clientWidth,e=i.clientHeight,n=Math.min(devicePixelRatio||1,2),s=i.getContext("2d");return(i.width!==Math.round(t*n)||i.height!==Math.round(e*n))&&(i.width=Math.round(t*n),i.height=Math.round(e*n)),s.setTransform(n,0,0,n,0,0),s.clearRect(0,0,t,e),[s,t,e]}function id(i,t,e,n,...s){let r=i.createRadialGradient(t,e,0,t,e,n);return s.forEach((o,a)=>r.addColorStop(a/(s.length-1),o)),r}function _n(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,Vi.TAU),i.fill()}function ql(i,t,e,n,s){i.save(),i.translate(t,e),i.scale(n,n),_n(i,0,0,1,id(i,-.28,-.43,1.51,...s?["#fff2ae","#ffcf4c","#e99b16","#945412","#423522"]:["#fffffa","#faf7e9","#e3ded0","#a19e92","#494d45"])),i.save(),i.scale(1,.32),_n(i,-.3,-1.92,.22,"#ffffffcd"),_n(i,.29,-1.92,.14,"#fff9"),i.restore(),i.restore()}function Ry(i,t,e){let[n,s,r,o,a]=(0,Qm.finishFor)(i,t);function l(c,h,u,d=-1,f=1){e([[c,d],[c,f],[h,f],[h,d]],u)}l(0,Vi.stick,n),l(.006,.034,"#fff0cf"),l(.034,.038,o),l(.038,.041,r),l(.004,.006,"#4d3023"),l(0,.004,"#4289aa");for(let c=0;c<7;c++){let h=.052+.041*c,u=-.87+.244*c;e([[h,u],[h+.11,u+.048],[.73,u+.017],[.57,u-.02]],"#32190031")}l(.48,Vi.stick,s);for(let c of[-.68,0,.68])e([[.21+Math.abs(c)*.17,c],[.48,c-.31],[.6,c],[.48,c+.31]],s),e([[.27+Math.abs(c)*.17,c],[.49,c-.15],[.59,c],[.49,c+.15]],o),e([[.34+Math.abs(c)*.17,c],[.49,c-.09],[.56,c],[.49,c+.09]],r);l(1.05,1.43,r);for(let c=1.054;c<1.427;c+=.008)e([[c,-1],[c+.002,-1],[c+.009,1],[c+.007,1]],"#ffffff23");for(let c of[.061,.617,.786,1.03,1.43,1.558])l(c,c+.018,r),l(c+.002,c+.005,o),l(c+.01,c+.015,a);for(let c of[.707,.918,1.502])e([[c-.049,0],[c,-.62],[c+.049,0],[c,.62]],o),e([[c-.029,0],[c,-.39],[c+.029,0],[c,.39]],a);l(1.575,Vi.stick,"#171514");for(let[c,h,u]of[[-1,-.72,"#190a034d"],[-.65,-.19,"#fffada47"],[-.51,-.39,"#ffffff8a"],[.13,1,"#1c080528"],[.5,1,"#10050848"],[.81,1,"#0c090862"]])l(0,Vi.stick,u,c,h)}function sd(i,t,e){i.width=900,i.height=62;let n=i.getContext("2d");Ry(t,e,(s,r)=>{n.beginPath();for(let[o,a]of s)n.lineTo(8+884*o/Vi.stick,31+1600*(0,Vi.shaftRadius)(o)*a);n.closePath(),n.fillStyle=r,n.fill()})}var Gi=le(da(),1);var Cy={seat:'<path d="M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M5 18v2m14-2v2"/><path d="M7 14v-2a2.5 2.5 0 0 0-5 0v3a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-3a2.5 2.5 0 0 0-5 0v2Z"/>',tumbler:'<path d="M3 4h18l-2 15a2 2 0 0 1-2 1.7H7A2 2 0 0 1 5 19L3 4Zm1.5 8h4m7 0h4m-13 5.5h11"/><rect x="9" y="8.5" width="6" height="6" rx="1" transform="rotate(22 12 11.5)"/>',settings:'<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="18" r="2"/>',play:'<path d="M7 4 20 12 7 20Z" fill="currentColor" stroke="none"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3.3 3.3 0 0 1 0 6.3M18 14a5.5 5.5 0 0 1 4 5.4"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',hanger:'<path d="M9.3 6a2.7 2.7 0 1 1 3.4 2.6c-.7.2-.7.7-.7 1.8L2.5 17a1.2 1.2 0 0 0 .7 2h17.6a1.2 1.2 0 0 0 .7-2L12 10.4"/>',next:'<path d="m9 6 6 6-6 6"/>',prev:'<path d="m15 6-6 6 6 6"/>',arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="M21 12H4m7-7-7 7 7 7"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2.5"/><path d="M5 9h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1M5 12h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1m3.3 0h.1M8 15.4h8"/>',dice:'<rect x="3" y="3" width="18" height="18" rx="4" transform="rotate(-12 12 12)"/><g fill="currentColor" stroke="none" transform="rotate(-12 12 12)"><circle cx="8" cy="8" r="1.3"/><circle cx="16" cy="16" r="1.3"/><circle cx="8" cy="16" r="1.3"/><circle cx="16" cy="8" r="1.3"/><circle cx="12" cy="12" r="1.3"/></g>',close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5L20 6"/>',night:'<path d="M20.9 14.2A9.2 9.2 0 0 1 9.8 3.1a9.1 9.1 0 1 0 11.1 11.1Z"/><path d="M17 3v5m-2.5-2.5h5"/>',day:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.5v3m0 15v3M1.5 12h3m15 0h3M4.6 4.6l2.1 2.1m10.6 10.6 2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/>',sound:'<path d="M11 4 5 9H2v6h3l6 5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',muted:'<path d="M11 4 5 9H2v6h3l6 5ZM16 9l6 6m-6 0 6-6"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',rotate:'<path d="M7.5 6.5C4.3 7.3 2 9 2 11s2 3.6 5.5 4.4m9-8.8C19.7 7.3 22 9 22 11c0 3-4.4 5-10 5m2.8-3.1L11.6 16l3.2 3.1"/>',smoke:'<path d="M2 14h15v4H2zm4 0v4m14-4v4M16 4c-2 2-1 4 1 4s3 1 3 3m-1-8c0 3 3 2 3 6"/>',camera:'<rect x="2" y="6" width="20" height="14" rx="3"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13" r="4"/>',eye:'<path d="M1 12c3-5 6-7 11-7s8 2 11 7c-3 5-6 7-11 7S4 17 1 12Z"/><circle cx="12" cy="12" r="3.1"/>',cue:'<path d="M19.7 2.8 3 18l3 3L21.2 4.3Zm-12 11 2.4 2.5"/><circle cx="17.5" cy="17.5" r="3.5"/>',help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.4 8.6a2.7 2.7 0 1 1 4 2.8c-1.5.8-1.5 1.3-1.5 2.1M12 17h.01"/>',reset:'<path d="M4 10a8.5 8.5 0 1 1 1.5 8M4 4v6h6"/>',more:'<path d="M4 12h.1m7.9 0h.1m7.9 0h.1" stroke-width="4"/>',map:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="1.6"/><path d="M15 10h.2M18 12h.2M15 14h.2"/>',fast:'<path d="m2 5 9 7-9 7Zm10 0 9 7-9 7Z"/>',save:'<path d="M4 6v14h16V6l-3-3H4Zm4-3v6h8V3M8 20v-7h8v7"/>',down:'<path d="M6 9l6 6 6-6"/>',up:'<path d="M6 15l6-6 6 6"/>'},ga=i=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Cy[i]+"</svg>";function tg(i=document){i.querySelectorAll("[data-icon]").forEach(t=>{t.innerHTML=ga(t.dataset.icon)})}function Hi(i,t){try{return JSON.parse(localStorage.getItem("club68:"+i))??t}catch{return t}}function Wi(i,t){try{return localStorage.setItem("club68:"+i,JSON.stringify(t)),!0}catch{return!1}}var Iy={face:{face:"\u041B\u0438\u0446\u043E",tone:"\u041A\u043E\u0436\u0430",hair:"\u041F\u0440\u0438\u0447\u0451\u0441\u043A\u0430",dye:"\u0412\u043E\u043B\u043E\u0441\u044B",beard:"\u0411\u043E\u0440\u043E\u0434\u0430",moustache:"\u0423\u0441\u044B",glasses:"\u041E\u0447\u043A\u0438",earring:"\u0421\u0435\u0440\u044C\u0433\u0438"},clothes:{top:"\u0412\u0435\u0440\u0445",color:"\u0426\u0432\u0435\u0442 \u0432\u0435\u0440\u0445\u0430",pants:"\u0411\u0440\u044E\u043A\u0438",wash:"\u0426\u0432\u0435\u0442 \u0431\u0440\u044E\u043A",shoes:"\u041E\u0431\u0443\u0432\u044C"},cue:{skin:"\u041E\u0442\u0434\u0435\u043B\u043A\u0430",shaft:"\u0414\u0440\u0435\u0432\u043A\u043E",butt:"\u0422\u0443\u0440\u043D\u044F\u043A",wrap:"\u041E\u0431\u043C\u043E\u0442\u043A\u0430",metal:"\u0412\u0441\u0442\u0430\u0432\u043A\u0438"}},Py=["shaft","butt","wrap","metal"],Yl=i=>i==="skin"?Gi.woods.map(t=>t[0]):Gi.options[i],rd=()=>Object.fromEntries(Py.map(i=>[i,0])),od={dye:["\u0428\u043E\u043A\u043E\u043B\u0430\u0434","\u041A\u0430\u0448\u0442\u0430\u043D","\u0420\u044B\u0436\u0438\u0439","\u0411\u043B\u043E\u043D\u0434","\u0421\u0435\u0434\u043E\u0439","\u0412\u0438\u0448\u043D\u044F","\u0421\u043B\u0438\u0432\u0430","\u041F\u0435\u043F\u0435\u043B\u044C\u043D\u044B\u0439"],tone:["\u041C\u0435\u0434\u043E\u0432\u044B\u0439","\u0421\u0432\u0435\u0442\u043B\u044B\u0439","\u041A\u0430\u0440\u0430\u043C\u0435\u043B\u044C","\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0439","\u0422\u0451\u043C\u043D\u044B\u0439"],color:["\u0418\u0437\u0443\u043C\u0440\u0443\u0434","\u0412\u0438\u0448\u043D\u044F","\u0421\u0430\u043F\u0444\u0438\u0440","\u0413\u0440\u0430\u0444\u0438\u0442","\u041A\u043E\u0440\u0438\u0446\u0430","\u0428\u0430\u0444\u0440\u0430\u043D","\u0421\u0438\u0440\u0435\u043D\u044C","\u0421\u043B\u043E\u043D\u043E\u0432\u0430\u044F \u043A\u043E\u0441\u0442\u044C","\u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u0441\u0438\u043D\u0438\u0439","\u041C\u0430\u0440\u0441\u0430\u043B\u0430"],wash:["\u0421\u0438\u043D\u0438\u0435","\u0414\u0436\u0438\u043D\u0441\u043E\u0432\u044B\u0435","\u0425\u0430\u043A\u0438","\u0427\u0451\u0440\u043D\u044B\u0435","\u041F\u0435\u0441\u043E\u0447\u043D\u044B\u0435","\u0422\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u0430"]},Kl=class{constructor(t){let e=Hi("style",null);this.look=(0,Gi.appearance)(e?.look);let n=0;try{n=["\u041E\u0440\u0435\u0445 \xB7 \u043B\u0430\u0442\u0443\u043D\u044C","\u042D\u0431\u0435\u043D \xB7 \u043F\u043B\u0430\u0442\u0438\u043D\u0430","\u041F\u0430\u043B\u0438\u0441\u0430\u043D\u0434\u0440 \xB7 \u0440\u0443\u0431\u0438\u043D","\u0413\u0440\u0430\u0444\u0438\u0442 \xB7 \u043D\u0435\u0444\u0440\u0438\u0442"].indexOf(localStorage.getItem("club68:wood"))}catch{}this.skin=(0,Gi.skinId)(e?.skin??n),this.turn=0,this.preview=-10,this.tab="clothes",this.draft=null;for(let s of E("tabs").children)s.onclick=()=>{this.tab=s.dataset.tab,this.fields()};E("leaveWardrobe").onclick=()=>{this.cancel(),t()},E("saveStyle").onclick=()=>{this.look=this.draft.look,this.skin=this.draft.skin,this.save(),this.cancel(),t(!0)},E("randomStyle").onclick=()=>{let s=r=>Math.floor(Math.random()*Yl(r).length);for(let r in Gi.options)this.draft.look[r]=s(r);this.draft.skin=s("skin"),this.fields()},E("turnLeft").onclick=()=>this.turn-=Math.PI/4,E("turnRight").onclick=()=>this.turn+=Math.PI/4,E("previewAction").onclick=()=>this.toggleSmoke(),E("wood").onclick=()=>this.picker(),E("shut").onclick=()=>E("case").close()}save(){return Wi("style",{look:this.look,skin:this.skin})}get selected(){return this.draft??this}open(){this.turn=0,this.draft={look:{...this.look},skin:this.skin},this.fields()}cancel(){this.draft=null,this.preview=-10,this.turn=0}toggleSmoke(){let t=performance.now()/1e3;this.preview=t-this.preview<4.6?-10:t}set(t,e){let n=this.draft;t==="skin"?(n.skin=e,Object.assign(n.look,rd())):n.look[t]=e,this.refresh()}fields(){let t=E("options");t.replaceChildren();for(let e of E("tabs").children)e.setAttribute("aria-pressed",String(e.dataset.tab===this.tab));if(this.tab==="cue"){let e=document.createElement("div");e.className="cueSample",e.innerHTML='<canvas aria-label="\u041E\u0431\u0440\u0430\u0437\u0435\u0446 \u043A\u0438\u044F"></canvas>',t.append(e)}for(let[e,n]of Object.entries(Iy[this.tab])){let s=document.createElement("div");s.className="setting",s.dataset.field=e,s.innerHTML="<span>"+n+'</span><div class="row"></div>';let r=s.lastChild;if(od[e])r.classList.add("swatches"),Yl(e).forEach((o,a)=>{let l=document.createElement("button");l.className="swatch",l.setAttribute("aria-label",n+" \xB7 "+od[e][a]),l.title=od[e][a],l.style.setProperty("--swatch",o),l.onclick=()=>this.set(e,a),r.append(l)});else{let o=document.createElement("span");o.className="value",o.setAttribute("aria-live","polite");for(let a of[-1,1]){let l=document.createElement("button");l.className="stepper",l.setAttribute("aria-label",n+(a<0?" \xB7 \u041D\u0430\u0437\u0430\u0434":" \xB7 \u0412\u043F\u0435\u0440\u0451\u0434")),l.innerHTML=ga(a<0?"prev":"next"),l.onclick=()=>{let c=Yl(e).length,h=e==="skin"?this.draft.skin:this.draft.look[e];this.set(e,(h+a+c)%c)},r.append(l),a<0&&r.append(o)}}t.append(s)}t.scrollTop=0,this.refresh()}refresh(){let{look:t,skin:e}=this.draft;for(let n of E("options").querySelectorAll("[data-field]")){let s=n.dataset.field,r=s==="skin"?e:t[s],o=n.querySelector(".value");o?o.textContent=Yl(s)[r]:n.querySelectorAll("button").forEach((a,l)=>a.setAttribute("aria-pressed",String(l===r)))}this.tab==="cue"&&sd(E("options").querySelector("canvas"),e,t)}picker(){let t=E("woods");t.replaceChildren(),Gi.woods.forEach(([e],n)=>{let s=document.createElement("button"),r=document.createElement("canvas");s.textContent=e,s.setAttribute("aria-pressed",String(n===this.skin)),s.append(r),t.append(s),sd(r,n,rd()),s.onclick=()=>{this.skin=n,Object.assign(this.look,rd()),this.save(),E("case").close()}}),E("case").showModal()}};function xa(i,t){let e="score:"+i,n=Hi(e,null);return t==null?n:n==null||(i==="darts"?t>n:t<n)?(Wi(e,t),t):n}var ld=le(mn(),1),Xi=le(fs(),1),Zl=Math.PI*2,ng=["#bc5547","#529a8b","#e2a947"],cd="#ffd17c",_a="#fffae9",eg="#88f0cf",ig="#0d211fde",ad=()=>performance.now()*.001,sg=i=>Math.floor(i/60)+"\u2236"+String(Math.floor(i%60)).padStart(2,"0"),rg={jukebox:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0443",wash:"\u0423\u043C\u044B\u0442\u044C\u0441\u044F",darts:"\u0412\u0437\u044F\u0442\u044C 3 \u0434\u0440\u043E\u0442\u0438\u043A\u0430",urinal:"\u041F\u0438\u0441\u0441\u0443\u0430\u0440",wc:"\u0422\u0443\u0430\u043B\u0435\u0442"},Ly={wash:["\u0423\u043C\u044B\u0442\u044C\u0441\u044F","\u0417\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0432\u0441\u0435\u043C \u043A\u0430\u043F\u043B\u044F\u043C \u043D\u0430 \u043B\u0438\u0446\u0435. \u041D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C."],urinal:["\u0422\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u0438\u0446\u0435\u043B","\u0414\u0435\u0440\u0436\u0438 \u0431\u0435\u043B\u0443\u044E \u0442\u043E\u0447\u043A\u0443 \u0432\u043D\u0443\u0442\u0440\u0438 \u0434\u0432\u0438\u0436\u0443\u0449\u0435\u0433\u043E\u0441\u044F \u043A\u043E\u043B\u044C\u0446\u0430, \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0441\u044F \u0448\u043A\u0430\u043B\u0430."],wc:["\u0421\u043C\u044B\u0432","\u041D\u0430\u0436\u043C\u0438, \u043A\u043E\u0433\u0434\u0430 \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u043F\u043E\u043F\u0430\u0434\u0451\u0442 \u0432 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440. \u041D\u0443\u0436\u043D\u043E \u0442\u0440\u0438 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F."]};function hd(i,t,e){let n=E("catalog"),s=i==="jukebox",r=s?Xi.records:Xi.drinks;E("catalogTitle").textContent=s?"\u041F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438":"\u0411\u0430\u0440\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430",E("catalogKicker").textContent=s?"Club 68   /   33\u2153 \u043E\u0431/\u043C\u0438\u043D":"Club 68   /   \u041D\u0430 \u043B\u044C\u0434\u0443",E("catalogNote").textContent=s?"\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C \u043F\u0440\u043E\u0437\u0432\u0443\u0447\u0438\u0442 \u0434\u043B\u044F \u0432\u0441\u0435\u0433\u043E \u0437\u0430\u043B\u0430. \u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043E\u0442 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u0434\u043E \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0430.":"\u0411\u0430\u0440\u043C\u0435\u043D \u043F\u0440\u0438\u0433\u043E\u0442\u043E\u0432\u0438\u0442 \u043D\u0430\u043F\u0438\u0442\u043E\u043A. \u041A\u043E\u0433\u0434\u0430 \u043E\u043D \u043F\u043E\u0434\u0432\u0438\u043D\u0435\u0442 \u0441\u0442\u0430\u043A\u0430\u043D, \u0437\u0430\u0431\u0435\u0440\u0438 \u0435\u0433\u043E \u043A\u043B\u0430\u0432\u0438\u0448\u0435\u0439 Q \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0443 \u0441\u0442\u043E\u0439\u043A\u0438.";let o=E("catalogList");o.replaceChildren();let a=()=>{n.close(),e()};E("closeCatalog").onclick=a,n.oncancel=l=>{l.preventDefault(),a()},n.onkeydown=l=>{l.repeat||!/^Digit[1-4]$/.test(l.code)||(l.preventDefault(),o.children[+l.code.at(-1)-1]?.click())},r.forEach((l,c)=>{let h=document.createElement("button");h.dataset.choice=c,h.style.setProperty("--label",s?ng[c]:"#"+l.color.toString(16).padStart(6,"0"));let u=s?l.genre+" \xB7 "+sg(l.duration):l.label;h.innerHTML='<span class="'+(s?"album":"pourIcon")+'"></span><span><strong>'+l.name+"</strong><i>"+u+"</i></span><kbd>"+(c+1)+"</kbd>",h.onclick=()=>{n.close(),t(c),e()},o.append(h)}),n.showModal()}function og(i,t,e){let n=E("serviceInfo"),s=E("recordInfo");if(n.hidden=!i,i){let r=e-i.start,o=Xi.drinks[i.kind].name;E("serviceName").textContent!==o&&(E("serviceName").textContent=o);let a=r<0?"\u0412 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \xB7 "+Math.ceil(-r/1e3)+" \u0441":r<Xi.serving?r<2150?"\u0411\u043E\u043A\u0430\u043B":r<4450?"\u041D\u0430\u043B\u0438\u0432\u0430\u0435\u0442":r<6140?"\u0414\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 \u043B\u0451\u0434":"\u041F\u043E\u0434\u0430\u0451\u0442":"\u0413\u043E\u0442\u043E\u0432\u043E \xB7 Q";E("serviceTime").textContent!==a&&(E("serviceTime").textContent=a)}if(s.hidden=!t,t){let r=Xi.records[t.track],o=(e-t.start-Xi.recordChange)/1e3;E("recordName").textContent!==r.name&&(E("recordName").textContent=r.name,s.firstElementChild.style.setProperty("--label",ng[t.track]));let a=o<0?"\u0421\u043C\u0435\u043D\u0430 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438":sg(Math.min(r.duration,o));E("recordTime").textContent!==a&&(E("recordTime").textContent=a)}}function Ai(i,t,e,n,s,r,o=2){i.beginPath(),i.arc(t,e,Math.max(0,n),0,Zl),s&&(i.fillStyle=s,i.fill()),r&&(i.lineWidth=o,i.strokeStyle=r,i.stroke())}function Dy(i,t,e,n=14){Ai(i,t,e,n,"#0c17154d",_a,1.4),Ai(i,t,e,2.7,cd,ig,1),i.strokeStyle=_a,i.lineWidth=1.5;for(let s=0;s<4;s++){let r=Math.cos(s*Zl/4),o=Math.sin(s*Zl/4);i.beginPath(),i.moveTo(t+r*(n-5),e+o*(n-5)),i.lineTo(t+r*(n+5),e+o*(n+5)),i.stroke()}}function Ny(i,t,e,n,s=17,r=_a){i.fillStyle=r,i.textAlign="center",i.textBaseline="middle",i.font="750 "+s+'px "Manrope Variable", sans-serif',i.fillText(n,t,e)}var Jl=class{constructor(t){this.cb=t;let e=this.el=E("arcade"),n=this.canvas=E("activityBoard");this.ctx=n.getContext("2d"),E("stopActivity").onclick=E("finishActivity").onclick=()=>this.close(),E("retryActivity").onclick=()=>this.open(this.kind),e.oncancel=r=>{r.preventDefault(),this.close()},e.onkeydown=r=>{if(!(!this.kind||this.done)&&(r.code==="Space"&&(r.preventDefault(),r.repeat||this.press(ad())),r.key.startsWith("Arrow"))){r.preventDefault();let o=r.shiftKey?.012:.05;this.x+=o*((r.key==="ArrowRight")-(r.key==="ArrowLeft")),this.y+=o*((r.key==="ArrowDown")-(r.key==="ArrowUp"))}},e.onkeyup=r=>{r.code==="Space"&&(this.held=null)};let s=r=>{let o=(r.clientX-innerWidth*.5)/this.r,a=(r.clientY-innerHeight*.5)/this.r;this.kind==="wash"&&this.held!=null&&this.wipe(this.x,this.y,o,a),this.x=o,this.y=a};n.onpointermove=s,n.onpointerdown=r=>{r.button!==0||this.done||!this.kind||(n.setPointerCapture(r.pointerId),s(r),this.press(ad()))},n.onpointerup=r=>{s(r),this.held=null},n.onpointercancel=()=>{this.held=null},n.oncontextmenu=r=>r.preventDefault()}open(t){this.kind=t,this.el.dataset.game=t,this.done=!1,this.start=ad(),this.held=null,this.lastHit=-3,this.x=this.y=this.progress=this.mistakes=this.count=0,this.r=Math.min(innerWidth,innerHeight)*.26,this.drops=Array.from({length:12},(e,n)=>{let s=n/12*Zl;return{x:Math.cos(s)*(n%2?.485:.281),y:Math.sin(s)*(n%2?.58:.31)+.17}}),E("activityResult").hidden=!0,E("activityKicker").textContent="\u041A\u043B\u0443\u0431 68   /   \u0423\u0431\u043E\u0440\u043D\u0430\u044F",[E("activityName").textContent,E("activityGuide").textContent]=Ly[t],this.best=xa(t),E("activityBest").textContent=this.best?"\u041B\u0443\u0447\u0448\u0438\u0439 \xB7 "+this.format(this.best):"",this.score(""),this.el.open||this.el.showModal()}close(){this.kind&&(this.kind=null,this.held=null,this.el.close(),this.cb.closed())}pose(t){return this.kind?{kind:this.kind,time:(t-this.start)%36}:null}score(t){E("activityScore").textContent=t,E("activityProgress").style.width=100*(0,ld.clamp)(this.progress,0,1)+"%"}format(t){return t.toFixed(1)+" \u0441"}finish(t){this.done=!0;let e=xa(this.kind,t);E("activityResult").hidden=!1,E("activityTotal").textContent=this.kind==="wash"?"\u0421 \u0447\u0438\u0441\u0442\u043E\u0433\u043E \u043B\u0438\u0446\u0430":"\u0413\u043E\u0442\u043E\u0432\u043E",E("activitySummary").textContent=this.format(t)+(this.best===null||this.best!==e?" \xB7 \u041B\u0438\u0447\u043D\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434":" \xB7 \u041B\u0443\u0447\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 "+this.format(e)),this.cb.sound(2.4,894,.16)}press(t){if(!(this.done||!this.kind||this.held!=null)&&(this.held=t,this.kind==="wash"&&this.wipe(this.x,this.y,this.x,this.y),this.kind==="wc")){if(t-this.lastHit<.25)return;let{pointer:e,goal:n,half:s}=this.gauge(t),r=Math.abs(Math.atan2(Math.sin(e-n),Math.cos(e-n)));this.lastHit=t,this.miss=r>s,this.miss?this.mistakes++:this.count++,this.cb.sound(2,this.miss?124:683,.095),this.count===3&&this.finish(t-this.start+this.mistakes*.75)}}wipe(t,e,n,s){let r=n-t,o=s-e;for(let a of this.drops){if(a.clear)continue;let l=(0,ld.clamp)(((a.x-t)*r+(a.y-e)*o)/(r*r+o*o||1),0,1);Math.hypot(a.x-t-r*l,a.y-e-o*l)<.195&&(a.clear=!0,this.count++,this.cb.sound(1.2,465+this.count*29,.066))}}gauge(t){return{pointer:(t-this.start)*(1.96+.38*this.count)-Math.PI/2,goal:[.36,3.83,1.69][this.count],half:.48-this.count*.065}}wash(t,e,n){for(let s of this.drops)if(!s.clear){let r=s.x*e,o=s.y*e;Ai(t,r,o,Math.max(9,e*.069),"#63c4d2bc","#d1fdff",1.6),Ai(t,r-3,o-3,3,"#fff")}if(this.held!=null){Ai(t,this.x*e,this.y*e,.18*e,"#c7efff38",_a);for(let s=0;s<7;s++){let r=n*2.7+s*2.4;Ai(t,(this.x+.14*Math.cos(r))*e,(this.y+.14*Math.sin(r))*e,2+s*.4,"#ceebf5cc")}}this.progress=this.count/12,this.score("\u041A\u0430\u043F\u043B\u0438  "+this.count+" / 12"),this.count===12&&this.finish(n-this.start)}urinal(t,e,n,s){let r=n-this.start,o=.52*Math.sin(1.4*r),a=.141+.342*Math.sin(2.42*r),l=Math.hypot(o-this.x,a-this.y)<.265;l&&(this.progress+=s/3.5),Ai(t,o*e,a*e,.265*e,l?"#63e1ae55":"#11292366",l?eg:cd,3),Ai(t,o*e,a*e,.106*e,null,"#fff8",1),Dy(t,this.x*e,this.y*e,10),this.score("\u0412 \u043A\u043E\u043B\u044C\u0446\u0435  "+Math.round(Math.min(1,this.progress)*100)+" %"),this.progress>=1&&this.finish(r)}toilet(t,e,n){let{pointer:s,goal:r,half:o}=this.gauge(n),a=.64*e;Ai(t,0,0,a+23,ig,"#ecd18cb3"),Ai(t,0,0,a,null,"#d7e8d327",15),t.beginPath(),t.arc(0,0,a,r-o,r+o),t.lineWidth=15,t.strokeStyle=eg,t.stroke(),Ai(t,a*Math.cos(s),a*Math.sin(s),9,_a,cd),Ny(t,0,0,n-this.lastHit<.28?this.miss?"\u041C\u0438\u043C\u043E":"\u041F\u043E\u043F\u0430\u043B":"\u0421\u043C\u044B\u0442\u044C",Math.max(14,.14*e)),this.progress=this.count/3,this.score("\u041F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F  "+this.count+" / 3")}tick(t,e){if(!this.kind)return;let n=innerWidth,s=innerHeight,r=this.r=Math.min(n,s)*.26,o=this.ctx,a=Math.min(2,devicePixelRatio||1);if((this.canvas.width!==Math.round(n*a)||this.canvas.height!==Math.round(s*a))&&(this.canvas.width=Math.round(n*a),this.canvas.height=Math.round(s*a)),o.setTransform(a,0,0,a,n*a/2,s*a/2),o.clearRect(-n/2,-s/2,n,s),this.done){o.fillStyle="#06161066",o.fillRect(-n/2,-s/2,n,s);return}this.kind==="urinal"&&this.urinal(o,r,t,e),this.kind==="wash"&&this.wash(o,r,t),this.kind==="wc"&&this.toilet(o,r,t)}};var Zg=0,Yd=1,Jg=2;var nl=1,$g=2,ko=3,ts=0,Bn=1,Xn=2,Br=0,Bo=1,Kd=2,Zd=3,Jd=4,jg=5;var zr=100,Qg=101,t0=102,e0=103,n0=104,i0=200,s0=201,r0=202,o0=203,$d=204,jd=205,a0=206,l0=207,c0=208,h0=209,u0=210,d0=211,f0=212,p0=213,m0=214,Cc=0,Ic=1,Pc=2,Mo=3,Lc=4,Dc=5,Nc=6,Uc=7,Qd=0,g0=1,x0=2,es=0,tf=1,ef=2,nf=3,sf=4,rf=5,of=6,af=7,Od="attached",_0="detached",lf=300,Cs=301,tr=302,il=303,sl=304,di=1e3,ci=1001,bo=1002,Le=1003,zo=1004;var rl=1005;var $e=1006,th=1007;var gi=1008;var qn=1009,cf=1010,hf=1011,Vo=1012,eh=1013,ti=1014,zn=1015,Yn=1016,nh=1017,ih=1018,Vr=1020,uf=35902,df=35899,ff=1021,pf=1022,xi=1023,Zi=1026,ns=1027,sh=1028,rh=1029,er=1030,oh=1031;var ah=1033,ol=33776,al=33777,ll=33778,cl=33779,lh=35840,ch=35841,hh=35842,uh=35843,dh=36196,fh=37492,ph=37496,mh=37488,gh=37489,hl=37490,xh=37491,_h=37808,yh=37809,vh=37810,Mh=37811,bh=37812,Sh=37813,wh=37814,Th=37815,Ah=37816,Eh=37817,Rh=37818,Ch=37819,Ih=37820,Ph=37821,Lh=36492,Dh=36494,Nh=36495,Uh=36283,Fh=36284,ul=36285,Oh=36286,y0=2200,v0=2201,M0=2202,Dr=2300,Nr=2301,Ec=2302,kd=2303,Pr=2400,Lr=2401,Ia=2402,kh=2500,mf=2501,gf=0,dl=1,Go=2,b0=3200;var Bh=0,S0=1,Is="",Xe="srgb",Fn="srgb-linear",Pa="linear",Se="srgb";var Rc=7680;var w0=519,T0=512,A0=513,E0=514,xf=515,R0=516,C0=517,_f=518,yf=519,vf=35044,Mf=35048;var bf="300 es",hi=2e3,So=2001;function Uy(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Fy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fy.Float16Array=Float16Array);function I0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function P0(){let i=wo("canvas");return i.style.display="block",i}var ag={},To=null;function La(...i){let t="THREE."+i.shift();To?To("log",t,...i):console.log(t,...i)}function L0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=L0(i);let t="THREE."+i.shift();if(To)To("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=L0(i);let t="THREE."+i.shift();if(To)To("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ui(...i){let t=i.join(" ");t in ag||(ag[t]=!0,Ut(...i))}function D0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var N0={[Cc]:Cc,[Pc]:Nc,[Lc]:Lc,[Mo]:Dc,[Ic]:Ic,[Nc]:Pc,[Uc]:Uc,[Dc]:Mo},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lg=1234567,Ra=Math.PI/180,Ur=180/Math.PI;function is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Sf(i,t){return(i%t+t)%t}function Oy(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ky(i,t,e){return i!==t?(e-i)/(t-i):0}function Ca(i,t,e){return(1-e)*i+e*t}function By(i,t,e,n){return Ca(i,t,1-Math.exp(-e*n))}function zy(i,t=1){return t-Math.abs(Sf(i,t*2)-t)}function Vy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hy(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wy(i,t){return i+Math.random()*(t-i)}function Xy(i){return i*(.5-Math.random())}function qy(i){i!==void 0&&(lg=i);let t=lg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yy(i){return i*Ra}function Ky(i){return i*Ur}function Zy(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jy(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function fl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $y(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vh={DEG2RAD:Ra,RAD2DEG:Ur,generateUUID:is,clamp:ce,euclideanModulo:Sf,mapLinear:Oy,inverseLerp:ky,lerp:Ca,damp:By,pingpong:zy,smoothstep:Vy,smootherstep:Gy,randInt:Hy,randFloat:Wy,randFloatSpread:Xy,seededRandom:qy,degToRad:Yy,radToDeg:Ky,isPowerOfTwo:Zy,ceilPowerOfTwo:Jy,floorPowerOfTwo:fl,setQuaternionFromProperEuler:$y,normalize:Tf,denormalize:wf},Zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let y=Math.acos(m),A=Math.sin(y);p=Math.sin(p*y)/A,a=Math.sin(a*y)/A,l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+_*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ud.copy(this).projectOnVector(t),this.sub(ud)}reflect(t){return this.sub(ud.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ud=new P,cg=new Pt,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],A=s[4],M=s[7],T=s[2],S=s[5],x=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*m+a*A+l*S,r[6]=o*p+a*M+l*x,r[1]=c*_+h*y+u*T,r[4]=c*m+h*A+u*S,r[7]=c*p+h*M+u*x,r[2]=d*_+f*y+g*T,r[5]=d*m+f*A+g*S,r[8]=d*p+f*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dd.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dd.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dd=new Yt,hg=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ug=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jy(){let i={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fn]:{primaries:t,whitePoint:n,transfer:Pa,toXYZ:hg,fromXYZ:ug,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:hg,fromXYZ:ug,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var se=jy();function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var so,Fc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{so===void 0&&(so=wo("canvas")),so.width=t.width,so.height=t.height;let s=so.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=so}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vs(e[n]/255)*255):e[n]=vs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qy=0,Ao=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fd(s[o].image)):r.push(fd(s[o]))}else r=fd(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var tv=0,pd=new P,cn=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=$e,o=gi,a=xi,l=qn,c=i.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=is(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pd).x}get height(){return this.source.getSize(pd).y}get depth(){return this.source.getSize(pd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=lf;cn.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(f+1)/2,T=(p+1)/2,S=(h+d)/4,x=(u+_)/4,w=(g+m)/4;return A>M&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=S/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ao(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Oc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Da=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ct=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ro.setFromMatrixColumn(t,0).length(),r=1/ro.setFromMatrixColumn(t,1).length(),o=1/ro.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ev,t,nv)}lookAt(t,e,n){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Xs.crossVectors(n,$n),Xs.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Xs.crossVectors(n,$n)),Xs.normalize(),$l.crossVectors($n,Xs),s[0]=Xs.x,s[4]=$l.x,s[8]=$n.x,s[1]=Xs.y,s[5]=$l.y,s[9]=$n.y,s[2]=Xs.z,s[6]=$l.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],A=n[7],M=n[11],T=n[15],S=s[0],x=s[4],w=s[8],D=s[12],C=s[1],F=s[5],V=s[9],U=s[13],B=s[2],H=s[6],$=s[10],O=s[14],Q=s[3],X=s[7],tt=s[11],pt=s[15];return r[0]=o*S+a*C+l*B+c*Q,r[4]=o*x+a*F+l*H+c*X,r[8]=o*w+a*V+l*$+c*tt,r[12]=o*D+a*U+l*O+c*pt,r[1]=h*S+u*C+d*B+f*Q,r[5]=h*x+u*F+d*H+f*X,r[9]=h*w+u*V+d*$+f*tt,r[13]=h*D+u*U+d*O+f*pt,r[2]=g*S+_*C+m*B+p*Q,r[6]=g*x+_*F+m*H+p*X,r[10]=g*w+_*V+m*$+p*tt,r[14]=g*D+_*U+m*O+p*pt,r[3]=y*S+A*C+M*B+T*Q,r[7]=y*x+A*F+M*H+T*X,r[11]=y*w+A*V+M*$+T*tt,r[15]=y*D+A*U+M*O+T*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15],y=l*f-c*d,A=a*f-c*u,M=a*d-l*u,T=o*f-c*h,S=o*d-l*h,x=o*u-a*h;return e*(_*y-m*A+p*M)-n*(g*y-m*T+p*S)+s*(g*A-_*T+p*x)-r*(g*M-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=e*a-n*o,A=e*l-s*o,M=e*c-r*o,T=n*l-s*a,S=n*c-r*a,x=s*c-r*l,w=h*_-u*g,D=h*m-d*g,C=h*p-f*g,F=u*m-d*_,V=u*p-f*_,U=d*p-f*m,B=y*U-A*V+M*F+T*C-S*D+x*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(a*U-l*V+c*F)*H,t[1]=(s*V-n*U-r*F)*H,t[2]=(_*x-m*S+p*T)*H,t[3]=(d*S-u*x-f*T)*H,t[4]=(l*C-o*U-c*D)*H,t[5]=(e*U-s*C+r*D)*H,t[6]=(m*M-g*x-p*A)*H,t[7]=(h*x-d*M+f*A)*H,t[8]=(o*V-a*C+c*w)*H,t[9]=(n*C-e*V-r*w)*H,t[10]=(g*S-_*M+p*y)*H,t[11]=(u*M-h*S-f*y)*H,t[12]=(a*D-o*F-l*w)*H,t[13]=(e*F-n*D+s*w)*H,t[14]=(_*A-g*T-m*y)*H,t[15]=(h*T-u*A+d*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=l*c,A=l*h,M=l*u,T=n.x,S=n.y,x=n.z;return s[0]=(1-(_+p))*T,s[1]=(f+M)*T,s[2]=(g-A)*T,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+A)*x,s[9]=(m-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ro.set(s[0],s[1],s[2]).length(),a=ro.set(s[4],s[5],s[6]).length(),l=ro.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,h=1/a,u=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===hi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===So)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===hi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===So)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ro=new P,Ei=new Ct,ev=new P(0,0,0),nv=new P(1,1,1),Xs=new P,$l=new P,$n=new P,dg=new Ct,fg=new Pt,fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fg.setFromEuler(this),this.setFromQuaternion(fg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},iv=0,pg=new P,oo=new Pt,ps=new Ct,jl=new P,ya=new P,sv=new P,rv=new Pt,mg=new P(1,0,0),gg=new P(0,1,0),xg=new P(0,0,1),_g={type:"added"},ov={type:"removed"},ao={type:"childadded",child:null},md={type:"childremoved",child:null},gd=!0,xd=!0,qe=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new fi,n=new Pt,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Yt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=gd,this.matrixWorldAutoUpdate=xd,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.multiply(oo),this}rotateOnWorldAxis(t,e){return oo.setFromAxisAngle(t,e),this.quaternion.premultiply(oo),this}rotateX(t){return this.rotateOnAxis(mg,t)}rotateY(t){return this.rotateOnAxis(gg,t)}rotateZ(t){return this.rotateOnAxis(xg,t)}translateOnAxis(t,e){return pg.copy(t).applyQuaternion(this.quaternion),this.position.add(pg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mg,t)}translateY(t){return this.translateOnAxis(gg,t)}translateZ(t){return this.translateOnAxis(xg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jl.copy(t):jl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(ya,jl,this.up):ps.lookAt(jl,ya,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),oo.setFromRotationMatrix(ps),this.quaternion.premultiply(oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_g),ao.child=t,this.dispatchEvent(ao),ao.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ov),md.child=t,this.dispatchEvent(md),md.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_g),ao.child=t,this.dispatchEvent(ao),ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,sv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,rv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xd=t}};qe.DEFAULT_UP=new P(0,1,0);var Be=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},av={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(av)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},U0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function _d(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Sf(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_d(o,r,t+1/3),this.g=_d(o,r,t),this.b=_d(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=U0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return se.workingToColorSpace(An.copy(this),t),Math.round(ce(An.r*255,0,255))*65536+Math.round(ce(An.g*255,0,255))*256+Math.round(ce(An.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Xe){se.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Ar),Ri.s===0&&(Ri.h=Ar.h),Ar.s===0&&(Ar.h=Ri.h);let n=Ca(Ri.h,Ar.h,e),s=Ca(Ri.s,Ar.s,e),r=Ca(Ri.l,Ar.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ft;Ft.NAMES=U0;var Ua=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fa=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new P,ms=new P,yd=new P,gs=new P,lo=new P,co=new P,yg=new P,vd=new P,Md=new P,bd=new P,Sd=new me,wd=new me,Td=new me,Oa=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ci.subVectors(s,e),ms.subVectors(n,e),yd.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot(ms),l=Ci.dot(yd),c=ms.dot(ms),h=ms.dot(yd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(o,gs.y),l.addScaledVector(a,gs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Sd.setScalar(0),wd.setScalar(0),Td.setScalar(0),Sd.fromBufferAttribute(t,e),wd.fromBufferAttribute(t,n),Td.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sd,r.x),o.addScaledVector(wd,r.y),o.addScaledVector(Td,r.z),o}static isFrontFacing(t,e,n,s){return Ci.subVectors(n,e),ms.subVectors(t,e),Ci.cross(ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Ci.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;lo.subVectors(s,n),co.subVectors(r,n),vd.subVectors(t,n);let l=lo.dot(vd),c=co.dot(vd);if(l<=0&&c<=0)return e.copy(n);Md.subVectors(t,s);let h=lo.dot(Md),u=co.dot(Md);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(lo,o);bd.subVectors(t,r);let f=lo.dot(bd),g=co.dot(bd);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(co,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return yg.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(yg,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(lo,o).addScaledVector(co,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},On=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ql.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ql.copy(n.boundingBox)),Ql.applyMatrix4(t.matrixWorld),this.union(Ql)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(va),tc.subVectors(this.max,va),ho.subVectors(t.a,va),uo.subVectors(t.b,va),fo.subVectors(t.c,va),!Ad(lv,ho,uo,fo,tc)))return!1;qs.subVectors(uo,ho),Ys.subVectors(fo,uo),Er.subVectors(ho,fo);let e=[0,-qs.z,qs.y,0,-Ys.z,Ys.y,0,-Er.z,Er.y,qs.z,0,-qs.x,Ys.z,0,-Ys.x,Er.z,0,-Er.x,-qs.y,qs.x,0,-Ys.y,Ys.x,0,-Er.y,Er.x,0];return Ad(e,ho,uo,fo,tc)?(ec.crossVectors(qs,Ys),e=[ec.x,ec.y,ec.z],Ad(e,ho,uo,fo,tc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new P,new P,new P,new P,new P,new P,new P,new P],Ii=new P,Ql=new On,ho=new P,uo=new P,fo=new P,qs=new P,Ys=new P,Er=new P,va=new P,tc=new P,ec=new P,Rr=new P,lv=[1,0,0,0,1,0,0,0,1];function Ad(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rr.fromArray(i,r);let a=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),l=t.dot(Rr),c=e.dot(Rr),h=n.dot(Rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new P,nc=new Zt,cv=0,yn=class extends Di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?zh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nc.fromBufferAttribute(this,e),nc.applyMatrix3(t),this.setXY(e,nc.x,nc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.array)}};var Ro=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Co=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var sn=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},hv=new On,Ma=new P,Ed=new P,Gn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ed.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Ed)),this.expandByPoint(Ma.copy(t.center).sub(Ed))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},uv=0,li=new Ct,Rd=new qe,po=new P,jn=new On,ba=new On,qi=new P,ic=new P,sc=new P,gn=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uy(t)?Co:Ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return Rd.lookAt(t),Rd.updateMatrix(),this.applyMatrix4(Rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(ic.addVectors(this.boundingBox.min,jn.min),sc.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(ic),this.boundingBox.expandByPoint(sc)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ba.setFromBufferAttribute(a),this.morphTargetsRelative?(ic.addVectors(jn.min,ba.min),sc.addVectors(jn.max,ba.max),jn.expandByPoint(ic),jn.expandByPoint(sc)):(jn.expandByPoint(ba.min),jn.expandByPoint(ba.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qi.fromBufferAttribute(a,c),l&&(po.fromBufferAttribute(t,c),qi.add(po)),s=Math.max(s,n.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new P,l[D]=new P;let h=new P,u=new P,d=new P,f=new Zt,g=new Zt,_=new Zt,m=new P,p=new P;function y(D,C,F){c[D]=c[C]=c[F]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,F),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let V=1/(g.x*_.y-_.x*g.y);isFinite(V)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(V),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(V),a[D].add(m),a[C].add(m),a[F].add(m),l[D].add(p),l[C].add(p),l[F].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,C=A.length;D<C;++D){let F=A[D],V=F.start,U=F.count;for(let B=V,H=Math.min(t.count,V+U);B<H;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new P,T=new P,S=new P,x=new P;function w(D){S.fromBufferAttribute(s,D),x.copy(S);let C=a[D];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,C);let V=T.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,V)}for(let D=0,C=n.count;D<C;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qi.fromBufferAttribute(t,e),qi.normalize(),t.setXYZ(e,qi.x,qi.y,qi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new yn(d,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vf,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new P,Po=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.data.array)}},Cd=new P,dv=new P,fv=new Yt,Pi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cd.subVectors(n,e).cross(dv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fv.getNormalMatrix(t),s=this.coplanarPoint(Cd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pv=0,Hn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Bo,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$d,this.blendDst=jd,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _s=new P,Id=new P,rc=new P,oc=new P,Fr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Id.copy(t).add(e).multiplyScalar(.5),rc.copy(e).sub(t).normalize(),oc.copy(this.origin).sub(Id);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rc),a=oc.dot(this.direction),l=-oc.dot(rc),c=oc.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Id).addScaledVector(rc,d),f}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,p=n.x-o.x,y=n.y-o.y,A=n.z-o.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(h),x,w,D,C,F,V,U,B,H,$,O,Q;if(M>=T&&M>=S?(D=l,V=u,H=g,Q=p,l>=0?(x=c,w=h,C=d,F=f,U=_,B=m,$=y,O=A):(x=h,w=c,C=f,F=d,U=m,B=_,$=A,O=y)):T>=S?(D=c,V=d,H=_,Q=y,c>=0?(x=h,w=l,C=f,F=u,U=m,B=g,$=A,O=p):(x=l,w=h,C=u,F=f,U=g,B=m,$=p,O=A)):(D=h,V=f,H=m,Q=A,h>=0?(x=l,w=c,C=u,F=d,U=g,B=_,$=p,O=y):(x=c,w=l,C=d,F=u,U=_,B=g,$=y,O=p)),D===0)return null;let X=x/D,tt=w/D,pt=1/D,vt=C-X*V,jt=F-tt*V,q=U-X*H,gt=B-tt*H,St=$-X*Q,kt=O-tt*Q,et=St*gt-kt*q,Kt=vt*kt-jt*St,Xt=q*jt-gt*vt;if(s){if(et<0||Kt<0||Xt<0)return null}else if((et<0||Kt<0||Xt<0)&&(et>0||Kt>0||Xt>0))return null;let wt=et+Kt+Xt;if(wt===0)return null;let Jt=pt*(et*V+Kt*H+Xt*Q);return(wt>0?Jt<0:Jt>0)?null:this.at(Jt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mg=new Ct,Cr=new Fr,ac=new Gn,bg=new P,lc=new P,cc=new P,hc=new P,Sg=new P,wg=new P,Tg=new P,uc=new Zt,dc=new Zt,fc=new Zt,Pd=new me,pc=new me,Ag=new P,mc=new P,ze=class extends qe{constructor(t=new gn,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){pc.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Pd.fromBufferAttribute(o[c],e),a?pc.addScaledVector(Pd,u):pc.addScaledVector(Pd.sub(n),u))}n.add(pc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),Cr.copy(t.ray).recast(t.near),!(ac.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(ac,bg)===null||Cr.origin.distanceToSquared(bg)>(t.far-t.near)**2))&&(Mg.copy(r).invert(),Cr.copy(t.ray).applyMatrix4(Mg),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=A;M<T;M+=3){let S=a.getX(M),x=a.getX(M+1),w=a.getX(M+2);s=gc(this,p,t,n,c,h,u,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),A=a.getX(m+1),M=a.getX(m+2);s=gc(this,o,t,n,c,h,u,y,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=A;M<T;M+=3){let S=M,x=M+1,w=M+2;s=gc(this,p,t,n,c,h,u,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,A=m+1,M=m+2;s=gc(this,o,t,n,c,h,u,y,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function mv(i,t,e,n,s,r,o,a){let l;if(t.side===Bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ts,a),l===null)return null;mc.copy(a),mc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mc);return c<e.near||c>e.far?null:{distance:c,point:mc.clone(),object:i}}function gc(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,lc),i.getVertexAttribute("position",l,cc),i.getVertexAttribute("position",c,hc);let h=mv(i,t,e,n,lc,cc,hc,Ag);if(h){let u=new P;Oa.getBarycoord(Ag,lc,cc,hc,u),s&&(i.getVertexAttribute("uv",a,uc),i.getVertexAttribute("uv",l,dc),i.getVertexAttribute("uv",c,fc),h.uv=new Zt().addScaledVector(uc,u.x).addScaledVector(dc,u.y).addScaledVector(fc,u.z)),r&&(i.getVertexAttribute("uv1",a,uc),i.getVertexAttribute("uv1",l,dc),i.getVertexAttribute("uv1",c,fc),h.uv1=new Zt().addScaledVector(uc,u.x).addScaledVector(dc,u.y).addScaledVector(fc,u.z)),o&&(i.getVertexAttribute("normal",a,Sg),i.getVertexAttribute("normal",l,wg),i.getVertexAttribute("normal",c,Tg),h.normal=new P().addScaledVector(Sg,u.x).addScaledVector(wg,u.y).addScaledVector(Tg,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Oa.getNormal(lc,cc,hc,d.normal),h.face=d,h.barycoord=u}return h}var Sa=new me,Eg=new me,Rg=new me,Cg=new me,wa=new me,xc=new P,Ld=new Gn,Ig=new Ct,Dd=new Fr,ka=class extends ze{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Od,this.bindMatrix=new Ct,this.bindMatrixInverse=new Ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,xc),this.boundingBox.expandByPoint(xc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,xc),this.boundingSphere.expandByPoint(xc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ld.copy(this.boundingSphere),Ld.applyMatrix4(s),t.ray.intersectsSphere(Ld)!==!1&&(Ig.copy(s).invert(),Dd.copy(t.ray).applyMatrix4(Ig),!(this.boundingBox!==null&&Dd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dd)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(wa.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,wa),n.x=wa.x,n.y=wa.y,n.z=wa.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Od?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Eg.fromBufferAttribute(s.attributes.skinIndex,t),Rg.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Sa.copy(e),e.set(0,0,0,0)):(Sa.set(e.x,e.y,e.z,1),e.set(0,0,0)),Sa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Rg.getComponent(r);if(o!==0){let a=Eg.getComponent(r);Cg.copy(Sa).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Cg,o)}}return e.isVector4&&(e.w=Sa.w),e.applyMatrix4(this.bindMatrixInverse)}},Lo=class extends qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zs=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Le,h=Le,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pg=new Ct,gv=new Ct,Ba=class i{constructor(t=[],e=[]){this.uuid=is(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ct)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ct;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:gv;Pg.multiplyMatrices(a,e[r]),Pg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Zs(e,t,t,xi,zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Ut("Skeleton: No bone found with UUID:",r),o=new Lo),this.bones.push(o),this.boneInverses.push(new Ct().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},pi=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mo=new Ct,Lg=new Ct,_c=[],Dg=new On,xv=new Ct,Ta=new ze,Aa=new Gn,mi=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mo),Dg.copy(t.boundingBox).applyMatrix4(mo),this.boundingBox.union(Dg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mo),Aa.copy(t.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),t.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mo),Lg.multiplyMatrices(n,mo),Ta.matrixWorld=Lg,Ta.raycast(t,_c);for(let o=0,a=_c.length;o<a;o++){let l=_c[o];l.instanceId=r,l.object=this,e.push(l)}_c.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(s*this.count),s,this.count,sh,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ir=new Gn,_v=new Zt(.5,.5),yc=new P,Ji=class{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,o=new Pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],A=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,p-g,T-y).normalize(),s[1].setComponents(c+o,f+h,p+g,T+y).normalize(),s[2].setComponents(c+a,f+u,p+_,T+A).normalize(),s[3].setComponents(c-a,f-u,p-_,T-A).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,p-m,T-M).normalize();else if(s[4].setComponents(c-l,f-d,p-m,T-M).normalize(),e===hi)s[5].setComponents(c+l,f+d,p+m,T+M).normalize();else if(e===So)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(t){Ir.center.set(0,0,0);let e=_v.distanceTo(t.center);return Ir.radius=.7071067811865476+e,Ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yc.x=s.normal.x>0?t.max.x:t.min.x,yc.y=s.normal.y>0?t.max.y:t.min.y,yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ng=new Ct,Bc=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ng.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Ng,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Js=class extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zc=new P,Vc=new P,Ug=new Ct,Ea=new Fr,vc=new Gn,Nd=new P,Fg=new P,Ms=class extends qe{constructor(t=new gn,e=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)zc.fromBufferAttribute(e,s-1),Vc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=zc.distanceTo(Vc);t.setAttribute("lineDistance",new sn(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;Ug.copy(s).invert(),Ea.copy(t.ray).applyMatrix4(Ug);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),y=h.getX(_+1),A=Mc(this,t,Ea,l,p,y,_);A&&e.push(A)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Mc(this,t,Ea,l,_,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=Mc(this,t,Ea,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=Mc(this,t,Ea,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(zc.fromBufferAttribute(a,s),Vc.fromBufferAttribute(a,r),e.distanceSqToSegment(zc,Vc,Nd,Fg)>n)return;Nd.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Nd);if(!(c<t.near||c>t.far))return{distance:c,point:Fg.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Og=new P,kg=new P,za=class extends Ms{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Og.fromBufferAttribute(e,s),kg.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Og.distanceTo(kg);t.setAttribute("lineDistance",new sn(n,1))}else Ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Va=class extends Ms{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Do=class extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bg=new Ct,Bd=new Fr,bc=new Gn,Sc=new P,Ga=class extends qe{constructor(t=new gn,e=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,t.ray.intersectsSphere(bc)===!1)return;Bg.copy(s).invert(),Bd.copy(t.ray).applyMatrix4(Bg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);Sc.fromBufferAttribute(u,m),zg(Sc,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Sc.fromBufferAttribute(u,g),zg(Sc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zg(i,t,e,n,s,r,o){let a=Bd.distanceSqToPoint(i);if(a<e){let l=new P;Bd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ha=class extends cn{constructor(t=[],e=Cs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wa=class extends cn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends cn{constructor(t,e,n=ti,s,r,o,a=Le,l=Le,c,h=Zi,u=1){if(h!==Zi&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends Ni{constructor(t,e=ti,n=Cs,s,r,o=Le,a=Le,l,c=Zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qa=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},No=class i extends gn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(h,3)),this.setAttribute("uv",new sn(u,2));function g(_,m,p,y,A,M,T,S,x,w,D){let C=M/x,F=T/w,V=M/2,U=T/2,B=S/2,H=x+1,$=w+1,O=0,Q=0,X=new P;for(let tt=0;tt<$;tt++){let pt=tt*F-U;for(let vt=0;vt<H;vt++){let jt=vt*C-V;X[_]=jt*y,X[m]=pt*A,X[p]=B,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(vt/x),u.push(1-tt/w),O+=1}}for(let tt=0;tt<w;tt++)for(let pt=0;pt<x;pt++){let vt=d+pt+H*tt,jt=d+pt+H*(tt+1),q=d+(pt+1)+H*(tt+1),gt=d+(pt+1)+H*tt;l.push(vt,jt,gt),l.push(jt,q,gt),Q+=6}a.addGroup(f,Q,D),f+=Q,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ya=class i extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let A=0;A<c;A++){let M=A*u-r;g.push(M,-y,0),_.push(0,0,1),m.push(A/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let A=y+c*p,M=y+c*(p+1),T=y+1+c*(p+1),S=y+1+c*p;f.push(A,M,S),f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Gr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vg(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=Gr(i[e]);for(let s in n)t[s]=n[s]}return t}function Vg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Af(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var F0={clone:Gr,merge:Rn},vv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vv,this.fragmentShader=Mv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=yv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gc=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Or=class extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kn=class extends Or{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Hc=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wc=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Li(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function O0(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function zd(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function k0(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}function bv(i,t,e,n,s=30){let r=i.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let g=c.times[f]*s;if(!(g<e||g>=n)){u.push(c.times[f]);for(let _=0;_<h;++_)d.push(c.values[f*h+_])}}u.length!==0&&(c.times=Li(u,c.times.constructor),c.values=Li(d,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function Sv(i,t=0,e=i,n=30){n<=0&&(n=30);let s=e.tracks.length,r=t/n;for(let o=0;o<s;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let g=a.times.length-1,_;if(r<=a.times[0]){let p=h,y=u-h;_=a.values.slice(p,y)}else if(r>=a.times[g]){let p=g*u+h,y=p+u-h;_=a.values.slice(p,y)}else{let p=a.createInterpolant();p.evaluate(r),_=p.resultBuffer.slice()}l==="quaternion"&&new Pt().fromArray(_).normalize().conjugate().toArray(_);let m=c.times.length;for(let p=0;p<m;++p)if(l==="quaternion")for(let y=0;y<f;y+=4){let A=p*f+y;Pt.multiplyQuaternionsFlat(c.values,A,_,0,c.values,A)}else{let y=p*f+d,A=f-d*2;for(let M=0;M<A;++M)c.values[y+M]-=_[M]}}return i.blendMode=mf,i}var Ka=class{static convertArray(t,e){return Li(t,e)}static isTypedArray(t){return I0(t)}static hasTangents(t){return yo(t)}static getKeyframeOrder(t){return O0(t)}static sortedArray(t,e,n){return zd(t,e,n)}static flattenJSON(t,e,n,s){k0(t,e,n,s)}static subclip(t,e,n,s,r=30){return bv(t,e,n,s,r)}static makeClipAdditive(t,e=0,n=t,s=30){return Sv(t,e,n,s)}},$i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xc=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pr,endingEnd:Pr}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lr:r=t,a=2*e-n;break;case Ia:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lr:o=t,l=2*n-e;break;case Ia:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,A=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+y*o[c+T]+A*o[l+T]+M*o[u+T];return r}},Za=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},qc=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yc=class extends $i{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],p=f*d+g*2,y=u[p],A=u[p+1],M=t*d+g*2,T=h[M],S=h[M+1],x=Tv(n,e,y,T,s);r[g]=B0(x,_,A,S,m)}return r}};function B0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function wv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tv(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=B0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=wv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Li(e,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Li(t.times,Array),values:Li(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yo(t.settings)&&(n.settings={inTangents:Li(t.settings.inTangents,Array),outTangents:Li(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case Nr:e=this.InterpolantFactoryMethodLinear;break;case Ec:e=this.InterpolantFactoryMethodSmooth;break;case kd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Nr;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return kd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yo(this.settings)&&(Gg(this.settings.inTangents,t),Gg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yo(this.settings)&&(Hg(this.settings.inTangents,t),Hg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&I0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Nr;var bs=class extends Wn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Dr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="color";var Ss=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Ss.prototype.ValueTypeName="number";var Kc=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ws=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}};ws.prototype.ValueTypeName="quaternion";ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Wn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Dr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};$s.prototype.ValueTypeName="vector";var ji=class{constructor(t="",e=-1,n=[],s=kh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=is(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Ev(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=O0(l);l=zd(l,1,h),c=zd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ss(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Av(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ss;case"vector":case"vector2":case"vector3":case"vector4":return $s;case"color":return Ja;case"quaternion":return ws;case"bool":case"boolean":return bs;case"string":return Ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ev(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Av(i.type);if(i.times===void 0){let n=[],s=[];k0(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),yo(i.settings)&&(e.settings={inTangents:Li(i.settings.inTangents,Float32Array),outTangents:Li(i.settings.outTangents,Float32Array)}),e}var Ki={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Wg(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Wg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wg(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Zc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},z0=new Zc,Qi=class{constructor(t){this.manager=t!==void 0?t:z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys={},Vd=class extends Error{constructor(t,e){super(t),this.response=e}},Uo=class extends Qi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ki.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ys[t]!==void 0){ys[t].push({onLoad:e,onProgress:n,onError:s});return}ys[t]=[],ys[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ut("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ys[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:A,value:M})=>{if(A)p.close();else{_+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let S=0,x=h.length;S<x;S++){let w=h[S];w.onProgress&&w.onProgress(T)}p.enqueue(M),y()}},A=>{p.error(A)})}}});return new Response(m)}else throw new Vd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ki.add(`file:${t}`,c);let h=ys[t];delete ys[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ys[t];if(h===void 0)throw this.manager.itemError(t),c;delete ys[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var go=new WeakMap,Jc=class extends Qi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ki.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=go.get(o);u===void 0&&(u=[],go.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=wo("img");function l(){h(),e&&e(this);let u=go.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}go.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ki.remove(`image:${t}`);let d=go.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}go.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ki.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var js=class extends Qi{constructor(t){super(t)}load(t,e,n,s){let r=new cn,o=new Jc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},kr=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$a=class extends kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ud=new Ct,Xg=new P,qg=new P,Fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xg),qg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ud.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ud,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===So||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ud)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wc=new P,Tc=new Pt,Yi=new P,ja=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wc,Tc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Tc,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wc,Tc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Tc,Yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ks=new P,Yg=new Zt,Kg=new Zt,ln=class extends ja{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ks.x,Ks.y).multiplyScalar(-t/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ks.x,Ks.y).multiplyScalar(-t/Ks.z)}getViewSize(t,e){return this.getViewBounds(t,Yg,Kg),e.subVectors(Kg,Yg)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gd=class extends Fo{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ur*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Qa=class extends kr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Hd=class extends Fo{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},As=class extends kr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Es=class extends ja{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wd=class extends Fo{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Wd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Rs=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Fd=new WeakMap,tl=class extends Qi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ut("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ut("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ki.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{Fd.has(o)===!0?(s&&s(Fd.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ki.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Fd.set(l,c),Ki.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ki.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xo=-90,_o=1,Oo=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(xo,_o,t,e);s.layers=this.layers,this.add(s);let r=new ln(xo,_o,t,e);r.layers=this.layers,this.add(r);let o=new ln(xo,_o,t,e);o.layers=this.layers,this.add(o);let a=new ln(xo,_o,t,e);a.layers=this.layers,this.add(a);let l=new ln(xo,_o,t,e);l.layers=this.layers,this.add(l);let c=new ln(xo,_o,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$c=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jc=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){Pt.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let o=this._workIndex*r;Pt.multiplyQuaternionsFlat(t,o,t,e,t,n),Pt.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*s}}},Ef="\\[\\]\\.:\\/",Rv=new RegExp("["+Ef+"]","g"),Rf="[^"+Ef+"]",Cv="[^"+Ef.replace("\\.","")+"]",Iv=/((?:WC+[\/:])*)/.source.replace("WC",Rf),Pv=/(WCOD+)?/.source.replace("WCOD",Cv),Lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),Dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),Nv=new RegExp("^"+Iv+Pv+Lv+Dv+"$"),Uv=["material","materials","bones","map"],Ac=["__proto__","constructor","prototype"],Xd=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rv,"")}static parseTrackName(t){let e=Nv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ac.includes(n)||Ac.includes(e.objectIndex)||Ac.includes(s)||Ac.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Xd;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qc=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Pr,endingEnd:Pr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=v0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case mf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case kh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,o=n===M0;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===y0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){let a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=Lr,s.endingEnd=Lr):(t?s.endingStart=this.zeroSlopeAtStart?Lr:Pr:s.endingStart=Ia,e?s.endingEnd=this.zeroSlopeAtEnd?Lr:Pr:s.endingEnd=Ia),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},Fv=new Float32Array(1),el=class extends Di{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=s[u],f=d.name,g=h.get(f);if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let _=e&&e._propertyBindings[u].binding.parsedPath;g=new jc(Ae.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,o=r.get(e);if(o===void 0)o={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,o);else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,d=(t._localRoot||this._root).uuid;u.delete(d),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(e);o===void 0&&(o=new Map,s.set(e,o)),o.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Za(new Float32Array(2),new Float32Array(2),1,Fv),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,o=typeof t=="string"?ji.findByName(s,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=kh),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Qc(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?ji.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(e);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(e);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var qd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Cf(i,t,e,n){let s=Ov(n);switch(e){case ff:return i*t;case sh:return i*t/s.components*s.byteLength;case rh:return i*t/s.components*s.byteLength;case er:return i*t*2/s.components*s.byteLength;case oh:return i*t*2/s.components*s.byteLength;case pf:return i*t*3/s.components*s.byteLength;case xi:return i*t*4/s.components*s.byteLength;case ah:return i*t*4/s.components*s.byteLength;case ol:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:case uh:return Math.max(i,16)*Math.max(t,8)/4;case lh:case hh:return Math.max(i,8)*Math.max(t,8)/2;case dh:case fh:case mh:case gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ph:case hl:case xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Th:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ph:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lh:case Dh:case Nh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uh:case Fh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ul:case Oh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ov(i){switch(i){case qn:case cf:return{byteLength:1,components:1};case Vo:case hf:case Yn:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case ti:case eh:case zn:return{byteLength:4,components:1};case uf:case df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lx(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bv(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let _=d[f],m=d[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,d[f]=m)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let m=d[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var zv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vv=`#ifdef USE_ALPHAHASH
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
#endif`,Gv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qv=`#ifdef USE_AOMAP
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
#endif`,Yv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kv=`#ifdef USE_BATCHING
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
#endif`,Zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qv=`#ifdef USE_IRIDESCENCE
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
#endif`,tM=`#ifdef USE_BUMPMAP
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
#endif`,eM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cM=`#define PI 3.141592653589793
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
} // validated`,hM=`vec3 transformedNormal = objectNormal;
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
#endif`,uM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mM="gl_FragColor = linearToOutputTexel( gl_FragColor );",gM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xM=`#ifdef USE_ENVMAP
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
#endif`,_M=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yM=`#ifdef USE_ENVMAP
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
#endif`,vM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MM=`#ifdef USE_ENVMAP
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
#endif`,bM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,AM=`#ifdef USE_GRADIENTMAP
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
}`,EM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,RM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,PM=`#ifdef USE_ANISOTROPY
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
#endif`,LM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FM=`PhysicalMaterial material;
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
#endif`,OM=`uniform sampler2D dfgLUT;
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
}`,kM=`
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
#endif`,BM=`#if defined( RE_IndirectDiffuse )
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
#endif`,zM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,GM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,HM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,KM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZM=`#if defined( USE_POINTS_UV )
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
#endif`,JM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$M=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,QM=`#if defined( USE_MORPHCOLORS )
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
#endif`,tb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eb=`#ifdef USE_MORPHTARGETS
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
#endif`,nb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ib=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lb=`#ifdef USE_NORMALMAP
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
#endif`,cb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ub=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,db=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_b=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wb=`float getShadowMask() {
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
}`,Tb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rb=`#ifdef USE_SKINNING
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
#endif`,Cb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Db=`#ifdef USE_TRANSMISSION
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
#endif`,Nb=`#ifdef USE_TRANSMISSION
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zb=`uniform sampler2D t2D;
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gb=`uniform float backgroundBlurriness;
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
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xb=`#include <common>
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
}`,qb=`#if DEPTH_PACKING == 3200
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
}`,Yb=`#define DISTANCE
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
}`,Kb=`#define DISTANCE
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
}`,Zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$b=`uniform float scale;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Qb=`#include <common>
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
}`,tS=`uniform vec3 diffuse;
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
}`,eS=`#define LAMBERT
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
}`,nS=`#define LAMBERT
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
}`,iS=`#define MATCAP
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
}`,sS=`#define MATCAP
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
}`,rS=`#define NORMAL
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
}`,oS=`#define NORMAL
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
}`,aS=`#define PHONG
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
}`,lS=`#define PHONG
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
}`,cS=`#define STANDARD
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
}`,hS=`#define STANDARD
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
}`,uS=`#define TOON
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
}`,dS=`#define TOON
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
}`,fS=`uniform float size;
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
}`,pS=`uniform vec3 diffuse;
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
}`,mS=`#include <common>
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
}`,gS=`uniform vec3 color;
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
}`,xS=`uniform float rotation;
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
}`,_S=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:zv,alphahash_pars_fragment:Vv,alphamap_fragment:Gv,alphamap_pars_fragment:Hv,alphatest_fragment:Wv,alphatest_pars_fragment:Xv,aomap_fragment:qv,aomap_pars_fragment:Yv,batching_pars_vertex:Kv,batching_vertex:Zv,begin_vertex:Jv,beginnormal_vertex:$v,bsdfs:jv,iridescence_fragment:Qv,bumpmap_pars_fragment:tM,clipping_planes_fragment:eM,clipping_planes_pars_fragment:nM,clipping_planes_pars_vertex:iM,clipping_planes_vertex:sM,color_fragment:rM,color_pars_fragment:oM,color_pars_vertex:aM,color_vertex:lM,common:cM,defaultnormal_vertex:hM,displacementmap_pars_vertex:uM,displacementmap_vertex:dM,emissivemap_fragment:fM,emissivemap_pars_fragment:pM,colorspace_fragment:mM,colorspace_pars_fragment:gM,envmap_fragment:xM,envmap_common_pars_fragment:_M,envmap_pars_fragment:yM,envmap_pars_vertex:vM,envmap_physical_pars_fragment:PM,envmap_vertex:MM,fog_vertex:bM,fog_pars_vertex:SM,fog_fragment:wM,fog_pars_fragment:TM,gradientmap_pars_fragment:AM,lightmap_pars_fragment:EM,lights_lambert_fragment:RM,lights_lambert_pars_fragment:CM,lights_pars_begin:IM,lights_toon_fragment:LM,lights_toon_pars_fragment:DM,lights_phong_fragment:NM,lights_phong_pars_fragment:UM,lights_physical_fragment:FM,lights_physical_pars_fragment:OM,lights_fragment_begin:kM,lights_fragment_maps:BM,lights_fragment_end:zM,lightprobes_pars_fragment:VM,logdepthbuf_fragment:GM,logdepthbuf_pars_fragment:HM,logdepthbuf_pars_vertex:WM,logdepthbuf_vertex:XM,map_fragment:qM,map_pars_fragment:YM,map_particle_fragment:KM,map_particle_pars_fragment:ZM,metalnessmap_fragment:JM,metalnessmap_pars_fragment:$M,morphinstance_vertex:jM,morphcolor_vertex:QM,morphnormal_vertex:tb,morphtarget_pars_vertex:eb,morphtarget_vertex:nb,normal_fragment_begin:ib,normal_fragment_maps:sb,normal_pars_fragment:rb,normal_pars_vertex:ob,normal_vertex:ab,normalmap_pars_fragment:lb,clearcoat_normal_fragment_begin:cb,clearcoat_normal_fragment_maps:hb,clearcoat_pars_fragment:ub,iridescence_pars_fragment:db,opaque_fragment:fb,packing:pb,premultiplied_alpha_fragment:mb,project_vertex:gb,dithering_fragment:xb,dithering_pars_fragment:_b,roughnessmap_fragment:yb,roughnessmap_pars_fragment:vb,shadowmap_pars_fragment:Mb,shadowmap_pars_vertex:bb,shadowmap_vertex:Sb,shadowmask_pars_fragment:wb,skinbase_vertex:Tb,skinning_pars_vertex:Ab,skinning_vertex:Eb,skinnormal_vertex:Rb,specularmap_fragment:Cb,specularmap_pars_fragment:Ib,tonemapping_fragment:Pb,tonemapping_pars_fragment:Lb,transmission_fragment:Db,transmission_pars_fragment:Nb,uv_pars_fragment:Ub,uv_pars_vertex:Fb,uv_vertex:Ob,worldpos_vertex:kb,background_vert:Bb,background_frag:zb,backgroundCube_vert:Vb,backgroundCube_frag:Gb,cube_vert:Hb,cube_frag:Wb,depth_vert:Xb,depth_frag:qb,distance_vert:Yb,distance_frag:Kb,equirect_vert:Zb,equirect_frag:Jb,linedashed_vert:$b,linedashed_frag:jb,meshbasic_vert:Qb,meshbasic_frag:tS,meshlambert_vert:eS,meshlambert_frag:nS,meshmatcap_vert:iS,meshmatcap_frag:sS,meshnormal_vert:rS,meshnormal_frag:oS,meshphong_vert:aS,meshphong_frag:lS,meshphysical_vert:cS,meshphysical_frag:hS,meshtoon_vert:uS,meshtoon_frag:dS,points_vert:fS,points_frag:pS,shadow_vert:mS,shadow_frag:gS,sprite_vert:xS,sprite_frag:_S},Hr=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new No(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Br});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=$e),new Oo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Wh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Oo(1,10,null),this._boxMesh=new ze(new No(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Cs||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=G0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xh(i,t,e){return new Hr(i,{minFilter:gi,generateMipmaps:t,type:Yn,colorSpace:Fn,depthBuffer:e})}function Wo(i,t,e){return new En({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:Bn,blending:Br,depthTest:!1,depthWrite:!1})}function V0(i){return Wo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function G0(i){return Wo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yS=256,H0=256,vS=512,Lf=class{constructor(t){this._cubeMapGenerator=new Wh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(fl(6/r),16),yS),a=Math.min(2*o,H0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Xh(o,!1,!1),n.texture.minFilter=$e);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=MS());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Cs||t.mapping===tr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fl(s),H0),vS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function MS(){return Wo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},rs={basic:{uniforms:Rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Rn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Rn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Rn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Rn([yt.points,yt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Rn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Rn([yt.common,yt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Rn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Rn([yt.sprite,yt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:Rn([yt.common,yt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:Rn([yt.lights,yt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};rs.physical={uniforms:Rn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Gh={r:0,b:0,g:0},bS=new Ct,cx=new Yt;cx.set(-1,0,0,0,1,0,0,0,1);function SS(i,t,e,n,s,r){let o=new Ft(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Cs||x===tr||x===il||x===sl)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=t.get(S)}return S}function m(T){let S=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let w=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Lf(i)),x.renderTarget=g.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function p(T){let S=!1,x=_(T);x===null?A(o,a):x&&x.isColor&&(A(x,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new ze(new No(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Gr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bS.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cx),c.material.toneMapped=se.getTransfer(x.colorSpace)!==Se,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ze(new Ya(2,2),new En({name:"BackgroundMaterial",uniforms:Gr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=se.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,S){T.getRGB(Gh,Af(i)),e.buffers.color.setClear(Gh.r,Gh.g,Gh.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,A(o,a)},render:p,addToRenderList:y,dispose:M}}function wS(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,V,U,B,H){let $=!1,O=u(F,B,U,V);r!==O&&(r=O,c(r.object)),$=f(F,B,U,H),$&&g(F,B,U,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,M(F,V,U,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,V,U,B){let H=B.wireframe===!0,$=n[V.id];$===void 0&&($={},n[V.id]=$);let O=F.isInstancedMesh===!0?F.id:0,Q=$[O];Q===void 0&&(Q={},$[O]=Q);let X=Q[U.id];X===void 0&&(X={},Q[U.id]=X);let tt=X[H];return tt===void 0&&(tt=d(l()),X[H]=tt),tt}function d(F){let V=[],U=[],B=[];for(let H=0;H<e;H++)V[H]=0,U[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:U,attributeDivisors:B,object:F,attributes:{},index:null}}function f(F,V,U,B){let H=r.attributes,$=V.attributes,O=0,Q=U.getAttributes();for(let X in Q)if(Q[X].location>=0){let pt=H[X],vt=$[X];if(vt===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(vt=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(vt=F.instanceColor)),pt===void 0||pt.attribute!==vt||vt&&pt.data!==vt.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function g(F,V,U,B){let H={},$=V.attributes,O=0,Q=U.getAttributes();for(let X in Q)if(Q[X].location>=0){let pt=$[X];pt===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(pt=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(pt=F.instanceColor));let vt={};vt.attribute=pt,pt&&pt.data&&(vt.data=pt.data),H[X]=vt,O++}r.attributes=H,r.attributesNum=O,r.index=B}function _(){let F=r.newAttributes;for(let V=0,U=F.length;V<U;V++)F[V]=0}function m(F){p(F,0)}function p(F,V){let U=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;U[F]=1,B[F]===0&&(i.enableVertexAttribArray(F),B[F]=1),H[F]!==V&&(i.vertexAttribDivisor(F,V),H[F]=V)}function y(){let F=r.newAttributes,V=r.enabledAttributes;for(let U=0,B=V.length;U<B;U++)V[U]!==F[U]&&(i.disableVertexAttribArray(U),V[U]=0)}function A(F,V,U,B,H,$,O){O===!0?i.vertexAttribIPointer(F,V,U,H,$):i.vertexAttribPointer(F,V,U,B,H,$)}function M(F,V,U,B){_();let H=B.attributes,$=U.getAttributes(),O=V.defaultAttributeValues;for(let Q in $){let X=$[Q];if(X.location>=0){let tt=H[Q];if(tt===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(tt=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(tt=F.instanceColor)),tt!==void 0){let pt=tt.normalized,vt=tt.itemSize,jt=t.get(tt);if(jt===void 0)continue;let q=jt.buffer,gt=jt.type,St=jt.bytesPerElement,kt=gt===i.INT||gt===i.UNSIGNED_INT||tt.gpuType===eh;if(tt.isInterleavedBufferAttribute){let et=tt.data,Kt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,Xt=tt.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let wt=0;wt<X.locationSize;wt++)p(X.location+wt,et.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let wt=0;wt<X.locationSize;wt++)m(X.location+wt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let wt=0;wt<X.locationSize;wt++)A(X.location+wt,vt/X.locationSize,gt,pt,Kt*St,(Xt+vt/X.locationSize*wt)*St,kt)}else{if(tt.isInstancedBufferAttribute){for(let et=0;et<X.locationSize;et++)p(X.location+et,tt.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let et=0;et<X.locationSize;et++)m(X.location+et);i.bindBuffer(i.ARRAY_BUFFER,q);for(let et=0;et<X.locationSize;et++)A(X.location+et,vt/X.locationSize,gt,pt,vt*St,vt/X.locationSize*et*St,kt)}}else if(O!==void 0){let pt=O[Q];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}y()}function T(){D();for(let F in n){let V=n[F];for(let U in V){let B=V[U];for(let H in B){let $=B[H];for(let O in $)h($[O].object),delete $[O];delete B[H]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let V=n[F.id];for(let U in V){let B=V[U];for(let H in B){let $=B[H];for(let O in $)h($[O].object),delete $[O];delete B[H]}}delete n[F.id]}function x(F){for(let V in n){let U=n[V];for(let B in U){let H=U[B];if(H[F.id]===void 0)continue;let $=H[F.id];for(let O in $)h($[O].object),delete $[O];delete H[F.id]}}}function w(F){for(let V in n){let U=n[V],B=F.isInstancedMesh===!0?F.id:0,H=U[B];if(H!==void 0){for(let $ in H){let O=H[$];for(let Q in O)h(O[Q].object),delete O[Q];delete H[$]}delete U[B],Object.keys(U).length===0&&delete n[V]}}}function D(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function TS(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function AS(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==xi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==qn&&x!==zn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:M,maxSamples:T,samples:S}}function ES(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Pi,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,A=y*4,M=p.clippingState||null;l.value=M,M=h(g,d,A,f);for(let T=0;T!==A;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,M=f;A!==_;++A,M+=4)o.copy(u[A]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var W0=256,RS=3,CS=20,hx=256,ux=16,IS=3,PS=new P,LS=new Ft,qh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=PS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(LS));let m=new Oo(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(W0,fl(t))}_fromTexture(t,e){t.mapping===Cs||t.mapping===tr?this._setSize(t.image.length===0?W0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xh(t,!1,!1),n=Math.log2(t)-RS;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=DS(),this._integrationMaterial=NS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ux);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-IS)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(hx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=US());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function DS(){return Wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hx}u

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
	`)}function NS(){return Wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ux}},`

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
	`)}function US(){return Wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${CS}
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
	`)}function FS(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===il||f===sl)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Hr(g.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===il||f===sl,_=f===Cs||f===tr;if(g||_){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new qh(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new qh(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===il?d.mapping=Cs:f===sl&&(d.mapping=tr),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function OS(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ui("WebGLRenderer: "+n+" extension not supported."),s}}}function kS(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,A=m.count>=65535?Co:Ro,M=new A(Math.ceil(y/3)*6,1),T=M.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,D=0;w<y;w+=3){let C=x[w+0],F=x[w+1],V=x[w+2];T[D++]=C,T[D++]=F,T[D++]=F,T[D++]=V,T[D++]=V,T[D++]=C}}else{p=m.version;for(let x=0,w=0;x<y;x+=3){let D=x+0,C=x+1,F=x+2;T[w++]=D,T[w++]=C,T[w++]=C,T[w++]=F,T[w++]=F,T[w++]=D}}M.version=p;let S=r.get(g);S&&t.remove(S),r.set(g,M)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function BS(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zS(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function VS(i,t,e){let n=new WeakMap,s=new me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let M=a.attributes.position.count*A,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*u),x=new Da(S,M,T,u);x.type=zn,x.needsUpdate=!0;let w=A*4;for(let C=0;C<u;C++){let F=m[C],V=p[C],U=y[C],B=M*T*4*C;for(let H=0;H<F.count;H++){let $=H*w;f===!0&&(s.fromBufferAttribute(F,H),S[B+$+0]=s.x,S[B+$+1]=s.y,S[B+$+2]=s.z,S[B+$+3]=0),g===!0&&(s.fromBufferAttribute(V,H),S[B+$+4]=s.x,S[B+$+5]=s.y,S[B+$+6]=s.z,S[B+$+7]=0),_===!0&&(s.fromBufferAttribute(U,H),S[B+$+8]=s.x,S[B+$+9]=s.y,S[B+$+10]=s.z,S[B+$+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Zt(M,T)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function GS(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var HS={[tf]:"LINEAR_TONE_MAPPING",[ef]:"REINHARD_TONE_MAPPING",[nf]:"CINEON_TONE_MAPPING",[sf]:"ACES_FILMIC_TONE_MAPPING",[of]:"AGX_TONE_MAPPING",[af]:"NEUTRAL_TONE_MAPPING",[rf]:"CUSTOM_TONE_MAPPING"};function WS(i,t,e,n,s,r){let o=new vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new gn;h.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new sn([0,2,0,0,2,0],2));let u=new Gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(h,u),f=new Es(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,y=null,A=[],M=!1,T=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<A.length;w++){let D=A[w];D.setSize&&D.setSize(S,x)}},this.setEffects=function(S){A=S,M=A.length>0&&A[0].isRenderPass===!0;let x=o.width,w=o.height;A.length>0&&a===null&&(a=new vn(x,w,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(x,w,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(C=>C.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ni(x,w),r===!0&&(c.format=ns,c.type=Vr)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let C=0;C<A.length;C++){let F=A[C];F.setSize&&F.setSize(x,w),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===es&&A.length===0)return!1;if(y=x,x!==null){let w=x.width,D=x.height;(o.width!==w||o.height!==D)&&this.setSize(w,D)}return M===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=es,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,m=!0;let x=performance.now(),w=(x-T)/1e3;T=x;let D=o,C=a;for(let F=0;F<A.length;F++){let V=A[F];V.enabled!==!1&&(V.render(S,C,D,w),V.needsSwap!==!1&&(D=C,C=C===a?l:a))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,u.defines={},se.getTransfer(g)===Se&&(u.defines.SRGB_TRANSFER="");let F=HS[_];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(y),S.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var dx=new cn,fx=new Ni(1,1),px=new Xa(1),mx=new Da,gx=new kc,xx=new Ha,X0=[],q0=[],Y0=new Float32Array(16),K0=new Float32Array(9),Z0=new Float32Array(4);function Xo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=X0[s];if(r===void 0&&(r=new Float32Array(s),X0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kh(i,t){let e=q0[t];e===void 0&&(e=new Int32Array(t),q0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function XS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function YS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function KS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function ZS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Z0.set(n),i.uniformMatrix2fv(this.addr,!1,Z0),un(e,n)}}function JS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;K0.set(n),i.uniformMatrix3fv(this.addr,!1,K0),un(e,n)}}function $S(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Y0.set(n),i.uniformMatrix4fv(this.addr,!1,Y0),un(e,n)}}function jS(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function QS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function n1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function Zh(i){return i.version===0&&(i.compareFunction=yf,i.needsUpdate=!0),i}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zh(fx):r=dx,e.setTexture2D(t||r,s)}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gx,s)}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zh(px):r=xx,e.setTextureCube(t||r,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mx,s)}function h1(i){switch(i){case 5126:return XS;case 35664:return qS;case 35665:return YS;case 35666:return KS;case 35674:return ZS;case 35675:return JS;case 35676:return $S;case 5124:case 35670:return jS;case 35667:case 35671:return QS;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return c1}}function u1(i,t){i.uniform1fv(this.addr,t)}function d1(i,t){let e=Xo(t,this.size,2);i.uniform2fv(this.addr,e)}function f1(i,t){let e=Xo(t,this.size,3);i.uniform3fv(this.addr,e)}function p1(i,t){let e=Xo(t,this.size,4);i.uniform4fv(this.addr,e)}function m1(i,t){let e=Xo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g1(i,t){let e=Xo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x1(i,t){let e=Xo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _1(i,t){i.uniform1iv(this.addr,t)}function y1(i,t){i.uniform2iv(this.addr,t)}function v1(i,t){i.uniform3iv(this.addr,t)}function M1(i,t){i.uniform4iv(this.addr,t)}function b1(i,t){i.uniform1uiv(this.addr,t)}function S1(i,t){i.uniform2uiv(this.addr,t)}function w1(i,t){i.uniform3uiv(this.addr,t)}function T1(i,t){i.uniform4uiv(this.addr,t)}function A1(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Zh(fx):o=dx;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function E1(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gx,r[o])}function R1(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Zh(px):o=xx;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function C1(i,t,e){let n=this.cache,s=t.length,r=Kh(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mx,r[o])}function I1(i){switch(i){case 5126:return u1;case 35664:return d1;case 35665:return f1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return x1;case 5124:case 35670:return _1;case 35667:case 35671:return y1;case 35668:case 35672:return v1;case 35669:case 35673:return M1;case 5125:return b1;case 36294:return S1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}var Df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h1(e.type)}},Nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I1(e.type)}},Uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},If=/(\w+)(\])?(\[|\.)?/g;function J0(i,t){i.seq.push(t),i.map[t.id]=t}function P1(i,t,e){let n=i.name,s=n.length;for(If.lastIndex=0;;){let r=If.exec(n),o=If.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){J0(e,c===void 0?new Df(a,i,t):new Nf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Uf(a),J0(e,u)),e=u}}}var Ho=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);P1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L1=37297,D1=0;function N1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var j0=new Yt;function U1(i){se._getMatrix(j0,se.workingColorSpace,i);let t=`mat3( ${j0.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Pa:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Q0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+N1(i.getShaderSource(t),a)}else return r}function F1(i,t){let e=U1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O1={[tf]:"Linear",[ef]:"Reinhard",[nf]:"Cineon",[sf]:"ACESFilmic",[of]:"AgX",[af]:"Neutral",[rf]:"Custom"};function k1(i,t){let e=O1[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hh=new P;function B1(){se.getLuminanceCoefficients(Hh);let i=Hh.x.toFixed(4),t=Hh.y.toFixed(4),e=Hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function V1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ml(i){return i!==""}function tx(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ex(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ff(i){return i.replace(H1,W1)}function W1(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ff(e)}var X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nx(i){return i.replace(X1,q1)}function q1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ix(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Y1={[nl]:"SHADOWMAP_TYPE_PCF",[ko]:"SHADOWMAP_TYPE_VSM"};function K1(i){return Y1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z1={[tr]:"ENVMAP_MODE_REFRACTION"};function J1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $1={[Qd]:"ENVMAP_BLENDING_MULTIPLY",[g0]:"ENVMAP_BLENDING_MIX",[x0]:"ENVMAP_BLENDING_ADD"};function j1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$1[i.combine]||"ENVMAP_BLENDING_NONE"}function Q1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=K1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J1(e),u=j1(e),d=z1(e),f=V1(r),g=s.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ml).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ml).join(`
`),m.length>0&&(m+=`
`)):(_=[ix(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),m=[ix(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?ie.tonemapping_pars_fragment:"",e.toneMapping!==es?k1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,F1("linearToOutputTexel",e.outputColorSpace),B1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ml).join(`
`)),o=Ff(o),o=tx(o,e),o=ex(o,e),a=Ff(a),a=tx(a,e),a=ex(a,e),o=nx(o),a=nx(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+_+o,A=p+m+a,M=$0(s,s.VERTEX_SHADER,y),T=$0(s,s.FRAGMENT_SHADER,A);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(T)||"",B=F.trim(),H=V.trim(),$=U.trim(),O=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let X=Q0(s,M,"vertex"),tt=Q0(s,T,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+X+`
`+tt)}else B!==""?Ut("WebGLProgram: Program Info Log:",B):(H===""||$==="")&&(Q=!1);Q&&(C.diagnostics={runnable:O,programLog:B,vertexShader:{log:H,prefix:_},fragmentShader:{log:$,prefix:m}})}s.deleteShader(M),s.deleteShader(T),x=new Ho(s,g),w=G1(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,L1)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var tw=0,Of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kf(t),e.set(t,n)),n}},kf=class{constructor(t){this.id=tw++,this.code=t,this.usedTimes=0}};function ew(i){return i===er||i===hl||i===ul}function nw(i,t,e,n,s,r){let o=new Na,a=new Of,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,D,C,F,V){let U=C.fog,B=F.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||H,$),Q=d[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pt=tt!==void 0?tt.length:0,vt=0;B.morphAttributes.position!==void 0&&(vt=1),B.morphAttributes.normal!==void 0&&(vt=2),B.morphAttributes.color!==void 0&&(vt=3);let jt,q,gt,St;if(Q){let _t=rs[Q];jt=_t.vertexShader,q=_t.fragmentShader}else{jt=x.vertexShader,q=x.fragmentShader;let _t=a.getVertexShaderStage(x),ne=a.getFragmentShaderStage(x);a.update(x,_t,ne),gt=_t.id,St=ne.id}let kt=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),Kt=F.isInstancedMesh===!0,Xt=F.isBatchedMesh===!0,wt=!!x.map,Jt=!!x.matcap,Me=!!O,te=Me&&O.isPMREMTexture===!0,ke=!!x.aoMap,be=!!x.lightMap,Pn=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,Ln=!!x.displacementMap,on=!!x.emissiveMap,rt=!!x.metalnessMap,zt=!!x.roughnessMap,oe=x.anisotropy>0,L=x.clearcoat>0,Ce=x.diffuseRoughness>0,ge=x.dispersion>0,xe=x.retroreflectivity>0,ot=x.iridescence>0,Ie=x.sheen>0,Dt=x.transmission>0,Ot=oe&&!!x.anisotropyMap,R=L&&!!x.clearcoatMap,v=L&&!!x.clearcoatNormalMap,k=L&&!!x.clearcoatRoughnessMap,nt=Ce&&!!x.diffuseRoughnessMap,j=ot&&!!x.iridescenceMap,lt=ot&&!!x.iridescenceThicknessMap,ut=Ie&&!!x.sheenColorMap,K=Ie&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ht=!!x.specularColorMap,At=!!x.specularIntensityMap,I=Dt&&!!x.transmissionMap,Y=Dt&&!!x.thicknessMap,it=!!x.gradientMap,at=!!x.alphaMap,mt=x.alphaTest>0,xt=!!x.alphaHash,Gt=!!x.extensions,st=es;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(st=i.toneMapping);let ee=te?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Lt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:jt,fragmentShader:q,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Xt,batchingColor:Xt&&F._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&F.instanceColor!==null,instancingMorph:Kt&&F.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:wt,matcap:Jt,envMap:Me,envMapMode:Me&&O.mapping,envMapPMREM:te,envMapMaxLod:te?ee.length-1:null,envMapSize:te?ee[0].width:null,aoMap:ke,lightMap:be,bumpMap:Pn,normalMap:Ee,displacementMap:Ln,emissiveMap:on,normalMapObjectSpace:Ee&&x.normalMapType===S0,normalMapTangentSpace:Ee&&x.normalMapType===Bh,packedNormalMap:Ee&&x.normalMapType===Bh&&ew(x.normalMap.format),metalnessMap:rt,roughnessMap:zt,anisotropy:oe,anisotropyMap:Ot,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:Ce,diffuseRoughnessMap:nt,dispersion:ge,retroreflection:xe,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:Ie,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:Z,specularColorMap:ht,specularIntensityMap:At,transmission:Dt,transmissionMap:I,thicknessMap:Y,gradientMap:it,opaque:x.transparent===!1&&x.blending===Bo&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:mt,alphaHash:xt,combine:x.combine,mapUv:wt&&f(x.map.channel),aoMapUv:ke&&f(x.aoMap.channel),lightMapUv:be&&f(x.lightMap.channel),bumpMapUv:Pn&&f(x.bumpMap.channel),normalMapUv:Ee&&f(x.normalMap.channel),displacementMapUv:Ln&&f(x.displacementMap.channel),emissiveMapUv:on&&f(x.emissiveMap.channel),metalnessMapUv:rt&&f(x.metalnessMap.channel),roughnessMapUv:zt&&f(x.roughnessMap.channel),anisotropyMapUv:Ot&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:ht&&f(x.specularColorMap.channel),specularIntensityMapUv:At&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:at&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ee||oe),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(wt||at),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:et,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:vt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:wt&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:on&&x.emissiveMap.isVideoTexture===!0&&se.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xn,flipSided:x.side===Bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)w.push(D),w.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(w,x),p(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let w=d[x.type],D;if(w){let C=rs[w];D=F0.clone(C.uniforms)}else D=x.uniforms;return D}function A(x,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new Q1(i,w,x,s),c.push(D),h.set(w,D)),D}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function iw(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rx(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,_,m,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=p),t++,y}function l(d,f,g,_,m,p,y){y.reversedDepth===!0&&(m=-m);let A=a(d,f,g,_,m,p);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(d,f,g,_,m,p){let y=a(d,f,g,_,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||sw),n.length>1&&n.sort(f||sx),s.length>1&&s.sort(f||sx)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function rw(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rx,i.set(n,[o])):s>=r.length?(o=new rx,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ow(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ft};break;case"SpotLight":e={position:new P,direction:new P,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function aw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var lw=0;function cw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hw(i){let t=new ow,e=aw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ct,o=new Ct;function a(c){let h=0,u=0,d=0,f=0,g=0,_=0,m=0,p=0,y=0,A=0,M=0,T=0,S=0,x=0,w=0,D=0;c.sort(cw);for(let F=0,V=c.length;F<V;F++){let U=c[F],B=U.color,H=U.intensity,$=U.distance,O=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===er?O=U.shadow.map.texture:O=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=B.r*H,u+=B.g*H,d+=B.b*H;else if(U.isSunLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,tt=e.get(U);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=O;let pt=X.getViewportCount();for(let vt=0;vt<pt;vt++)n.sunShadowMatrix[_+vt]=X.getMatrix(vt),n.sunShadowCascade[_+vt]=X._cascadeData[vt];_+=pt,g++}n.sun[f]=Q,f++}else if(U.isDirectionalLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,tt=e.get(U);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=U.shadow.matrix,T++}n.directional[m]=Q,m++}else if(U.isSpotLight){let Q=t.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(B).multiplyScalar(H),Q.distance=$,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[y]=Q;let X=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,X.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[y]=X.matrix,U.castShadow){let tt=e.get(U);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[y]=tt,n.spotShadowMap[y]=O,x++}y++}else if(U.isRectAreaLight){let Q=t.get(U);Q.color.copy(B).multiplyScalar(H),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[A]=Q,A++}else if(U.isPointLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let X=U.shadow,tt=e.get(U);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=U.shadow.matrix,S++}n.point[p]=Q,p++}else if(U.isHemisphereLight){let Q=t.get(U);Q.skyColor.copy(U.color).multiplyScalar(H),Q.groundColor.copy(U.groundColor).multiplyScalar(H),n.hemi[M]=Q,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==A||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=A,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=y,C.rectAreaLength=A,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=w,n.version=lw++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let M=c[y];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function ox(i){let t=new hw(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function uw(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ox(i),t.set(s,[a])):r>=o.length?(a=new ox(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fw=`uniform sampler2D shadow_pass;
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
}`,pw=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],mw=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ax=new Ct,pl=new P,Pf=new P;function gw(i,t,e){let n=new Ji,s=new Zt,r=new Zt,o=new me,a=new Hc,l=new Wc,c={},h=e.maxTextureSize,u={[ts]:Bn,[Bn]:ts,[Xn]:Xn},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:dw,fragmentShader:fw}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new gn;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let p=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===$g&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nl);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Br),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let U=p!==this.type;U&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=S.length;B<H;B++){let $=S[B],O=$.shadow;if(O===void 0){Ut("WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Q=O.getFrameExtents();s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||U===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ko){if($.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new vn(s.x,s.y,{format:er,type:Yn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),O.map.texture.name=$.name+".shadowMap",O.map.depthTexture=new Ni(s.x,s.y,zn),O.map.depthTexture.name=$.name+".shadowMapDepth",O.map.depthTexture.format=Zi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le}else $.isPointLight?(O.map=new Hr(s.x),O.map.depthTexture=new Xa(s.x,ti)):(O.map=new vn(s.x,s.y),O.map.depthTexture=new Ni(s.x,s.y,ti)),O.map.depthTexture.name=$.name+".shadowMap",O.map.depthTexture.format=Zi,this.type===nl?(O.map.depthTexture.compareFunction=X?_f:xf,O.map.depthTexture.minFilter=$e,O.map.depthTexture.magFilter=$e):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let tt=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();$.isPointLight!==!0&&O.updateMatrices($,w);let pt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let vt=0;vt<tt;vt++){let jt=O.getCamera(vt);if($.isPointLight){let q=O.camera,gt=O.matrix,St=$.distance||q.far;St!==q.far&&(q.far=St,q.updateProjectionMatrix()),pl.setFromMatrixPosition($.matrixWorld),q.position.copy(pl),Pf.copy(q.position),Pf.add(pw[vt]),q.up.copy(mw[vt]),q.lookAt(Pf),q.updateMatrixWorld(),gt.makeTranslation(-pl.x,-pl.y,-pl.z),ax.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(ax,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(O.map),i.clear());let q=O.getViewport(vt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),V.viewport(o)}n=O.getFrustum(vt),M(x,w,jt,$,pt,this.type)}O.isPointLightShadow!==!0&&this.type===ko&&y(O,w),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,C,F)};function y(S,x){let w=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new vn(s.x,s.y,{format:er,type:Yn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,f,_,null)}function A(S,x,w,D){let C=null,F=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)C=F;else if(C=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=C.uuid,U=x.uuid,B=c[V];B===void 0&&(B={},c[V]=B);let H=B[U];H===void 0&&(H=C.clone(),B[U]=H,x.addEventListener("dispose",T)),C=H}if(C.visible=x.visible,C.wireframe=x.wireframe,D===ko?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=i.properties.get(C);V.light=w}return C}function M(S,x,w,D,C,F){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===ko)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let B=t.update(S),H=S.material;if(Array.isArray(H)){let $=B.groups;for(let O=0,Q=$.length;O<Q;O++){let X=$[O],tt=H[X.materialIndex];if(tt&&tt.visible){let pt=A(S,tt,D,F);S.onBeforeShadow(i,S,x,w,B,pt,X),i.renderBufferDirect(w,null,B,pt,S,X),S.onAfterShadow(i,S,x,w,B,pt,X)}}}else if(H.visible){let $=A(S,H,D,F);S.onBeforeShadow(i,S,x,w,B,$,null),i.renderBufferDirect(w,null,B,$,S,null),S.onAfterShadow(i,S,x,w,B,$,null)}}let U=S.children;for(let B=0,H=U.length;B<H;B++)M(U[B],x,w,D,C,F)}function T(S){S.target.removeEventListener("dispose",T);for(let w in c){let D=c[w],C=S.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function xw(i,t){function e(){let I=!1,Y=new me,it=null,at=new me(0,0,0,0);return{setMask:function(mt){it!==mt&&!I&&(i.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){I=mt},setClear:function(mt,xt,Gt,st,ee){ee===!0&&(mt*=st,xt*=st,Gt*=st),Y.set(mt,xt,Gt,st),at.equals(Y)===!1&&(i.clearColor(mt,xt,Gt,st),at.copy(Y))},reset:function(){I=!1,it=null,at.set(-1,0,0,0)}}}function n(){let I=!1,Y=!1,it=null,at=null,mt=null;return{setReversed:function(xt){if(Y!==xt){let Gt=t.get("EXT_clip_control");xt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Y=xt;let st=mt;mt=null,this.setClear(st)}},getReversed:function(){return Y},setTest:function(xt){xt?et(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(xt){it!==xt&&!I&&(i.depthMask(xt),it=xt)},setFunc:function(xt){if(Y&&(xt=N0[xt]),at!==xt){switch(xt){case Cc:i.depthFunc(i.NEVER);break;case Ic:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case Mo:i.depthFunc(i.LEQUAL);break;case Lc:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=xt}},setLocked:function(xt){I=xt},setClear:function(xt){mt!==xt&&(mt=xt,Y&&(xt=1-xt),i.clearDepth(xt))},reset:function(){I=!1,it=null,at=null,mt=null,Y=!1}}}function s(){let I=!1,Y=null,it=null,at=null,mt=null,xt=null,Gt=null,st=null,ee=null;return{setTest:function(Lt){I||(Lt?et(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(Lt){Y!==Lt&&!I&&(i.stencilMask(Lt),Y=Lt)},setFunc:function(Lt,_t,ne){(it!==Lt||at!==_t||mt!==ne)&&(i.stencilFunc(Lt,_t,ne),it=Lt,at=_t,mt=ne)},setOp:function(Lt,_t,ne){(xt!==Lt||Gt!==_t||st!==ne)&&(i.stencilOp(Lt,_t,ne),xt=Lt,Gt=_t,st=ne)},setLocked:function(Lt){I=Lt},setClear:function(Lt){ee!==Lt&&(i.clearStencil(Lt),ee=Lt)},reset:function(){I=!1,Y=null,it=null,at=null,mt=null,xt=null,Gt=null,st=null,ee=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,y=null,A=null,M=null,T=null,S=null,x=null,w=new Ft(0,0,0),D=0,C=!1,F=null,V=null,U=null,B=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=Q>=2);let tt=null,pt={},vt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),q=new me().fromArray(vt),gt=new me().fromArray(jt);function St(I,Y,it,at){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(I,xt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<it;Gt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Y+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let kt={};kt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Mo),Ee(!1),Ln(Yd),et(i.CULL_FACE),be(Br);function et(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Kt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Xt(I,Y){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[I]===Y?!1:(i.bindFramebuffer(I,Y),d[I]=Y,!0)}function wt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function Jt(I,Y){let it=g,at=!1;if(I){it=f.get(Y),it===void 0&&(it=[],f.set(Y,it));let mt=I.textures;if(it.length!==mt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Gt=mt.length;xt<Gt;xt++)it[xt]=i.COLOR_ATTACHMENT0+xt;it.length=mt.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function Me(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let te={[zr]:i.FUNC_ADD,[Qg]:i.FUNC_SUBTRACT,[t0]:i.FUNC_REVERSE_SUBTRACT};te[e0]=i.MIN,te[n0]=i.MAX;let ke={[i0]:i.ZERO,[s0]:i.ONE,[r0]:i.SRC_COLOR,[$d]:i.SRC_ALPHA,[u0]:i.SRC_ALPHA_SATURATE,[c0]:i.DST_COLOR,[a0]:i.DST_ALPHA,[o0]:i.ONE_MINUS_SRC_COLOR,[jd]:i.ONE_MINUS_SRC_ALPHA,[h0]:i.ONE_MINUS_DST_COLOR,[l0]:i.ONE_MINUS_DST_ALPHA,[d0]:i.CONSTANT_COLOR,[f0]:i.ONE_MINUS_CONSTANT_COLOR,[p0]:i.CONSTANT_ALPHA,[m0]:i.ONE_MINUS_CONSTANT_ALPHA};function be(I,Y,it,at,mt,xt,Gt,st,ee,Lt){if(I===Br){m===!0&&(Kt(i.BLEND),m=!1);return}if(m===!1&&(et(i.BLEND),m=!0),I!==jg){if(I!==p||Lt!==C){if((y!==zr||T!==zr)&&(i.blendEquation(i.FUNC_ADD),y=zr,T=zr),Lt)switch(I){case Bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kd:i.blendFunc(i.ONE,i.ONE);break;case Zd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case Bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zd:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jd:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}A=null,M=null,S=null,x=null,w.set(0,0,0),D=0,p=I,C=Lt}return}mt=mt||Y,xt=xt||it,Gt=Gt||at,(Y!==y||mt!==T)&&(i.blendEquationSeparate(te[Y],te[mt]),y=Y,T=mt),(it!==A||at!==M||xt!==S||Gt!==x)&&(i.blendFuncSeparate(ke[it],ke[at],ke[xt],ke[Gt]),A=it,M=at,S=xt,x=Gt),(st.equals(w)===!1||ee!==D)&&(i.blendColor(st.r,st.g,st.b,ee),w.copy(st),D=ee),p=I,C=!1}function Pn(I,Y){I.side===Xn?Kt(i.CULL_FACE):et(i.CULL_FACE);let it=I.side===Bn;Y&&(it=!it),Ee(it),I.blending===Bo&&I.transparent===!1?be(Br):be(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let at=I.stencilWrite;a.setTest(at),at&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),rt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(I){F!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),F=I)}function Ln(I){I!==Zg?(et(i.CULL_FACE),I!==V&&(I===Yd?i.cullFace(i.BACK):I===Jg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),V=I}function on(I){I!==U&&(O&&i.lineWidth(I),U=I)}function rt(I,Y,it){I?(et(i.POLYGON_OFFSET_FILL),(B!==Y||H!==it)&&(B=Y,H=it,o.getReversed()&&(Y=-Y,it=-it),i.polygonOffset(Y,it))):Kt(i.POLYGON_OFFSET_FILL)}function zt(I){I?et(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function oe(I){I===void 0&&(I=i.TEXTURE0+$-1),tt!==I&&(i.activeTexture(I),tt=I)}function L(I,Y,it){it===void 0&&(tt===null?it=i.TEXTURE0+$-1:it=tt);let at=pt[it];at===void 0&&(at={type:void 0,texture:void 0},pt[it]=at),(at.type!==I||at.texture!==Y)&&(tt!==it&&(i.activeTexture(it),tt=it),i.bindTexture(I,Y||kt[I]),at.type=I,at.texture=Y)}function Ce(){let I=pt[tt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ot(){try{i.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function v(){try{i.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function nt(){try{i.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function j(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function lt(I,Y){u[I]!==Y&&(i.pixelStorei(I,Y),u[I]=Y)}function ut(I){q.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function K(I){gt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function Z(I,Y){let it=c.get(Y);it===void 0&&(it=new WeakMap,c.set(Y,it));let at=it.get(I);at===void 0&&(at=i.getUniformBlockIndex(Y,I.name),i.uniformBlockBinding(Y,at,at),it.set(I,at))}function ht(I,Y,it){let mt=c.get(Y).get(I);l[mt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,it),l[mt]=it)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,pt={},d={},l={},f=new WeakMap,g=[],_=null,m=!1,p=null,y=null,A=null,M=null,T=null,S=null,x=null,w=new Ft(0,0,0),D=0,C=!1,F=null,V=null,U=null,B=null,H=null,q.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:Kt,bindFramebuffer:Xt,getBoundFramebuffer:wt,drawBuffers:Jt,useProgram:Me,setBlending:be,setMaterial:Pn,setFlipSided:Ee,setCullFace:Ln,setLineWidth:on,setPolygonOffset:rt,setScissorTest:zt,activeTexture:oe,bindTexture:L,unbindTexture:Ce,compressedTexImage2D:ge,compressedTexImage3D:xe,texImage2D:k,texImage3D:nt,pixelStorei:lt,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:ht,texStorage2D:R,texStorage3D:v,texSubImage2D:ot,texSubImage3D:Ie,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ot,scissor:ut,viewport:K,reset:At}}function _w(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return m?new OffscreenCanvas(R,v):wo("canvas")}function y(R,v,k){let nt=1,j=Ot(R);if((j.width>k||j.height>k)&&(nt=k/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(nt*j.width),ut=Math.floor(nt*j.height);d===void 0&&(d=p(lt,ut));let K=v?p(lt,ut):d;return K.width=lt,K.height=ut,K.getContext("2d").drawImage(R,0,0,lt,ut),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+ut+")."),K}else return"data"in R&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function A(R){return R.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,v,k,nt,j,lt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),k===i.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),v===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),k===i.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),k===i.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),v===i.RGBA){let Z=lt?Pa:se.getTransfer(j);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=Z===Se?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),k===i.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(R,v){let k;return R?v===null||v===ti||v===Vr?k=i.DEPTH24_STENCIL8:v===zn?k=i.DEPTH32F_STENCIL8:v===Vo&&(k=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ti||v===Vr?k=i.DEPTH_COMPONENT24:v===zn?k=i.DEPTH_COMPONENT32F:v===Vo&&(k=i.DEPTH_COMPONENT16),k}function w(R,v){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Le&&R.minFilter!==$e?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function D(R){let v=new WeakRef(R);n.get(R).__ref=v,g.add(v),_.register(R,v,v)}function C(R){let v=n.get(R).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function F(R){U(R.target)}function V(R){B(R.target)}function U(R){R.removeEventListener("dispose",F),C(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",V),C(R),Q(R)}function H(){for(let R of g){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):U(v))}g.clear(),u.clear()}function $(R){let v=n.get(R);if(v.__webglInit===void 0)return;let k=R.source,nt=f.get(k);if(nt){let j=nt[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(R),Object.keys(nt).length===0&&f.delete(k)}n.remove(R)}function O(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let k=R.source,nt=f.get(k);delete nt[v.__cacheKey],o.memory.textures--}function Q(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&U(k),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let lt=0;lt<v.__webglFramebuffer[j].length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[j][lt]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let nt=R.textures;for(let j=0,lt=nt.length;j<lt;j++){let ut=n.get(nt[j]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(nt[j])}n.remove(R)}let X=0;function tt(){X=0}function pt(){return X}function vt(R){X=R}function jt(){let R=X;return R>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function q(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function gt(R,v){let k=n.get(R);if(R.isVideoTexture&&Ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let nt=R.image;if(nt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{be(k,R,v);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function St(R,v){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){be(k,R,v);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function kt(R,v){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){be(k,R,v);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function et(R,v){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Pn(k,R,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let Kt={[di]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},Xt={[Le]:i.NEAREST,[zo]:i.NEAREST_MIPMAP_NEAREST,[rl]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[th]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},wt={[T0]:i.NEVER,[yf]:i.ALWAYS,[A0]:i.LESS,[xf]:i.LEQUAL,[E0]:i.EQUAL,[_f]:i.GEQUAL,[R0]:i.GREATER,[C0]:i.NOTEQUAL};function Jt(R,v){let k=v.magFilter,nt=v.minFilter;if(v.type===zn&&v.format!==Zi&&v.format!==ns&&t.has("OES_texture_float_linear")===!1&&((k!==Le||nt!==Le&&nt!==zo)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Le,nt=nt!==Le&&nt!==$e&&v.mipmaps.length>0?zo:Le),i.texParameteri(R,i.TEXTURE_WRAP_S,Kt[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Kt[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Kt[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Xt[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Xt[nt]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Le||v.minFilter!==rl&&v.minFilter!==gi||v.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Me(R,v){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",F),D(v));let nt=v.source,j=f.get(nt);j===void 0&&(j={},f.set(nt,j));let lt=q(v);if(lt!==R.__cacheKey){j[lt]===void 0&&(j[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[lt].usedTimes++;let ut=j[R.__cacheKey];ut!==void 0&&(j[R.__cacheKey].usedTimes--,ut.usedTimes===0&&O(v)),R.__cacheKey=lt,R.__webglTexture=j[lt].texture}return k}function te(R,v,k){return Math.floor(Math.floor(R/k)/v)}function ke(R,v,k,nt){let lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,nt,v.data);else{lt.sort((At,I)=>At.start-I.start);let ut=0;for(let At=1;At<lt.length;At++){let I=lt[ut],Y=lt[At],it=I.start+I.count,at=te(Y.start,v.width,4),mt=te(I.start,v.width,4);Y.start<=it+1&&at===mt&&te(Y.start+Y.count-1,v.width,4)===at?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ut,lt[ut]=Y)}lt.length=ut+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let At=0,I=lt.length;At<I;At++){let Y=lt[At],it=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),mt=it%v.width,xt=Math.floor(it/v.width),Gt=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,Gt,st,k,nt,v.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function be(R,v,k){let nt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(nt=i.TEXTURE_3D);let j=Me(R,v),lt=v.source;e.bindTexture(nt,R.__webglTexture,i.TEXTURE0+k);let ut=n.get(lt);if(lt.version!==ut.__version||j===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let st=se.getPrimaries(se.workingColorSpace),ee=v.colorSpace===Is?null:se.getPrimaries(v.colorSpace),Lt=v.colorSpace===Is||st===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=y(v.image,!1,s.maxTextureSize);Z=Dt(v,Z);let ht=r.convert(v.format,v.colorSpace),At=r.convert(v.type),I=S(v.internalFormat,ht,At,v.normalized,v.colorSpace,v.isVideoTexture);Jt(nt,v);let Y,it=v.mipmaps,at=v.isVideoTexture!==!0,mt=ut.__version===void 0||j===!0,xt=lt.dataReady,Gt=w(v,Z);if(v.isDepthTexture)I=x(v.format===ns,v.type),mt&&(at?e.texStorage2D(i.TEXTURE_2D,1,I,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,I,Z.width,Z.height,0,ht,At,null));else if(v.isDataTexture)if(it.length>0){at&&mt&&e.texStorage2D(i.TEXTURE_2D,Gt,I,it[0].width,it[0].height);for(let st=0,ee=it.length;st<ee;st++)Y=it[st],at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ht,At,Y.data):e.texImage2D(i.TEXTURE_2D,st,I,Y.width,Y.height,0,ht,At,Y.data);v.generateMipmaps=!1}else at?(mt&&e.texStorage2D(i.TEXTURE_2D,Gt,I,Z.width,Z.height),xt&&ke(v,Z,ht,At)):e.texImage2D(i.TEXTURE_2D,0,I,Z.width,Z.height,0,ht,At,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){at&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,I,it[0].width,it[0].height,Z.depth);for(let st=0,ee=it.length;st<ee;st++)if(Y=it[st],v.format!==xi)if(ht!==null)if(at){if(xt)if(v.layerUpdates.size>0){let Lt=Cf(Y.width,Y.height,v.format,v.type);for(let _t of v.layerUpdates){let ne=Y.data.subarray(_t*Lt/Y.data.BYTES_PER_ELEMENT,(_t+1)*Lt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,_t,Y.width,Y.height,1,ht,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,Z.depth,ht,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,I,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,Z.depth,ht,At,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,I,Y.width,Y.height,Z.depth,0,ht,At,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{at&&mt&&e.texStorage2D(i.TEXTURE_2D,Gt,I,it[0].width,it[0].height);for(let st=0,ee=it.length;st<ee;st++)Y=it[st],v.format!==xi?ht!==null?at?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,st,I,Y.width,Y.height,0,Y.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Y.width,Y.height,ht,At,Y.data):e.texImage2D(i.TEXTURE_2D,st,I,Y.width,Y.height,0,ht,At,Y.data)}else if(v.isDataArrayTexture)if(at){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,I,Z.width,Z.height,Z.depth),xt)if(v.layerUpdates.size>0){let st=Cf(Z.width,Z.height,v.format,v.type);for(let ee of v.layerUpdates){let Lt=Z.data.subarray(ee*st/Z.data.BYTES_PER_ELEMENT,(ee+1)*st/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,Z.width,Z.height,1,ht,At,Lt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ht,At,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,ht,At,Z.data);else if(v.isData3DTexture)at?(mt&&e.texStorage3D(i.TEXTURE_3D,Gt,I,Z.width,Z.height,Z.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ht,At,Z.data)):e.texImage3D(i.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,ht,At,Z.data);else if(v.isFramebufferTexture){if(mt)if(at)e.texStorage2D(i.TEXTURE_2D,Gt,I,Z.width,Z.height);else{let st=Z.width,ee=Z.height;for(let Lt=0;Lt<Gt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,I,st,ee,0,ht,At,null),st>>=1,ee>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==st){st.appendChild(Z),u.add(v),st.onpaint=ne=>{let en=ne.changedElements;for(let bi of u)en.includes(bi.image)&&(bi.needsUpdate=!0)},st.requestPaint();return}let ee;try{ee=st.getElementImageDefaultSize(Z)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;st.requestPaint();return}let Lt=Math.ceil(ee.width),_t=Math.ceil(ee.height);if(Lt===0||_t===0)return;(mt||R.__width!==Lt||R.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Lt,R.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Lt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&mt){let st=Ot(it[0]);e.texStorage2D(i.TEXTURE_2D,Gt,I,st.width,st.height)}for(let st=0,ee=it.length;st<ee;st++)Y=it[st],at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ht,At,Y):e.texImage2D(i.TEXTURE_2D,st,I,ht,At,Y);v.generateMipmaps=!1}else if(at){if(mt){let st=Ot(Z);e.texStorage2D(i.TEXTURE_2D,Gt,I,st.width,st.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,At,Z)}else e.texImage2D(i.TEXTURE_2D,0,I,ht,At,Z);A(v)&&v.mipmapsAutoUpdate===!0&&M(nt),ut.__version=lt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Pn(R,v,k){if(v.image.length!==6)return;let nt=Me(R,v),j=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let lt=n.get(j);if(j.version!==lt.__version||nt===!0){e.activeTexture(i.TEXTURE0+k);let ut=se.getPrimaries(se.workingColorSpace),K=v.colorSpace===Is?null:se.getPrimaries(v.colorSpace),Z=v.colorSpace===Is||ut===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ht=v.isCompressedTexture||v.image[0].isCompressedTexture,At=v.image[0]&&v.image[0].isDataTexture,I=[];for(let _t=0;_t<6;_t++)!ht&&!At?I[_t]=y(v.image[_t],!0,s.maxCubemapSize):I[_t]=At?v.image[_t].image:v.image[_t],I[_t]=Dt(v,I[_t]);let Y=I[0],it=r.convert(v.format,v.colorSpace),at=r.convert(v.type),mt=S(v.internalFormat,it,at,v.normalized,v.colorSpace),xt=v.isVideoTexture!==!0,Gt=lt.__version===void 0||nt===!0,st=j.dataReady,ee=w(v,Y);Jt(i.TEXTURE_CUBE_MAP,v);let Lt;if(v.isDepthTexture){if(mt=x(v.format===ns,v.type),Gt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Y.width,Y.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,Y.width,Y.height,0,it,at,null)}else if(ht){xt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,mt,Y.width,Y.height);for(let _t=0;_t<6;_t++){Lt=I[_t].mipmaps;for(let ne=0;ne<Lt.length;ne++){let en=Lt[ne];v.format!==xi?it!==null?xt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,0,0,en.width,en.height,it,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,mt,en.width,en.height,0,en.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,0,0,en.width,en.height,it,at,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,mt,en.width,en.height,0,it,at,en.data)}}}else{if(Lt=v.mipmaps,xt&&Gt){Lt.length>0&&ee++;let _t=Ot(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,mt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,I[_t].width,I[_t].height,it,at,I[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,I[_t].width,I[_t].height,0,it,at,I[_t].data);for(let ne=0;ne<Lt.length;ne++){let bi=Lt[ne].image[_t].image;xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,0,0,bi.width,bi.height,it,at,bi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,mt,bi.width,bi.height,0,it,at,bi.data)}}else{xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,it,at,I[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,it,at,I[_t]);for(let ne=0;ne<Lt.length;ne++){let en=Lt[ne];xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,0,0,it,at,en.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,mt,it,at,en.image[_t])}}}A(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=j.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Ee(R,v,k,nt,j,lt){let ut=r.convert(k.format,k.colorSpace),K=r.convert(k.type),Z=S(k.internalFormat,ut,K,k.normalized,k.colorSpace),ht=n.get(v),At=n.get(k);if(At.__renderTarget=v,!ht.__hasExternalTextures){let I=Math.max(1,v.width>>lt),Y=Math.max(1,v.height>>lt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,Z,I,Y,v.depth,0,ut,K,null):e.texImage2D(j,lt,Z,I,Y,0,ut,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ot(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,j,At.__webglTexture,0,xe(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,j,At.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(R,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let nt=v.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,lt=x(v.stencilBuffer,j),ut=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(v),lt,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(v),lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,R)}else{let nt=v.textures;for(let j=0;j<nt.length;j++){let lt=nt[j],ut=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),Z=S(lt.internalFormat,ut,K,lt.normalized,lt.colorSpace);ot(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(v),Z,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function on(R,v,k){let nt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let lt=nt?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),nt?et(v.depthTexture,0):gt(v.depthTexture,0);let ut=j.__webglTexture,K=xe(v),Z=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ht=v.depthTexture.format===ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Zi)ot(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Z,ut,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Z,ut,0);else if(v.depthTexture.format===ns)ot(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Z,ut,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(R){let v=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),nt){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=nt}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)on(v.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?on(v.__webglFramebuffer[0],R,0):on(v.__webglFramebuffer,R,0);else if(k){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=i.createRenderbuffer(),Ln(v.__webglDepthbuffer[nt],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ln(v.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(R,v,k){let nt=n.get(R);v!==void 0&&Ee(nt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&rt(R)}function oe(R){let v=R.texture,k=n.get(R),nt=n.get(v);R.addEventListener("dispose",V),D(R);let j=R.textures,lt=R.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=v.version,o.memory.textures++),lt){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let Z=0;Z<v.mipmaps.length;Z++)k.__webglFramebuffer[K][Z]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ut)for(let K=0,Z=j.length;K<Z;K++){let ht=n.get(j[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ot(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Z=j[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let ht=r.convert(Z.format,Z.colorSpace),At=r.convert(Z.type),I=S(Z.internalFormat,ht,At,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),Y=xe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ln(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Ee(k.__webglFramebuffer[K][Z],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else Ee(k.__webglFramebuffer[K],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let K=0,Z=j.length;K<Z;K++){let ht=j[K],At=n.get(ht),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,At.__webglTexture),Jt(I,ht),Ee(k.__webglFramebuffer,R,ht,i.COLOR_ATTACHMENT0+K,I,0),A(ht)&&M(I)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),Jt(K,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Ee(k.__webglFramebuffer[Z],R,v,i.COLOR_ATTACHMENT0,K,Z);else Ee(k.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,K,0);A(v)?M(K):v.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&rt(R)}function L(R){let v=R.textures;for(let k=0,nt=v.length;k<nt;k++){let j=v[k];if(A(j)&&j.mipmapsAutoUpdate===!0){let lt=T(R),ut=n.get(j).__webglTexture;e.bindTexture(lt,ut),M(lt),e.unbindTexture()}}}let Ce=[];function ge(R){if(R.samples>0){if(ot(R)===!1){let v=R.textures,k=R.width,nt=R.height,j=i.COLOR_BUFFER_BIT,lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(R),K=v.length>1;if(K)for(let ht=0;ht<v.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<v.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let At=n.get(v[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,k,nt,0,0,k,nt,j,i.NEAREST),l===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ce.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<v.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let At=n.get(v[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function xe(R){return Math.min(s.maxSamples,R.samples)}function ot(R){let v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ie(R){let v=o.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Dt(R,v){let k=R.colorSpace,nt=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Fn&&k!==Is&&(se.getTransfer(k)===Se?(nt!==xi||j!==qn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",k)),v}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=jt,this.resetTextureUnits=tt,this.getTextureUnits=pt,this.setTextureUnits=vt,this.setTexture2D=gt,this.setTexture2DArray=St,this.setTexture3D=kt,this.setTextureCube=et,this.rebindTextures=zt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ot,this.dispose=H}function yw(i,t){function e(n,s=Is){let r,o=se.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cf)return i.BYTE;if(n===hf)return i.SHORT;if(n===Vo)return i.UNSIGNED_SHORT;if(n===eh)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===ff)return i.ALPHA;if(n===pf)return i.RGB;if(n===xi)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===sh)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===er)return i.RG;if(n===oh)return i.RG_INTEGER;if(n===ah)return i.RGBA_INTEGER;if(n===ol||n===al||n===ll||n===cl)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lh||n===ch||n===hh||n===uh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dh||n===fh||n===ph||n===mh||n===gh||n===hl||n===xh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dh||n===fh)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ph)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mh)return r.COMPRESSED_R11_EAC;if(n===gh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===hl)return r.COMPRESSED_RG11_EAC;if(n===xh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_h||n===yh||n===vh||n===Mh||n===bh||n===Sh||n===wh||n===Th||n===Ah||n===Eh||n===Rh||n===Ch||n===Ih||n===Ph)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_h)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Th)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ah)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ch)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ih)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ph)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lh||n===Dh||n===Nh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lh)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uh||n===Fh||n===ul||n===Oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mw=`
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

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:vw,fragmentShader:Mw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Ya(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Bf,p={},y=e.getContextAttributes(),A=null,M=null,T=[],S=[],x=new Zt,w=null,D=null,C=new ln;C.viewport=new me;let F=new ln;F.viewport=new me;let V=[C,F],U=new $c,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let gt=T[q];return gt===void 0&&(gt=new Eo,T[q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(q){let gt=T[q];return gt===void 0&&(gt=new Eo,T[q]=gt),gt.getGripSpace()},this.getHand=function(q){let gt=T[q];return gt===void 0&&(gt=new Eo,T[q]=gt),gt.getHandSpace()};function $(q){let gt=S.indexOf(q.inputSource);if(gt===-1)return;let St=T[gt];St!==void 0&&(St.update(q.inputSource,q.frame,c||o),St.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Q);for(let q=0;q<T.length;q++){let gt=S[q];gt!==null&&(S[q]=null,T[q].disconnect(gt))}B=null,H=null,m.reset();for(let q in p)delete p[q];if(t.setRenderTarget(A),f=null,d=null,u=null,s=null,M=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,kt=null,et=null;y.depth&&(et=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?ns:Zi,kt=y.stencil?Vr:ti);let Kt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new vn(d.textureWidth,d.textureHeight,{format:xi,type:qn,depthTexture:new Ni(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new vn(f.framebufferWidth,f.framebufferHeight,{format:xi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(q){for(let gt=0;gt<q.removed.length;gt++){let St=q.removed[gt],kt=S.indexOf(St);kt>=0&&(S[kt]=null,T[kt].disconnect(St))}for(let gt=0;gt<q.added.length;gt++){let St=q.added[gt],kt=S.indexOf(St);if(kt===-1){for(let Kt=0;Kt<T.length;Kt++)if(Kt>=S.length){S.push(St),kt=Kt;break}else if(S[Kt]===null){S[Kt]=St,kt=Kt;break}if(kt===-1)break}let et=T[kt];et&&et.connect(St)}}function X(q,gt){gt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(gt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let gt=q.near,St=q.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),U.near=F.near=C.near=gt,U.far=F.far=C.far=St,(B!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,H=U.far),U.layers.mask=q.layers.mask|6,C.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let kt=q.parent,et=U.cameras;X(U,kt);for(let Kt=0;Kt<et.length;Kt++)X(et[Kt],kt);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),tt(q,U,kt)};function tt(q,gt,St){St===null?q.matrix.copy(gt.matrixWorld):(q.matrix.copy(St.matrixWorld),q.matrix.invert(),q.matrix.multiply(gt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(gt.projectionMatrix),q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ur*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(q){return p[q]};let pt=null;function vt(q,gt){if(h=gt.getViewerPose(c||o),g=gt,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let kt=!1;St.length!==U.cameras.length&&(U.cameras.length=0,kt=!0);for(let wt=0;wt<St.length;wt++){let Jt=St[wt],Me=null;if(f!==null)Me=f.getViewport(Jt);else{let ke=u.getViewSubImage(d,Jt);Me=ke.viewport,wt===0&&(t.setRenderTargetTextures(M,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(M))}let te=V[wt];te===void 0&&(te=new ln,te.layers.enable(wt),te.viewport=new me,V[wt]=te),te.matrix.fromArray(Jt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Jt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Me.x,Me.y,Me.width,Me.height),wt===0&&(U.matrix.copy(te.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),kt===!0&&U.cameras.push(te)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let wt=u.getDepthInformation(St[0]);wt&&wt.isValid&&wt.texture&&m.init(wt,s.renderState)}if(et&&et.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let wt=0;wt<St.length;wt++){let Jt=St[wt].camera;if(Jt){let Me=p[Jt];Me||(Me=new qa,p[Jt]=Me);let te=u.getCameraImage(Jt);Me.sourceTexture=te}}}}for(let St=0;St<T.length;St++){let kt=S[St],et=T[St];kt!==null&&et!==void 0&&et.update(kt,gt,c||o)}pt&&pt(q,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}let jt=new lx;jt.setAnimationLoop(vt),this.setAnimationLoop=function(q){pt=q},this.dispose=function(){}}},bw=new Ct,_x=new Yt;_x.set(-1,0,0,0,1,0,0,0,1);function Sw(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Af(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,A,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),A=y.envMap,M=y.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(bw.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_x),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ww(i,t,e,n){let s={},r={};function o(y,A){let M=A.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,A){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let T=A.program;n.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let A=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let S=0,x=M.length;S<x;S++){let w=M[S];if(Array.isArray(w))for(let D=0,C=w.length;D<C;D++)h(w[D],S,D,T);else h(w,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,A,M,T){if(d(y,A,M,T)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let D=0;D<x.length;D++){let C=x[D],F=_(C,!0);u(C,y.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,A,M){typeof y=="number"||typeof y=="boolean"?A[M]=y:y.isMatrix3?(A[M]=y.elements[0],A[M+1]=y.elements[1],A[M+2]=y.elements[2],A[M+3]=0,A[M+4]=y.elements[3],A[M+5]=y.elements[4],A[M+6]=y.elements[5],A[M+7]=0,A[M+8]=y.elements[6],A[M+9]=y.elements[7],A[M+10]=y.elements[8],A[M+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-M),M):y.toArray(A,M)}function d(y,A,M,T){let S=y.value,x=A+"_"+M;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let w=T[x],D=!1;for(let C=0;C<S.length;C++)f(S[C],w,C)===!0&&(D=!0);return D}return f(S,T,x)}function f(y,A,M){if(A[M]===void 0)return typeof y=="number"||typeof y=="boolean"?A[M]=y:ArrayBuffer.isView(y)?A[M]=y.slice():A[M]=y.clone(),!0;{let T=A[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return A[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let A=y.uniforms,M=0,T=16;for(let x=0,w=A.length;x<w;x++){let D=Array.isArray(A[x])?A[x]:[A[x]];for(let C=0,F=D.length;C<F;C++){let V=D[C],U=Array.isArray(V.value)?V.value:[V.value],B=Array.isArray(A[x])||Array.isArray(V.value),H=M;for(let O=0,Q=U.length;O<Q;O++){let X=U[O],tt=_(X,B),pt=M%T,vt=pt%tt.boundary,jt=pt+vt;M+=vt,jt!==0&&T-jt<tt.storage&&(M+=T-jt),O===0&&(H=M),M+=tt.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((M-H)/Float32Array.BYTES_PER_ELEMENT),V.__offset=H}}let S=M%T;return S>0&&(M+=T-S),y.__size=M,y.__cache={},this}function _(y,A){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let A=y.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var Tw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function Aw(){return ss===null&&(ss=new Zs(Tw,16,16,er,Yn),ss.name="DFG_LUT",ss.minFilter=$e,ss.magFilter=$e,ss.wrapS=ci,ss.wrapT=ci,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Yh=class{constructor(t={}){let{canvas:e=P0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=qn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,m=new Set([ah,oh,rh]),p=new Set([qn,ti,Vo,Vr,nh,ih]),y=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,V=null,U=null,B=null,H=null;this._outputColorSpace=Xe;let $=0,O=0,Q=null,X=-1,tt=null,pt=new me,vt=new me,jt=null,q=new Ft(0),gt=0,St=e.width,kt=e.height,et=1,Kt=null,Xt=null,wt=new me(0,0,St,kt),Jt=new me(0,0,St,kt),Me=!1,te=new Ji,ke=new Bc,be=!1,Pn=!1,Ee=new Ct,Ln=new P,on=new me,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function oe(){return Q===null?et:1}let L=n;function Ce(b,N){return e.getContext(b,N)}let ge,xe,ot,Ie,Dt,Ot,R,v,k,nt,j,lt,ut,K,Z,ht,At,I,Y,it,at,mt,xt;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),L===null){let N="webgl2";if(L=Ce(N,b),L===null)throw Ce(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(b){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ht("WebGLRenderer: "+b.message),b}function Gt(){ge=new OS(L),ge.init(),at=new yw(L,ge),xe=new AS(L,ge,t,at),ot=new xw(L,ge),xe.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),U=L.createFramebuffer(),B=L.createFramebuffer(),H=L.createFramebuffer(),Ie=new zS(L),Dt=new iw,Ot=new _w(L,ge,ot,Dt,xe,at,Ie),R=new FS(C),v=new Bv(L),mt=new wS(L,v),k=new kS(L,v,Ie,mt),nt=new GS(L,k,v,mt,Ie),I=new VS(L,xe,Ot),Z=new ES(Dt),j=new nw(C,R,ge,xe,mt,Z),lt=new Sw(C,Dt),ut=new rw,K=new uw(ge),At=new SS(C,R,ot,nt,g,l),ht=new gw(C,nt,xe),xt=new ww(L,Ie,xe,ot),Y=new TS(L,ge,Ie),it=new BS(L,ge,Ie),Ie.programs=j.programs,C.capabilities=xe,C.extensions=ge,C.properties=Dt,C.renderLists=ut,C.shadowMap=ht,C.state=ot,C.info=Ie}_!==qn&&(D=new WS(_,e.width,e.height,a,s,r));let st=new zf(C,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(b){b===void 0||b===et||(et=b,this.setSize(St,kt,!1))},this.getSize=function(b){return b.set(St,kt)},this.setSize=function(b,N,W=!0){if(st.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}St=b,kt=N,e.width=Math.floor(b*et),e.height=Math.floor(N*et),W===!0&&(e.style.width=b+"px",e.style.height=N+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(St*et,kt*et).floor()},this.setDrawingBufferSize=function(b,N,W){St=b,kt=N,et=W,e.width=Math.floor(b*W),e.height=Math.floor(N*W),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(_===qn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(pt)},this.getViewport=function(b){return b.copy(wt)},this.setViewport=function(b,N,W,z){b.isVector4?wt.set(b.x,b.y,b.z,b.w):wt.set(b,N,W,z),ot.viewport(pt.copy(wt).multiplyScalar(oe()).round())},this.getScissor=function(b){return b.copy(Jt)},this.setScissor=function(b,N,W,z){b.isVector4?Jt.set(b.x,b.y,b.z,b.w):Jt.set(b,N,W,z),ot.scissor(vt.copy(Jt).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(b){ot.setScissorTest(Me=b)},this.setOpaqueSort=function(b){Kt=b},this.setTransparentSort=function(b){Xt=b},this.getClearColor=function(b){return b.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,W=!0){let z=0;if(b){let G=!1;if(Q!==null){let dt=Q.texture.format;G=m.has(dt)}if(G){let dt=Q.texture.type,Et=p.has(dt),ft=At.getClearColor(),Mt=At.getClearAlpha(),Bt=ft.r,qt=ft.g,ue=ft.b;Et?(y[0]=Bt,y[1]=qt,y[2]=ue,y[3]=Mt,L.clearBufferuiv(L.COLOR,0,y)):(A[0]=Bt,A[1]=qt,A[2]=ue,A[3]=Mt,L.clearBufferiv(L.COLOR,0,A))}else z|=L.COLOR_BUFFER_BIT}N&&(z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),D!==null&&D.dispose(),At.dispose(),ut.dispose(),K.dispose(),Ot.dispose(),Dt.dispose(),R.dispose(),nt.dispose(),k.dispose(),mt.dispose(),xt.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",gm),st.removeEventListener("sessionend",xm),br.stop()};function ee(b){b.preventDefault(),La("WebGLRenderer: Context Lost."),F=!0}function Lt(){La("WebGLRenderer: Context Restored."),F=!1;let b=Ie.autoReset,N=ht.enabled,W=ht.autoUpdate,z=ht.needsUpdate,G=ht.type;Gt(),Ie.autoReset=b,ht.enabled=N,ht.autoUpdate=W,ht.needsUpdate=z,ht.type=G}function _t(b){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ne(b){let N=b.target;N.removeEventListener("dispose",ne),en(N)}function en(b){bi(b),Dt.remove(b)}function bi(b){let N=Dt.get(b).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,W,z,G,dt){N===null&&(N=rt);let Et=G.isMesh&&G.matrixWorld.determinantAffine()<0,ft=F_(b,N,W,z,G);ot.setMaterial(z,Et);let Mt=W.index,Bt=1;if(z.wireframe===!0){if(Mt=k.getWireframeAttribute(W),Mt===void 0)return;Bt=2}let qt=W.drawRange,ue=W.attributes.position,It=qt.start*Bt,ae=(qt.start+qt.count)*Bt;dt!==null&&(It=Math.max(It,dt.start*Bt),ae=Math.min(ae,(dt.start+dt.count)*Bt)),Mt!==null?(It=Math.max(It,0),ae=Math.min(ae,Mt.count)):ue!=null&&(It=Math.max(It,0),ae=Math.min(ae,ue.count));let We=ae-It;if(We<0||We===1/0)return;mt.setup(G,z,ft,W,Mt);let Pe,Re=Y;if(Mt!==null&&(Pe=v.get(Mt),Re=it,Re.setIndex(Pe)),G.isMesh)z.wireframe===!0?(ot.setLineWidth(z.wireframeLinewidth*oe()),Re.setMode(L.LINES)):Re.setMode(L.TRIANGLES);else if(G.isLine){let Sn=z.linewidth;Sn===void 0&&(Sn=1),ot.setLineWidth(Sn*oe()),G.isLineSegments?Re.setMode(L.LINES):G.isLineLoop?Re.setMode(L.LINE_LOOP):Re.setMode(L.LINE_STRIP)}else G.isPoints?Re.setMode(L.POINTS):G.isSprite&&Re.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Re.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Sn=G._multiDrawStarts,Rt=G._multiDrawCounts,Dn=G._multiDrawCount,ye=Mt?v.get(Mt).bytesPerElement:1,Sr=Dt.get(z).currentProgram.getUniforms();for(let wn=0;wn<Dn;wn++)Sr.setValue(L,"_gl_DrawID",wn),Re.render(Sn[wn]/ye,Rt[wn])}else if(G.isInstancedMesh)Re.renderInstances(It,We,G.count);else if(W.isInstancedBufferGeometry){let Sn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rt=Math.min(W.instanceCount,Sn);Re.renderInstances(It,We,Rt)}else Re.render(It,We)};function mm(b,N,W,z){V!==null&&b.isNodeMaterial&&V.setObject(z,b),be===!0&&Z.setState(b,W,!1),b.transparent===!0&&b.side===Xn&&b.forceSinglePass===!1?(b.side=Bn,b.needsUpdate=!0,ca(b,N,z),b.side=ts,b.needsUpdate=!0,ca(b,N,z),b.side=Xn):ca(b,N,z)}this.compile=function(b,N,W=null){W===null&&(W=b),V!==null&&V.renderStart(b,N,W),S=K.get(W),S.init(N),w.push(S),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),b!==W&&b.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),Pn=this.localClippingEnabled,be=Z.init(this.clippingPlanes,Pn),be===!0&&Z.setGlobalState(this.clippingPlanes,N),V!==null&&ht.render(S.state.shadowsArray,W,N);let z=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let dt=G.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){let ft=dt[Et];mm(ft,W,N,G),z.add(ft)}else mm(dt,W,N,G),z.add(dt)}),S=w.pop(),V!==null&&V.renderEnd(),z},this.compileAsync=function(b,N,W=null){let z=this.compile(b,N,W);return new Promise(G=>{function dt(){if(z.forEach(function(Et){let Mt=Dt.get(Et).currentProgram;(Mt===void 0||Mt.isReady())&&z.delete(Et)}),z.size===0){G(b);return}setTimeout(dt,10)}ge.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Vu=null;function N_(b){Vu&&Vu(b)}function gm(){br.stop()}function xm(){br.start()}let br=new lx;br.setAnimationLoop(N_),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(b){Vu=b,st.setAnimationLoop(b),b===null?br.stop():br.start()},st.addEventListener("sessionstart",gm),st.addEventListener("sessionend",xm),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;V!==null&&V.renderStart(b,N);let W=st.enabled===!0&&st.isPresenting===!0,z=D!==null&&(Q===null||W)&&D.begin(C,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,N,Q),S=K.get(b,w.length),S.init(N),S.state.textureUnits=Ot.getTextureUnits(),w.push(S),Ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ke.setFromArrayCamera(N):te.setFromProjectionMatrix(Ee,hi,N.reversedDepth),Pn=this.localClippingEnabled,be=Z.init(this.clippingPlanes,Pn),T=ut.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&Gu(Et,N,-1/0,C.sortObjects)}Gu(b,N,0,C.sortObjects),T.finish(),V!==null&&V.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(Kt,Xt),zt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,zt&&At.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),be===!0&&Z.beginShadows();let G=S.state.shadowsArray;if(ht.render(G,b,N),be===!0&&Z.endShadows(),(z&&D.hasRenderPass())===!1){let Et=T.opaque,ft=T.transmissive;if(S.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(ft.length>0)for(let Bt=0,qt=Mt.length;Bt<qt;Bt++){let ue=Mt[Bt];ym(Et,ft,b,ue)}zt&&At.render(b);for(let Bt=0,qt=Mt.length;Bt<qt;Bt++){let ue=Mt[Bt];_m(T,b,ue,ue.viewport)}}else ft.length>0&&ym(Et,ft,b,N),zt&&At.render(b),_m(T,b,N)}Q!==null&&O===0&&(Ot.updateMultisampleRenderTarget(Q),Ot.updateRenderTargetMipmap(Q)),z&&D.end(C),b.isScene===!0&&b.onAfterRender(C,b,N),mt.resetDefaultState(),X=-1,tt=null,w.pop(),w.length>0?(S=w[w.length-1],Ot.setTextureUnits(S.state.textureUnits),be===!0&&Z.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,V!==null&&V.renderEnd()};function Gu(b,N,W,z){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let Et=N.isArrayCamera?ke:te;if(!b.frustumCulled||b.intersectsFrustum(Et)){z&&on.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);let ft=nt.update(b),Mt=b.material;Mt.visible&&T.push(b,ft,Mt,W,on.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let Et=N.isArrayCamera?ke:te;if(!b.frustumCulled||b.intersectsFrustum(Et)){let ft=nt.update(b),Mt=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),on.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),on.copy(ft.boundingSphere.center)),on.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(Mt)){let Bt=ft.groups;for(let qt=0,ue=Bt.length;qt<ue;qt++){let It=Bt[qt],ae=Mt[It.materialIndex];ae&&ae.visible&&T.push(b,ft,ae,W,on.z,It,N)}}else Mt.visible&&T.push(b,ft,Mt,W,on.z,null,N)}}}let dt=b.children;for(let Et=0,ft=dt.length;Et<ft;Et++)Gu(dt[Et],N,W,z)}function _m(b,N,W,z){let{opaque:G,transmissive:dt,transparent:Et}=b;S.setupLightsView(W),be===!0&&Z.setGlobalState(C.clippingPlanes,W),z&&ot.viewport(pt.copy(z)),G.length>0&&zl(G,N,W),dt.length>0&&zl(dt,N,W),Et.length>0&&zl(Et,N,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ym(b,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let It=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new vn(1,1,{generateMipmaps:!0,type:It?Yn:qn,minFilter:gi,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let dt=S.state.transmissionRenderTarget[z.id],Et=z.viewport||pt;dt.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);let ft=C.getRenderTarget(),Mt=C.getActiveCubeFace(),Bt=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(q),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),zt&&At.render(W);let qt=C.toneMapping;C.toneMapping=es;let ue=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),be===!0&&Z.setGlobalState(C.clippingPlanes,z),zl(b,W,z),Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ae=0,We=N.length;ae<We;ae++){let Pe=N[ae],{object:Re,geometry:Sn,material:Rt,group:Dn}=Pe;if(Rt.side===Xn&&Re.layers.test(z.layers)){let ye=Rt.side;Rt.side=Bn,Rt.needsUpdate=!0,vm(Re,W,z,Sn,Rt,Dn),Rt.side=ye,Rt.needsUpdate=!0,It=!0}}It===!0&&(Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt))}C.setRenderTarget(ft,Mt,Bt),C.setClearColor(q,gt),ue!==void 0&&(z.viewport=ue),C.toneMapping=qt}function zl(b,N,W){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,dt=b.length;G<dt;G++){let Et=b[G],{object:ft,geometry:Mt,group:Bt}=Et,qt=Et.material;qt.allowOverride===!0&&z!==null&&(qt=z),ft.layers.test(W.layers)&&vm(ft,N,W,Mt,qt,Bt)}}function vm(b,N,W,z,G,dt){V!==null&&G.isNodeMaterial&&V.setObject(b,G),b.onBeforeRender(C,N,W,z,G,dt),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(C,N,W,z,b,dt),G.transparent===!0&&G.side===Xn&&G.forceSinglePass===!1?(G.side=Bn,G.needsUpdate=!0,C.renderBufferDirect(W,N,z,G,b,dt),G.side=ts,G.needsUpdate=!0,C.renderBufferDirect(W,N,z,G,b,dt),G.side=Xn):C.renderBufferDirect(W,N,z,G,b,dt),b.onAfterRender(C,N,W,z,G,dt)}function Mm(b){let N=0;for(let W of b)W.texture!==null&&N++;return N}function ca(b,N,W){N.isScene!==!0&&(N=rt);let z=Dt.get(b),G=S.state.lights,dt=S.state.shadowsArray,Et=G.state.version,ft=j.getParameters(b,G.state,dt,N,W,S.state.lightProbeGridArray),Mt=j.getProgramCacheKey(ft),Bt=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let qt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=R.get(b.envMap||z.environment,qt),z.envMapRotation=z.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Bt===void 0&&(b.addEventListener("dispose",ne),Bt=new Map,z.programs=Bt,z.programVariants=new Map);let ue=Bt.get(Mt);if(ue!==void 0){if(z.currentProgram===ue&&z.lightsStateVersion===Et)return Sm(b,ft),ue}else ft.uniforms=j.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,W,ft),b.onBeforeCompile(ft,C),ue=j.acquireProgram(ft,Mt),Bt.set(Mt,ue),z.uniforms=ft.uniforms;let It=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=Z.uniform),Sm(b,ft),z.needsLights=k_(b),z.lightsStateVersion=Et,z.needsLights&&(It.ambientLightColor.value=G.state.ambient,It.sunLights.value=G.state.sun,It.sunLightShadows.value=G.state.sunShadow,It.directionalLights.value=G.state.directional,It.directionalLightShadows.value=G.state.directionalShadow,It.spotLights.value=G.state.spot,It.spotLightShadows.value=G.state.spotShadow,It.rectAreaLights.value=G.state.rectArea,It.ltc_1.value=G.state.rectAreaLTC1,It.ltc_2.value=G.state.rectAreaLTC2,It.pointLights.value=G.state.point,It.pointLightShadows.value=G.state.pointShadow,It.hemisphereLights.value=G.state.hemi,It.sunShadowMatrix.value=G.state.sunShadowMatrix,It.sunShadowCascade.value=G.state.sunShadowCascade,It.directionalShadowMatrix.value=G.state.directionalShadowMatrix,It.spotLightMatrix.value=G.state.spotLightMatrix,It.spotLightMap.value=G.state.spotLightMap,It.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Mm(S.state.lightProbeGridArray),z.currentProgram=ue,z.uniformsList=null,ue}function U_(b,N,W,z,G){let dt=Dt.get(b),Et=dt.currentProgram.id+","+z+","+G,ft=dt.programVariants.get(Et);return ft===void 0?(ft=ca(b,N,W),dt.programVariants.set(Et,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=z,dt.toneMapping=G),ft}function bm(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Ho.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Sm(b,N){let W=Dt.get(b);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function F_(b,N,W,z,G){N.isScene!==!0&&(N=rt),Ot.resetTextureUnits();let dt=N.fog,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ft=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:se.workingColorSpace,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Bt=R.get(z.envMap||Et,Mt),qt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ue=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),It=!!W.morphAttributes.position,ae=!!W.morphAttributes.normal,We=!!W.morphAttributes.color,Pe=es;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pe=C.toneMapping);let Re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Sn=Re!==void 0?Re.length:0,Rt=Dt.get(z),Dn=S.state.lights;if(be===!0&&(Pn===!0||b!==tt)){let De=b===tt&&z.id===X;Z.setState(z,b,De)}let ye=!1,Sr=!1;z.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Dn.state.version||G.isBatchedMesh&&Rt.batching===!1||!G.isBatchedMesh&&Rt.batching===!0||G.isBatchedMesh&&Rt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Rt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Rt.instancing===!1||!G.isInstancedMesh&&Rt.instancing===!0||G.isSkinnedMesh&&Rt.skinning===!1||!G.isSkinnedMesh&&Rt.skinning===!0||G.isInstancedMesh&&Rt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Rt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Rt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Rt.instancingMorph===!1&&G.morphTexture!==null||Rt.envMap!==Bt||z.fog===!0&&Rt.fog!==dt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Z.numPlanes||Rt.numIntersection!==Z.numIntersection)||Rt.vertexAlphas!==qt||Rt.vertexTangents!==ue||Rt.morphTargets!==It||Rt.morphNormals!==ae||Rt.morphColors!==We||Rt.morphTargetsCount!==Sn||Rt.numLightProbeGrids!==Mm(S.state.lightProbeGridArray)?ye=!0:(Rt.outputColorSpace!==ft||Rt.toneMapping!==Pe)&&(Sr=!0):(ye=!0,Rt.__version=z.version);let wn=Rt.currentProgram;(ye===!0||Sr===!0)&&(wn=Sr===!0?U_(z,N,G,ft,Pe):ca(z,N,G),V&&z.isNodeMaterial&&V.onUpdateProgram(z,wn,Rt));let Vl=!1,Ws=!1,wr=!1,pe=wn.getUniforms(),pn=Rt.uniforms;if(ot.useProgram(wn.program)&&(Vl=!0,Ws=!0,wr=!0),z.id!==X&&(X=z.id,Ws=!0),Vl||tt!==b){ot.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pe.setValue(L,"projectionMatrix",b.projectionMatrix),pe.setValue(L,"viewMatrix",b.matrixWorldInverse);let an=pe.map.cameraPosition;an!==void 0&&an.setValue(L,Ln.setFromMatrixPosition(b.matrixWorld)),xe.logarithmicDepthBuffer&&pe.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&pe.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),tt!==b&&(tt=b,Ws=!0,wr=!0)}if(Rt.needsLights&&(Dn.state.sunShadowMap.length>0&&pe.setValue(L,"sunShadowMap",Dn.state.sunShadowMap,Ot),Dn.state.directionalShadowMap.length>0&&pe.setValue(L,"directionalShadowMap",Dn.state.directionalShadowMap,Ot),Dn.state.spotShadowMap.length>0&&pe.setValue(L,"spotShadowMap",Dn.state.spotShadowMap,Ot),Dn.state.pointShadowMap.length>0&&pe.setValue(L,"pointShadowMap",Dn.state.pointShadowMap,Ot)),G.isSkinnedMesh){pe.setOptional(L,G,"bindMatrix"),pe.setOptional(L,G,"bindMatrixInverse");let De=G.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),pe.setValue(L,"boneTexture",De.boneTexture,Ot))}G.isBatchedMesh&&(pe.setOptional(L,G,"batchingTexture"),pe.setValue(L,"batchingTexture",G._matricesTexture,Ot),pe.setOptional(L,G,"batchingIdTexture"),pe.setValue(L,"batchingIdTexture",G._indirectTexture,Ot),pe.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&pe.setValue(L,"batchingColorTexture",G._colorsTexture,Ot));let Si=W.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&I.update(G,W,wn),(Ws||Rt.receiveShadow!==G.receiveShadow)&&(Rt.receiveShadow=G.receiveShadow,pe.setValue(L,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(pn.envMapIntensity.value=N.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Aw()),Ws){if(pe.setValue(L,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&O_(pn,wr),dt&&z.fog===!0&&lt.refreshFogUniforms(pn,dt),lt.refreshMaterialUniforms(pn,z,et,kt,S.state.transmissionRenderTarget[b.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let De=M,an=0;for(let ki of S.state.lightProbeGridArray)ki.texture!==null&&(De.textures[an]=ki.texture,De.min[an]=ki.boundingBox.min,De.max[an]=ki.boundingBox.max,De.resolution[an]=ki.resolution,De.intensity[an]=ki.intensity,an++);for(let ki in De)De[ki].length=an;pn.probesSH.value=De.textures,pn.probesMin.value=De.min,pn.probesMax.value=De.max,pn.probesResolution.value=De.resolution,pn.probesIntensity.value=De.intensity}Ho.upload(L,bm(Rt),pn,Ot)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ho.upload(L,bm(Rt),pn,Ot),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&pe.setValue(L,"center",G.center),pe.setValue(L,"modelViewMatrix",G.modelViewMatrix),pe.setValue(L,"normalMatrix",G.normalMatrix),pe.setValue(L,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let De=z.uniformsGroups;for(let an=0,ki=De.length;an<ki;an++){let Tm=De[an];xt.update(Tm,wn),xt.bind(Tm,wn)}}return wn}function O_(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function k_(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,N,W){let z=Dt.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Dt.get(b.texture).__webglTexture=N,Dt.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let W=Dt.get(b);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,W=0){Q=b,$=N,O=W;let z=null,G=!1,dt=!1;if(b){let ft=Dt.get(b);if(ft.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(L.FRAMEBUFFER,ft.__webglFramebuffer),pt.copy(b.viewport),vt.copy(b.scissor),jt=b.scissorTest,ot.viewport(pt),ot.scissor(vt),ot.setScissorTest(jt),X=-1;return}else if(ft.__webglFramebuffer===void 0)Ot.setupRenderTarget(b);else if(ft.__hasExternalTextures)Ot.rebindTextures(b,Dt.get(b.texture).__webglTexture,Dt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let qt=b.depthTexture;if(ft.__boundDepthTexture!==qt){if(qt!==null&&Dt.has(qt)&&(b.width!==qt.image.width||b.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(b)}}let Mt=b.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let Bt=Dt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Bt[N])?z=Bt[N][W]:z=Bt[N],G=!0):b.samples>0&&Ot.useMultisampledRTT(b)===!1?z=Dt.get(b).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[W]:z=Bt,pt.copy(b.viewport),vt.copy(b.scissor),jt=b.scissorTest}else pt.copy(wt).multiplyScalar(et).round(),vt.copy(Jt).multiplyScalar(et).round(),jt=Me;if(W!==0&&(z=U),ot.bindFramebuffer(L.FRAMEBUFFER,z)&&ot.drawBuffers(b,z),ot.viewport(pt),ot.scissor(vt),ot.setScissorTest(jt),G){let ft=Dt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,W)}else if(dt){let ft=N;for(let Mt=0;Mt<b.textures.length;Mt++){let Bt=Dt.get(b.textures[Mt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Mt,Bt.__webglTexture,W,ft)}}else if(b!==null&&W!==0){let ft=Dt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ft.__webglTexture,W)}X=-1};function wm(b){let N=Dt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=xe.textureFormatReadable(b.format),N.__typeReadable=xe.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,W,z,G,dt,Et,ft=0){if(!(b&&b.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Bt=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,Mt);try{let qt=b.textures[ft],ue=qt.format,It=qt.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ft);let ae=wm(qt);if(ae.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-z&&W>=0&&W<=b.height-G&&L.readPixels(N,W,z,G,at.convert(ue),at.convert(It),dt)}finally{ot.bindFramebuffer(L.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(b,N,W,z,G,dt,Et,ft=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Mt=Mt[Et]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(N>=0&&N<=b.width-z&&W>=0&&W<=b.height-G){let Bt=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,Mt);let qt=b.textures[ft],ue=qt.format,It=qt.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ft);let ae=wm(qt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,We),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),L.readPixels(N,W,z,G,at.convert(ue),at.convert(It),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(L.READ_FRAMEBUFFER,Bt);let Pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await D0(L,Pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,We),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(We),L.deleteSync(Pe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,W=0){let z=Math.pow(2,-W),G=Math.floor(b.image.width*z),dt=Math.floor(b.image.height*z),Et=N!==null?N.x:0,ft=N!==null?N.y:0;Ot.setTexture2D(b,0),ot.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,Et,ft,G,dt),ot.unbindTexture()},this.copyTextureToTexture=function(b,N,W=null,z=null,G=0,dt=0){let Et,ft,Mt,Bt,qt,ue,It,ae,We,Pe=b.isCompressedTexture?b.mipmaps[dt]:b.image;if(W!==null)Et=W.max.x-W.min.x,ft=W.max.y-W.min.y,Mt=W.isBox3?W.max.z-W.min.z:1,Bt=W.min.x,qt=W.min.y,ue=W.isBox3?W.min.z:0;else{let pe=Math.pow(2,-G);Et=Math.floor(b.width*pe),ft=Math.floor(b.height*pe),b.isDataArrayTexture?Mt=Pe.depth:b.isData3DTexture?Mt=Math.floor(Pe.depth*pe):Mt=1,Bt=0,qt=0,ue=0}z!==null?(It=z.x,ae=z.y,We=z.z):(It=0,ae=0,We=0);let Re=at.convert(N.format),Sn=at.convert(N.type),Rt;N.isData3DTexture?(Ot.setTexture3D(N,0),Rt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ot.setTexture2DArray(N,0),Rt=L.TEXTURE_2D_ARRAY):(Ot.setTexture2D(N,0),Rt=L.TEXTURE_2D),ot.activeTexture(L.TEXTURE0),ot.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),ot.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ot.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Dn=ot.getParameter(L.UNPACK_ROW_LENGTH),ye=ot.getParameter(L.UNPACK_IMAGE_HEIGHT),Sr=ot.getParameter(L.UNPACK_SKIP_PIXELS),wn=ot.getParameter(L.UNPACK_SKIP_ROWS),Vl=ot.getParameter(L.UNPACK_SKIP_IMAGES);ot.pixelStorei(L.UNPACK_ROW_LENGTH,Pe.width),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pe.height),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),ot.pixelStorei(L.UNPACK_SKIP_ROWS,qt),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,ue);let Ws=b.isDataArrayTexture||b.isData3DTexture,wr=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let pe=Dt.get(b),pn=Dt.get(N),Si=Dt.get(pe.__renderTarget),De=Dt.get(pn.__renderTarget);ot.bindFramebuffer(L.READ_FRAMEBUFFER,Si.__webglFramebuffer),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let an=0;an<Mt;an++)Ws&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.get(b).__webglTexture,G,ue+an),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.get(N).__webglTexture,dt,We+an)),L.blitFramebuffer(Bt,qt,Bt+Et,qt+ft,It,ae,It+Et,ae+ft,L.DEPTH_BUFFER_BIT,L.NEAREST);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Dt.has(b)){let pe=Dt.get(b),pn=Dt.get(N);ot.bindFramebuffer(L.READ_FRAMEBUFFER,B),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let Si=0;Si<Mt;Si++)Ws?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.__webglTexture,G,ue+Si):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pe.__webglTexture,G),wr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pn.__webglTexture,dt,We+Si):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pn.__webglTexture,dt),G!==0?L.blitFramebuffer(Bt,qt,Bt+Et,qt+ft,It,ae,It+Et,ae+ft,L.COLOR_BUFFER_BIT,L.NEAREST):wr?L.copyTexSubImage3D(Rt,dt,It,ae,We+Si,Bt,qt,Et,ft):L.copyTexSubImage2D(Rt,dt,It,ae,Bt,qt,Et,ft);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else wr?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Rt,dt,It,ae,We,Et,ft,Mt,Re,Sn,Pe.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Rt,dt,It,ae,We,Pe.width,Pe.height,Mt,Re,Pe.data):L.texSubImage3D(Rt,dt,It,ae,We,Et,ft,Mt,Re,Sn,Pe):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,dt,It,ae,Et,ft,Re,Sn,Pe.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,dt,It,ae,Pe.width,Pe.height,Re,Pe.data):L.texSubImage2D(L.TEXTURE_2D,dt,It,ae,Et,ft,Re,Sn,Pe);ot.pixelStorei(L.UNPACK_ROW_LENGTH,Dn),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ye),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,Sr),ot.pixelStorei(L.UNPACK_SKIP_ROWS,wn),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,Vl),dt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&L.generateMipmap(Rt),ot.unbindTexture()},this.initRenderTarget=function(b){Dt.get(b).__webglFramebuffer===void 0&&Ot.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ot.setTextureCube(b,0):b.isData3DTexture?Ot.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ot.setTexture2DArray(b,0):Ot.setTexture2D(b,0),ot.unbindTexture()},this.resetState=function(){$=0,O=0,Q=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Ps=le(io(),1);var qo=new P,Vf=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Jh=class{constructor(t,e){this.sound=t,this.message=e,this.sight=E("dartSight"),this.slots=[...E("dartSeries").children],this.hits=0}render(t,e,n,s,r,o){let a=this.sight;if(!t){a.hidden=!0;return}this.key!==t.taken&&(this.key=t.taken,this.hits=0);let l=!o&&(0,Ps.canThrow)(t,n),c=t.remaining>0&&(0,Ps.dartPlan)(s);a.hidden=!c,c&&(qo.copy(c.to).project(r),a.hidden=Math.abs(qo.x)>1||Math.abs(qo.y)>1||qo.z>1,a.style.left=50*(1+qo.x)+"%",a.style.top=50*(1-qo.y)+"%",a.classList.toggle("on-board",c.score>0),a.classList.toggle("busy",!l)),E("throwDart").disabled=!l||!c,E("returnDarts").disabled=o||!t.remaining||t.last!==null&&n-t.last<Ps.releaseTime;let h=Math.hypot(Ps.board.x-s.x,Ps.board.z-s.y),u=t.remaining?c?h.toFixed(1).replace(".",",")+" \u043C":s.y>5.4?"\u0412\u044B\u0439\u0434\u0438 \u0432 \u0437\u0430\u043B":"\u041E\u0442\u043E\u0439\u0434\u0438 \u043D\u0430 \u0448\u0430\u0433":"\u0421\u0435\u0440\u0438\u044F";Vf(E("dartDistance"),u);let d=0,f=0,g=e.filter(_=>_.id===t.id);for(let[_,m]of this.slots.entries()){let p=g[_],y=p&&n>=p.start+p.duration;y&&(d+=p.score,f++),m.classList.toggle("ready",l&&_===g.length),Vf(m,y?String(p.score):p?"\u2026":"\xB7")}if(Vf(E("dartTotal"),d+" \u043E\u0447\u043A."),f>this.hits&&!t.cancelled){this.hits=f;let _=g[f-1].score;if(this.sound(2,_?310:122,.09),f===3){let m=xa("darts",d);this.message("\u0414\u0430\u0440\u0442\u0441 \xB7 "+d+" \u043E\u0447\u043A. \xB7 \u0420\u0435\u043A\u043E\u0440\u0434 "+m,3.3)}}}};var zs=le(io(),1);var Yo=le(fs(),1),yx=le(mn(),1),$h=class{constructor(){this.buffers=new Map}update(t,e,n,s,r,o){if(!t)return;let a=n?(s-n.start-Yo.recordChange)/1e3:0,l=n&&Yo.records[n.track],c=l?l.id+"-"+n.start:null;if(c!==this.key&&(this.source&&(this.level.gain.setTargetAtTime(0,t.currentTime,.046),this.source.stop(t.currentTime+.24),this.source=null),this.key=c,this.finished=!1),!l||o&&!this.source||this.finished)return;if(!this.buffers.has(l.id)){let _=Uint8Array.from(atob(e[l.id+".mp3"]),m=>m.charCodeAt(0)).buffer;this.buffers.set(l.id,null),t.decodeAudioData(_).then(m=>this.buffers.set(l.id,m)).catch(m=>{console.warn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0443",m),this.finished=!0})}let h=this.buffers.get(l.id);if(!h||a<0||t.state!=="running")return;if(this.source&&Math.abs(t.currentTime-this.origin-a)>.45&&(this.source.stop(),this.source=null),!this.source){if(a>=h.duration){this.finished=!0;return}let _=this.source=t.createBufferSource();_.buffer=h,this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.Q.value=-.8,this.level=t.createGain(),this.level.gain.value=0,_.connect(this.filter).connect(this.level).connect(t.destination),_.onended=()=>{this.source===_&&(this.finished=!0,this.source=null),_.disconnect()},this.origin=t.currentTime-a,_.start(0,a)}let u=Yo.fixtures.jukebox,d=Math.hypot(r.x-u.x,r.y-u.y),f=r.y>5.85,g=o?0:(f?.095:(0,yx.clamp)(.93-.058*d,.25,.86))*[.68,1,1.08][n.track];this.filter.frequency.setTargetAtTime(f?1150:16500,t.currentTime,.19),this.level.gain.setTargetAtTime(g,t.currentTime,.091)}};var Je=le(ir(),1);var Zo=le(mn(),1),sr=le(ir(),1),tu=class{constructor(){this.clear()}clear(){this.index=-1,this.kind=0,this.time=-1,this.phase="",this.queued="",this.tx=this.ty=this.x=this.y=this.speed=this.angle=this.sips=0}take(t,e=0){this.clear(),this.index=t,this.kind=e,this.time=0,this.phase="raise"}sip(){this.phase==="raise"?this.queued="sip":this.phase==="hold"&&(this.phase="sip")}put(){this.phase==="raise"||this.phase==="sip"?this.queued="lower":this.phase==="hold"&&(this.phase="lower",this.time=sr.sipEnd)}move(t,e,n){if(this.phase!=="hold"&&this.phase!=="raise"||!Number.isFinite(t)||!Number.isFinite(e))return;let s=(0,Zo.clamp)(t/n,-1.2,1.2),r=(0,Zo.clamp)(e/n,-1.2,1.2),o=this.tx*r-this.ty*s,a=Math.max(1,Math.hypot(this.tx+s,this.ty+r));this.tx=(this.tx+s)/a,this.ty=(this.ty+r)/a,this.speed=(0,Zo.clamp)(this.speed+2.25*o,-10.6,10.6)}step(t){if(!this.phase)return;if(this.phase!=="hold"&&(this.time+=t),(this.phase==="raise"&&this.time>=sr.holdTime||this.phase==="sip"&&this.time>=sr.sipEnd)&&(this.phase==="sip"&&this.sips++,this.phase="hold",this.time=sr.holdTime,this.queued==="lower"||this.sips===3?this.put():this.queued==="sip"&&this.sip(),this.queued=""),this.time>=sr.drinkTime){this.clear();return}let e=this.phase==="hold"||this.phase==="raise",n=e?3.7:14,s=1-Math.exp(-t*21);this.x+=(this.tx-this.x)*s,this.y+=(this.ty-this.y)*s,this.tx*=Math.exp(-t*n),this.ty*=Math.exp(-t*n);let r=e?1.26:3.3,o=Math.exp(-r*t);this.angle=(this.angle+this.speed*(1-o)/r)%Zo.TAU,this.speed*=o}pose(){let{index:t,time:e,phase:n,x:s,y:r,speed:o,angle:a,sips:l}=this;return{bar:t,drink:e,kind:this.kind,swirl:{phase:n,x:s,y:r,speed:o,angle:a,sips:l}}}};var Xf=class{constructor(){this.reset()}reset(){this.locked=null,this.peak=0}sample(t,e,n,s,r=1){let{clientX:o,clientY:a,timeStamp:l}=t,c=this.locked!==e,h=c||l-this.time>180,u=e?t.movementX:o-this.x,d=e?t.movementY:a-this.y;if(this.x=o,this.y=a,this.time=l,this.locked=e,c&&!e)return null;let f=Math.max(Math.abs(u),Math.abs(d))*Math.max(1,r);if(!f||!Number.isFinite(f))return null;let g=e&&f>24&&(Math.abs(o+u-n/2)<2&&Math.abs(a+d-s/2)<2||Math.abs(o+u)<2&&Math.abs(a+d)<2),_=h?96:Math.min(192,Math.max(128,this.peak*3));return g||f>_?(this.peak=0,null):(this.peak=f,[u,d])}},eu=class{constructor(t,e,n){this.scene=t,this.wanted=e,this.changed=n,this.motion=new Xf,this.raw=!0,this.waiting=!1,this.pending=null,document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===t&&(this.pending=null),this.motion.reset(),n()}),document.addEventListener("pointerlockerror",()=>{this.pending&&!this.pending.promise&&(this.pending=null,n())})}release(){this.pending=null,this.waiting=!!this.scene.requestPointerLock,this.motion.reset(),document.pointerLockElement===this.scene&&document.exitPointerLock()}request(){if(this.pending||document.pointerLockElement||!this.scene.requestPointerLock||document.hidden||!document.hasFocus()||!this.wanted())return;this.waiting=!1,this.motion.reset();let t=this.pending={},e=n=>{this.pending===t&&(this.pending=null,this.raw&&(n.name==="NotSupportedError"||n.name==="TypeError")?(this.raw=!1,this.request()):this.changed())};try{t.promise=this.raw?this.scene.requestPointerLock({unadjustedMovement:!0}):this.scene.requestPointerLock(),t.promise?.catch(e)}catch(n){e(n)}}};var Fw=new Float64Array(1),AC=new Int32Array(Fw.buffer);function qf(i,t){if(t===gf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Go||t===dl){let e=i.getIndex();if(e===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===Go)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function nu(i){let t=new Map,e=new Map,n=i.clone();return Sx(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Sx(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)Sx(i.children[n],t.children[n],e)}var iu=class extends Qi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Qf(e)}),this.register(function(e){return new tp(e)}),this.register(function(e){return new ep(e)}),this.register(function(e){return new hp(e)}),this.register(function(e){return new up(e)}),this.register(function(e){return new dp(e)}),this.register(function(e){return new ip(e)}),this.register(function(e){return new sp(e)}),this.register(function(e){return new rp(e)}),this.register(function(e){return new op(e)}),this.register(function(e){return new jf(e)}),this.register(function(e){return new ap(e)}),this.register(function(e){return new np(e)}),this.register(function(e){return new cp(e)}),this.register(function(e){return new lp(e)}),this.register(function(e){return new Jf(e)}),this.register(function(e){return new su(e,re.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new su(e,re.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new fp(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Rs.extractUrlBase(t);o=Rs.resolveURL(c,this.path)}else o=Rs.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Uo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Rx){try{o[re.KHR_BINARY_GLTF]=new pp(t)}catch(u){s&&s(u);return}r=JSON.parse(o[re.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Mp(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case re.KHR_MATERIALS_UNLIT:o[u]=new $f;break;case re.KHR_DRACO_MESH_COMPRESSION:o[u]=new mp(r,this.dracoLoader);break;case re.KHR_TEXTURE_TRANSFORM:o[u]=new gp;break;case re.KHR_MESH_QUANTIZATION:o[u]=new xp;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function Ow(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Ve(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var re={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jf=class{constructor(t){this.parser=t,this.name=re.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new Ft(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Fn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Qs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new As(h),c.distance=u;break;case"spot":c=new Qa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),as(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},$f=class{constructor(){this.name=re.KHR_MATERIALS_UNLIT}getMaterialType(){return Qn}extendParams(t,e,n){let s=[];t.color=new Ft(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Fn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Xe))}return Promise.all(s)}},jf=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Qf=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Zt(r,r)}return Promise.all(s)}},tp=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ep=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},np=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ip=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new Ft(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Fn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Xe)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},sp=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},rp=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new Ft().setRGB(r[0],r[1],r[2],Fn),Promise.all(s)}},op=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IOR}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},ap=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new Ft().setRGB(r[0],r[1],r[2],Fn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Xe)),Promise.all(s)}},lp=class{constructor(t){this.parser=t,this.name=re.EXT_MATERIALS_BUMP}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},cp=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?kn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},hp=class{constructor(t){this.parser=t,this.name=re.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},up=class{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},dp=class{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},su=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},fp=class{constructor(t){this.name=re.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==yi.TRIANGLES&&c.mode!==yi.TRIANGLE_STRIP&&c.mode!==yi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let _=new Ct,m=new P,p=new Pt,y=new P(1,1,1),A=new mi(g.geometry,g.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,T),l.SCALE&&y.fromBufferAttribute(l.SCALE,T),A.setMatrixAt(T,_.compose(m,p,y));let M=null;for(let T in l)if(T==="_COLOR_0"){let S=l[T];A.instanceColor=new pi(S.array,S.itemSize,S.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let x=A.geometry;M=new gn,M.name=x.name;for(let w in x.attributes)M.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)M.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)M.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),A.geometry=M}let S=l[T];M.setAttribute(T,new pi(S.array,S.itemSize,S.normalized))}qe.prototype.copy.call(A,g),this.parser.assignFinalMaterial(A),f.push(A)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Rx="glTF",xl=12,wx={JSON:1313821514,BIN:5130562},pp=class{constructor(t){this.name=re.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,xl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Rx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xl,r=new DataView(t,xl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===wx.JSON){let c=new Uint8Array(t,xl+o,a);this.content=n.decode(c)}else if(l===wx.BIN){let c=xl+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},mp=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=re.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=yp[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=yp[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],f=Jo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},a,c,Fn,d)})})}},gp=class{constructor(){this.name=re.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},xp=class{constructor(){this.name=re.KHR_MESH_QUANTIZATION}},ru=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,_=g-c,m=-2*f+3*d,p=f-d,y=1-m,A=p-d+u;for(let M=0;M!==a;M++){let T=o[_+M+a],S=o[_+M+l]*h,x=o[g+M+a],w=o[g+M]*h;r[M]=y*T+A*S+m*x+p*w}return r}},kw=new Pt,_p=class extends ru{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return kw.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Tx={9728:Le,9729:$e,9984:zo,9985:th,9986:rl,9987:gi},Ax={33071:ci,33648:bo,10497:di},Yf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Bw={CUBICSPLINE:void 0,LINEAR:Nr,STEP:Dr},Kf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Or({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ts})),i.DefaultMaterial}function Wr(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function as(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Vw(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Gw(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hw(i){let t,e=i.extensions&&i.extensions[re.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Zf(e.attributes):t=i.indices+":"+Zf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Zf(i.targets[n]);return t}function Zf(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function vp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ww(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Xw=new Ct,Mp=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Ow,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new js(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new tl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Uo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Wr(r,a,s),as(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[re.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Rs.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Yf[s.type],a=Jo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new yn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Yf[s.type],c=Jo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,A=e.cache.get(y);A||(_=new c(a,p*f,s.count*f/h),A=new Io(_,f/h),e.cache.add(y,A)),m=new Po(A,l,d%f/h,g)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),m=new yn(_,l,g);if(s.sparse!==void 0){let p=Yf.SCALAR,y=Jo[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,T=new y(o[1],A,s.sparse.count*p),S=new c(o[2],M,s.sparse.count*l);a!==null&&(m=new yn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=T.length;x<w;x++){let D=T[x];if(m.setX(D,S[x*l]),l>=2&&m.setY(D,S[x*l+1]),l>=3&&m.setZ(D,S[x*l+2]),l>=4&&m.setW(D,S[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Tx[d.magFilter]||$e,h.minFilter=Tx[d.minFilter]||gi,h.wrapS=Ax[d.wrapS]||di,h.wrapT=Ax[d.wrapT]||di,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Le&&h.minFilter!==$e,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let o=s.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,g){e.parse(d,f,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let _=f;e.isImageBitmapLoader===!0&&(_=function(m){let p=new cn(m);p.needsUpdate=!0,f(p)}),e.load(Rs.resolveURL(d,r.path),_,void 0,g)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),as(d,o),d.userData.mimeType=o.mimeType||Ww(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[re.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[re.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[re.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Do,Hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Js,Hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Or}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[re.KHR_MATERIALS_UNLIT]){let u=s[re.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ft(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Fn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Xe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Xn);let h=r.alphaMode||Kf.OPAQUE;if(h===Kf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Kf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Zt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Qn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qn){let u=r.emissiveFactor;a.emissive=new Ft().setRGB(u[0],u[1],u[2],Fn)}return r.emissiveTexture!==void 0&&o!==Qn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Xe)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),as(u,r),e.associations.set(u,{materials:t}),r.extensions&&Wr(s,u,r),u})}createUniqueName(t){let e=Ae.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[re.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Ex(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=Hw(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[re.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Ex(new gn,c,e),c.mode===yi.TRIANGLE_STRIP?d=d.then(f=>qf(f,dl)):c.mode===yi.TRIANGLE_FAN&&(d=d.then(f=>qf(f,Go))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?zw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=o[f],p,y=c[f];if(m.mode===yi.TRIANGLES||m.mode===yi.TRIANGLE_STRIP||m.mode===yi.TRIANGLE_FAN||m.mode===void 0){let A=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");A&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=A&&M?new ka(_,y):new ze(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===yi.LINES)p=new za(_,y);else if(m.mode===yi.LINE_STRIP)p=new Ms(_,y);else if(m.mode===yi.LINE_LOOP)p=new Va(_,y);else if(m.mode===yi.POINTS)p=new Ga(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Gw(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),as(p,r),m.extensions&&Wr(s,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Wr(s,u[0],r),u[0];let d=new Be;r.extensions&&Wr(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new ln(Vh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Es(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),as(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Ct;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Ba(a,l)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let A=0,M=d.length;A<M;A++){let T=d[A],S=f[A],x=g[A],w=_[A],D=m[A];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let C=n._createAnimationTracks(T,S,x,w,D);if(C)for(let F=0;F<C.length;F++)p.push(C[F])}let y=new ji(r,void 0,p);return as(y,s),y})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Xw)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Lo:c.length>1?h=new Be:c.length===1?h=c[0]:h=new qe,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),as(h,r),r.extensions&&Wr(n,h,r),r.matrix!==void 0){let u=new Ct;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Be;n.name&&(r.name=s.createUniqueName(n.name)),as(r,n),n.extensions&&Wr(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(nu(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Hn||d instanceof cn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}rr[r.path]===rr.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let h;switch(rr[r.path]){case rr.weights:h=Ss;break;case rr.rotation:h=ws;break;case rr.translation:case rr.scale:h=$s;break;default:n.itemSize===1?h=Ss:h=$s;break}let u=s.interpolation!==void 0?Bw[s.interpolation]:Nr,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let _=new h(l[f]+"."+rr[r.path],e.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=vp(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof ws?_p:ru;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qw(i,t,e){let n=t.attributes,s=new On;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=vp(Jo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=vp(Jo[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Gn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ex(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=yp[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return se.workingColorSpace!==Fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${se.workingColorSpace}" not supported.`),as(i,t),qw(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Vw(i,t.targets,e):i})}var _l=[[0,0],[-1.16,0],[1.16,0],[-5.22,0],[5.22,0],[-5.22,-1.16],[5.22,1.16],[-5.22,1.16],[5.22,-1.16]],ou=class{constructor(t){this.group=new Be;let e=t.animations.find(r=>r.name==="Air"),n=r=>e.tracks.find(o=>o.name===r).createInterpolant();this.duration=e.duration,this.paths=Array.from({length:3},(r,o)=>({position:n("Mote"+o+".position"),scale:n("Mote"+o+".scale")}));let s=t.scene.getObjectByName("FineDust0");this.night=new mi(s.geometry,new Qn({color:16770748,transparent:!0,opacity:.43,depthWrite:!1}),this.paths.length*_l.length),this.night.instanceMatrix.setUsage(Mf),this.night.frustumCulled=!1,this.group.add(this.night),this.dust=Array.from({length:4},(r,o)=>{let a=t.scene.getObjectByName("Specks"+o),l=new Qn({color:a.material.color,transparent:!0,opacity:.59,depthWrite:!1}),c=new ze(a.geometry,l);return this.group.add(c),{mesh:c,drift:n("Drift"+o+".position")}}),this.matrix=new Ct,this.position=new P,this.scale=new P}update(t,e,n){for(let{mesh:l,drift:c}of this.dust)l.visible=e,e&&l.position.fromArray(c.evaluate(t%this.duration));if(this.night.visible=!e,e)return;let{position:s,scale:r,matrix:o}=this,a=0;for(let l=0;l<_l.length;l++){let[c,h]=_l[l],u=(t*.73+l*1.271)%this.duration;for(let d=0;d<this.paths.length;d+=n?2:1){let f=this.paths[d];r.fromArray(f.scale.evaluate(u)),!(r.x<.18)&&(s.fromArray(f.position.evaluate(u)),s.x+=c,s.y+=2.095,s.z+=h,o.makeScale(r.x,r.y,r.z).setPosition(s),this.night.setMatrixAt(a++,o))}}this.night.count=a,this.night.instanceMatrix.needsUpdate=!0}};var $t=le(mn(),1);var bt=le(mn(),1),qr=le(da(),1),or=le(fs(),1),ei=le(ir(),1),uu=le(io(),1),Dx=new P(0,-1,0),vi=new P(0,1,0),vl=new P(0,0,1),Kr=new P(1,0,0),yl=new Pt().setFromAxisAngle(Kr,-Math.PI/2),Ml=new P(0,-.077,.002),Yw=new Pt(-.5,-.5,.5,.5),Kw=new P(.027,-.081,.037),Cx=new P(-.034,-.132,.024),Ix=new P(-.071,-.092,.009),Zw=new Pt().setFromAxisAngle(vi,-.51),Nx=i=>(0,bt.clamp)(.15+(i-.1)*1.28,.15,1),cu=i=>new Pt().setFromAxisAngle(vi,Math.PI/2-i),Xr=(i,t,e)=>i+(t-i)*e,Cn=i=>i*i*(3-2*i),ls=.9,$o=1.68,Ep=i=>.298*Cn((0,bt.clamp)((i-.49)/.84,0,1)),bp=["Walk","WalkLeft","StepLeft","BackLeft","WalkBack","BackRight","StepRight","WalkRight"],au=/^(Head|Eyes|Spine|Neck|LeftArm|LeftFore|LeftHand|SmokeControl|SipControl|GlassControl|Vapour\d+)\./,Px=["SitSofa","SitStool"],Lx={chalk:"Chalk",wash:"Splash",darts:"Throw",wc:"Pause",urinal:"Pause"},lu=/^(Head|Eyes|Spine|Neck|RightArm|RightFore|RightHand|LeftArm|LeftFore|LeftHand|ChalkControl|DartControl|SpareControl|DartIndex|DartThumb|DartFingers)\./,Sp=/^Left(Arm|Fore|Hand)\./,wp=/^(DartControl|SpareControl)\./;function du(i,t){let e=i.getObjectByName(t);for(let n of[...e.children]){if(!n.userData.joint||n.userData.flex)continue;let r=(n.isMesh?[n]:n.children).map(a=>new ze(a.geometry,a.material)),o=r.length===1?r[0]:new Be().add(...r);o.name=n.name,o.userData={...n.userData},n.removeFromParent(),e.add(o),e.getObjectByName(o.userData.joint).attach(o)}}function Jw(i,t=.024,e=(0,bt.lineOfCue)(i,i.angle,i.side,i.lift)){let{x:n,y:s,z:r,c:o,s:a,flat:l,tilt:c,angle:h}=e;t=t>0?t*e.draw/bt.drawBack:t*e.follow/.066;let u=new P(n,ls+r,s),d=new P(-o*l,c,-a*l),f=cu(i.angle),{correction:g,back:_}=e.stance,m=Nx(h),p=new P(e.stance.x,0,e.stance.y),y=(0,bt.clamp)(g*(1.35+m),-.72,.84),A=cu(i.angle+y),M=u.clone().addScaledVector(d,t),T=f.clone().multiply(new Pt().setFromAxisAngle(Kr,h)),S=f.multiply(Zw).multiply(new Pt().setFromAxisAngle(Kr,Math.max(.34,h))).multiply(Yw),x=(D,C,F)=>u.clone().addScaledVector(d,D).sub(C.clone().applyQuaternion(F)),w={stance:p,rotation:A,axis:d,tip:M,handRotation:T,bridgeRotation:S,pull:t,raised:m,follow:e.follow,draw:e.draw,grip:x((0,bt.clamp)(_-e.offset-.079+Math.min(0,g)*.365,.56,1.423)+t,Ml,T),bridge:x(e.bridge,Kw,S)};if(i.table>0){let D=new Pt().setFromAxisAngle(vi,Math.PI/2);for(let C of[p,M,w.grip,w.bridge])C.applyQuaternion(D),C.x+=or.tables[i.table];d.applyQuaternion(D);for(let C of[A,T,S])C.premultiply(D)}return w}function $w(i){let t=i.find(o=>o.name==="RailAim"),e=i.find(o=>o.name==="TakeAim"),n=(o,a)=>o.tracks.find(l=>l.name===a).createInterpolant(),s=o=>{let a=n(t,o+".quaternion"),l=new Pt().fromArray(a.evaluate(0)),c=new Pt().fromArray(a.evaluate(t.duration));return h=>l.clone().slerp(c,h)},r=o=>{let a=n(e,o+".position"),l=n(e,o+".quaternion");return{pos:a,rot:l}};return{spine:s("Spine"),neck:s("Neck"),hips:new P().fromArray(n(t,"Hips.position").evaluate(0)),grip:r("TakeGrip"),bridge:r("TakeBridge"),blend:n(e,"TakeGrip.scale"),duration:e.duration}}function jw(i,t,e){let{tip:n,axis:s,grip:r,bridge:o,pull:a,follow:l,draw:c}=t,h=t.rotation.clone().multiply(e.spine(t.raised)),u=e.hips.clone().add(i.Spine.position).applyQuaternion(t.rotation).add(t.stance),d=F=>F.position.clone().applyQuaternion(h),f=d(i.LeftArm),g=d(i.RightArm),_=i.Head.position.clone().applyQuaternion(e.neck(t.raised)).add(i.Neck.position).applyQuaternion(h).addScaledVector(vi,.1),m=r.clone().addScaledVector(s,-a),p=new P,y=new Pt,A=.596,M,T=(F,V,U,B,H,$)=>{p.copy(F).applyQuaternion(y).add(u).sub(V);let O=p.dot(s),Q=p.lengthSq()-O*O,X=Math.sqrt(Math.max(0,A**2-Q)),tt=O-X-U,pt=O+X-B,vt=(0,bt.clamp)(tt<=pt?(0,bt.clamp)(0,tt,pt):(tt+pt)/2,H,$),jt=Q+Math.max((O-vt-U)**2,(O-vt-B)**2),q=Math.sqrt(Q+(O-(0,bt.clamp)(O,vt+U,vt+B))**2);return M+=vt**2+1500*Math.max(0,Math.sqrt(jt)-A,.142-q)**2,vt},S=1/0,x=0,w=0,D=0;function C(F){y.setFromAxisAngle(vi,F);let V=p.copy(_).applyQuaternion(y).add(u).sub(n).cross(s).length();M=3400*Math.max(0,.19-V)**2+.008*F*F;let U=T(f,o,0,0,0,.315),B=T(g,m,-l,c,-.25,.12);M<S&&(S=M,x=F,w=U,D=B)}if(C(0),S>=1e-8){for(let V=1;V<=16;V++)C(V*.06),C(-V*.06);let F=x;for(let V=-5;V<=5;V++)C(F+.01*V)}return{turn:x,leftShift:w,rightShift:D}}function Qw(i,t,e,n,s){let r=e*t.duration,[o,a,l]=t.blend.evaluate(r),c=s.clone().multiply(i.rotation.clone().invert()),h=(u,d,f)=>{let g=new P().fromArray(u.pos.evaluate(r)).applyQuaternion(s).add(n),_=new Pt().fromArray(u.rot.evaluate(r)).premultiply(s);d.sub(i.stance).applyQuaternion(c).add(n).lerp(g,1-o),f.premultiply(c).slerp(_,1-a)};return h(t.grip,i.grip,i.handRotation),h(t.bridge,i.bridge,i.bridgeRotation),l}function Tp(i,t,e){let n=i.parent.getWorldQuaternion(new Pt).invert().multiply(t);i.quaternion.slerp(n,e),i.updateWorldMatrix(!1,!1)}function Ap(i,t,e){let n=Dx.clone().applyQuaternion(i);return new Pt().setFromUnitVectors(n,e.clone().sub(t).normalize()).multiply(i)}function Ux(i,t,e,n,s,r=0){let o=i.getWorldPosition(new P),a=n.clone().sub(o),l=t.position.length(),c=e.position.length(),h=(0,bt.clamp)(a.length(),Math.abs(l-c)+1e-4,l+c-1e-4);a.normalize();let u=(l*l-c*c+h*h)/(2*h),d=s.clone().sub(o);d.addScaledVector(a,-a.dot(d)).normalize();let f=Math.sqrt(Math.max(0,l*l-u*u)),g=o.clone().addScaledVector(a,u);if(f>1e-4&&g.y+d.y*f<r){let m=vi.clone().addScaledVector(a,-a.y),p=(0,bt.clamp)((r-g.y)/Math.max(1e-5,f*m.length()),-1,1);m.normalize(),d.addScaledVector(m,-d.dot(m)).normalize().multiplyScalar(Math.sqrt(1-p*p)).addScaledVector(m,p)}g.addScaledVector(d,f);let _=o.clone().addScaledVector(a,h);return{shoulder:o,elbow:g,end:_}}function Yr(i,t,e,n,s,r,o=1,a=null,l=0){let{shoulder:c,elbow:h,end:u}=Ux(i,t,e,n,s,l);Tp(i,Ap(i.getWorldQuaternion(new Pt),c,h),o);let d=Ap(r,h,u);if(a){let f=a.clone().applyQuaternion(d.clone().invert());d.multiply(new Pt().setFromAxisAngle(vi,Math.atan2(-f.z,f.x)))}Tp(t,d,o),Tp(e,r,o)}var tT=new P(.054,-.122,.027),eT=new P(-.026,-.088,.017),nT=new Pt().setFromAxisAngle(vl,-1.26);function iT(i,t,e,n,s,r,o){let{time:a,remaining:l}=t.act,c=a*1e3>=uu.releaseTime,h=Cn((0,bt.clamp)((a-.53)/.084,0,1)),u=(_,m,p,y,A)=>{let M=m.position.clone();M.z*=(0,uu.dartReach)(t.pitch)/.7,M.applyQuaternion(r).add(s);let T=r.clone().multiply(m.quaternion),S=.078*m.scale.x,x=T.clone().multiply(p),w=M.addScaledVector(vl.clone().applyQuaternion(T),-S).sub(y.clone().applyQuaternion(x)),D=i[_+"Hand"],C=Kr.clone().applyQuaternion(x);return Yr(i[_+"Arm"],i[_+"Fore"],D,w,A.applyQuaternion(n).add(e),x,1,C),F=>{let V=D.localToWorld(y.clone().addScaledVector(Kr,.011*F)),U=T.clone();if(F){let H=vi.clone().applyQuaternion(x);U.premultiply(new Pt().setFromAxisAngle(H,-.104*F))}return{position:V.addScaledVector(vl.clone().applyQuaternion(U),S),direction:U}}},d=u("Right",i.DartControl,yl,tT,new P(-.48,1.16,.19))(0);if(c||o.push(d),l<2)return;if(l===2&&h===1){o.push(d);return}let f=u("Left",i.SpareControl,nT,eT,new P(.48,1.07,.041)),g=f(l===3?1-.65*Cn((0,bt.clamp)((a-.435)/.093,0,1)):0);h>0&&(g.position.lerp(d.position,h),g.direction.slerp(d.direction,h)),o.push(g),l===3&&o.push(f(Cn((0,bt.clamp)((a-.61)/.18,0,1))-1))}function sT(i,t,e,n){let s={x:t.x,y:t.z,a:0},r=(0,or.nearTable)(s);if(r<0)return;let o=(0,or.onCloth)(r,s),a=(0,or.atTable)(r,{x:(0,bt.clamp)(o.x,-bt.A-bt.railWidth,bt.A+bt.railWidth),y:(0,bt.clamp)(o.y,-bt.B-bt.railWidth,bt.B+bt.railWidth)}),l=new P(a.x,0,a.y),c=t.clone().sub(l);if(c.lengthSq()<1e-8||c.lengthSq()>1.4**2)return;c.normalize();let h=S=>c.dot(S)-c.dot(l),u=(S,x,w)=>new P(S,x,w).applyQuaternion(e).add(t),d=ls+bt.railHeight,f=i.LeftHand.getWorldPosition(new P);if(f.y<d+.19){let S=i.LeftHand.getWorldQuaternion(new Pt),x=f.clone().addScaledVector(Dx.clone().applyQuaternion(S),.155),w=Cn((0,bt.clamp)((.19-Math.min(h(f),h(x)))/.112,0,1));if(w>0){f.y=Xr(f.y,d+.19,w);let D=i.LeftFore.getWorldPosition(new P).lerp(u(.57,1.03,-.12).addScaledVector(c,.25),w);Yr(i.LeftArm,i.LeftFore,i.LeftHand,f,D,S,1,null,d+.124*w)}}let g=i.RightHand.getWorldQuaternion(new Pt),_=vl.clone().applyQuaternion(g).negate(),m=i.RightHand.localToWorld(Ml.clone()),p=bt.stick-n;if(_.y>=0||m.y+p*_.y>d+.018)return;let y=Math.max(0,.082-h(m)),A=_.dot(c),M=A<0?Math.max(0,-A-(h(m)+y-.027)/Math.max(.01,p)):0;if(!y&&!M)return;if(m.addScaledVector(c,y),M){let S=A+M,x=_.clone().addScaledVector(c,-A).setLength(Math.sqrt(1-S*S)).addScaledVector(c,S);g.premultiply(new Pt().setFromUnitVectors(_,x))}m.sub(Ml.clone().applyQuaternion(g));let T=i.RightFore.getWorldPosition(new P).lerp(u(-.46,1.17,-.37).addScaledVector(c,.16),Cn((0,bt.clamp)((M+y)*8,0,1)));Yr(i.RightArm,i.RightFore,i.RightHand,m,T,g,1,null,d+.122)}function rT(i,t,e){let n="Vapour"+e,s=t.tracks.find(o=>o.name===n+".position"),r=new En({transparent:!0,depthWrite:!1,uniforms:{life:{value:0},phase:{value:e*1.72}},vertexShader:`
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
      }`});return i.material=r,{mesh:i,name:n,t:(62+e*4)/30,track:s.createInterpolant(),anchor:null}}function Ui(i,t){return new Ft(i).multiplyScalar(t)}var hu=class{constructor(t,e,n,s){this.group=new Be,this.body=nu(t.scene),this.cue=e.clone(),this.shadow=n,this.group.add(this.body,this.cue,this.shadow),this.footShadows=["LeftFoot","RightFoot"].map(a=>{let l=n.clone();return l.material=n.material.clone(),l.scale.set(.144,1,.225),this.group.add(l),{disc:l,joint:a}}),this.mixer=new el(this.body),this.reference=$w(t.animations),this.actions={};let r=(a,l,c)=>{let h=this.mixer.clipAction(new ji(l,a.duration,c)).play();h.paused=!0,this.actions[l]=h};for(let a of t.animations)if(a.name==="Idle"||bp.includes(a.name)||Px.includes(a.name))r(a,a.name,a.tracks.filter(l=>!au.test(l.name)&&!lu.test(l.name))),r(a,a.name+"Grip",a.tracks.filter(l=>!au.test(l.name)&&lu.test(l.name))),r(a,a.name+"Upper",a.tracks.filter(l=>au.test(l.name))),a.name==="Idle"&&r(a,"FreeArm",a.tracks.filter(l=>Sp.test(l.name)));else if(a.name==="Throw")r(a,"Throw",a.tracks.filter(l=>lu.test(l.name)&&!Sp.test(l.name)&&!wp.test(l.name))),r(a,"Stock",a.tracks.filter(l=>Sp.test(l.name))),r(a,"DartTips",a.tracks.filter(l=>wp.test(l.name)));else if(a.name==="TakeDarts")r(a,"TakeDarts",a.tracks.filter(l=>wp.test(l.name)));else if(Object.values(Lx).includes(a.name))r(a,a.name,a.tracks.filter(l=>lu.test(l.name)));else if(a.name==="Smoke"||a.name==="Drink"||a.name==="Swirl")r(a,a.name,a.tracks.filter(l=>au.test(l.name)));else if(a.name==="RailAim"){let l=a.tracks.filter(h=>/^(Spine|Neck|Head)\.quaternion$/.test(h.name)).map(h=>h.clone()),c=Ka.makeClipAdditive(new ji(a.name,a.duration,l));this.actions.RailAim=this.mixer.clipAction(c).play(),this.actions.RailAim.paused=!0}else r(a,a.name,a.tracks);this.parts=[],this.heldDarts=[],this.gaitWeights=bp.map(()=>0),this.bones={},this.materials={},this.body.traverse(a=>{if(a.isBone&&(this.bones[a.name]=a),a.userData.joint&&this.parts.push(a),a.isMesh){let l=a.material.name;a.material=this.materials[l]??=s(a.material.clone()),a.material.userData.fibers||(a.material.vertexColors=!1),a.castShadow=!a.material.transparent,a.receiveShadow=!0,a.frustumCulled=!1}}),this.cue.traverse(a=>{if(!a.isMesh)return;let l=a.material.name;a.material=this.materials[l]??=s(a.material.clone()),a.castShadow=!0,a.receiveShadow=!0});let o=t.animations.find(a=>a.name==="Smoke");this.puffs=Array.from({length:7},(a,l)=>rT(this.body.getObjectByName("Puff"+l),o,l)),this.poseJoints=["Head","Spine","LeftArm","LeftFore","LeftHand","RightArm","RightFore","RightHand"].map(a=>({joint:this.bones[a],rest:this.bones[a].quaternion.clone()})),this.previousPosition=new P,this.aimWeight=0,this.stride=0,this.lastAim=null}dress(t,e){let n=JSON.stringify(t)+":"+e;if(this.lastStyle===n)return;this.lastStyle=n;let s=qr.options.tone[t.tone],r=qr.options.dye[t.dye],o=qr.options.color[t.color],a=qr.options.wash[t.wash],l={Skin:s,WarmSkin:Ui(s,.53),Mouth:Ui(s,.23),Hair:r,HairLight:Ui(r,1.48),HairFade:Ui(r,1.36),Strands:Ui(r,1.39),Coils:Ui(r,1.45),Brow:Ui(r,t.dye===3||t.dye===4?.175:.64),Jacket:o,Trim:Ui(o,.32),Trousers:a,Pockets:Ui(a,1.4),Knit:Ui(o,.41),KnitBand:Ui(o,.75)},c=(0,qr.finishFor)(e,t);["Shaft","Butt","Binding","Ferrule","Point"].forEach((h,u)=>{l["Cue"+h]=c[u]});for(let[h,u]of Object.entries(l))this.materials[h]?.color.set(u);this.materials.HairFade?.scalp?.set(s)}update(t,e,n,{first:s=!1,menu:r=!1,snap:o=!1,rebind:a=!1}={}){if(this.glass=null,this.heldDarts.length=0,this.group.visible=!!t,!t)return;if(a){this.fit=this.lastAim=this.lastLine=null,this.actions.RailAim.enabled=!1,this.stride=0;for(let rt of this.puffs)rt.anchor=null}this.dress(t.look,t.skin);let l=t.aim,c=l&&this.lastAim&&["x","y","angle","side","lift","table"].every(rt=>l[rt]===this.lastAim[rt]),h=l&&(c?this.lastLine:(0,bt.lineOfCue)(l,l.angle,l.side,l.lift)),u=!l||(0,bt.reachToRail)(h)<=bt.stick-bt.grip,d=s||u?l:null,f=d?.stroke,g=f!=null&&f>=0,_=n/.46;this.aimWeight=o?+!!d:(0,bt.clamp)(this.aimWeight+(d?_:-_),0,1),g&&(this.aimWeight=Math.max(this.aimWeight,Math.min(1,f/(bt.contactTime-2/30)))),d&&(c||(this.fit=null),this.lastAim={...d},this.lastLine=h);let m=Cn(this.aimWeight),p=this.lastAim,y=!d&&t.act&&Lx[t.act.kind],A=y==="Chalk",M=y==="Throw"&&!!this.bones.DartControl;this.dartOwner=M?t.id:null;let T=y?t.act.time:0,S=M?1:y?Cn((0,bt.clamp)((A?Math.min(T,2.6-T):T)*3.9,0,1)):0,x=!y&&!d&&t.drink>=0&&t.drink<ei.drinkTime&&!!ei.barSpots[t.bar],w=!y&&!x&&!d&&t.smoke>=0&&t.smoke<4.6,D=t.walking&&!r&&!t.sit,C=a?1:1-Math.exp(-n*17),F=(Math.atan2(t.left||0,t.forward??1)*4/Math.PI+8)%8,V=.327-.156*Math.abs(t.left||0);D&&(this.stride+=n*(t.speed||(0,ei.walkSpeed)(t.forward??1,t.slow))*.8/(4*V));let U=Math.min(1,this.aimWeight*5),B=w?(0,bt.clamp)(Math.min(t.smoke,4.6-t.smoke)*8,0,1):0,H=x?(0,bt.clamp)(Math.min(t.drink,ei.drinkTime-t.drink)*6,0,1):0,$=t.sit?Cn((0,bt.clamp)(t.sitTime/.23,0,1)):0,O=(rt,zt,oe)=>{let L=this.actions[rt];L.enabled=oe>1e-4,L.enabled&&(L.time=Math.min(L.getClip().duration,Math.max(0,zt)),L.setEffectiveWeight(oe))},Q=(rt,zt,oe)=>{O(rt,zt,oe*(1-U)),O(rt+"Grip",zt,oe*(1-U)*(1-S)),O(rt+"Upper",zt,oe*(1-U)*(1-B-H)*(1-S))},X=1;for(let rt=0;rt<8;rt++){let zt=Math.abs(rt-F),oe=D?Math.max(0,1-Math.min(zt,8-zt)):0,L=this.gaitWeights[rt]=Xr(this.gaitWeights[rt],oe,C);X-=L,Q(bp[rt],this.stride%.8,L*(1-$))}Q("Idle",e%4.8,Math.max(0,X)*(1-$));for(let rt of Px)Q(rt,t.sitTime,t.sit===rt?$:0);O("Smoke",w?t.smoke:0,B);let tt=!M||t.act.remaining===1?0:t.act.remaining===3?1:1-Cn((0,bt.clamp)((T-.59)/.276,0,1));O("Stock",T,tt),O("FreeArm",e%4.8,M?1-tt:0);let pt=M&&t.act.pickup!=null,vt=M&&t.act.remaining===1?Cn((0,bt.clamp)((T-.37)/.415,0,1)):0,jt=this.actions.TakeDarts?pt?1:vt:0;this.actions.TakeDarts&&O("TakeDarts",pt?t.act.pickup*this.actions.TakeDarts.getClip().duration:0,jt),O("DartTips",T,M?1-jt:0);for(let rt of["Chalk","Splash","Throw","Pause"]){let zt=this.actions[rt].getClip().duration,oe=rt==="Throw"?Math.min(zt,T):T%zt;O(rt,oe,y===rt?S:0)}let q=x&&t.swirl,gt=q?(Math.atan2(q.y,q.x)/bt.TAU+1)%1:0,St=q?Math.min(1,Math.hypot(q.x,q.y))*Cn((0,bt.clamp)(1-Math.min(Math.abs(t.drink-ei.holdTime),Math.abs(t.drink-ei.sipEnd))*4,0,1)):0;O("Drink",x?t.drink:0,H*(1-St)),O("Swirl",gt*this.actions.Swirl.getClip().duration,H*St);let kt=g?Cn((0,bt.clamp)((this.aimWeight-.48)/.52,0,1)):0;O("TakeAim",this.aimWeight*this.reference.duration,U*(1-kt)),O("Stroke",f??0,U*kt),p&&O("RailAim",.5,U*Nx(this.lastLine.angle));let et=this.bones;for(let{joint:rt,rest:zt}of this.poseJoints)rt.quaternion.copy(zt);this.mixer.update(0);for(let{joint:rt,rest:zt}of this.poseJoints)zt.copy(rt.quaternion);let Kt=t.bodyAngle??t.a;(!y||M)&&!w&&!x&&!r&&(t.sit&&et.Head.rotateY((0,bt.clamp)(Math.atan2(Math.sin(Kt-t.a),Math.cos(Kt-t.a)),-1.2,1.2)),et.Head.rotateX((1-m)*(0,bt.clamp)(t.pitch-.14,-.43,.67)));let Xt=p&&m>0?Jw(p,et.DrawControl.position.z,this.lastLine):null,wt=this.body.position.set(t.x,0,t.y),Jt=this.body.quaternion.copy(cu(Kt));Xt&&(wt.lerp(Xt.stance,m),Jt.slerp(Xt.rotation,m)),this.body.updateMatrixWorld(!0),this.shadow.position.set(wt.x,.0136,wt.z),this.shadow.scale.set(.465,1,.39),this.shadow.rotation.set(0,oT(Jt),0);let Me=A?Xr(.61,et.ChalkControl.position.z,S):.61;if(Xt){let{turn:rt,leftShift:zt,rightShift:oe}=this.fit??=jw(et,Xt,this.reference);et.Spine.quaternion.premultiply(new Pt().setFromAxisAngle(vi,rt*m)),et.Spine.updateWorldMatrix(!1,!0),Xt.bridge.addScaledVector(Xt.axis,zt),Xt.grip.addScaledVector(Xt.axis,oe);let L=Ml.clone().applyQuaternion(Xt.handRotation).add(Xt.grip).sub(Xt.tip).dot(Xt.axis),Ce=m===1?1:Qw(Xt,this.reference,this.aimWeight,wt,Jt);Me=Xr(.61,L,Ce);let ge=Cn((0,bt.clamp)(this.aimWeight*7,0,1)),xe=(Ot,R,v)=>new P(Ot,R,v).applyQuaternion(Jt).add(wt),ot=xe(-.29,Xr(1,1.58,m),-.34),Ie=xe(.85,Xr(.97,1.42,m),Xr(-.22,.49,m)),Dt=Kr.clone().applyQuaternion(Jt).lerp(vi.clone().addScaledVector(Xt.axis,.58),m);if(m<1){let Ot=et.RightArm.getWorldPosition(new P),R=Math.min(.134,1-this.aimWeight),v=Xt.grip.distanceTo(Ot);if(v<R){let k=new P(-1,.74,-.23).normalize().applyQuaternion(Jt);Xt.grip.addScaledVector(k,R*Cn(1-v/R))}}Yr(et.RightArm,et.RightFore,et.RightHand,Xt.grip,ot,Xt.handRotation,ge,null,1.065),Yr(et.LeftArm,et.LeftFore,et.LeftHand,Xt.bridge,Ie,Xt.bridgeRotation,ge,Dt,1.065)}let te=s&&w&&!Xt,ke,be;if(te||s&&x||M){let rt=M?cu(t.a):Jt.clone();ke=new P(0,$o+(t.eyeOffset||0),Ep(t.pitch)).applyQuaternion(rt).add(wt),be=rt.multiply(new Pt().setFromAxisAngle(Kr,M?t.pitch:Math.min(t.pitch,1.26)))}if(M&&iT(et,t,wt,Jt,ke,be,this.heldDarts),te&&B===1){let rt=et.SmokeControl,zt=(0,bt.clamp)((rt.scale.x-.001)/.999,0,1);if(zt>1e-4){let oe=be.clone().multiply(rt.quaternion),L=rt.position.clone().applyQuaternion(be).add(ke),Ce=L.clone().sub(Cx.clone().applyQuaternion(oe)),ge=new P(.57,1.09+(t.eyeOffset||0),.22).applyQuaternion(Jt).add(wt),{elbow:xe,end:ot}=Ux(et.LeftArm,et.LeftFore,et.LeftHand,Ce,ge),Ie=Ap(oe,xe,ot).rotateTowards(oe,Math.PI/4);Ce.copy(L).sub(Cx.clone().applyQuaternion(Ie)),Yr(et.LeftArm,et.LeftFore,et.LeftHand,Ce,ge,Ie,zt)}}let Pn=x&&t.drink>=23/30&&t.drink<=111/30;if(x&&!Pn&&(t.drink<23/30||Math.hypot(t.x-ei.barSpots[t.bar].x,t.y-ei.barSpots[t.bar].y)<.12)&&(this.glass={index:t.bar,kind:t.kind||0,fill:1-.27*(t.swirl?.sips||0)}),x&&H===1){let rt=et.GlassControl,zt=et.SipControl,oe=(0,bt.clamp)((rt.scale.x-.001)/.999,0,1),L=Cn((0,bt.clamp)((rt.position.y-1.277)/.16,0,1)),Ce=rt.position.clone().applyQuaternion(Jt).add(wt);Ce.y+=L*(t.eyeOffset||0);let ge=Jt.clone().multiply(rt.quaternion);if(s){let Dt=(0,bt.clamp)((zt.scale.x-.001)/.999,0,1);Ce.lerp(zt.position.clone().applyQuaternion(be).add(ke),Dt)}let xe=ge.clone().multiply(yl),ot=Ce.sub(Ix.clone().applyQuaternion(xe));if(s){let Dt=et.LeftArm.getWorldPosition(new P),Ot=ot.distanceTo(Dt),R=et.LeftFore.position.length()+et.LeftHand.position.length()-.08;if(Ot>R){let v=R+.04*(1-Math.exp((R-Ot)/.04));ot.lerp(Dt,1-v/Ot)}}let Ie=new P(.596,1.202+(t.eyeOffset||0),-.1).applyQuaternion(Jt).add(wt);if(oe>0&&Yr(et.LeftArm,et.LeftFore,et.LeftHand,ot,Ie,xe,oe),Pn){let Dt=et.LeftHand.localToWorld(Ix.clone()),Ot=et.LeftHand.getWorldQuaternion(new Pt).multiply(yl.clone().invert()),R=q?.phase==="lower"?0:(0,bt.clamp)((1-rt.scale.y)/.31,0,1),v=1-.27*((q?.sips||0)+R);this.glass={index:t.bar,kind:t.kind||0,fill:v,swirl:q,matrix:new Ct().makeRotationFromQuaternion(Ot).setPosition(Dt)}}}!r&&!y&&m<.72&&sT(et,wt,Jt,Me),this.cue.visible=!y||A;let Ee=et.RightHand.localToWorld(Ml.clone());et.RightHand.getWorldQuaternion(this.cue.quaternion).multiply(yl);let Ln=vi.clone().applyQuaternion(this.cue.quaternion);Ln.y<-.01&&(Me=(0,bt.clamp)(bt.stick-(Ee.y-.026)/-Ln.y,Me,bt.stick)),this.cue.position.copy(Ee).addScaledVector(Ln,-Me),!u&&Xt&&m===1&&(this.cue.position.copy(Xt.tip),this.cue.quaternion.copy(Xt.handRotation).multiply(yl));for(let{disc:rt,joint:zt}of this.footShadows){if(rt.visible=!s||!Xt,!rt.visible)continue;let oe=et[zt],L=vl.clone().applyQuaternion(oe.getWorldQuaternion(new Pt));oe.getWorldPosition(rt.position),rt.material.uniforms.amount.value=.74*(0,bt.clamp)((.236-rt.position.y)/.13,0,1),rt.position.addScaledVector(L,.059),rt.position.y=.0139,rt.rotation.y=Math.atan2(L.x,L.z)}let on=tt>.5?5:m>.36?1:w?2:x&&t.drink>=19/30&&t.drink<=115/30?3:A&&S>.16?4:0;for(let rt of this.parts){let{slot:zt,variant:oe,joint:L}=rt.userData,Ce=zt==="darts"?M:rt.name==="Grip"?!M:zt==="hand"?oe===on:zt==="vapour"?w&&t.smoke>2:!zt||t.look[zt]===oe;s&&!L.startsWith("Vapour")&&(Ce=Ce&&(Xt?/^Left(Arm|Fore|Hand)$/.test(L):!/^(Head|Eyes|Neck)$/.test(L))),rt.visible=Ce&&(!s||u)}for(let rt of this.puffs){let zt=(t.smoke-rt.t)/1.7;if(rt.mesh.visible=w&&zt>0&&zt<1,!rt.mesh.visible){rt.anchor=null;continue}(!rt.anchor||zt<rt.life)&&(rt.rotation=te?be:Jt.clone(),rt.anchor=te?ke.clone().sub(vi.clone().multiplyScalar($o).applyQuaternion(be)):wt.clone().setY(et.Hips.position.y-.933),rt.velocity=wt.clone().sub(this.previousPosition).divideScalar(Math.max(.001,n)),(o||!D||rt.velocity.length()>3)&&rt.velocity.set(0,0,0)),rt.life=zt,rt.mesh.material.uniforms.life.value=zt,et[rt.name].position.fromArray(rt.track.evaluate(t.smoke)).applyQuaternion(rt.rotation).add(rt.anchor).addScaledVector(rt.velocity,.49*(1-Math.exp(-zt*1.7/.49))).sub(wt).applyQuaternion(Jt.clone().invert())}this.previousPosition.copy(wt)}};function oT(i){return 2*Math.atan2(i.y,i.w)}var rn=le(mn(),1);var Ls=le(mn(),1),aT=Ls.R*2+8e-4,bl=1/120,lT=(2*Ls.R)**2;function cT(i,t,e,n){let s=i.distanceToSquared(e.position);if(s<lT)return!0;if(t.path===e.path||s>.34**2||e.position.x<-1.989)return!1;let r=Math.min(e.t+.22,e.path.stops[0]);for(let o=e.t+bl;o<=r;o+=bl)if(n.fromArray(e.path.pos.evaluate(o)),i.distanceToSquared(n)<(2*Ls.R+5e-4)**2)return!0;return!1}function hT(i,t){let e=a=>i.tracks.find(l=>l.name==="Route"+t+"."+a),n=e("position"),s=n.createInterpolant(),r=e("quaternion").createInterpolant();return{stops:Array.from({length:16},(a,l)=>{let c=-.56+l*aT;for(let h=1;h<n.times.length;h++){let u=n.values[3*h+2];if(n.values[3*h]<-1.989&&u<=c+1e-6){let d=n.values[3*h-1],f=(0,Ls.clamp)((d-c)/(d-u),0,1);return n.times[h-1]+f*(n.times[h]-n.times[h-1])}}throw Error("Missing tray stop "+t+"/"+l)}),pos:s,rot:r}}var fu=class{constructor(t){let e=t.animations.find(n=>n.name==="Travel");this.routes=Array.from({length:6},(n,s)=>hT(e,s)),this.reset()}reset(){this.items=new Map,this.arrived=0,this.acc=0}drop(t){if(this.items.has(t.id))return;let e=this.routes[t.pocket],n=new Pt().fromArray(t.orientation),s=[...this.items.values()].some(r=>r.path===e&&r.t<.15);this.items.set(t.id,{id:t.id,path:e,t:0,order:t.order,slot:null,waiting:s,start:new P(t.x,.9+Ls.R,t.y),position:new P(t.x,.9+Ls.R,t.y),base:n.clone(),quaternion:n.clone()})}snapshot(){let t=new Map;for(let[e,n]of this.items)t.set(e,{...n,position:n.position.clone(),quaternion:n.quaternion.clone()});return{items:t,acc:this.acc,arrived:this.arrived}}resume(t){Object.assign(this,t)}restore(t,e){this.reset();let n=t.filter(o=>o.dead).sort((o,a)=>o.order-a.order);if(!n.length)return;let r=n[0].potted;for(let o of n)Number.isFinite(r)&&this.advance(Math.min(12,(o.potted-r)*.001)),this.drop(o),r=o.potted;this.advance(e&&r?(0,Ls.clamp)((e-r)*.001,0,12):12)}advance(t){if(this.arrived===this.items.size)return;let e=[...this.items.values()];this.acc+=t;let n=new P,s=new P;for(;this.acc+1e-8>=bl;){this.acc-=bl,e.sort((r,o)=>r.path.stops[0]-r.t-(o.path.stops[0]-o.t)||r.order-o.order);for(let r=0;r<e.length;r++){let o=e[r];if(o.slot!==null)continue;let a=o.path.stops[this.arrived],l=Math.min(a,o.t+bl);n.fromArray(o.path.pos.evaluate(l)),l<.145&&n.lerp(o.start,1-l/.145);let c=!1;for(let h=0;h<r;h++){let u=e[h];if(u.slot===null&&cT(n,o,u,s)){c=!0;break}}c||(o.waiting=!1,o.t=l,o.position.copy(n),o.quaternion.fromArray(o.path.rot.evaluate(l)).multiply(o.base),l>=a&&(o.slot=this.arrived++))}if(this.arrived===e.length){this.acc=0;break}}}};var pu=class{constructor(t,e){this.id=e,this.returns=new fu(t),this.clear()}clear(){this.rev=-1,this.q=(0,rn.rack)(),this.aim=this.run=null,this.returns.reset()}receive(t,e){if(this.aim=t.aim,t.rev===this.rev||!t.q)return;let n=t.last;this.rev=t.rev,this.run=null,n&&t.opening&&t.wait?(this.q=(0,rn.copyBalls)(t.opening),this.returns.restore(this.q,n.started),this.run={a:n,player:t.players[n.me],end:t.q,elapsed:0,ticks:0,hit:!1},this.advance(e,0)):(this.q=t.q,this.returns.restore(this.q,e))}advance(t,e,n){let s=this.run;if(!s){this.returns.advance(e);return}let{a:r}=s,o=Math.max(s.elapsed,(t-r.started)*.001);if(o<rn.strokeEnd&&n?.set(s.player,{...r,table:this.id,stroke:o}),!s.hit&&(this.returns.advance(Math.min(o,rn.contactTime)-s.elapsed),o>=rn.contactTime)){s.hit=!0;let c=this.q.find(h=>h.id===r.id);(0,rn.strike)(c,r.angle,r.speed,r.side,r.lift)}if(s.elapsed=o,!s.hit)return;let a=Math.min(r.steps,Math.floor((o-rn.contactTime)/rn.dt)),l=0;for(;s.ticks<a;)s.ticks++,l++,(0,rn.step)(this.q,c=>{this.returns.advance(l*rn.dt),l=0,this.returns.drop(c)});this.returns.advance(l*rn.dt),s.ticks===r.steps&&(this.run=null,this.q=s.end,(!r.contact||o>rn.contactTime+r.steps*rn.dt+.15)&&this.returns.restore(this.q,t))}};var Ns=le(fs(),1);var gu=le(ir(),1),ar=le(mn(),1),In=le(fs(),1),Sl=le(io(),1),Fx=[12010041,3373424,13732917],uT=i=>i*i*(3-2*i),dT=/^(OldDisc|Disc|Pickup|Gripper)$/,Ox=/^(Machine|OldDisc|Disc|Pickup|Gripper|Staff|Tap|Volley|DoorWest|DoorEast)$/,fT=i=>gu.barSpots[i].x-gu.layout.coasterLeft,pT=new P(0,0,1),kx=new Pt().setFromAxisAngle(new P(1,0,0),Math.PI/2);function Zr(i,t,e){let n=i.animations.find(r=>r.name===t),s=[];for(let r of n.tracks){let[o,a]=r.name.split(".");if(!e(o))continue;let l=i.scene.getObjectByName(o);s.push({value:l[a],sampler:r.createInterpolant()})}return r=>{let o=(0,ar.clamp)(r,0,n.duration);for(let a of s)a.value.fromArray(a.sampler.evaluate(o))}}var mu=class{constructor(t,e,n){this.group=t.scene,du(this.group,"Service"),this.colors={};let s=o=>this.group.getObjectByName(o);this.group.traverse(o=>{o.isMesh&&(this.colors[o.material.name]=o.material=e(o.material),o.receiveShadow=!0)}),this.staff=s("Staff"),this.machine=s("Machine"),this.tap=s("Tap"),this.tap.position.set(-2.509,1.112,7.42),this.bottle=s("BottleGuide"),this.water=s("Stream"),this.glass=s("ServeGlass"),s("GlassProxy").visible=!1,this.cubes=[s("CubeA"),s("CubeB")],this.idle=Zr(t,"Tend",o=>!Ox.test(o)),this.pour=Zr(t,"Serve",o=>!Ox.test(o)),this.swap=Zr(t,"Select",o=>dT.test(o)),this.spray=Zr(t,"Water",o=>o==="Tap"),this.needle=s("Pickup"),this.arm=s("Gripper"),this.old=s("OldDisc"),this.vinyl=s("Disc");let r=n.getObjectByName("Spindle");this.swap(In.recordChange*.001),r.getWorldQuaternion(this.machine.quaternion),r.getWorldPosition(this.machine.position).sub(this.vinyl.position.clone().applyQuaternion(this.machine.quaternion)),this.door=Zr(t,"OpenDoor",o=>o==="DoorWest"||o==="DoorEast"),this.leaf=s("DoorEast"),this.doorTime=0,this.hold=0,this.door(0),this.volley=s("Volley"),this.flight=Zr(t,"Flight",o=>o==="Volley"),this.dart=s("Dart"),this.dart.removeFromParent(),this.dartPieces=[],this.inHand=new Map,n.getObjectByName("DartRack")&&(this.recover=Zr(t,"RecoverDart",o=>o==="Volley"),this.sockets=[0,1,2].map(o=>n.getObjectByName("DartSocket"+o).getWorldPosition(new P)),this.setCapacity(12)),this.staff.position.set(0,0,-4.88),this.previousX=0,this.start=0}bartender(t,e,n){let s=t.find(u=>e>=u.start&&e<u.start+In.serving),r=s?(e-s.start)*.001:0,o=s?.start;this.order!==o&&(this.order=o,this.previousX=this.staff.position.x,this.start=e);let a=s?r:(e-this.start)*.001,l=s?fT(s.spot):0,c=uT((0,ar.clamp)(a/(s?.97:2.4),0,1));this.staff.position.x=this.previousX+(l-this.previousX)*c,this.staff.position.y=.016*Math.abs(Math.sin(c*4*Math.PI)),s?this.pour(r):this.idle(n%6),this.bottle.visible=!!s&&r>1.05&&r<5.12,this.water.visible=!!s&&r>2.27&&r<4.17;for(let u of this.cubes)u.visible=!!s&&r>4.67&&r<6.12;s&&(this.colors.Pour.color.set(In.drinks[s.kind].color),this.colors.Pour.emissive.set(In.drinks[s.kind].color).multiplyScalar(.18),this.colors.Decanter.color.set(In.drinks[s.kind].color).multiplyScalar(.47));let h=[];for(let u of t){let d=(e-u.start)*.001;if(d<1.064)continue;let f;if(d<In.serving*.001){if(!s||s.id!==u.id)continue;f=new Ct().makeTranslation(...this.glass.getWorldPosition(new P).toArray())}h.push({index:u.spot,kind:u.kind,matrix:f,ice:d>=6.12,fill:d>=In.serving*.001?1:(0,ar.clamp)(this.glass.scale.x,0,1)})}return h}turntable(t,e){let n=t?e-t.start:0;if(this.swap(t?n*.001:0),this.old.visible=!!t&&t.previous>=0&&n<2050,this.vinyl.visible=!!t&&n>=2170,this.arm.visible=!!t&&n<=In.recordChange,!t){this.needle.rotation.y=1.38;return}if(this.colors.LabelB.color.set(Fx[t.track]),this.old.visible&&this.colors.LabelA.color.set(Fx[t.previous]),n>In.recordChange){this.vinyl.rotateY(-(n-In.recordChange)*Math.PI/900);let s=(0,ar.clamp)((n-In.recordChange)/(In.records[t.track].duration*1e3),0,1);this.needle.rotateY(-.39*s)}}setCapacity(t){for(let e of this.dartPieces)e.removeFromParent(),e.dispose();this.capacity=t,this.dartPieces=[],this.dart.traverse(e=>{if(!e.isMesh)return;let n=new mi(e.geometry,e.material,t);n.frustumCulled=!1,n.count=0,this.group.add(n),this.dartPieces.push(n)})}board({darts:t,dartSets:e},n,s,r){if(!this.sockets||!e.length&&this.rackOnly)return;this.rackOnly=!e.length;let o=new Map(e.map(m=>[m.id,m])),a=3*(o.size+1);a>this.capacity&&this.setCapacity(Math.max(a,this.capacity*2));let l=new Ct,c=0,h=(m,p)=>{l.makeRotationFromQuaternion(p).setPosition(m);for(let y of this.dartPieces)y.setMatrixAt(c,l);c++};if(!o.has(r)&&e.every(m=>n-m.taken>640&&(!m.returnAt||n<m.returnAt)))for(let m of this.sockets)h(m,kx);let d=(m,p,y,A)=>{this.recover(A*.6);let M=this.volley.position;m.lerp(this.sockets[y],M.z),m.y+=M.y,m.x+=M.x*(y-1),p.slerp(kx,M.z),h(m,p)};for(let m of s){if(!m.group.visible||!m.heldDarts.length)continue;let p=o.get(m.dartOwner);if(p){this.inHand.set(p.id,m.heldDarts.slice());for(let y of m.heldDarts)h(y.position,y.direction)}}for(let[m,p]of this.inHand){let y=o.get(m);if(!y){this.inHand.delete(m);continue}if(!y.cancelled)continue;let A=(0,ar.clamp)((n-y.returnAt)/Sl.resetTime,0,1),M=3-t.filter(T=>T.id===m).length;p.forEach(({position:T,direction:S},x)=>{x>=p.length-M&&d(T.clone(),S.clone(),3-p.length+x,A)})}let f=new P,g=new P,_=new Pt;for(let m of t){if(n<m.start)continue;let p=(0,Sl.dartFlight)(m,n);if(f.set(p.x,p.y,p.z),g.set(p.vx,p.vy,p.vz).normalize(),this.flight(p.t),_.setFromUnitVectors(pT,g).multiply(this.volley.quaternion),m.returnAt&&n>=m.returnAt){let y=m.slot*50,A=(0,ar.clamp)((n-m.returnAt-y)/(Sl.resetTime-100),0,1);d(f,_,m.slot,A)}else h(f,_)}for(let m of this.dartPieces)m.count=c,m.instanceMatrix.needsUpdate=!0}entrance(t,e){t.some(n=>n&&Math.hypot(n.x,n.y-5.87)<2.06)?this.hold=.43:this.hold=Math.max(0,this.hold-e),this.doorTime=(0,ar.clamp)(this.doorTime+(this.hold?e:-e),0,.7),this.door(this.doorTime)}get doorGap(){return Math.max(0,this.leaf.position.x-.529)}update(t,e,n,s,r,o=[]){return this.entrance(s,r),this.turntable(t.record,e),this.board(t,e,o,s[0]?.id),this.tap.visible=s.some(a=>a?.act?.kind==="wash"),this.tap.visible&&(this.spray(n%1.6),this.tap.position.set(-2.509,1.112,7.42)),this.bartender(t.orders,e,n)}};var jo=le(mn(),1);function zx(i){let e=document.createElement("canvas");e.width=e.height=256*4;let n=e.getContext("2d",{alpha:!1});n.fillStyle=n.strokeStyle="#fff",n.lineJoin="round",n.lineWidth=6;for(let r=1;r<i.length;r++){let o=i[r].children,a=u=>o.find(d=>d.material.name===u).geometry,{index:l,attributes:{position:c}}=a("PipDigit"),h=256/(2*a("PipInk").boundingBox.max.x);n.setTransform(1,0,0,1,256*(r%4+.5),256*(Math.floor(r/4)+.5)),n.beginPath();for(let u=0;u<l.count;u+=3){let d=l.getX(u),f=l.getX(u+1),g=l.getX(u+2);c.getY(d)<0||(n.moveTo(c.getX(d)*h,c.getZ(d)*h),n.lineTo(c.getX(f)*h,c.getZ(f)*h),n.lineTo(c.getX(g)*h,c.getZ(g)*h),n.closePath())}n.fill(),n.stroke()}let s=new Wa(e);return s.anisotropy=4,s}var mT=`
  vec3 ray=normalize(-vViewPosition);
  float along=dot(ballCentre,ray);
  vec3 axis=ray*along-ballCentre;
  float radius=`+jo.R+`;
  float distanceToAxis=length(axis);
  float width=max(.000001,length(vec2(dFdx(distanceToAxis),dFdy(distanceToAxis))));
  float coverage=clamp(.5+(radius-distanceToAxis)/width,0.,1.);
  if(coverage<=0.)discard;
  float front=sqrt(max(0.,radius*radius-dot(axis,axis)));
  normal=normalize(axis-front*ray);
  diffuseColor.a*=coverage;
  gl_FragDepth=depthRange.x+depthRange.y/(ray.z*(along-front));
`,gT=`
  vec3 n=printFrame*(vec4(normal,0.)*viewMatrix).xyz;
  vec2 spot=vec2(n.x,n.y*sign(n.z))/spotRadius;
  float d=length(spot);
  float aa=max(.0001,length(vec2(dFdx(d),dFdy(d))));
  float mask=clamp(.5+(1.-d)/aa,0.,1.);
  vec2 uv=atlasCell+clamp(.5+.5*spot,.015,.985)*.25;
  float digit=smoothstep(.15,.83,texture2D(numberMask,uv).r);
  vec3 enamel=gl_FragColor.rgb;
  vec3 ink=vec3(.026,.030,.045)+enamel*(.075+.13*smoothstep(.7,1.,enamel.b));
  vec3 paper=mix(vec3(1.,.992,.957),min(vec3(1.),enamel),.26);
  gl_FragColor.rgb=mix(enamel,mix(ink,paper,digit),mask);
`,Rp=new Pt().setFromAxisAngle(new P(1,0,0),-Math.PI/2),Cp=new Ct,xu=new Pt,Ip=new Pt,Bx=new P,xT=new P,_T=new Pt().setFromEuler(new fi(-.37,-.115,0)),_u=class{constructor(t,e,n,s){this.id=e,this.ball=t.children.find(l=>l.material.name===(e?"Ball":"BreakBall")),t.removeFromParent();let r=s.material(this.ball.material.clone());this.ball.material=r,this.ball.name=t.name,this.offset=Rp.clone(),this.start=Rp.clone(),this.settled=1,this.tilt=new Pt().setFromEuler(new fi(.126*Math.sin(e*1.12),.168*Math.sin(e*4.74),.063*Math.cos(e*3.79))),this.aimWeight=0;let o=this.uniforms={numberMask:{value:n},atlasCell:{value:new Zt(e%4/4,(3-Math.floor(e/4))/4)},printFrame:{value:new Yt},depthRange:{value:new Zt},spotRadius:{value:0},padding:{value:0}},a=r.onBeforeCompile;r.transparent=!0,r.onBeforeCompile=l=>{a(l),Object.assign(l.uniforms,o),l.vertexShader=`varying vec3 ballCentre; uniform float padding;
`+l.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          ballCentre=modelViewMatrix[3].xyz;
          transformed*=1.+padding;`),l.fragmentShader=`
        varying vec3 ballCentre;
        uniform mat3 printFrame;
        uniform sampler2D numberMask;
        uniform vec2 atlasCell,depthRange;
        uniform float spotRadius;
      `+l.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
`+mT).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
`+gT)},r.customProgramCacheKey=()=>"club-ball"}update(t,e,n,s,r,o=!1){let{ball:a,uniforms:l}=this,{near:c,far:h}=t,u=-xT.copy(a.position).applyMatrix4(t.matrixWorldInverse).z,d=jo.R*e*t.projectionMatrix.elements[5]/Math.max(u,c);if(l.depthRange.value.set(h/(h-c),c*h/(h-c)),l.padding.value=.008+1.6/Math.max(3,d),l.spotRadius.value=this.id?(0,jo.clamp)(.415+2.6/d,.44,.6):.078,this.aimWeight+=(0,jo.clamp)(+o-this.aimWeight,-r*3,r*3),!this.id||!s)this.offset.copy(Rp),this.settled=1;else if(n)this.start.copy(this.offset),this.settled=0;else{Bx.setFromMatrixColumn(t.matrixWorld,1),Cp.lookAt(t.position,a.position,Bx),Ip.setFromRotationMatrix(Cp).multiply(xu.slerpQuaternions(this.tilt,_T,this.aimWeight)),Ip.premultiply(xu.copy(a.quaternion).invert()),this.settled=Math.min(1,this.settled+r/.36);let f=this.settled;this.offset.slerpQuaternions(this.start,Ip,f*f*(3-2*f))}xu.multiplyQuaternions(a.quaternion,this.offset),l.printFrame.value.setFromMatrix4(Cp.makeRotationFromQuaternion(xu)).transpose()}};var yT=new Es(-1,1,1,-1,0,1),Pp=class extends gn{constructor(){super(),this.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new sn([0,2,0,0,2,0],2))}},vT=new Pp,yu=class{constructor(t){this._mesh=new ze(vT,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,yT)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Fi;function MT(){if(Fi)return Fi;let i=256,t=new Uint8Array(i*i*4),e=68;function n(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296-.5}let s=Array.from({length:i},n);for(let r=0;r<i;r++){let o=r*Math.PI*2/i;for(let a=0;a<i;a++){let l=a*Math.PI*2/i,c=(r*i+a)*4,h=a+1.6*Math.sin(o+Math.sin(4*l))+.83*Math.sin(2*o+9*l),u=Math.floor(h),d=h-u,f=s[u&255]*(1-d)+s[u+1&255]*d,g=Math.sin(22*l+3*Math.sin(21*o))+Math.sin(22*o+3*Math.sin(13*l)),_=n();t[c]=132+129*f+33*Math.sin(h*.71)+29*_,t[c+1]=130+166*_+41*f,t[c+2]=130+34*g+98*_,t[c+3]=255}}return Fi=new Zs(t,i,i),Fi.wrapS=Fi.wrapT=di,Fi.generateMipmaps=!0,Fi.minFilter=gi,Fi.magFilter=$e,Fi.anisotropy=4,Fi.needsUpdate=!0,Fi}function Vx(i){i.map=MT(),i.roughness=i.name==="HairFade"?.6:i.name==="Coils"?.7:.54,i.scalp=new Ft(12285523)}function Gx(i,t){let e=t.userData.fibers,n={short:"g",curl:"b",long:"r"}[e];i.uniforms.scalp={value:t.scalp},i.fragmentShader=`uniform vec3 scalp;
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
    `)}var Hx=`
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
}`,bT=`
varying vec3 clubPosition;
uniform float daylight;
uniform float clubMenu;
uniform float surfaceType;
`+Hx+`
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
`,vu=class{constructor(t,e){this.scene=t,t.fog=new Ua(2497826,.043),this.day={value:0},this.menu={value:0},this.hemi=new $a(16770758,9008240,1.17),this.key=new Qs(16769461,1.48),this.rim=new Qs(10468095,.73),this.rim.position.set(1.1,2,-3),t.add(this.hemi,this.key,this.key.target,this.rim),this.tableLights=[-1.16,0,1.16].map(n=>{let s=new As(16773324,2.18,3.8,2);return s.position.set(n,2.04,0),t.add(s),s}),this.portrait=new As(16768952,0,4.6,2),this.portrait.position.set(-.58,2.34,3.49),t.add(this.portrait),this.bar=new As(16755282,5.1,4.3,2),this.bar.position.set(0,2.58,-4),t.add(this.bar),e.shadowMap.enabled=!1,this.setup("night",!1)}setup(t,e){let n=t+"/"+e;if(this.type===n)return;this.type=n;let s=t==="day";this.day.value=+s,this.menu.value=+!!e,this.hemi.color.set(s?16775656:16769729),this.hemi.groundColor.set(s?11908011:10192009),this.hemi.intensity=s?2.12:1.04,this.key.position.set(...s?[10,4.36,-2.8]:[-2.2,6.3,3.2]),this.key.target.position.set(0,1,0),this.key.intensity=s?1.67:.96,this.key.color.set(s?16770997:16766373),this.rim.intensity=s?.77:1.04,this.portrait.intensity=e?s?2.9:5.4:0;for(let r of this.tableLights)r.intensity=s?1.04:2.52;this.bar.intensity=s?2.2:5.41,this.scene.fog.color.set(s?16374177:3153962),this.scene.fog.density=s?.019:.042}material(t,e=!1){if(t.userData.club)return t;t.userData.club=!0;let n=e?4:/^(Oak|Walnut|TableWood|Burl|Edge|Wenge|Brass)/.test(t.name)?1:t.name==="Cloth"?2:/^(Ball|BreakBall)$/.test(t.name)?3:0;["Haze","Glass","Tint","Crystal","CutGlass","Ice","Frost"].includes(t.name)&&(t.depthWrite=!1);let s=t.name==="Whisky"||t.name==="Honey",r=t.userData.fibers;return r&&(Vx(t),t.defines={...t.defines,CLUB_HAIR:1}),t.onBeforeCompile=o=>{r&&Gx(o,t),t.userData.pbr&&(o.uniforms.clubLevel={value:t.userData.level},o.fragmentShader=`uniform float clubLevel;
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
        `),o.fragmentShader=bT+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=clubLight(outgoingLight,diffuseColor.rgb,normal);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>r?"club-hair-"+r:s?"club-liquid":"club-surface",t}},ST=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,Wx=`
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
`,wT=Wx+Hx+`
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
}`,TT=Wx+`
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
}`,AT=`
varying vec2 vUv;
uniform sampler2D plate;
uniform sampler2D depth;
void main(){
  gl_FragColor=texture2D(plate,vUv);
  gl_FragDepth=texture2D(depth,vUv).r;
}`,Mu=class{constructor(t,e){this.renderer=t;let n=t.extensions.has("EXT_color_buffer_float");this.target=new vn(1,1,{...n?{type:Yn}:{},depthTexture:new Ni(1,1,ti),samples:0}),this.mist=new vn(1,1,{depthBuffer:!1,...n?{type:Yn}:{}}),this.plate=new vn(1,1,{depthBuffer:!1}),this.cameraMatrix=new Ct,this.projection=new Ct,this.lights=e,this.uniforms={mist:{value:this.mist.texture},plate:{value:this.plate.texture},frame:{value:this.target.texture},depth:{value:this.target.depthTexture},daylight:e.day,clubMenu:e.menu,focus:{value:3.74},pixel:{value:new Zt},eye:{value:new P},worldFromClip:{value:new Ct},nearPlane:{value:0},farPlane:{value:0}};let s=(r,o=!1)=>new yu(new En({uniforms:this.uniforms,vertexShader:ST,fragmentShader:r,depthWrite:o,depthTest:o}));this.scatter=s(wT),this.film=s(TT),this.backdrop=s(AT,!0),t.domElement.addEventListener("webglcontextrestored",()=>{this.cached=null})}size(t,e,n=!1,s=!1){let r=s?Math.min(4,this.renderer.capabilities.maxSamples):0;this.target.samples!==r&&(this.target.dispose(),this.target.samples=r);let o=n?6:4;this.target.setSize(t,e),this.mist.setSize(Math.ceil(t/o),Math.ceil(e/o)),this.plate.setSize(t,e),this.uniforms.pixel.value.set(1/t,1/e),this.cached=null}render(t,e,n,s,r){let o=this.renderer,a=this.uniforms;(this.cached!==this.lights.type||!this.cameraMatrix.equals(e.matrixWorld)||!this.projection.equals(e.projectionMatrix))&&(this.cached=this.lights.type,this.cameraMatrix.copy(e.matrixWorld),this.projection.copy(e.projectionMatrix),r.visible=!1,s.visible=!0,o.setRenderTarget(this.target),o.render(t,e),a.focus.value=n,a.eye.value.copy(e.position),a.nearPlane.value=e.near,a.farPlane.value=e.far,a.worldFromClip.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),o.setRenderTarget(this.mist),this.scatter.render(o),o.setRenderTarget(this.plate),this.film.render(o),o.setRenderTarget(null),r.visible=!0,s.visible=!1),t.background=null,this.backdrop.render(o),o.autoClear=!1,o.render(t,e),o.autoClear=!0}};var ta=le(ir(),1),Yx=le(fs(),1),wl=le(mn(),1),{coasterDepth:ET,coasterLeft:RT}=ta.layout,CT=(i,t,e)=>i+(t-i)*e,IT=(i,t,e)=>i+Math.atan2(Math.sin(t-i),Math.cos(t-i))*e,Xx=i=>i*i*(3-2*i),qx=new P(0,1,0),Qo=class{constructor(t){this.height={};for(let e of["SitStool","SitSofa"])this.height[e]=t.find(n=>n.name===e).tracks.find(n=>n.name==="Hips.position").createInterpolant()}sample(t,e,n=!1){if(!t||t.aim)return this.last=this.from=null,t;let s=ta.seats[t.seat],r=s,o=s?"seat"+t.seat:"walk";if(n||!this.last?(this.from=null,this.time=.7):o!==this.last.key&&(this.from=this.last,this.time=0),!r&&!this.from)return this.last={...t,key:o,bodyAngle:t.a},t;this.time+=e;let a={...t,key:o,x:r?.x??t.x,y:r?.y??t.y,bodyAngle:s?.a??t.a};if(s&&(a.sit=s.bar>=0?"SitStool":"SitSofa",a.sitTime=this.time<.7?this.time:.7+(this.time-.7)%4.8),this.from){let l=this.from,c=l.sit||s?.7:.45,h=(0,wl.clamp)(this.time/c,0,1),u=Xx(h);if(h<1){for(let d of["x","y","pitch"])a[d]=CT(l[d],a[d],u);for(let d of["a","bodyAngle"])a[d]=IT(l[d],a[d],Xx(Math.min(1,h*1.35)));!s&&l.sit&&(a.sit=l.sit,a.sitTime=Math.min(.7,l.sitTime)*(1-h))}else this.from=null}return a.sit&&(a.eyeOffset=this.height[a.sit].evaluate(a.sitTime)[1]-.933),this.last=a,a}},bu=class{constructor(t,e,n){let s=n.find(r=>r.name==="Swirl");this.ice=["IceA","IceB"].map(r=>{let o=c=>s.tracks.find(h=>h.name===r+"."+c).createInterpolant(),a=o("position"),l=o("quaternion");return c=>{let h=(c/wl.TAU%1+1)%1*s.duration;return{position:new P().fromArray(a.evaluate(h)),rotation:new Pt().fromArray(l.evaluate(h))}}}),this.group=new Be,this.rest=ta.barSpots.map(r=>new Ct().makeTranslation(r.x-RT,1.277,-ET)),this.none=new Ct().makeTranslation(0,-12,0),this.capacity=16,this.tints=Yx.drinks.map(r=>new Ft(r.color)),this.pieces=[];for(let r of["Tumbler","Bourbon","IceCube0","IceCube1"]){let o=t.getObjectByName(r);o.removeFromParent(),o.traverse(a=>{if(!a.isMesh)return;let l=new mi(a.geometry,e(a.material),this.capacity);l.count=0,r==="Bourbon"&&(l.material.color.setScalar(a.material.name==="Honey"?1.25:.84),l.material.emissive.set(0),l.geometry.setAttribute("wave",new pi(new Float32Array(this.capacity*3),3)),l.setColorAt(0,this.tints[0])),l.renderOrder=r.startsWith("IceCube")?1:2,l.frustumCulled=!1,this.group.add(l),this.pieces.push({mesh:l,name:r})})}this.group.visible=!1}set(t,{matrix:e,fill:n,swirl:s,kind:r=0,ice:o=!0,index:a}){e??=this.rest[a];let l=s?.angle||0,c=(s?.speed||0)/10.6,h=.165*(s?.x||0)+.16*c*Math.sin(l),u=.165*(s?.y||0)-.16*c*Math.cos(l),d=e.clone().multiply(new Ct().makeTranslation(0,-.046*(1-n),0)).scale(new P(1,n,1)),f=qx.clone().applyQuaternion(new Pt().setFromRotationMatrix(e).invert()),g=h-f.x/Math.max(.35,f.y),_=u-f.z/Math.max(.35,f.y),m=new Pt().setFromUnitVectors(qx,new P(-g,1,-_).normalize()),p=this.ice.map(y=>{let{position:A,rotation:M}=y(l),T=A.x*g+A.z*_;return A.y=(0,wl.clamp)(A.y-.057*(1-n)+T,-.03,.04),M.premultiply(m),e.clone().multiply(new Ct().makeRotationFromQuaternion(M).setPosition(A))});for(let{mesh:y,name:A}of this.pieces){let M=e;if(A==="Bourbon"){let T=y.geometry.attributes.wave;T.setXYZ(t,h,u,c*c),T.needsUpdate=!0,y.setColorAt(t,this.tints[r]),y.instanceColor.needsUpdate=!0,M=n<=.002?this.none:d}else A.startsWith("IceCube")&&(M=o?p[Number(A.at(-1))]:this.none);y.setMatrixAt(t,M),y.instanceMatrix.needsUpdate=!0}}update(t,e=[]){let n=e.slice();for(let s of t)s.glass&&n.push(s.glass);if(this.group.visible=n.length>0,n.length>this.capacity){for(;n.length>this.capacity;)this.capacity*=2;for(let s of this.pieces){let r=s.mesh,o=s.mesh=new mi(r.geometry,r.material,this.capacity);s.name==="Bourbon"&&o.geometry.setAttribute("wave",new pi(new Float32Array(3*this.capacity),3)),o.renderOrder=r.renderOrder,o.frustumCulled=!1,this.group.remove(r),this.group.add(o),r.dispose()}}for(let s of this.pieces)s.mesh.count=n.length;for(let s=0;s<n.length;s++)this.set(s,n[s])}};var Zx=le(ir(),1),Lp={x:.91,y:1.812,a:2.08,pitch:0,walking:!1,smoke:-1},lr=180/Math.PI,Ds=(i,t,e)=>i+(t-i)*e,PT=(i,t,e)=>i+e*Math.atan2(Math.sin(t-i),Math.cos(t-i)),wu=i=>i*i*(3-2*i),Su=new Pt().setFromAxisAngle(new P(0,1,0),$t.pi/2);async function LT(i,t){let e=Uint8Array.from(atob(window.clubModels[t+".glb"]),r=>r.charCodeAt(0)),n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),s=await new Response(n).arrayBuffer();return i.parseAsync(s,"")}async function DT(i){let t=new Map,e=new Set;function n(s){return t.has(s)||t.set(s,new js().loadAsync("data:image/jpeg;base64,"+window.clubModels[s+".jpg"]).then(r=>(r.wrapS=r.wrapT=di,r.flipY=!1,r.anisotropy=4,s.endsWith("_diff")&&(r.colorSpace=Xe),r))),t.get(s)}i.traverse(s=>{s.isMesh&&s.material.userData.pbr&&e.add(s.material)}),await Promise.all([...e].map(async s=>{let{pbr:r,strength:o}=s.userData;[s.map,s.normalMap,s.roughnessMap]=await Promise.all(["diff","nor_gl","rough"].map(a=>n(r+"_"+a))),s.normalScale.set(o,o),s.roughness=Math.min(1,s.roughness*1.72)}))}async function Jx(i){let t=new Yh({canvas:i,alpha:!1,antialias:!1}),e=new iu,[n,s,r,o,a,l]=await Promise.all([...["Hall","Player","Mechanisms","Service"].map(d=>LT(e,d)),...["Day","Night"].map(d=>new js().loadAsync("data:image/jpeg;base64,"+window.clubModels[d+".jpg"]))]);await DT(n.scene);let c=Object.fromEntries(Object.entries(window.clubModels).filter(([d])=>d.endsWith(".mp3")));delete window.clubModels;let h={};for(let[d,f]of Object.entries({day:a,night:l})){f.colorSpace=Xe;let g=new Hr(t.capabilities.maxCubemapSize>=1024?1024:512);g.fromEquirectangularTexture(t,f),h[d]=g.texture,f.dispose()}let u=new Np(t,n,s,r,h,o);return u.records=c,u}function Kx(i,t){let e=new En({uniforms:{amount:{value:t}},transparent:!0,side:Xn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-.65,polygonOffsetUnits:-2,vertexShader:"varying vec2 v; void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; uniform float amount; void main(){float a=1.-smoothstep(.085,1.,length(v));gl_FragColor=vec4(.001,.002,.003,a*amount);}"});return new ze(i,e)}function NT(i,t,e){let{x:n,y:s,z:r}=t,o=e&&n<-1.989&&Math.abs(r)<.714,a=(0,$t.clamp)((s-ls+$t.R)/(2*$t.R),0,1);i.visible=o||a>0,i.visible&&(i.rotation.x=o?-.035:0,i.position.set(n+.002,o?s-$t.R+.0015:ls+94e-5,r+.002),i.material.uniforms.amount.value=o?.69:.76*wu(a))}function UT(i,t,e=!1,n=0){let s=Math.cos(i.a),r=Math.sin(i.a),o=i.x,a=i.y,l=i.pitch;i.act?.kind==="chalk"&&!e&&(l=Ds(l,.51,wu((0,$t.clamp)(Math.min(i.act.time,2.6-i.act.time)*3.6,0,1))));let c=Ep(l);if(e){let h=Zx.seats[i.seat],u=h;if(u){let M=h?.bar===-1,T=h?.a??-$t.pi/2,S=Math.sin(i.a-T),x=(u.x>0?-1:1)*(M?.86:.72)+.52*S,w=(0,$t.clamp)(u.x+x,-6.76,6.76)-u.x,D=Math.sin(T)*(M?1.86:1.32),C=(M?1.59:1.74)+(0,$t.clamp)((l-.18)*.54,-.22,.39);return{x:u.x+w,y:u.y+D,h:C,a:Math.atan2(-D,-w),pitch:Math.atan2(C-(M?.9:1.338),(0,$t.hyp)(w,D)),fov:(0,$t.clamp)(2*Math.atan(.86/t)*lr,55,78)}}let d=-2.12*s+.875*r,f=-2.12*r-.875*s,g=1;for(let[M,T,S]of[[o,d,a>5.42?2.72:6.83],[a,f,f>0?9.86:5.48]])Math.abs(T)>1e-4&&(g=Math.min(g,(S-Math.sign(T)*M)/Math.abs(T)));let _=Math.min(.984,n-.066);if(Math.abs(f)>1e-4){let M=Math.max(0,((f>0?5.48:6.075)-a)/f),T=Math.min(g,((f>0?6.075:5.48)-a)/f);if(T>M){let S=Math.max(Math.abs(o+M*d),Math.abs(o+T*d));g=Ds(M,g,wu((0,$t.clamp)((_-S)/.12,0,1)))}}else a>5.48&&a<6.075&&(g=(0,$t.clamp)((_-Math.sign(d)*o)/Math.abs(d),0,g));let m=d*d+f*f;for(let[M,T]of _l){let S=(0,$t.clamp)(((M-o)*d+(T-a)*f)/m,0,g),x=(o+S*d-M)**2+(a+S*f-T)**2;x<.54**2&&S>.49&&(g=Math.min(g,S-Math.sqrt((.54**2-x)/m)))}let p=l>.01?(0,$t.clamp)(.746/Math.tan(l),.23,5.75):5.75,y=(p+c)*s-g*d,A=(p+c)*r-g*f;return{x:o+g*d,y:a+g*f,h:$o+.558*g,a:Math.atan2(A,y),pitch:Math.atan2(p*Math.tan(l)+.558*g,(0,$t.hyp)(y,A)),fov:(0,$t.clamp)(2*Math.atan(.86/t)*lr,64,82),hideBody:g<.24}}return{x:o+c*s,y:a+c*r,h:$o+(i.eyeOffset||0),a:i.a,pitch:l,fov:(0,$t.clamp)(2*Math.atan(.901/t)*lr,50,82)}}function Up(i,t,e,n){if(!i.aim)return UT(i,t,e,n);let s=i.aim,o=(0,$t.lineOfCue)(s,s.angle,s.side??0,s.lift??0).angle-Math.asin($t.tilt),a=.685*Math.cos(o)-(s.height-$t.R)*Math.sin(o),l=ls+$t.R+.685*Math.sin(o)+(s.height-$t.R)*Math.cos(o),c=(0,$t.clamp)(2*Math.atan(.73/t)*lr,42,64);return(0,Ns.atTable)(s.table,{x:s.x-a*Math.cos(s.angle),y:s.y-a*Math.sin(s.angle),h:l,a:s.angle,pitch:Math.atan2(l-ls-$t.R,a)-Math.atan(.354*Math.tan(c/lr/2)),fov:c})}var Dp=class{constructor(t,e,n){this.clips=t,this.group=e,this.create=n,this.guests=new Map,this.free=[],this.frustum=new Ji,this.clip=new Ct,this.bounds=new On}sample(t,e,n,s){for(let r of this.guests.values())r.pose=null;for(let r of t){let o=this.guests.get(r.id);o||(o={motion:new Qo(this.clips)},this.guests.set(r.id,o)),o.pose=o.motion.sample(r,e,n),s.push(o.pose)}}visible({pose:t,actor:e},n){if(t.aim||e?.aimWeight)return!0;let s=e?.23:.3;if(n.y<2.04&&(n.x-t.x)**2+(n.z-t.y)**2<s*s)return!1;if(t.smoke>=0)return!0;let r=(t.act||t.sit?1.85:1.16)+(e?.28:0);return this.bounds.min.set(t.x-r,-.04,t.y-r),this.bounds.max.set(t.x+r,2.52,t.y+r),this.frustum.intersectsBox(this.bounds)}update(t,e,n,s){if(this.guests.size){this.frustum.setFromProjectionMatrix(this.clip.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let[r,o]of this.guests)o.visible=o.pose&&this.visible(o,e.position),!o.visible&&o.actor&&(o.actor.update(null,n,s),o.actor.group.removeFromParent(),this.free.push(o.actor),o.actor=null),o.pose||this.guests.delete(r);for(let[r,o]of this.guests){if(!o.visible)continue;let a=!o.actor;a&&(o.actor=this.free.pop()||this.create(),o.actor.id=r,this.group.add(o.actor.group)),o.actor.update(o.pose,n+.851*r,s,{snap:a,rebind:a}),t.push(o.actor)}}}},Np=class{constructor(t,e,n,s,r,o){this.renderer=t,this.skies=r,this.canvas=t.domElement,this.scene=new Fa,this.lights=new vu(this.scene,t),this.pass=new Mu(t,this.lights),this.camera=new ln(55,1,.014,45),this.tables=Ns.tables.map((f,g)=>new pu(s,g)),this.select(0),this.previewBalls=(0,$t.rack)(),this.menuZoom=0,this.menuOffset=0,this.projected=[],this.rackGroup=new Be,this.fixed=new Be,this.moving=new Be,this.moving.add(this.rackGroup),this.scene.add(this.fixed,this.moving);let a=(f,g=!1)=>(f.traverse(_=>{_.isMesh&&(_.material=this.lights.material(_.material),_.castShadow=g,_.receiveShadow=!0)}),f),l=f=>e.scene.getObjectByName(f),c=l("ShadowDisc").geometry;this.cue=l("Cue"),this.ring=l("FocusRing"),this.ring.removeFromParent(),this.cue.removeFromParent(),l("ShadowDisc").removeFromParent(),this.moving.add(this.ring),this.numberAssist=!0;let h=Array.from({length:16},(f,g)=>l("Ball"+String(g).padStart(2,"0"))),u=zx(h);for(let f of h)f.removeFromParent();for(let f of this.tables)f.models=h.map((g,_)=>{let m=new _u(g.clone(),_,u,this.lights),p=m.ball;this.rackGroup.add(p);let y=Kx(c,.73);return y.renderOrder=-1,y.scale.set(.061,1,.061),this.rackGroup.add(y),{ball:p,shade:y,print:m}});this.bar=new bu(e.scene,f=>this.lights.material(f),n.animations),this.service=new mu(o,f=>this.lights.material(f),e.scene),this.empty=(0,Ns.emptyClub)(),this.moving.add(this.bar.group,this.service.group),this.fixed.add(a(e.scene)),l("MatchTable").traverse(f=>{f.isMesh&&(f.castShadow=!0)});let d=a(s.scene.getObjectByName("BallReturn"),!0);this.fixed.add(d);for(let f of[-1,1]){let g=d.clone();g.position.x=5.22*f,g.rotation.y=$t.pi/2,this.fixed.add(g)}du(n.scene,"Player"),this.createActor=()=>new hu(n,this.cue,Kx(c,.81),f=>this.lights.material(f,!0)),this.actors=[this.createActor()],this.moving.add(this.actors[0].group),this.lounge=[new Qo(n.animations),new Qo(n.animations)],this.visitors=new Dp(n.animations,this.moving,this.createActor),this.lines=new Be,this.lineMats=[16764759,12648432].map(f=>new Js({color:f,transparent:!0,opacity:.91})),this.air=new ou(s),this.moving.add(this.lines,this.air.group),this.fixed.updateMatrixWorld(!0),this.fixed.traverse(f=>{f.matrixAutoUpdate=!1}),this.setQuality(11e5,!1,!1)}select(t){this.table=t,this.returns=this.tables[Math.max(0,t)].returns,this.projected=[]}sync(t){this.select(t.table);for(let e of this.tables)e.id!==this.table&&e.receive(t.tables[e.id],t.now)}offline(){this.select(0);for(let t of this.tables)t.clear()}setQuality(t,e,n){this.pixels===t&&this.high===e&&this.eco===n||(this.pixels=t,this.high=e,this.eco=n,this.resize())}resize(){let t=this.canvas.clientWidth,e=this.canvas.clientHeight;if(!t||!e)return;let n=Math.min(this.high?2:1.25,window.devicePixelRatio||1,Math.sqrt(this.pixels/(t*e)));this.renderer.setSize(Math.max(1,Math.floor(t*n)),Math.max(1,Math.floor(e*n)),!1),this.pass.size(this.canvas.width,this.canvas.height,this.eco,this.high),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.width=t,this.height=e}cameraMenu(t,e){let n=this.camera,s=this.width<=680&&this.height>this.width,o=t.zoom?1:0;this.menuZoom=Ds(this.menuZoom,o,1-Math.exp(-9*e)),Math.abs(this.menuZoom-o)<25e-5&&(this.menuZoom=o);let a=this.menuZoom,l=s?t.wardrobe?0:.146:t.wardrobe?.156:.188;this.menuOffset=Ds(this.menuOffset,l,1-Math.exp(-10*e)),Math.abs(this.menuOffset-l)<1e-4&&(this.menuOffset=l);let c=this.menuOffset,h=Ds(3.83,1.42,a),u=Ds(s?.91:.874,s?1.687:1.586,a),d=Lp;n.position.set(d.x-.363*h,u+Ds(.207,.052,a),d.y+.932*h),n.lookAt(d.x,u,d.y),n.fov=s?Ds(t.wardrobe?71:59,58,a):35,n.setViewOffset(this.width,this.height,-this.width*c,s?this.height*(t.wardrobe?.232:.15):0,this.width,this.height),this.focus=h}cameraGame(t,e){let n=t.watching&&t.peer?t.peer:t.local,s=this.camera,r=t.third&&!t.watching&&!n.aim,o=Up(n,s.aspect,r,this.service.doorGap),a=t.station;if(a){let p=Math.min(1,s.aspect);a==="wash"&&Object.assign(o,{x:-2.69,y:7.42,h:1.629,a:0,pitch:.039,fov:2*Math.atan(.785/p)*lr}),(a==="wc"||a==="urinal")&&Object.assign(o,{a:n.a,pitch:n.pitch,x:n.x,y:n.y,h:$o,fov:2*Math.atan(.52/p)*lr})}this.closeToWall=o.hideBody;let l=n.seat>=0,c=a||(t.watching?"guest":"own")+(n.aim?"cue":r?l?"lounge":"rear":"walk");if(this.cameraMode!==c&&(this.from=a?null:this.lastCamera,this.transition=0,this.cameraMode=c),this.transition+=e,this.from&&this.transition<.434){let p=wu(this.transition/.434);for(let y of["x","y","h","pitch","fov"])o[y]=Ds(this.from[y],o[y],p);o.a=PT(this.from.a,o.a,p)}this.lastCamera=o;let{x:h,y:u,h:d,a:f,pitch:g,fov:_}=o;s.position.set(h,d,u);let m=Math.cos(g);s.lookAt(h+m*Math.cos(f),d-Math.sin(g),u+m*Math.sin(f)),s.fov=_,s.clearViewOffset(),this.focus=1}forecasts(t){if(t===this.previous)return;this.previous=t;for(let n of this.lines.children)n.geometry.dispose();if(this.lines.clear(),!t)return;let e=(n,s)=>{let r=new gn;r.setAttribute("position",new sn(n.flatMap(([o,a])=>[o,ls+.0019,a]),3)),this.lines.add(new Ms(r,this.lineMats[s]))};for(let{points:n,gold:s}of t.paths)e(n,s?0:1);e(Array.from({length:49},(n,s)=>[t.end[0]+$t.R*Math.cos($t.pi*s/24),t.end[1]+$t.R*Math.sin($t.pi*s/24)]),0)}drop(t){this.returns.drop(t)}balls(t,e,n,s,r,o){let a=t.id,l=!r&&a===this.table,c=({ball:f,shade:g},_)=>{NT(g,f.position,_),a&&(f.position.applyQuaternion(Su),f.position.x+=Ns.tables[a],f.quaternion.premultiply(Su),g.position.applyQuaternion(Su),g.position.x+=Ns.tables[a],g.quaternion.premultiply(Su))};for(let{ball:f,shade:g}of t.models)f.visible=g.visible=!1;let h=this.camera,u=this.height/(2*Math.tan(h.fov/lr/2)),d=new P;for(let f of e){let g=t.models[f.id],{ball:_,shade:m,print:p}=g;if(f.dead){let x=t.returns.items.get(f.id);x&&!x.waiting&&(_.visible=!0,_.position.copy(x.position),_.quaternion.copy(x.quaternion),m.rotation.set(0,0,0),c(g,!0),p.update(h,this.canvas.height,x.slot===null,this.numberAssist,o));continue}let{x:y,y:A}=n?.id===f.id&&!(n.stroke>=$t.contactTime)?n:f;if(_.visible=!0,_.position.set(y,ls+$t.R,A),_.quaternion.fromArray(f.orientation),m.rotation.set(0,0,0),c(g,!1),p.update(h,this.canvas.height,f.u||f.v||f.i||f.j||f.k,!r&&this.numberAssist,o,n?.id===f.id&&this.cameraMode.endsWith("cue")),!l)continue;s===f.id&&(this.ring.visible=!0,this.ring.position.copy(_.position),this.ring.position.y=ls+.0021),d.copy(_.position).applyMatrix4(h.matrixWorldInverse);let M=-d.z;if(M<.05)continue;d.applyMatrix4(h.projectionMatrix);let T=(d.x+1)*this.width/2,S=(1-d.y)*this.height/2;this.projected.push({x:T,y:S,r:$t.R*u/M,d:M,o:f})}l&&this.projected.sort((f,g)=>f.d-g.d)}pick(t,e){return(this.projected.find(n=>(0,$t.hyp)(n.x-t,n.y-e)<n.r)||this.projected.find(n=>(0,$t.hyp)(n.x-t,n.y-e)<10))?.o}render(t,e,n){let{theme:s,menu:r,watching:o}=t,a=r!==this.wasMenu,c=(r?[t.local]:[t.local,t.peer]).map((_,m)=>{let p=this.lounge[m],y=p.id!==_?.id;return p.id=_?.id,y&&m===0&&(this.actors[0].fit=null),r?_:p.sample(_,n,a||y)}),[h,u]=c;this.visitors.sample(r?[]:t.others||[],n,a,c),this.lights.setup(s,r),this.scene.background=this.skies[s],this.scene.backgroundIntensity=s==="day"?1.42:1.13,this.air.update(e,s==="day",this.eco),this.wasMenu=r,r?(this.cameraMode=this.lastCamera=null,this.cameraMenu(t,a?2:n)):this.cameraGame({...t,local:h,peer:u},n),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0);let d=r?{...Lp,look:h.look,skin:h.skin,a:Lp.a+t.turn,smoke:t.previewSmoke}:h,f=t.station?t.station==="wash":t.third&&!h.aim&&!this.closeToWall;if(this.actors[0].update(d,e,n,{first:!r&&!o&&!f,menu:r,snap:a}),this.actors.length=1,u){let _=this.opponent??=this.createActor();_.group.parent||this.moving.add(_.group);let m=_.id!==u.id;_.update(u,e+.851,n,{first:o,snap:a||m,rebind:m}),_.id=u.id,this.actors.push(_)}else this.opponent?.group.parent&&(this.opponent.group.removeFromParent(),this.opponent.id=null);this.visitors.update(this.actors,this.camera,e,n);let g=this.service.update(t.club||this.empty,t.stamp??e*1e3,e,c,n,this.actors);this.bar.update(this.actors,g),this.projected=[],this.ring.visible=!1;for(let _ of this.tables){let m=this.table===_.id;this.balls(_,r?this.previewBalls:m?t.q:_.q,r?null:m?h.aim||u?.aim:_.aim,t.highlight,r,n)}this.lines.position.x=Ns.tables[this.table]||0,this.lines.rotation.y=this.table>0?$t.pi/2:0,this.forecasts(r?null:t.trace),this.pass.render(this.scene,this.camera,this.focus,this.fixed,this.moving)}};var $x={auto:"\u0418\u0433\u0440\u0430 \u0441\u0430\u043C\u0430 \u0441\u043D\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 3D \u043F\u0440\u0438 \u043F\u0440\u043E\u0441\u0430\u0434\u043A\u0430\u0445 \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u0435\u0433\u043E \u043F\u0440\u0438 \u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u043E\u0442\u0435 \u043A\u0430\u0434\u0440\u043E\u0432.",eco:"\u0414\u043B\u044F \u0441\u043B\u0430\u0431\u043E\u0439 \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u044B \u0438\u043B\u0438 \u0438\u0433\u0440\u044B \u043E\u0442 \u0431\u0430\u0442\u0430\u0440\u0435\u0438. \u041C\u0435\u043D\u044C\u0448\u0435 \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439 \u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432. \u041D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0439 \u043B\u0438\u043C\u0438\u0442 \u2014 30 \u043A\u0430\u0434\u0440\u043E\u0432/\u0441.",normal:"\u0424\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0434\u043E 1,1 \u043C\u043B\u043D \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439. \u0418\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0447\u0451\u0442\u043A\u0438\u043C \u043F\u0440\u0438 \u043B\u044E\u0431\u043E\u043C \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435.",high:"\u0414\u043E 2,1 \u043C\u043B\u043D \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439 \u0438 \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043B\u0430. \u0428\u0430\u0440\u044B \u0438 \u043D\u043E\u043C\u0435\u0440\u0430 \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0438 \u043B\u044E\u0431\u043E\u043C \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0435."},Tu=[32e4,52e4,76e4,11e5],FT={eco:52e4,normal:11e5,high:21e5},Au=class{constructor(t){this.world=t;let e=Hi("graphics",{});this.quality=Object.hasOwn($x,e.quality)?e.quality:"auto",this.cap=e.cap===30?30:60,this.autoCap=e.autoCap??e.cap==null,this.level=Tu.length-1,this.ready=0,this.shown=!!e.fps,this.numbers=e.numbers!==!1,this.rate=0,E("graphics").onclick=E("quickGraphics").onclick=()=>E("video").showModal(),E("closeVideo").onclick=E("applyVideo").onclick=()=>E("video").close();for(let n of E("quality").children)n.onclick=()=>{this.quality=n.dataset.quality,this.autoCap&&(this.cap=this.quality==="eco"?30:60),this.level=Tu.length-1,this.apply()};for(let n of E("frameCap").children)n.onclick=()=>{this.autoCap=!1,this.cap=+n.dataset.rate,this.apply()};E("fpsToggle").onchange=()=>{this.shown=E("fpsToggle").checked,this.apply()},E("numberAssist").onchange=()=>{this.numbers=E("numberAssist").checked,this.apply()},this.apply(),document.addEventListener("visibilitychange",()=>{this.rate=this.ready=0})}apply(){let{quality:t,cap:e,shown:n,numbers:s}=this,r=FT[t]??Tu[this.level];this.world.setQuality(r,t==="high",r<=52e4),this.world.numberAssist=s;for(let o of E("quality").children)o.setAttribute("aria-pressed",String(t===o.dataset.quality));for(let o of E("frameCap").children)o.setAttribute("aria-pressed",String(e===+o.dataset.rate));E("qualityHelp").textContent=$x[t],E("fpsToggle").checked=n,E("numberAssist").checked=s,E("fps").hidden=!n,this.size(),this.good=0,this.rate=0,Wi("graphics",{quality:t,cap:e,autoCap:this.autoCap,fps:n,numbers:s})}size(){let{width:t,height:e}=this.world.canvas;this.dimensions=t+" \xD7 "+e,E("renderSize").textContent=this.dimensions}frameRate(t,e){return e?8:t?this.cap:24}paint(t,e,n){if(document.hidden||(e!==this.rate&&(this.start=this.ready=t,this.rate=e,this.count=this.changes=this.callbacks=0,this.shown&&(E("fps").textContent="\u2026 FPS \xB7 \u043B\u0438\u043C\u0438\u0442 "+e+" \xB7 "+this.dimensions)),this.callbacks++,t+65e-5<this.ready))return!1;this.ready+=1/e,this.ready<=t&&(this.ready=t+1/e),this.count++,n&&this.changes++;let s=t-this.start;if(s>=1){let r=(this.count-1)/s;if(this.shown){let o=Math.round((this.callbacks-1)/s),a=o<this.cap-3?" \xB7 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 "+o:"";E("fps").textContent=Math.round(r)+" FPS \xB7 \u043B\u0438\u043C\u0438\u0442 "+e+a+" \xB7 "+this.dimensions}this.quality==="auto"&&e>=30&&s<2&&(r<e*.79&&this.level>0?(this.level--,this.apply()):r>e*.955&&this.changes>this.count*.65?++this.good>=9&&this.level<Tu.length-1&&(this.level++,this.apply()):this.good=0),this.start=t,this.count=this.callbacks=1,this.changes=0}return!0}};var Ne=le(mn(),1);var Wt=le(mn(),1);function OT(i,t,e,n,s,r){let o=i.filter(p=>!p.dead).map(p=>({...p})),a=o.find(p=>p.id===t.id),l=[a.x,a.y];(0,Wt.strike)(a,e,n,s,r);function c(p){(0,Wt.cloth)(p),p.x+=Wt.dt*p.u,p.y+=Wt.dt*p.v}function h(p){if(Math.abs(p.x)<Wt.A-Wt.R&&Math.abs(p.y)<Wt.B-Wt.R)return!1;for(let y of Wt.rails)if((0,Wt.cushion)(p,y)>0)return!0;return Math.abs(p.x)>Wt.A+.002||Math.abs(p.y)>Wt.B+.002}let u=null;t:for(let p=0;p<40/Wt.dt;p++){c(a);for(let y of o)if(!(y===a||Math.abs(y.x-a.x)>2*Wt.R||Math.abs(y.y-a.y)>2*Wt.R)&&(o.indexOf(y)<o.indexOf(a)?(0,Wt.pair)(y,a):(0,Wt.pair)(a,y))>0){u=y;break t}if(h(a)||!(0,Wt.rolling)([a]))break}let d=[a.x,a.y],f=[{gold:!0,points:[l,d]}];if(!u)return{paths:f,end:d};let g=o.filter(p=>p!==a&&p!==u),_=[a,u].map(p=>({o:p,gold:p===a,points:[[p.x,p.y]],length:0,done:!1}));function m(p,y){return(p.x-y.x)**2+(p.y-y.y)**2<4*Wt.R*Wt.R-1e-14}for(let p=0;p<.28/Wt.dt;p++){for(let y of _)if(!y.done){let A=y.o,M=A.x,T=A.y;if(c(A),g.some(w=>m(A,w))){y.points.push([M,T]),y.done=!0;continue}y.done=h(A)||!(0,Wt.rolling)([A]);let S=(0,Wt.hyp)(A.x-M,A.y-T),x=.32-y.length;S>=x&&(A.x=M+(A.x-M)*x/S,A.y=T+(A.y-T)*x/S,y.done=!0),y.length+=Math.min(x,S),(p%5===4||y.done||p+1>=.28/Wt.dt)&&y.points.push([A.x,A.y])}if(_.every(y=>y.done)||m(a,u))break}for(let p of _)p.length>.004&&p.points.length>1&&f.push({gold:p.gold,points:p.points});return{paths:f,end:d,hit:u.id}}function kT(i,t,e){if(!e)return;let n=([o,a])=>[o*t,a*t];i.save(),i.lineJoin=i.lineCap="round";for(let{gold:o,points:a}of e.paths){i.strokeStyle=o?"#ffd166ed":"#c3fff4f5",i.lineWidth=t?1.8:2,i.beginPath();for(let l of a)i.lineTo(...n(l));i.stroke()}let[s,r]=e.end;i.beginPath(),i.arc(t*s,t*r,Math.max(2.4,t*Wt.R),0,Wt.TAU),i.strokeStyle="#ffdb83d9",i.lineWidth=1.3,i.stroke(),i.restore()}var Eu="",Tl=null,Fp,ea=null;function jx(i,t,e,n,s,r,o,a,l){let c=a?[o,e,n,s,r,t.id,...i.flatMap(m=>[m.id,m.x,m.y,m.dead])].join("|"):"";if(Eu===c)return ea;if(Eu=c,Tl=ea=null,clearTimeout(Fp),!c)return null;if(o)return ea=OT(i,t,e,n,s,r),ea;let h=(0,Wt.copyBalls)(i),u=e,d=h[i.indexOf(t)];(0,Wt.strike)(d,u,n,s,r);let f=h.map(m=>({cue:m===d,points:[[m.x,m.y]],sunk:m.dead})),g=0;function _(){if(c!==Eu)return;let m=performance.now(),p=!0;do{let[y,A,M]=(0,Wt.step)(h);g++,(y||A||M||g%5===0)&&h.forEach((T,S)=>{let x=f[S],w=x.points,[D,C]=w[w.length-1];!x.sunk&&((T.x-D)**2+(T.y-C)**2>1e-4||M&&T.dead||(y||A)&&(T.x!==D||T.y!==C))&&w.push([T.x,T.y]),x.sunk=T.dead}),p=(0,Wt.rolling)(h)}while(p&&g<40/Wt.dt&&performance.now()-m<5);if(p&&g<40/Wt.dt){Fp=setTimeout(_,0);return}h.forEach((y,A)=>f[A].points.push([y.x,y.y])),Tl=f.filter(y=>y.points.length>2).sort((y,A)=>y.cue-A.cue),l()}Fp=setTimeout(_,60)}function Qx(i,t,e,n){if(n){e.textContent=ea?"\u0414\u043E \u043A\u0430\u0441\u0430\u043D\u0438\u044F":"",kT(i,t,ea);return}if(e.textContent=Eu?Tl?"\u041F\u0440\u043E\u0433\u043D\u043E\u0437":"\u0420\u0430\u0441\u0447\u0451\u0442\u2026":"",!!Tl){i.save(),i.lineJoin="round",i.lineCap="round";for(let{cue:s,points:r,sunk:o}of Tl){let a=s?"#ffcd57":"#d5fff1bf";i.strokeStyle=a,i.lineWidth=s?1.8:1.05,i.beginPath();for(let[d,f]of r)i.lineTo(d*t,f*t);i.stroke();let l=0,c=r[0];for(let d of r){let f=t*(d[0]-c[0]),g=t*(d[1]-c[1]),_=(0,Wt.hyp)(f,g);_<1||(c=d,l+=_,!(l<29)&&(l=-34,i.save(),i.translate(d[0]*t,d[1]*t),i.rotate(Math.atan2(g,f)),i.fillStyle=a,i.beginPath(),i.moveTo(3,0),i.lineTo(-3,-2.5),i.lineTo(-3,2.5),i.closePath(),i.fill(),i.restore()))}let[h,u]=r[r.length-1];i.beginPath(),i.arc(h*t,u*t,Math.max(2.2,t*Wt.R),0,Wt.TAU),i.strokeStyle=o?"#ff826e":a,i.stroke()}i.restore()}}var t_=E("map"),Ru=E("tip"),Op=[],e_=0;function n_(i,t){let e=14,n=null;for(let s of Op){let r=(0,Ne.hyp)(i-s.x,t-s.y);r<e&&(e=r,n=s.o)}return n}function i_(i,t,e,n,s,r){if(!t_.clientWidth)return;let[o,a,l]=ma(t_),c=Math.min((a-23)/(2*Ne.A),(l-22)/(2*Ne.B));o.translate(a/2,l/2);function h(g,_,m){o.fillStyle=m,o.fillRect(-g,-_,2*g,2*_)}h(c*Ne.A+7,c*Ne.B+7,"#ad7a47"),h(c*Ne.A+6,c*Ne.B+6,"#533728"),h(c*Ne.A+3,c*Ne.B+3,"#083e34"),h(c*Ne.A,c*Ne.B,"#196653");for(let[g,_]of Ne.holes)_n(o,c*g,c*_,4,"#061410");Qx(o,c,E("legend"),r);let u=t.aim||e?.aim,d=u?.stroke>=Ne.contactTime?null:u;d&&(o.save(),o.translate(d.x*c,d.y*c),o.rotate(d.angle),o.fillStyle="#ffcf80",o.beginPath(),o.moveTo(-8,0),o.lineTo(-21,-4),o.lineTo(-21,4),o.fill(),o.restore()),Op=[];for(let g of i)if(!g.dead){let _=d?.id===g.id?d:g,m=c*_.x,p=c*_.y,y=Math.max(Ne.R*c,2.4);Op.push({o:g,x:m+a/2,y:p+l/2}),n?.ball===g.id&&_n(o,m,p,y+3,"#ff5539"),g.id===s&&(_n(o,m,p,y+3,"#ffbf57"),_n(o,m,p,y+1.6,"#163730")),_n(o,m,p,y+.38,"#152e25"),_n(o,m,p,y-.18,g.id?"#fff9df":"#ffb82c")}function f(g,_){if(!g||g.aim)return;let m=Math.max(1,Math.abs(g.x)/(Ne.A+8/c),Math.abs(g.y)/(Ne.B+8/c));o.save(),o.translate(c*g.x/m,c*g.y/m),o.rotate(g.a),o.strokeStyle="#11221f",o.lineWidth=1.5,o.fillStyle=_,o.beginPath(),o.moveTo(6,0),o.lineTo(-4,-4),o.lineTo(-2,0),o.lineTo(-4,4),o.closePath(),o.stroke(),o.fill(),o.restore()}f(e,"#b1e3ff"),f(t,"#ffd168")}function kp(i,t,e){if(!Ru.clientWidth)return;let[n,s,r]=ma(Ru),o=s/2,a=r/2,l=e_=Math.min(o,a)-5;ql(n,o,a,l,!i.id),n.strokeStyle="#26312a66",n.beginPath(),n.moveTo(o-l,a),n.lineTo(o+l,a),n.moveTo(o,a-l),n.lineTo(o,a+l),n.stroke(),n.setLineDash([3,3]),n.beginPath(),n.arc(o,a,l/2,0,Ne.TAU),n.stroke(),n.setLineDash([]),_n(n,o+t*l,a-e*l,7,"#fffae7"),_n(n,o+t*l,a-e*l,5,"#b03722"),E("spin").textContent=[e>.025?"\u041D\u0430\u043A\u0430\u0442":e<-.025?"\u041E\u0442\u0442\u044F\u0436\u043A\u0430":"",t>.025?"\u041F\u0440\u0430\u0432\u044B\u0439":t<-.025?"\u041B\u0435\u0432\u044B\u0439":""].filter(Boolean).join(" \xB7 ")||"\u0426\u0435\u043D\u0442\u0440",E("offset").textContent="X "+(t*34).toFixed(1)+` \u043C\u043C
Y `+(e*34).toFixed(1)+" \u043C\u043C"}function s_(i,t){i-=Ru.clientWidth/2,t=Ru.clientHeight/2-t;let e=Math.max(e_,2*(0,Ne.hyp)(i,t),1);return[i/e,t/e]}var Te=le(mn(),1);var Iu=E("editor"),Jr=E("board"),Pu=(Te.A-Te.R-.002)/25,Bp=Pu,Ye=[],cr=!1,Cu,$r=!1;function zp(i,t,e,n){$r=i,cr=!1,Ye=i?t.map(({x:s,y:r})=>({x:s,y:r})):e?e.slice():[],E("edTitle").textContent=i?"\u0420\u0430\u0437\u0431\u043E\u0439 \xB7 \u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0431\u0438\u0442\u043A\u0430":"\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430",E("edHome").hidden=!i;for(let s of["edTrain","pick","clear","total","back"])E(s).hidden=i;E("back").hidden=i||!n,Iu.showModal(),jr()}function jr(){let[i,t,e]=ma(Jr),n=Cu=Math.min(t/(2*Te.A+.2),e/(2*Te.B+.2)),s=n*Te.R;i.translate(t/2,e/2);function r(o,a){i.fillStyle=a,i.fillRect(-(Te.A+o)*n,-(Te.B+o)*n,(Te.A+o)*2*n,(Te.B+o)*2*n)}r(.094,"#bd945c"),r(.089,"#533525"),r(.042,"#093a32"),r(0,id(i,0,0,n*2,"#26846a","#166653","#0a473d"));for(let[o,a,l]of Te.holes)_n(i,o*n,a*n,(l+.009)*n,"#bf965f"),_n(i,o*n,a*n,l*n,"#081614");i.lineWidth=1,$r&&(i.fillStyle="#ffdc7425",i.fillRect(-Te.A*n,-Te.B*n,Te.A*n/2,2*Te.B*n),i.strokeStyle="#ffdf8a",i.setLineDash([6,4]),i.beginPath(),i.moveTo(-Te.A*n/2,-Te.B*n),i.lineTo(-Te.A*n/2,Te.B*n),i.stroke(),i.setLineDash([]),i.strokeStyle="#ffdd8aa0",i.beginPath(),i.moveTo(Ye[0].x*n,Ye[0].y*n),i.lineTo(Te.A*n/2,0),i.stroke());for(let o=-25;o<=($r?-13:25);o++)for(let a=-12;a<=12;a++){let l=o*Pu*n,c=a*Bp*n;i.strokeStyle=$r?o===-13||a===0?"#ffe5a7cc":"#ffeba55e":o===0||a===0?"#ddf5cf77":"#d5fae937",i.beginPath(),i.arc(l,c,s*.89,0,Te.TAU),i.stroke(),o%5||a%4||_n(i,l,c,1.3,"#d9f3da80")}if(Ye.forEach(({x:o,y:a},l)=>{o*=n,a*=n,_n(i,o+1,a+2,s*1.03,"#031d1888"),l||(i.strokeStyle="#ffce62",i.lineWidth=2,i.beginPath(),i.arc(o,a,s+1.5,0,Te.TAU),i.stroke()),ql(i,o,a,s,!l,l)}),$r){E("play").disabled=!1,E("guide").textContent="\u0414\u043E \u043B\u0438\u043D\u0438\u0438 \u0434\u043E\u043C\u0430: "+Math.round((-Te.A/2-Ye[0].x)*1e3)+" \u043C\u043C \xB7 \u041E\u0442 \u043E\u0441\u0438: "+Math.round(Math.abs(Ye[0].y)*1e3)+" \u043C\u043C";return}E("pick").setAttribute("aria-pressed",String(cr)),E("play").disabled=!Ye.length,E("total").textContent=Ye.length+" / 16",E("guide").textContent=cr?"\u041A\u043B\u0438\u043A\u043D\u0438 \u043F\u043E \u0448\u0430\u0440\u0443 \u0434\u043B\u044F \u0432\u044B\u0431\u043E\u0440\u0430":Ye.length?Ye.length===16?"\u0412\u0441\u0435 \u0448\u0430\u0440\u044B \u043D\u0430 \u0441\u0442\u043E\u043B\u0435":"\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u2014 \u0431\u0438\u0442\u043E\u043A":"\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0431\u0438\u0442\u043E\u043A"}E("pick").onclick=()=>{cr=!cr,jr()};E("clear").onclick=()=>{Ye=[],cr=!1,jr()};E("cancel").onclick=()=>Iu.close();Jr.oncontextmenu=i=>i.preventDefault();Jr.onpointerdown=i=>{if(i.button!==0&&i.button!==2)return;let[t,e]=Tr(Jr,i),n=Math.round((t-Jr.clientWidth/2)/Cu/Pu),s=Math.round((e-Jr.clientHeight/2)/Cu/Bp);if(Math.abs(n)>25||Math.abs(s)>12)return;let r=n*Pu,o=s*Bp,a=Ye.findIndex(l=>l.x===r&&l.y===o);if($r){i.button===0&&r<-Te.A/2&&(t-Jr.clientWidth/2)/Cu<-Te.A/2&&(Ye[0]={x:r,y:o},jr());return}cr||i.button===2||i.shiftKey?a>=0&&([Ye[0],Ye[a]]=[Ye[a],Ye[0]],cr=!1):a>=0?Ye.splice(a,1):Ye.length<16&&Ye.push({x:r,y:o}),jr()};function r_(i,t){E("play").onclick=()=>{Ye.length&&(Iu.close(),i($r,Ye.map(e=>({...e}))))},E("back").onclick=()=>{Iu.close(),t()}}var Al=le(mn(),1),Qr=le(ir(),1),BT=72,Vp=(i,t,e)=>i+(t-i)*e,Gp=(i,t,e)=>i+e*Math.atan2(Math.sin(t-i),Math.cos(t-i));function zT(){return Array.from(crypto.getRandomValues(new Uint8Array(24)),i=>i.toString(16).padStart(2,"0")).join("")}async function Hp(i,t=!1){let e=new AbortController,n=setTimeout(()=>e.abort(),8e3);try{let s=await fetch("./api",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(i),signal:e.signal,keepalive:t});if(![200,409].includes(s.status))throw Error();let r=await s.json();if(r.error)throw Object.assign(Error(r.error),{rule:!0});if(!r.room)throw Error();return r}finally{clearTimeout(n)}}var Wp=class{receive(t,e){let n=t.actor;if(!n||!t.peer){this.value=this.target=null;return}let s=t.aim?.close?t.aim:null,r=(0,Al.clamp)((t.now-n.at)*.001,0,20),o={...n,walking:n.walking&&r<.45,aim:s&&{...s}};this.smokeStart=n.smoke>=0?e-r-n.smoke:-10,this.drinkStart=n.drink>=0?e-r-n.drink:-10,this.received=e,this.target=o,(!this.value||Math.hypot(o.x-this.value.x,o.y-this.value.y)>3)&&(this.value={...o,aim:o.aim&&{...o.aim}});let a=this.value;a.look=o.look,a.kind=o.kind,a.act=o.act,a.skin=o.skin,a.slow=o.slow,a.speed=o.speed,a.left=o.left,a.forward=o.forward,a.walking=o.walking,a.seat=o.seat,a.bar=o.bar,o.swirl?!a.swirl||a.swirl===o.swirl?a.swirl={...o.swirl}:(a.swirl.phase=o.swirl.phase,a.swirl.sips=o.swirl.sips):a.swirl=null,(!s||a.aim?.id!==s.id||a.aim.table!==s.table)&&(a.aim=s&&{...s})}sample(t,e){let n=this.value,s=this.target;if(!n||!s)return null;let r=1-Math.exp(-e*17);for(let l of["x","y","pitch"])n[l]=Vp(n[l],s[l],r);if(n.a=Gp(n.a,s.a,r),n.aim&&s.aim){for(let l of["x","y","height","side","lift"])n.aim[l]=Vp(n.aim[l],s.aim[l],r);n.aim.angle=Gp(n.aim.angle,s.aim.angle,r)}let o=t-this.smokeStart;n.smoke=o>=0&&o<4.6?o:-1;let a=t-this.drinkStart;if(n.drink=-1,n.swirl){let{phase:l}=s.swirl;n.drink=l==="hold"?Qr.holdTime:l==="raise"?Math.min(Qr.holdTime,a):l==="sip"?Math.min(Qr.sipEnd,a):a<Qr.drinkTime?a:-1;for(let h of["x","y","speed"])n.swirl[h]=Vp(n.swirl[h],s.swirl[h],r);let c=(0,Al.clamp)(t-this.received,0,.19);n.swirl.angle=Gp(n.swirl.angle,s.swirl.angle+s.swirl.speed*c,r)}return n.act&&(n.act={...s.act,time:s.act.time+Math.min(t-this.received,.36)}),t-this.received>.45&&(n.walking=!1),n}},Lu=class i{static async connect(t,e,n){let s=t&&localStorage.getItem("club68:"+t)||zT();t&&localStorage.setItem("club68:"+t,s);let r=await Hp({op:t?"join":"create",room:t,token:s,actor:e.presence(t?1:0),theme:n});return localStorage.setItem("club68:"+r.room,s),history.replaceState(null,"","#table="+r.room),new i(s,r,e)}constructor(t,e,n){this.key=t,this.hooks=n,this.room=e.room,this.id=e.id,this.remotes=new Map,this.receive(e),this.error="",this.sending=this.active=this.closed=!1}receive(t){let e=performance.now()/1e3;this.clock=t.now-e*1e3,this.table=t.table,this.me=t.me;let n=t.tables[this.table];this.peerId=n?.players[1-this.me],this.data={rev:0,turn:0,score:[0,0],again:[],win:null,peer:!1,...n,...t};let s=new Set,r=new Map;this.occupied=new Set;for(let[o,a]of t.tables.entries())a.aim&&r.set(a.players[a.turn],{...a.aim,table:o});for(let o of t.actors)s.add(o.id),o.seat>=0&&this.occupied.add(o.seat),this.remotes.has(o.id)||this.remotes.set(o.id,new Wp),this.remotes.get(o.id).receive({actor:o,now:t.now,peer:!0,aim:r.get(o.id)},e);for(let o of this.remotes.keys())s.has(o)||this.remotes.delete(o)}sample(t,e,n){let s=[],r=null;for(let[o,a]of this.remotes){let l=a.sample(t,e),c=n.get(o);c&&c.stroke<Al.strokeEnd&&(l={...l,aim:c,skin:c.skin,look:c.look,smoke:-1}),this.peerId===o?r=l:s.push(l)}return{peer:r,others:s}}get allowed(){let t=this.data;return this.me>=0&&!this.error&&!this.sending&&t.peer&&!t.wait&&t.win===null&&t.turn===this.me}send(t,e={}){this.closed||this.sending||(this.queued={op:t,table:this.table,...e,rev:this.data.rev},this.sending=!0,this.wake(),this.hooks.changed())}changeTheme(t){this.theme=t,this.wake()}wake(){this.active||(clearTimeout(this.timer),this.poll())}async poll(){if(this.closed||this.active)return;this.active=!0;let t=performance.now(),e=this.queued||{op:"poll",table:this.table,rev:this.data.rev,aim:this.allowed?this.hooks.aim():null,theme:this.theme};this.queued=null;try{let n=await Hp({...e,versions:this.data.tables.map(o=>o.rev),room:this.room,token:this.key,actor:this.hooks.presence()});if(this.closed)return;let s=this.data;e.op!=="poll"&&(this.sending=!1);let r=!!this.error;this.error="",e.theme===this.theme&&(this.theme=null),this.receive(n),this.hooks.packet(this.data,s,r||e.op!=="poll")}catch(n){if(this.closed)return;e.op!=="poll"&&(this.sending=!1),this.error=n.rule?n.message:"\u0421\u0432\u044F\u0437\u044C \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u0430 \xB7 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u044E\u0441\u044C\u2026",this.hooks.changed()}finally{this.active=!1;let n=Math.max(15,BT-(performance.now()-t));this.closed||(this.timer=setTimeout(()=>this.poll(),this.queued?0:this.error?1250:document.hidden?390:this.data.actors.length?n:240))}}close(){return this.closed=!0,clearTimeout(this.timer),history.replaceState(null,"",location.pathname+location.search),Hp({room:this.room,token:this.key,op:"leave"},!0).catch(()=>{})}};tg();var Ge=E("scene"),o_=E("map"),Pl=E("tip"),cs=E("power"),El=E("editor"),Oi=E("lobby"),Nl=E("forecast"),d_=[...E("rates").children],Vn=matchMedia("(pointer:coarse)").matches,to=()=>document.body.dataset.screen,Oe=()=>to()==="game",mr=()=>!!document.querySelector("dialog[open]"),Kn=new Kl(()=>ai("menu")),qp=GT(),Tt,ii=!1,ct=(0,Je.startPlace)(),je={},Ke=null,Mn=null,Qt=(0,Nt.rack)(),we=Qt[0],Vt="walk",He=0,Jn=0,ni=0,hs=.165,ri=0,oi=0,ia=4,us=!1,Ue=null,Rl=null,ve=null,gr=null,sa=null,fr=null,de=null,J=null,na=null,fe=!1,Ll=!1,hr=null,Xp=!1,Qp=[],Cl=[],Ul=(0,jp.themeId)(Hi("theme","night")),bn=-10,Yp=0,f_=null,Ze=new tu,a_=new $h,ur=(0,_e.emptyClub)(),xn=-10,aa=!1,ra=!1,pr=()=>J?.data.club||ur,Vs=()=>performance.now()+(J?.clock||0),tm=()=>pr().orders.find(i=>i.id===(J?.id||0)),dn=()=>pr().dartSets.find(i=>i.id===(J?.id||0)),VT=new Jh(Bs,tn),em=()=>{let i=dn();return i&&(J?.sending||i.last!=null&&Vs()-i.last<zs.releaseTime)},dr=new Jl({closed:()=>{fn(),Mi(!0),J?.wake()},sound:Bs}),ks=!!Hi("muted",!1),Us=null,Il=0,l_=0,xr=!0,c_=0,Fl=0,Nu,Fs=!1,Os=(i,t)=>i.setAttribute("aria-pressed",String(!!t)),Zn=()=>Vt==="walk"||Vt==="done"||Vt==="run"&&!Ue,nm=()=>!fe&&!de&&(!J||J.allowed),Fe=()=>Ze.index>=0,vr=()=>ct.seat>=0||Fe()||!!dn()||Qe()-xn<2.6,eo=()=>Oe()&&Vt==="walk"&&nm()&&!mr()&&!vr(),im=()=>Vt==="walk"&&nm()&&!ve&&!He&&!vr(),_r=()=>Vt==="aim"&&nm(),Qe=()=>performance.now()/1e3;function GT(){let i=Hi("sensitivity",{}),t={},e=["look","aim"];function n(s,r){let o=E(s+"Sensitivity");o.value=Number.isFinite(r)?r:o.defaultValue,t[s]=o.valueAsNumber;let a=o.value+"%";E(s+"Value").value=a,o.setAttribute("aria-valuetext",a)}for(let s of e)n(s,i[s]),E(s+"Sensitivity").oninput=r=>{n(s,r.target.valueAsNumber),Wi("sensitivity",t)};return E("resetSensitivity").onclick=()=>{for(let s of e)n(s);Wi("sensitivity",t)},t}function Gs(){if(!ks)try{Us??=new AudioContext,Us.resume()}catch{}}for(let i of["keydown","pointerdown"])document.addEventListener(i,()=>{Oe()&&Us?.state!=="running"&&Gs()},!0);function Bs(i,t,e){if(!Us||ks||i<.04||!Oe())return;let n=Us.currentTime,s=Us.createOscillator(),r=Us.createGain();s.frequency.value=t,s.frequency.exponentialRampToValueAtTime(t*.48,n+e),r.gain.value=Math.min(.18,i*.04),r.gain.exponentialRampToValueAtTime(1e-4,n+e),s.connect(r).connect(Us.destination),s.start(n),s.stop(n+e)}function p_(){E("audio").innerHTML=ga(ks?"muted":"sound"),Os(E("audio"),!ks),E("audio").title=ks?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"}E("audio").onclick=()=>{ks=!ks,Wi("muted",ks),Gs(),p_()};function Ol(i,t=!1){Ul=i,document.body.dataset.theme=i;for(let e of["day","night"])Os(E(e),e===i);t&&(J?J.changeTheme(i):Wi("theme",i))}for(let i of["day","night"])E(i).onclick=()=>Ol(i,!0);function tn(i,t=2){E("msg").textContent=i,Yp=t?Qe()+t:0}function sm(){Ke&&Ge.hasPointerCapture(Ke.id)&&Ge.releasePointerCapture(Ke.id),Ke=null}function fn(){je={},sm(),Mn=null,ct.walking=!1,aa=!1,si.motion.reset();for(let i of document.querySelectorAll("[data-walk]"))i.classList.remove("pressed")}function kl(i){E("quick").hidden=!i,E("more").setAttribute("aria-expanded",String(i))}var yr=()=>Oe()&&Zn()&&!fe&&!Vn&&!Fs&&!mr()&&E("quick").hidden,m_=()=>Oe()&&!fe&&!Vn&&!Fs&&!mr()&&E("quick").hidden&&(Vt!=="aim"||J?.sending)&&!Ue,si=new eu(Ge,m_,he);function Mr(){si.release()}function Mi(i){Fs=!i,Mn=null,sm(),Ge.style.cursor="",i?si.request():Mr(),he()}function rm(){si.motion.reset(),he()}function g_(){fn(),Mr()}document.addEventListener("close",rm,!0);window.addEventListener("focus",rm);window.addEventListener("blur",g_);document.addEventListener("visibilitychange",()=>document.hidden?g_():rm());function ai(i){fn(),kl(!1),document.body.dataset.screen=i,document.body.classList.toggle("has-session",ii),E("resume").hidden=!ii,E("solo").classList.toggle("primary",!ii),E("solo").hidden=!!J,E("practice").hidden=!!J,E("multiLabel").textContent=J?"\u041A\u043E\u043C\u043D\u0430\u0442\u0430":"\u041F\u043E \u0441\u0435\u0442\u0438",E("resume").disabled=!!J?.sending,xr=!0,Oe()&&Zn()&&!fe?Mi(!0):(Mr(),he())}function x_(){J?.sending||(Vt==="aim"&&(Vt="walk"),fe=!1,bn=-10,xn=-10,ai("menu"))}E("menuButton").onclick=x_;E("more").onclick=()=>kl(E("quick").hidden);document.addEventListener("pointerdown",i=>{i.target.closest("#more,#quick")||kl(!1)},!0);E("quick").addEventListener("click",()=>kl(!1));E("resume").onclick=()=>{Gs(),ai("game")};E("customize").onclick=()=>{Kn.open(),ai("wardrobe")};E("help").onclick=E("info").onclick=E("how").onclick=()=>E("manual").showModal();E("closeHelp").onclick=()=>E("manual").close();function la(){J||(ur.dartSets=[],ur.darts=[]),ct=(0,Je.startPlace)(J?.me===1?1:0),Qt=(0,Nt.rack)(),we=Qt[0],He=Jn=ri=oi=ni=0,hs=.165,cs.value=4,Vt="walk",us=!1,de=Ue=sa=fr=null,bn=xn=-10,Bl(),tn(""),E("last").textContent="",Tt.returns.reset(),fn()}function om(){ii&&!ve&&He&&Vt!=="done"&&!confirm("\u0420\u0430\u0441\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0438\u0440\u0430\u043C\u0438\u0434\u0443 \u0437\u0430\u043D\u043E\u0432\u043E?")||(Gs(),ve=gr=null,la(),ii=!0,ai("game"))}E("solo").onclick=om;E("reset").onclick=()=>{if(ve){__();return}om()};function am(){return{table:Tt.table,q:Qt,chosen:we,phase:Vt,shots:He,scored:Jn,place:{...ct},height:hs,yaw:ni,side:ri,lift:oi,lock:Ue,rate:ia,layout:ve,firstShot:sa,lastShot:fr,beforeTraining:gr,returns:Tt.returns.snapshot(),power:cs.value,slow:E("slow").checked,forecast:Nl.checked,last:E("last").textContent}}function lm(i){Tt.select(i.table),{q:Qt,chosen:we,phase:Vt,shots:He,scored:Jn,place:ct,height:hs,yaw:ni,side:ri,lift:oi,lock:Ue,rate:ia,layout:ve,firstShot:sa,lastShot:fr,beforeTraining:gr}=i,cs.value=i.power,E("slow").checked=i.slow,Nl.checked=i.forecast,E("last").textContent=i.last,de=null,us=!1,bn=-10,Bl(),Tt.returns.resume(i.returns),tn(""),fn()}function __(){gr?(lm(gr),ai("game")):(ve=null,ii=!1,la(),ai("menu"))}function HT(){de||J||(fn(),zp(!1,Qt,ve,!!ve))}E("train").onclick=E("practice").onclick=HT;E("home").onclick=()=>{im()&&(fn(),zp(!0,Qt,ve,!1))};function cm(i){let t=i&&sa;la(),sa=t||null,t&&(ct={...t.place},hs=t.height),Qt=ve.map(({x:e,y:n},s)=>(0,Nt.ball)(e,n,s)),we=Qt[0],ii=!0,ai("game")}r_((i,t)=>{if(i){if(!im())return;we=Qt[0],Object.assign(we,t[0]);let e=(0,_e.onCloth)(Tt.table,ct);ct.a+=Math.atan2(we.y-e.y,we.x-e.x)-e.a,ct.pitch=Math.atan2(.725,(0,Nt.hyp)(we.x-e.x,we.y-e.y)),Mi(!0);return}ve||(gr=ii?am():null),ve=t,cm(!1)},__);E("repeat").onclick=()=>{ve&&!de&&cm(!0)};function Fu(){return{table:Tt.table,skin:Kn.skin,side:ri,lift:oi,id:we.id,x:we.x,y:we.y,angle:ni,height:hs,close:!0}}function hm(i){let t=i==null?ct:(0,Je.startPlace)(i),e=Qe()-bn,n=Qe()-xn,s=i==null&&((0,zs.dartPose)(dn(),Vs())||dr.pose(Qe())||(n<2.6?{kind:"chalk",time:n}:null));return{...t,id:J?.id||0,act:s,look:Kn.look,skin:Kn.skin,smoke:i==null&&e<4.6?e:-1,...i==null&&Fe()?Ze.pose():{drink:-1,bar:-1}}}function y_(i){let t=hm(),e=Vs(),n=J&&pr().dartSets.length?new Map(pr().dartSets.map(o=>[o.id,o])):null,s=o=>{let a=n?.get(o.id);return a||o.act?.kind==="darts"?{...o,act:(0,zs.dartPose)(a,e)}:o},r=hr&&s({...hr});if(Vt==="aim"&&(t.aim=Fu()),Ue&&(t.aim={...Ue,stroke:Nt.strokeEnd}),de){let o=de.mine?t:r;o&&(o.aim=de.elapsed<Nt.strokeEnd||Ue?{...de.aim,stroke:Math.min(Nt.strokeEnd,de.elapsed)}:null,o.aim&&(o.skin=de.aim.skin,o.look=de.aim.look||o.look,o.smoke=-1))}return Oe()||(t.look=Kn.selected.look,t.skin=Kn.selected.skin),{local:t,peer:r,others:Qp.map(s),club:pr(),stamp:e,station:dr.kind,menu:!Oe(),wardrobe:to()==="wardrobe",zoom:to()==="wardrobe"&&Kn.tab==="face",turn:Kn.turn,previewSmoke:i-Kn.preview,theme:Ul,watching:fe&&!!r,third:Ll,q:Qt,highlight:eo()?Mn?.id??(!ve&&!He?0:null):null,trace:f_}}function Ou(){Rl=Vt==="aim"?(0,Nt.clearance)(Qt,we,ni,ri,oi):null,E("warning").textContent=Rl?.reason||"",E("hit").disabled=!_r()||!!Rl,E("height").textContent=Vt==="aim"?Math.round(Up({aim:Fu()},Tt.camera.aspect).h*100)+" \u0441\u043C \xB7 "+(Math.atan2(Math.sin(ni),Math.cos(ni))*180/Nt.pi).toFixed(2)+"\xB0":"",f_=jx(Qt,we,ni,(0,Nt.speedAt)(+cs.value),ri,oi,!!J,_r()&&Nl.checked&&!Rl&&!we.dead,()=>{xr=!0}),xr=!0}function um(i){if(!eo()||!i||i.dead||!Qt.includes(i))return;if(!ve&&!He&&i.id!==0){tn("\u0414\u043B\u044F \u0440\u0430\u0437\u0431\u043E\u044F \u0432\u044B\u0431\u0435\u0440\u0438 \u0436\u0451\u043B\u0442\u044B\u0439 \u0448\u0430\u0440");return}let t=(0,_e.onCloth)(Tt.table,ct);ni=Math.atan2(i.y-t.y,i.x-t.x),we=i,Vt="aim",Mr(),bn=-10,fn(),tn(""),he()}function Uu(){if(!J?.sending){if(Ue)Ue=null,Vt==="hold"&&(Vt=Jn===Qt.length?"done":"walk");else if(Vt==="aim")Vt="walk";else if(Vt==="run"&&!J)us=!us;else if(Vt==="done"&&!J){ve?cm(!0):om();return}fn(),Zn()?Mi(!0):he()}}E("stance").onclick=Uu;function Kp(){if(to()==="wardrobe"){Kn.toggleSmoke();return}if(!Oe()||fe||!Zn()||Fe()||dn()||Qe()-xn<2.6)return;let i=Qe();bn=i-bn<4.6?-10:i,he()}E("smoke").onclick=Kp;function Bl(){Ze.clear(),ra=aa=!1}var Hs=()=>Oe()&&Zn()&&!fe&&!mr()&&E("quick").hidden;function v_(){return(0,Je.seatChoice)(ct,J?.occupied)}function dm(){return(0,Je.barChoice)(ct)}function M_(){!Hs()||vr()||(xn=Qe(),bn=-10,Bs(.66,481,.088),he(),J?.wake())}E("chalk").onclick=M_;function b_(i){if(!i||Fe())return;let t=Je.barSpots[i.spot];t.standing&&(ct.x=t.x,ct.y=t.y),fn(),bn=xn=-10,ct.a=-Nt.pi/2,ct.pitch=.45,Ze.take(i.spot,i.kind),Bs(.75,1220,.1),he()}function oa(i){if(Gs(),J){let{op:t,...e}=i;if(J.sending){tn("\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u043E\u0442\u0432\u0435\u0442\u0430 \u0437\u0430\u043B\u0430");return}J.send(t,e)}else try{let t=(0,_e.useClub)(ur,Vs(),0,hm(),i,dm());t&&b_(t)}catch(t){tn(t.message)}he()}function ku(){let i=dn();if(!(!Hs()||!(0,zs.canThrow)(i,Vs())||J?.sending)){if(!(0,zs.dartPlan)(ct)){tn(ct.y>5.4?"\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u0432 \u0437\u0430\u043B":"\u041E\u0442\u043E\u0439\u0434\u0438 \u043D\u0430 \u0448\u0430\u0433 \u043E\u0442 \u0441\u0442\u0435\u043D\u044B");return}E("throwDart").disabled=!0,oa({op:"dart"}),Bs(.78,448,.11)}}function S_(){let i=dn();!Hs()||!i?.remaining||J?.sending||em()||oa({op:"returnDarts"})}E("throwDart").onclick=ku;E("returnDarts").onclick=S_;function w_(){let i=(0,_e.fixtureAt)(ct);if(!(!Hs()||!i||ct.seat>=0)){if(i!=="jukebox"&&vr()){tn("\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438 \u0440\u0443\u043A\u0438");return}if(fn(),Gs(),bn=xn=-10,i==="darts")oa({op:"takeDarts"}),Mi(!0);else if(i==="jukebox"){let t=pr().record;if(t&&Vs()-t.start<_e.recordChange){tn("\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0441\u043C\u0435\u043D\u044B \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438");return}let e=_e.fixtures.jukebox;ct.a=Math.atan2(e.y-ct.y,e.x-ct.x),ct.pitch=.157,hd(i,n=>oa({op:"record",track:n}),()=>Mi(!0))}else{let t={wash:[-1.819,7.42,Nt.pi,.24],urinal:[-.76,8.925,Nt.pi/2,.576],wc:[1.62,8.351,Nt.pi/2,.66]}[i];[ct.x,ct.y,ct.a,ct.pitch]=t,dr.open(i),J?.wake()}he()}}E("use").onclick=w_;var h_="";function T_(){!J||J.table<0||J.sending||J.data.joined&&J.data.win===null&&!confirm("\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u044C \u0441\u0442\u043E\u043B? \u042D\u0442\u0430 \u043F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u0441\u044F.")||(Oi.open&&Oi.close(),J.send("withdraw"))}E("withdraw").onclick=T_;function A_(){let i=(0,_e.nearTable)(ct);if(!Hs()||vr()||ve||de||i<0)return;if(J){J.table===i?T_():J.table<0&&J.send("register",{table:i});return}if(i===Tt.table)return;let t=ct;Cl[Tt.table]=am(),Tt.tables[Tt.table].q=Qt,Tt.select(i),Cl[i]?lm(Cl[i]):la(),ct=t,Mn=null,he(),tn(_e.names[i]+" \u0441\u0442\u043E\u043B")}E("enroll").onclick=A_;function E_(){let i=Hs()&&!dn(),t=ct.seat>=0,e=i&&!t?v_():-1,n=Qe()-xn<2.6,s=i&&!n&&(t||e>=0),r=tm(),o=r&&Vs()-r.start>=_e.serving,a=dm(),l=i&&!n&&(Fe()||a>=0),c=i&&!n&&!t&&(0,_e.fixtureAt)(ct),h=!!(c||l||dr.kind||i&&r);E("match").classList.toggle("near-station",h);let u=i&&!c&&!l&&!ve&&!vr()&&!de?(0,_e.nearTable)(ct):-1,d=J?.data.tables[u],f=u>=0&&(J?J.table<0||u===J.table:u!==Tt.table),g=[s,l,t,Je.seats[e]?.bar>=0,Ze.phase,Ze.queued,u,f,d?.joined,J?.table,J?.sending,n,c,r?.start,o,a,ra].join();g!==h_&&(h_=g,E("lounge").hidden=!s&&!l&&!f&&!c,E("use").hidden=!c,c&&(E("useLabel").textContent=rg[c]),E("enroll").hidden=!f,E("enroll").disabled=!!J?.sending||!!d?.joined&&J.table!==u,f&&(E("enrollLabel").textContent=(J?.table===u?"\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u044C \u0441\u0442\u043E\u043B":d?.joined?"\u0421\u0442\u043E\u043B \u0437\u0430\u043D\u044F\u0442":J?"\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F":"\u041A \u0441\u0442\u043E\u043B\u0443")+" \u2116 "+(u+1)),E("sit").hidden=!s,E("sitLabel").textContent=t?"\u0412\u0441\u0442\u0430\u0442\u044C":Je.seats[e]?.bar>=0?"\u0421\u0435\u0441\u0442\u044C \u043D\u0430 \u0441\u0442\u0443\u043B":"\u0421\u0435\u0441\u0442\u044C \u043D\u0430 \u0434\u0438\u0432\u0430\u043D",E("drink").hidden=!l,E("drinkLabel").textContent=Fe()?a===Ze.index?"\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C":"\u0423\u0431\u0440\u0430\u0442\u044C \u0441\u0442\u0430\u043A\u0430\u043D":r?o?a===r.spot?"\u0412\u0437\u044F\u0442\u044C "+_e.drinks[r.kind].name.toLowerCase():"\u041A \u0441\u0432\u043E\u0435\u043C\u0443 \u0437\u0430\u043A\u0430\u0437\u0443":"\u0413\u043E\u0442\u043E\u0432\u0438\u0442\u0441\u044F\u2026":"\u041C\u0435\u043D\u044E \u0431\u0430\u0440\u0430",E("drink").disabled=Ze.phase==="lower"||Ze.queued==="lower"||!!J?.sending||!!r&&!o,E("swirl").hidden=!i||!Fe()||!Vn,Os(E("swirl"),ra),E("sip").hidden=!i||!Fe()||E("drink").disabled,E("sip").disabled=Ze.phase==="sip"||Ze.queued==="sip")}function Bu(){ct.seat=-1,Fl=Qe(),Mn=null,he()}function R_(){if(!Hs()||dn())return;if(ct.seat>=0){Bu();return}if(Qe()-xn<2.6)return;let i=v_(),t=Je.seats[i];t&&(fn(),tn(""),Object.assign(ct,{seat:i,a:t.a,pitch:t.bar>=0?.43:.135,speed:0}),Fl=Qe(),he(),J?.wake())}function Zp(){if(!Hs()||dn()||Qe()-xn<2.6)return;if(Fe()){Ze.put(),he();return}let i=dm(),t=Je.barSpots[i];if(!t)return;fn(),tn(""),Gs(),t.standing&&(ct.x=t.x,ct.y=t.y),ct.a=-Nt.pi/2,ct.pitch=.284,ct.speed=0,bn=-10;let e=tm();if(e){if(e.spot!==i){let n=Je.barSpots[e.spot];tn((n.standing?"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E":"\u0421\u0442\u0443\u043B")+" "+(n.x<t.x?"\u0441\u043B\u0435\u0432\u0430":"\u0441\u043F\u0440\u0430\u0432\u0430")+" \xB7 "+Math.abs(n.x-t.x).toFixed(1)+" \u043C");return}Vs()-e.start>=_e.serving&&oa({op:"collect"});return}hd("bar",n=>oa({op:"order",kind:n}),()=>Mi(!0)),Fl=Qe(),he(),J?.wake()}function fm(){!Fe()||!Hs()||(Ze.sip(),he())}E("sit").onclick=R_;E("drink").onclick=Zp;E("sip").onclick=fm;E("swirl").onclick=()=>{ra=!ra,he()};function C_(){!Oe()||!Zn()||fe||(Ll=!Ll,he())}E("perspective").onclick=C_;function Du(){!J?.data.peer||J.sending||(Vt==="aim"&&(Vt="walk"),fe=!fe,fn(),fe?(Mr(),he()):Mi(!0))}E("watch").onclick=Du;E("foldMap").onclick=()=>{let i=E("mapBox").classList.toggle("folded");E("foldMap").title=i?"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0443":"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043A\u0430\u0440\u0442\u0443",E("foldMap").setAttribute("aria-label",E("foldMap").title),xr=!0};d_.forEach((i,t)=>i.onclick=()=>{ia=2**(t+1),E("slow").checked=!0,he()});E("slow").onchange=Nl.onchange=he;cs.oninput=he;document.querySelectorAll(".ticks button").forEach(i=>i.onclick=()=>{_r()&&(cs.value=i.textContent,he())});E("center").onclick=()=>{_r()&&(ri=oi=0,he())};function he(){if(xr=!0,!Tt)return;document.pointerLockElement===Ge&&(si.waiting||!m_()||document.hidden||!document.hasFocus())&&Mr();let i=J?.data,t=J&&i.turn===J.me;i?.peer||(fe=!1);let e=Vt==="aim",n=Zn()&&!fe,s=!fe&&dn();E("match").classList.toggle("carrying-darts",!!s),E("dartPanel").hidden=!s,s||(E("dartSight").hidden=!0);let r=we.id?"\u0411\u0435\u043B\u044B\u0439 \u2116 "+we.id:"\u0416\u0451\u043B\u0442\u044B\u0439";E("match").classList.toggle("aiming",e),E("match").classList.toggle("drinking",Fe()&&!fe),E("match").classList.toggle("slow-motion",!!Ue),E("powerBox").hidden=!e&&!Ue,E("spinBox").hidden=!e,E("slow").disabled=!!de,d_.forEach((c,h)=>{Os(c,E("slow").checked&&ia===2**(h+1)),c.disabled=!!de&&!Ue}),E("practice").disabled=!!de,E("multi").disabled=!J&&!!de,E("train").disabled=!!de,E("repeat").hidden=!ve,E("repeat").disabled=!!de,E("resetLabel").textContent=ve?gr?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0432 \u0438\u0433\u0440\u0443":"\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0443":"\u041D\u043E\u0432\u0430\u044F \u0438\u0433\u0440\u0430",E("home").hidden=!im();let o=J&&J.table<0;E("tables").hidden=!o,E("mapInner").hidden=!!o,E("gameType").textContent=e?r:ve?"\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430":o?"\u0412 \u0437\u0430\u043B\u0435 \xB7 "+(i.actors.length+1):J?"\u0421\u0442\u043E\u043B \u2116 "+(J.table+1):"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u0438\u0433\u0440\u0430"+(Tt.table?" \xB7 \u2116 "+(Tt.table+1):""),E("stats").textContent="\u0423\u0434\u0430\u0440\u044B "+He+"   \xB7   \u0417\u0430\u0431\u0438\u0442\u043E "+Jn+" / "+Qt.length,E("selected").textContent=we.dead?"\u2014":r,E("mode").textContent=fe?"\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435":s?"\u0414\u0430\u0440\u0442\u0441":Fe()?_e.drinks[Ze.kind].name+" \u0441\u043E \u043B\u044C\u0434\u043E\u043C":Qe()-xn<2.6?"\u041C\u0435\u043B\u0438\u043C \u043A\u0438\u0439":ct.seat>=0?Je.seats[ct.seat].bar>=0?"\u0423 \u0431\u0430\u0440\u0430":"\u041D\u0430 \u0434\u0438\u0432\u0430\u043D\u0435":{walk:"\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430",aim:"\u041F\u0440\u0438\u0446\u0435\u043B",stroke:"\u0417\u0430\u043C\u0430\u0445",run:Ue?"\u0421\u043B\u043E\u0443-\u043C\u043E \xD71/"+ia:"\u0428\u0430\u0440\u044B \u0432 \u0438\u0433\u0440\u0435",hold:"\u0423\u0434\u0430\u0440 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D",done:"\u0421\u0442\u043E\u043B \u043E\u0447\u0438\u0449\u0435\u043D"}[Vt],E("strength").textContent=(+cs.value).toLocaleString("ru")+" \u0438\u0437 5",cs.disabled=!_r(),E("online").hidden=!J,E("duel").hidden=!J||o,E("perspective").hidden=!n,E("chalk").hidden=!n||ct.seat>=0||Fe()||!!s,E("chalk").disabled=Qe()-xn<2.6,E("smoke").hidden=!n||Fe()||!!s,E("smoke").disabled=Qe()-xn<2.6,E("perspective").title=(Ll?"\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043B\u0438\u0446\u0430":"\u041E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043B\u0438\u0446\u0430")+" \xB7 T",E("perspective").setAttribute("aria-label",E("perspective").title),Os(E("perspective"),Ll),Os(E("smoke"),Qe()-bn<4.6),E("watch").hidden=!i?.peer,E("watchLabel").textContent=fe?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F":"\u0413\u043B\u0430\u0437\u0430\u043C\u0438 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430",Os(E("watch"),fe),E("joystick").hidden=!n,E("stance").hidden=fe||!(e||Ue||Vt==="done"||Vt==="run"&&!J),E("stance").disabled=!!J?.sending,E("stance").textContent=e?Vn?"\u0412\u0441\u0442\u0430\u0442\u044C":"\u0412\u0441\u0442\u0430\u0442\u044C \xB7 Esc":Ue?"\u041A \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435":Vt==="done"?ve?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C":"\u041D\u043E\u0432\u0430\u044F \u0438\u0433\u0440\u0430":us?"\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C":"\u0423\u0441\u043A\u043E\u0440\u0438\u0442\u044C \xD74";let a=ve||He?"\u0412\u044B\u0431\u0435\u0440\u0438 \u0431\u0438\u0442\u043E\u043A":"\u0412\u044B\u0431\u0435\u0440\u0438 \u0436\u0451\u043B\u0442\u044B\u0439 \u0448\u0430\u0440",l=Vn?"\u0421\u0442\u0440\u0435\u043B\u043A\u0438 \u0434\u043B\u044F \u0445\u043E\u0434\u044C\u0431\u044B \xB7 \u0422\u044F\u043D\u0438 \u0434\u043B\u044F \u043E\u0431\u0437\u043E\u0440\u0430":Fs?"Tab \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043E\u0431\u0437\u043E\u0440\u0443":"WASD \u2014 \u0445\u043E\u0434\u0438\u0442\u044C \xB7 \u041B\u041A\u041C \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \xB7 Tab \u2014 \u043A\u0443\u0440\u0441\u043E\u0440";J&&(E("online").textContent="\u0417\u0430\u043B \xB7 "+(i.actors.length+1),E("withdraw").hidden=o,i.tables.forEach((c,h)=>{let u=E("tables").children[h];u.className=c.joined?"taken":c.players.length?"waiting":"",u.textContent=h+1+" \xB7 "+_e.names[h],u.dataset.score=c.joined?c.score.join(" : "):c.players.length?"1 / 2":"\u0421\u0432\u043E\u0431\u043E\u0434\u0435\u043D"}),E("score").textContent=i.score[J.me]+" : "+i.score[1-J.me],E("peer").textContent="\u0421\u0442\u043E\u043B \u2116 "+(J.table+1)+(i.joined?" \xB7 2 / 2":" \xB7 1 / 2"),E("turn").textContent=J.error||(de?"\u0418\u0434\u0451\u0442 \u0443\u0434\u0430\u0440":i.win!==null?i.win===J.me?"\u041F\u043E\u0431\u0435\u0434\u0430!":"\u041F\u043E\u0431\u0435\u0434\u0438\u043B \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A":i.joined?i.peer?J.sending?"\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430\u2026":i.wait?"\u0428\u0430\u0440\u044B \u0432 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438":t?"\u0422\u0432\u043E\u0439 \u0445\u043E\u0434":"\u0425\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430":"\u041F\u0430\u0443\u0437\u0430":"\u0416\u0434\u0451\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430"),E("again").hidden=i.win===null||!!de,E("again").disabled=i.again[J.me]||J.sending||!!i.wait,E("again").textContent=i.again[J.me]?"\u0416\u0434\u0451\u043C \u043E\u0442\u0432\u0435\u0442\u0430":i.again[1-J.me]?"\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u0440\u0435\u0432\u0430\u043D\u0448":"\u0420\u0435\u0432\u0430\u043D\u0448",J.allowed||(a=E("turn").textContent),o&&(a=J.error||"\u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u043C\u0443 \u0441\u0442\u043E\u043B\u0443",l=Vn?"\u041D\u0430\u0436\u043C\u0438 \xAB\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F\xBB":"G \u2014 \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F \xB7 \u0412\u0442\u043E\u0440\u0430\u044F \u0437\u0430\u044F\u0432\u043A\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442 \u0438\u0433\u0440\u0443")),e&&(l=Vn?"\u0422\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u0446\u0435\u043B\u0438\u0442\u044C\u0441\u044F":"\u2190 \u2192 \u2014 \u043F\u0440\u0438\u0446\u0435\u043B \xB7 Shift \u2014 \u0442\u043E\u0447\u043D\u0435\u0435"),de&&(a=Vt==="stroke"?"\u0417\u0430\u043C\u0430\u0445":"\u0423\u0434\u0430\u0440 \u2116 "+He,J||(l=Vn?"":Ue?"\u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u0432\u044B\u0439\u0442\u0438 \u0438\u0437 \u0441\u043B\u043E\u0443-\u043C\u043E":"\u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C")),Vt==="hold"&&(a="\u0423\u0434\u0430\u0440 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D",l=Vn?"":"\u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u043A \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0435"),Vt==="done"&&(a="\u0412\u0441\u0435 \u0448\u0430\u0440\u044B \u0437\u0430\u0431\u0438\u0442\u044B",l=""),vr()&&Zn()&&(a=Je.seats[ct.seat]?.bar===-1?"\u041D\u0430 \u0434\u0438\u0432\u0430\u043D\u0435":"\u0411\u0430\u0440\u043D\u0430\u044F \u0441\u0442\u043E\u0439\u043A\u0430",l=Vn?"\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0434\u043B\u044F \u043E\u0431\u0437\u043E\u0440\u0430":Fs?"Tab \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043E\u0431\u0437\u043E\u0440\u0443":(ct.seat>=0?"WASD \u2014 \u0432\u0441\u0442\u0430\u0442\u044C":"WASD \u2014 \u043E\u0442\u043E\u0439\u0442\u0438")+" \xB7 T \u2014 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0438\u0434",Fe()&&(a=_e.drinks[Ze.kind].name+" \u0441\u043E \u043B\u044C\u0434\u043E\u043C",l=Vn?"\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0434\u043B\u044F \u0433\u043B\u043E\u0442\u043A\u0430 \xB7 \xAB\u041A\u0440\u0443\u0442\u0438\u0442\u044C\xBB \u2014 \u043B\u0451\u0434":Fs?"Tab \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043E\u0431\u0437\u043E\u0440\u0443":"\u041B\u041A\u041C \u2014 \u0433\u043B\u043E\u0442\u043E\u043A \xB7 \u0417\u0430\u0436\u043C\u0438 \u041F\u041A\u041C \u0438 \u043A\u0440\u0443\u0442\u0438 \u043B\u0451\u0434 \xB7 Q \u2014 \u0443\u0431\u0440\u0430\u0442\u044C"),Qe()-xn<2.6&&(a="\u041C\u0435\u043B\u0438\u043C \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0443",l="")),fe&&(a="\u0413\u043B\u0430\u0437\u0430\u043C\u0438 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430",l=Vn?"":"Esc \u0438\u043B\u0438 V \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0441\u0435\u0431\u0435"),yr()&&!document.pointerLockElement&&!si.pending&&Ge.requestPointerLock&&(l="WASD \u0438\u043B\u0438 \u043A\u043B\u0438\u043A \u043F\u043E \u0441\u0442\u043E\u043B\u0443 \u2014 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u043E\u043B\u043D\u044B\u0439 \u043E\u0431\u0437\u043E\u0440 \xB7 Tab \u2014 \u043A\u0443\u0440\u0441\u043E\u0440"),!Vn&&ve&&fr&&(l+=(l?"  \xB7  ":"")+"R \u2014 \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0443\u0434\u0430\u0440"),s&&(a=s.remaining?"\u0414\u0440\u043E\u0442\u0438\u043A\u0438 \u0432 \u0440\u0443\u043A\u0435 \xB7 "+s.remaining+" / 3":s.cancelled?"\u0412\u043E\u0437\u0432\u0440\u0430\u0442 \u0434\u0440\u043E\u0442\u0438\u043A\u043E\u0432":"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0431\u0440\u043E\u0441\u043E\u043A",l=J?.error||(s.remaining?Vn?"\u0422\u044F\u043D\u0438 \u0434\u043B\u044F \u043F\u0440\u0438\u0446\u0435\u043B\u0430 \xB7 \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0434\u043B\u044F \u0431\u0440\u043E\u0441\u043A\u0430":Fs?"Tab \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043E\u0431\u0437\u043E\u0440\u0443":"\u041B\u041A\u041C \u2014 \u0431\u0440\u043E\u0441\u043E\u043A \xB7 Shift \u2014 \u0442\u043E\u0447\u043D\u0435\u0435 \xB7 F \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C":"")),E("hint").textContent=a,E("controls").textContent=l,E("crosshair").hidden=!yr()||Fe()||!!s,E_(),e&&kp(we,ri,oi),Ou()}function WT(){fr={q:(0,Nt.copyBalls)(Qt),id:we.id,shots:He,scored:Jn,returns:Tt.returns.snapshot(),yaw:ni,height:hs,place:{...ct},last:E("last").textContent},He||(sa={place:{...ct},height:hs})}function XT(){if(!(dn()||!ve||J||!fr&&Vt!=="stroke")){if(Vt==="stroke")Vt="aim";else{let i=fr,t=Vt==="aim",e=Vt==="walk"&&(vr()||ct.x!==i.place.x||ct.y!==i.place.y||ct.a!==i.place.a||ct.pitch!==i.place.pitch);Qt=i.q,we=Qt.find(n=>n.id===(t?we.id:i.id)),He=i.shots,Jn=i.scored,E("last").textContent=i.last,!t&&!e&&(ni=i.yaw,hs=i.height,ct={...i.place}),Vt=e?"walk":"aim",fr=null,Tt.returns.resume(i.returns)}Vt==="aim"&&Mr(),de=Ue=null,us=!1,bn=-10,Bl(),fn(),tn(""),he()}}function I_(){if(fe)return;if(!J&&(Vt==="run"||Vt==="hold")){Uu();return}if(!_r())return;if((0,Nt.clearance)(Qt,we,ni,ri,oi)){Ou();return}Gs();let i={...Fu(),power:+cs.value};J?J.send("shoot",i):pm({...i,speed:(0,Nt.speedAt)(i.power)}),(J||!E("slow").checked)&&Mi(!0)}E("hit").onclick=I_;function pm(i,t=null){i={...i,table:Tt.table};let e=!J||i.me===J.me,n=Qt.find(r=>r.id===i.id);if(!n){t&&zu(t,!0);return}Object.assign(n,{x:i.x,y:i.y}),e&&(we=n,bn=-10,fn());let s=t?(0,Nt.clamp)((t.now-i.started)/1e3,0,Nt.contactTime+i.steps*Nt.dt):0;de={aim:i,ball:n,mine:e,data:t,elapsed:0,ticks:0,carry:0,scored:Jn},Vt="stroke",us=!1,he(),s>0&&P_(s)}function qT(){ve&&WT();let i=de.aim;!J&&E("slow").checked&&(Ue={...i}),Vt="run",He++,(0,Nt.strike)(de.ball,i.angle,i.speed,i.side,i.lift),Bs(i.speed,820,.064),he()}function u_(i){let t=0,e=0,n=0,s=0;function r(o){Tt.returns.advance(s*Nt.dt),s=0,Tt.drop(o)}for(let o=0;o<i;o++){s++;let[a,l,c]=(0,Nt.step)(Qt,r);if(t=Math.max(t,a),e=Math.max(e,l),n+=c,de.ticks++,!J&&!(0,Nt.rolling)(Qt))break}Tt.returns.advance(s*Nt.dt),Bs(t,1450,.035),Bs(e,240,.075),n&&Bs(4,110,.25),Jn+=n,n&&he()}function P_(i){let t=de,e=t.elapsed;if(t.elapsed+=i,Vt==="stroke"){if(Tt.returns.advance(Math.min(i,Nt.contactTime-e)),t.elapsed<Nt.contactTime)return;qT(),i=t.elapsed-Nt.contactTime}if(J){let s=Math.min(t.aim.steps,Math.floor((t.elapsed-Nt.contactTime)/Nt.dt));u_(s-t.ticks),t.ticks>=t.aim.steps&&zu(t.data,!1);return}t.carry+=i*(Ue?1/ia:us?4:1);let n=Math.min(40*840-t.ticks,Math.floor(t.carry/Nt.dt));if(u_(n),t.carry-=n*Nt.dt,!(0,Nt.rolling)(Qt)||t.ticks>=40*840){for(let r of Qt)r.u=r.v=r.i=r.j=r.k=0;let s=Jn-t.scored;E("last").textContent="\u0423\u0434\u0430\u0440 \u2116 "+He+" \xB7 "+t.aim.speed.toFixed(2)+" \u043C/\u0441 \xB7 \u0417\u0430\u0431\u0438\u0442\u043E "+s,s&&tn("\u0417\u0430\u0431\u0438\u0442\u043E "+s,1.7),Vt=Ue?"hold":Jn===Qt.length?"done":"walk",de=null,us=!1,he()}}function Jp(){fn(),E("create").hidden=!!J||location.protocol==="file:",E("exitNet").hidden=E("share").hidden=!J,E("notice").textContent="",E("withdraw").hidden=!J||J.table<0,E("lobbyInfo").textContent=J?"\u0412 \u0437\u0430\u043B\u0435 "+(J.data.actors.length+1)+" \u0447\u0435\u043B. \u041F\u043E\u0434\u043E\u0439\u0434\u0438 \u043A \u043E\u0434\u043D\u043E\u043C\u0443 \u0438\u0437 \u0442\u0440\u0451\u0445 \u0441\u0442\u043E\u043B\u043E\u0432 \u0438 \u043D\u0430\u0436\u043C\u0438 G. \u041A\u043E\u0433\u0434\u0430 \u0437\u0430\u043F\u0438\u0448\u0443\u0442\u0441\u044F \u0434\u0432\u043E\u0435, \u043F\u0435\u0440\u0432\u044B\u043C \u0440\u0430\u0437\u0431\u0438\u0432\u0430\u0435\u0442 \u0442\u043E\u0442, \u043A\u0442\u043E \u0437\u0430\u043F\u0438\u0441\u0430\u043B\u0441\u044F \u0440\u0430\u043D\u044C\u0448\u0435.":location.protocol==="file:"?"\u0414\u043B\u044F \u0441\u0435\u0442\u0435\u0432\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0430\u0434\u0440\u0435\u0441 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043D\u043E\u0433\u043E \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u041A\u043B\u0443\u0431\u0430 68. \u0418\u0437 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0444\u0430\u0439\u043B\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043E\u0434\u0438\u043D\u043E\u0447\u043D\u0430\u044F \u0438\u0433\u0440\u0430.":"\u0421\u043E\u0437\u0434\u0430\u0439 \u0437\u0430\u043B \u0438 \u043F\u043E\u0434\u0435\u043B\u0438\u0441\u044C \u0441\u0441\u044B\u043B\u043A\u043E\u0439. \u0413\u043E\u0441\u0442\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E \u0433\u0443\u043B\u044F\u044E\u0442 \u043F\u043E \u043A\u043B\u0443\u0431\u0443. \u0417\u0430 \u0442\u0440\u0435\u043C\u044F \u0441\u0442\u043E\u043B\u0430\u043C\u0438 \u043C\u043E\u0433\u0443\u0442 \u043F\u0430\u0440\u0430\u043B\u043B\u0435\u043B\u044C\u043D\u043E \u0438\u0434\u0442\u0438 \u0442\u0440\u0438 \u043F\u0430\u0440\u0442\u0438\u0438.",Oi.open||Oi.showModal()}E("online").onclick=E("multi").onclick=Jp;E("dismiss").onclick=()=>Oi.close();E("copy").onclick=async()=>{E("invite").select();try{await navigator.clipboard.writeText(E("invite").value),E("notice").textContent="\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430"}catch{E("notice").textContent="\u041D\u0430\u0436\u043C\u0438 Ctrl+C, \u0447\u0442\u043E\u0431\u044B \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443"}};E("again").onclick=()=>J?.send("again");function zu(i,t){let e=i.last;if(de=Ue=null,Vt="walk",us=!1,Qt=i.q,He=i.shots,Jn=Qt.filter(n=>n.dead).length,we=Qt.find(n=>!n.dead&&n.id===e?.id)||Qt.find(n=>!n.dead)||Qt[0],t)Tt.returns.restore(Qt,i.now);else for(let n of Tt.returns.items.keys())if(!Qt.some(s=>s.id===n&&s.dead)){Tt.returns.restore(Qt,i.now);break}ri=oi=0,He||(cs.value=4,fe=!1),E("last").textContent=e?"\u2116 "+He+" \xB7 "+(e.me===i.me?"\u0422\u044B":"\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A")+" \xB7 "+(e.contact?e.drops?"\u0417\u0430\u0431\u0438\u0442\u043E "+e.drops:"\u041C\u0438\u043C\u043E":"\u041D\u0435\u0442 \u043A\u0430\u0441\u0430\u043D\u0438\u044F \xB7 \u0448\u0442\u0440\u0430\u0444"):"",tn(i.win!==null?i.win===i.me?"\u041F\u043E\u0431\u0435\u0434\u0430!":"\u041F\u043E\u0431\u0435\u0434\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430":"",i.win===null?0:3),he()}function YT(i,t,e){if(!J)return;Tt.sync(i),i.collected&&b_(i.collected);let n=t.table!==i.table;n&&(de=Ue=Mn=hr=null,fe=!1,Vt="walk",ri=oi=He=Jn=0,Qt=(0,Nt.rack)(),we=Qt[0],E("last").textContent="",El.open&&El.close(),fn()),i.busySeat>=0&&i.busySeat===ct.seat?(Bu(),tn("\u041C\u0435\u0441\u0442\u043E \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u043E")):i.busyBar>=0&&i.busyBar===Ze.index&&(Bl(),he(),tn("\u042D\u0442\u043E\u0442 \u0441\u0442\u0430\u043A\u0430\u043D \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442"));let s=!t.joined&&i.joined;(s||i.actors.length&&!t.actors.length)&&Oi.open&&Oi.close(),!J.theme&&Ul!==i.theme&&Ol(i.theme),i.table>=0&&(n||i.rev!==t.rev)?(El.open&&El.close(),!n&&i.last&&i.shots===He+1&&i.rev===t.rev+1&&!de?pm(i.last,i):zu(i,!0)):(n||e||s||t.peer!==i.peer||!!t.wait!=!!i.wait||t.again.join()!==i.again.join()||t.actors.length!==i.actors.length||i.tables.some((r,o)=>r.rev!==t.tables[o].rev||r.players.length!==t.tables[o].players.length))&&he(),s&&tn(i.me===0?"\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430\u0441\u044C \xB7 \u0422\u0432\u043E\u0439 \u0440\u0430\u0437\u0431\u043E\u0439":"\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0430\u0447\u0430\u043B\u0430\u0441\u044C \xB7 \u0420\u0430\u0437\u0431\u0438\u0432\u0430\u0435\u0442 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A")}async function L_(i){if(!(J||de||Xp)){Xp=!0,Jp(),E("notice").textContent="\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026",E("create").disabled=E("dismiss").disabled=!0,Oi.oncancel=t=>t.preventDefault();try{J=await Lu.connect(i,{presence:hm,aim:()=>Vt==="aim"?Fu():null,packet:YT,changed:he},Ul),E("invite").value=location.href,na=ii?am():null,ve=gr=null,ii&&(Cl[Tt.table]=na),Tt.offline(),la(),ii=!0,Nl.checked=!0,E("slow").checked=!1,Ol(J.data.theme),document.body.classList.add("net");let t=J.data;if(Tt.sync(t),t.table>=0&&t.opening&&t.last?(Qt=t.opening,we=Qt.find(e=>e.id===t.last.id),He=t.shots-1,Jn=Qt.filter(e=>e.dead).length,Tt.returns.restore(Qt,t.last.started),pm(t.last,t)):t.table>=0&&zu(t,!0),t.self){let{x:e,y:n,a:s,pitch:r,seat:o=-1}=t.self;Object.assign(ct,{x:e,y:n,a:s,pitch:r,seat:o})}ai("game"),i||J.data.joined?Oi.close():Jp(),J.wake()}catch(t){E("notice").textContent=t.rule?t.message:"\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0438\u0433\u0440\u043E\u0432\u044B\u043C \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0430\u0434\u0440\u0435\u0441 \u0438 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430."}finally{Xp=!1,E("create").disabled=E("dismiss").disabled=!1,Oi.oncancel=null}}}E("create").onclick=()=>{Gs(),L_(null)};E("exitNet").onclick=()=>{if(!(J.data.win===null&&J.data.joined&&!confirm("\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0437\u0430\u043B\u0430? \u0422\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u0441\u044F."))){J.close(),J=hr=null,Qp=[],fe=!1,Tt.offline();for(let[i,t]of Cl.entries())t&&(Tt.tables[i].q=t.q,Tt.tables[i].returns.resume(t.returns));Oi.close(),document.body.classList.remove("net"),ii=!!na,na?lm(na):la(),na=null,Ol((0,jp.themeId)(Hi("theme","night"))),ai("menu")}};function Dl(i,t,e=!1,n=""){if(Fl=Qe(),!Oe()){Kn.turn+=i*.009;return}if(fe)return;if(Zn()){if(em())return;if(Fe()&&(aa||ra||n==="mouse"&&Fs)){Ze.move(i,t,(0,Nt.clamp)(Math.min(innerWidth,innerHeight)*.092,36,92));return}let r=n==="mouse"?qp.look/100:1;dn()&&(r*=e||je.Shift?.085:n==="touch"?.44:.68),ct.a+=i*.0046*r,ct.pitch=(0,Nt.clamp)(ct.pitch+t*.004*r,-1.05,1.39),xr=!0,Mn=null;return}if(!_r())return;let s=(e?.12:1)*(n==="mouse"?qp.aim/100:1);ni+=i*37e-5*s,hs=(0,Nt.clamp)(hs-t*46e-5*s,.108,.342),Ou()}function KT(i){if(fe)return;let t=+!!je.ArrowRight-!!je.ArrowLeft,e=+!!je.ArrowDown-!!je.ArrowUp;(t||e)&&Dl(t*i*(Zn()?373:676),e*i*(Zn()?312:630),je.Shift);let n=+!!je.KeyD-!!je.KeyA,s=+!!je.KeyW-!!je.KeyS;if(ct.walking=!1,!Zn()||!(n||s)||em()||Fe()&&Ze.phase==="raise"&&Ze.time<.92)return;ct.seat>=0&&Bu();let r=(0,Je.walkSpeed)(s,je.Shift),o=Math.cos(ct.a),a=Math.sin(ct.a),l=i*r/Math.max(1,(0,Nt.hyp)(n,s)),c=ct.x,h=ct.y;(0,Je.walk)(ct,l*(s*o-n*a),l*(s*a+n*o),Tt.service.doorGap),ct.walking=ct.x!==c||ct.y!==h;let u=ct.x-c,d=ct.y-h,f=(0,Nt.hyp)(u,d)||1;ct.left=(u*a-d*o)/f,ct.forward=(u*o+d*a)/f,ct.slow=!!je.Shift,ct.speed=ct.walking?f/i:0,Mn=null}Ge.onwheel=i=>{if(i.preventDefault(),!Oe())Kn.turn+=i.deltaY*.004;else{let t=i.deltaMode?22:1;Dl(t*i.deltaX,t*i.deltaY,i.shiftKey)}};Ge.oncontextmenu=i=>i.preventDefault();Ge.onpointerdown=i=>{if(!(!Tt||i.isPrimary===!1&&(i.pointerType!=="touch"||Ke))){if(yr()){if(i.button===2&&Fe()){aa=!0;return}if(i.button===0){if(si.waiting&&Ge.requestPointerLock){Mi(!0);return}dn()?ku():Fe()?fm():um(Tt.pick(Tt.width/2,Tt.height/2)),yr()&&!document.pointerLockElement&&Mi(!0)}return}Ge.setPointerCapture(i.pointerId),Ke={id:i.pointerId,x:i.clientX,y:i.clientY,len:0,pick:i.button===0&&eo(),dart:i.button===0&&!!dn()&&!fe,sip:i.button===0&&Fe()&&!fe,rev:J?.data.rev}}};Ge.onpointermove=i=>{if(!Tt)return;if(yr()){if(i.pointerType!=="mouse"||si.waiting||document.hidden||!document.hasFocus())return;let n=document.pointerLockElement===Ge;if(!n&&si.pending)return;let s=i.getCoalescedEvents?.(),r=aa?1:qp.look/100;for(let o of s?.length?s:[i]){let a=si.motion.sample(o,n,Tt.width,Tt.height,r);a&&Dl(a[0],a[1],!1,"mouse")}return}if(!Ke||Ke.id!==i.pointerId){eo()?(Mn=Tt.pick(...Tr(Ge,i)),!ve&&!He&&Mn?.id!==0&&(Mn=null),Ge.style.cursor=Mn?"pointer":""):Ge.style.cursor="";return}if(i.pointerType==="mouse"&&!i.buttons){sm();return}let t=i.clientX-Ke.x,e=i.clientY-Ke.y;Ke.len+=(0,Nt.hyp)(t,e),Ke.x=i.clientX,Ke.y=i.clientY,Ke.len>3&&(!Oe()||!Zn()||Vn||Ke.sip||Ke.dart)&&Dl(t,e,i.shiftKey,i.pointerType)};Ge.onpointerleave=()=>{Mn=null,Ge.style.cursor="",si.motion.reset()};Ge.onpointercancel=Ge.onlostpointercapture=i=>{Ke?.id===i.pointerId&&(Ke=null)};Ge.onpointerup=i=>{if(i.button===2&&(aa=!1),!Ke||Ke.id!==i.pointerId)return;let t=Ke;if(Ke=null,t.dart&&t.len+(0,Nt.hyp)(i.clientX-t.x,i.clientY-t.y)<=5){ku();return}if(t.sip&&t.len+(0,Nt.hyp)(i.clientX-t.x,i.clientY-t.y)<=5){fm();return}!t.pick||t.len+(0,Nt.hyp)(i.clientX-t.x,i.clientY-t.y)>4||t.rev!==J?.data.rev||um(Tt.pick(...Tr(Ge,i)))};o_.onpointerdown=i=>{i.button===0&&i.isPrimary!==!1&&eo()&&um(n_(...Tr(o_,i)))};function D_(i){_r()&&([ri,oi]=s_(...Tr(Pl,i)),kp(we,ri,oi),Ou())}Pl.onpointerdown=i=>{Pl.setPointerCapture(i.pointerId),D_(i)};Pl.onpointermove=i=>{Pl.hasPointerCapture(i.pointerId)&&D_(i)};for(let i of document.querySelectorAll("[data-walk]"))i.onpointerdown=t=>{t.preventDefault(),i.setPointerCapture(t.pointerId),je[i.dataset.walk]=!0,i.classList.add("pressed")},i.onpointerup=i.onlostpointercapture=i.onpointercancel=()=>{je[i.dataset.walk]=!1,i.classList.remove("pressed")};window.onkeydown=i=>{if(!(!Tt||mr()||i.ctrlKey||i.altKey||i.metaKey)){if(!Oe()){i.key==="Escape"&&(to()==="wardrobe"?(Kn.cancel(),ai("menu")):ii&&ai("game")),to()==="wardrobe"&&i.code==="KeyC"&&!i.repeat&&Kp();return}if(i.key==="Tab"&&Zn()&&!fe){i.preventDefault(),i.repeat||Mi(Fs);return}if(i.key==="Escape"||i.code==="KeyF"){if(i.preventDefault(),i.repeat)return;E("quick").hidden?fe?Du():Vt==="aim"||Ue?Uu():dn()?S_():i.code==="KeyF"&&(0,_e.fixtureAt)(ct)&&ct.seat<0?w_():ct.seat>=0?Bu():Fe()?Zp():i.key==="Escape"&&x_():kl(!1);return}if(i.code==="KeyR"&&ve){i.preventDefault(),i.repeat||XT();return}if(i.code==="KeyV"&&!i.repeat){Du();return}if(i.code==="KeyE"&&!i.repeat){R_();return}if(i.code==="KeyG"&&!i.repeat){A_();return}if(i.code==="KeyB"&&!i.repeat){M_();return}if(i.code==="KeyQ"&&!i.repeat){Zp();return}if(i.code==="KeyC"&&!i.repeat){Kp();return}if(i.code==="KeyT"&&!i.repeat){C_();return}if(/^Key[WASD]$/.test(i.code)){i.preventDefault(),i.repeat||(fe&&Du(),(Vt==="aim"||Ue)&&Uu(),yr()&&si.request()),je[i.code]=!0,je.Shift=i.shiftKey;return}if(i.key.startsWith("Arrow")||i.code==="Space"){if(i.preventDefault(),i.repeat)return;i.code==="Space"?dn()?ku():I_():(je[i.key]=!0,Dl(4*((i.key==="ArrowRight")-(i.key==="ArrowLeft")),8*((i.key==="ArrowDown")-(i.key==="ArrowUp")),i.shiftKey))}i.key==="Shift"&&(je.Shift=!0)}};window.onkeyup=i=>{je[i.key]=je[i.code]=!1};document.addEventListener("focusin",()=>{mr()&&(fn(),Mr())});window.onresize=()=>{si.motion.reset(),Tt?.resize(),Nu?.size(),he(),El.open&&jr()};function $p(i){let t=i/1e3,e=Math.max(0,t-Il),n=Math.min(.11,e);if(Il=t,Yp&&t>Yp&&tn(""),!J&&(ur.orders.length||ur.record||ur.dartSets.length)&&(0,_e.tidy)(ur,i),Oe()&&E("dartPanel").hidden===!!(!fe&&dn())&&he(),xn>-10&&t-xn>=2.6&&(xn=-10,he()),Oe()&&!mr()&&E("quick").hidden&&KT(n),J){let u=new Map;for(let d of Tt.tables)d.id!==J.table&&d.advance(t*1e3+J.clock,n,u);({peer:hr,others:Qp}=J.sample(t,n,u))}else if(Oe())for(let u of Tt.tables)u.id!==Tt.table&&u.returns.advance(n);if((J||Oe())&&(de?P_(J?e:Math.min(e,.5)):Tt.table>=0&&Tt.returns.advance(n)),bn>-10&&t-bn>=4.6&&(bn=-10,Os(E("smoke"),!1)),Fe()){let u=Ze.phase;Ze.step(n),u!==Ze.phase&&(Fe()||Bl(),he())}let s=pr().record;if((s||a_.source)&&a_.update(Us,Tt.records,s,Vs(),fe&&hr?hr:ct,ks||!Oe()||document.hidden),dr.kind&&dr.tick(t,n),to()==="wardrobe"){let u=t-Kn.preview<4.6;E("previewAction").getAttribute("aria-pressed")!==String(u)&&Os(E("previewAction"),u)}let r=ct.walking||t-Fl<.72||fe&&hr?.walking,o=Nu.frameRate(Oe(),mr()&&!dr.kind);if(!Nu.paint(t,o,r)){requestAnimationFrame($p);return}let a=Math.min(.18,t-c_);c_=t;let l=y_(t);if(Oe()&&(E_(),og(tm(),s,l.stamp)),E("crosshair").hidden=!yr()||Fe()||!!dn(),yr()){let u=eo()?Tt.pick(Tt.width/2,Tt.height/2):null;Mn=u&&(ve||He||u.id===0)?u:null,E("crosshair").classList.toggle("over",!!Mn)}let c=Mn?.id&&eo()?Mn.id:null,h=E("hoverNumber");h.hidden=!c,c&&h.textContent!=="\u2116 "+c&&(h.textContent="\u2116 "+c),Oe()&&!dr.kind&&(xr||t-l_>.05&&(de||J||ct.walking))&&(l_=t,xr=!1,Tt.table>=0&&i_(Qt,(0,_e.onCloth)(Tt.table,l.local),l.peer&&(0,_e.onCloth)(Tt.table,l.peer),Rl,l.highlight,!!J)),Tt.render(l,t,a),Oe()&&VT.render(!fe&&dn(),pr().darts,l.stamp,ct,Tt.camera,!!J?.sending),requestAnimationFrame($p)}async function ZT(){Ol(Ul),p_(),Tt=await Jx(Ge),Nu=new Au(Tt),ai("menu"),Il=Qe(),Tt.render(y_(Il),Il,0),E("loading").hidden=!0,requestAnimationFrame($p);function i(){let t=/^#table=([a-f0-9]{24})$/.exec(location.hash);t&&location.protocol!=="file:"&&L_(t[1])}window.addEventListener("hashchange",i),i()}ZT().catch(i=>{console.error(i),E("loading").innerHTML="<strong>\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u043B</strong><p>\u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E WebGL 2 \u0438 \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B, \u0430 \u043F\u0430\u043F\u043A\u0430 public \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0440\u044F\u0434\u043E\u043C \u0441 \u0438\u0433\u0440\u043E\u0439.</p>"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
