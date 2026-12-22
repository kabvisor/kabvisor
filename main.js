(function(){'use strict';
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;

/* theme toggle */
var tb=$('#theme');tb.addEventListener('click',function(){var n=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem('kv-theme',n)}catch(e){}tb.setAttribute('aria-pressed',n==='dark')});
tb.setAttribute('aria-pressed',document.documentElement.getAttribute('data-theme')==='dark');

/* mobile menu */
var bgr=$('#bgr'),mn=$('#mn');bgr.addEventListener('click',function(){var o=mn.classList.toggle('open');bgr.setAttribute('aria-expanded',o)});
$$('a',mn).forEach(function(a){a.addEventListener('click',function(){mn.classList.remove('open');bgr.setAttribute('aria-expanded',false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){mn.classList.remove('open');bgr.setAttribute('aria-expanded',false)}});

/* scroll progress + active nav */
var pg=$('#pg');function prog(){var h=document.documentElement;pg.style.transform='scaleX('+(h.scrollTop/(h.scrollHeight-h.clientHeight||1))+')'}addEventListener('scroll',prog,{passive:true});prog();
var links={};$$('nav.mn a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)Object.keys(links).forEach(function(k){links[k].classList.toggle('cur',k===e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
Object.keys(links).forEach(function(k){var el=document.getElementById(k);if(el)so.observe(el)});

/* reveal + counters */
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.18});$$('.rv,.of').forEach(function(x){ro.observe(x)});
$$('[data-count]').forEach(function(el){var to=+el.dataset.count,done=false;new IntersectionObserver(function(es,ob){if(es[0].isIntersecting&&!done){done=true;ob.disconnect();if(reduce){el.textContent=to;return}var t0=performance.now();(function f(t){var p=Math.min((t-t0)/1100,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}}).observe(el)});

/* navigator */
var REG={na:'North America',la:'Latin America',eu:'Europe',tr:'Türkiye',gu:'Gulf',as:'Asia',wa:'West Africa',ea:'East Africa',sa:'Southern Africa'};
var NEED={enter:{o:'Market Entry Diagnostic',w:'2–3 weeks',b:['A scan of the {r} market: demand, competition, regulation','A go/no-go recommendation','Partner and stakeholder pointers']},
brand:{o:'Brand & Messaging Sprint',w:'3–4 weeks',b:['Positioning for the {r} market','Core messaging and identity','A launch communication outline']},
plan:{o:'Strategic Plan',w:'4–8 weeks',b:['A roadmap and KPIs for the {r} market','An execution plan with owners and milestones','An executive briefing']}};
var sel={r:null,n:null},out=$('#out');
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function render(){out.textContent='';if(!sel.r||!sel.n){out.appendChild(el('p','', 'Pick a region and a need to see the engagement we would suggest as a starting point.'));return}
var n=NEED[sel.n],r=REG[sel.r];out.appendChild(el('span','tag','SUGGESTED START · '+n.w.toUpperCase()));out.appendChild(el('h3','',n.o+' · '+r));
var ul=el('ul');n.b.forEach(function(b){ul.appendChild(el('li','',b.replace('{r}',r)))});out.appendChild(ul);
var a=el('a','btn sm','Discuss this with us');a.href='#contact';a.addEventListener('click',function(){prefill(n.o,r)});out.appendChild(a);out.classList.remove('in');void out.offsetWidth;out.classList.add('in')}
function group(sel_,key){$$(sel_+' .chip').forEach(function(b){b.addEventListener('click',function(){$$(sel_+' .chip').forEach(function(x){x.setAttribute('aria-pressed',x===b)});sel[key]=b.dataset.v;render()})})}
group('#g-r','r');group('#g-n','n');render();

/* corridors map */
var CD={na:'Entry strategy and partner search for the United States and Canada.',la:'Market scans and partner identification across Latin America.',eu:'Positioning and go-to-market support between Morocco and European markets.',tr:'Trade and policy analysis along the Morocco–Türkiye corridor, including the free trade agreement.',gu:'Stakeholder mapping and partnerships across the Gulf states.',as:'Market scans and partner identification across East, South and Southeast Asia.',wa:'Entry into West African markets from a Moroccan base.',ea:'Market entry and partner search across East Africa.',sa:'Market entry and partner search across Southern Africa.'};
var cr=$$('.cr'),cc=$$('#g-c .chip'),cd=$('#cd'),cb=$('#cbtn');var ck=null,gp=null;
function pick(k){ck=k;if(gp)gp(k);cr.forEach(function(x){x.classList.toggle('on',x.dataset.k===k)});cc.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.v===k)});cd.textContent=CD[k];cb.hidden=false}
cr.forEach(function(x){['mouseenter','focus','click'].forEach(function(ev){x.addEventListener(ev,function(){pick(x.dataset.k)})})});cc.forEach(function(x){x.addEventListener('click',function(){pick(x.dataset.v)})});
cb.addEventListener('click',function(){prefill('Market Entry Diagnostic',REG[ck])});

/* services tabs */
var tabs=$$('.tl button'),pns=$$('.pn');tabs.forEach(function(b,i){b.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-selected',x===b)});pns.forEach(function(p,j){p.hidden=j!==i})})});

/* offers */
$$('.of').forEach(function(b){b.addEventListener('click',function(){$$('.of').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$('#of-act').hidden=false;$('#of-act').dataset.o=b.dataset.o;$('#of-name').textContent=b.dataset.o})});
$('#of-act').addEventListener('click',function(){prefill(this.dataset.o,null)});

/* work filter */
$$('#g-w .chip').forEach(function(b){b.addEventListener('click',function(){$$('#g-w .chip').forEach(function(x){x.setAttribute('aria-pressed',x===b)});$$('.cd').forEach(function(c){c.hidden=b.dataset.v!=='all'&&c.dataset.t!==b.dataset.v})})});

/* process line */
var pr=$('.pr'),pl=$$('li',pr);function pp(){var r=pr.getBoundingClientRect(),vh=innerHeight,p=Math.max(0,Math.min(1,(vh*.75-r.top)/(r.height+vh*.15)));pr.style.setProperty('--p',reduce?1:p.toFixed(3));pl.forEach(function(l,i){l.classList.toggle('on',p>=i/pl.length+.04||reduce)})}addEventListener('scroll',pp,{passive:true});pp();


/* living background: drifting corridor network */
(function(){var c=$('#bgc'),x=c.getContext('2d'),W,H,D,P=[],pulses=[],m={x:-999,y:-999},sc=0,last=0,hid=false,fa=0,fc=0;
function rs(){D=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0);var n=Math.max(26,Math.min(78,Math.round(W*H/21000)));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,z:.35+Math.random()*.65,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,hub:Math.random()<.07})}
function py(p){var y=(p.y-sc*p.z*.28)%H;return y<0?y+H:y}
function draw(t){if(hid){requestAnimationFrame(draw);return}var dt=Math.min(t-last,50);last=t;fa+=dt;if(++fc===90){if(fa/fc>26&&P.length>22)P.length=Math.round(P.length*.75);fa=fc=0}x.clearRect(0,0,W,H);var dark=document.documentElement.getAttribute('data-theme')==='dark',rgb=dark?'110,165,255':'31,95,191',a=dark?.3:.24,L=150,i,j,p,q;
for(i=0;i<P.length;i++){p=P[i];if(!reduce){p.x+=p.vx*dt*.06*p.z*8;p.y+=p.vy*dt*.06*p.z*8}if(p.x<-20)p.x=W+20;if(p.x>W+20)p.x=-20;p.px=p.x;p.py=py(p)}
for(i=0;i<P.length;i++){p=P[i];for(j=i+1;j<P.length;j++){q=P[j];var dx=p.px-q.px,dy=p.py-q.py,d=Math.sqrt(dx*dx+dy*dy);if(d<L){x.strokeStyle='rgba('+rgb+','+((1-d/L)*a).toFixed(3)+')';x.lineWidth=.9;x.beginPath();x.moveTo(p.px,p.py);x.lineTo(q.px,q.py);x.stroke()}}
var mx=p.px-m.x,my=p.py-m.y,md=Math.sqrt(mx*mx+my*my);if(md<190){x.strokeStyle='rgba(215,38,61,'+((1-md/190)*.5).toFixed(3)+')';x.lineWidth=1;x.beginPath();x.moveTo(p.px,p.py);x.lineTo(m.x,m.y);x.stroke()}
x.fillStyle=p.hub?'rgba(215,38,61,.75)':'rgba('+rgb+','+(.35+p.z*.4).toFixed(2)+')';x.beginPath();x.arc(p.px,p.py,p.hub?3.2:1.5+p.z*1.3,0,6.283);x.fill()}
if(!reduce){if(Math.random()<.02&&pulses.length<8){var s=P[Math.random()*P.length|0],e=null,bd=L;for(j=0;j<P.length;j++){var o=P[j];if(o===s)continue;var ddx=s.px-o.px,ddy=s.py-o.py,dd=Math.sqrt(ddx*ddx+ddy*ddy);if(dd<bd&&dd>40){bd=dd;e=o}}if(e)pulses.push({s:s,e:e,t:0})}
for(i=pulses.length-1;i>=0;i--){var u=pulses[i];u.t+=dt/900;if(u.t>=1){pulses.splice(i,1);continue}var px=u.s.px+(u.e.px-u.s.px)*u.t,pyy=u.s.py+(u.e.py-u.s.py)*u.t;x.fillStyle='rgba(215,38,61,'+(.9*(1-Math.abs(u.t-.5)*1.2)).toFixed(2)+')';x.beginPath();x.arc(px,pyy,2.6,0,6.283);x.fill()}}
if(!reduce)requestAnimationFrame(draw)}
rs();addEventListener('resize',function(){rs();if(reduce)draw(0)});addEventListener('scroll',function(){sc=window.scrollY;if(reduce)draw(0)},{passive:true});addEventListener('mousemove',function(e){m.x=e.clientX;m.y=e.clientY},{passive:true});addEventListener('mouseleave',function(){m.x=m.y=-999});
document.addEventListener('visibilitychange',function(){hid=document.hidden});draw(0)})();

/* footer logo reveal */
var ft=$('#ft');new IntersectionObserver(function(es,ob){if(es[0].isIntersecting){ft.classList.add('in');ob.disconnect()}},{threshold:.25}).observe(ft);


/* 3D globe */
(function(){var cv=$('#globe'),gl=$('#gl'),g=cv.getContext('2d'),flat=$('#flat'),RAD=Math.PI/180;
var DEST={na:[-74,40.7],la:[-47.9,-15.8],eu:[2.3,48.9],tr:[29,41],gu:[55.3,25.2],as:[103.8,1.3],wa:[-4,5.3],ea:[36.8,-1.3],sa:[28,-26]},HUB=[-7,31];
function vec(lo,la){var c=Math.cos(la*RAD);return[c*Math.sin(lo*RAD),Math.sin(la*RAD),c*Math.cos(lo*RAD)]}
var LX,LY,LZ,MX,MY,MZ,NL=0,NM=0,AR={},DV={},HV=vec(HUB[0],HUB[1]);
function build(){var MW=1000,MH=389,o=document.createElement('canvas');o.width=MW;o.height=MH;var oc=o.getContext('2d',{willReadFrequently:true});
oc.fill(new Path2D($('#landp').getAttribute('d')));var ld=oc.getImageData(0,0,MW,MH).data;oc.clearRect(0,0,MW,MH);oc.fill(new Path2D($('#morp').getAttribute('d')));var md=oc.getImageData(0,0,MW,MH).data;
function at(d,lo,la){var x=Math.round((lo+170)*2.857),y=Math.round((78-la)*2.857);return x>=0&&x<MW&&y>=0&&y<MH&&d[(y*MW+x)*4+3]>127}
var a=[],m=[],step=1.7,la,lo,c,ls,v;
for(la=-58;la<=78;la+=step){c=Math.cos(la*RAD);ls=step/Math.max(c,.22);for(lo=-180;lo<180;lo+=ls)if(at(ld,lo,la)&&!at(md,lo,la)){v=vec(lo,la);a.push(v[0],v[1],v[2])}}
for(la=20.8;la<=36;la+=.55)for(lo=-17.2;lo<=-1.2;lo+=.55)if(at(md,lo,la)){v=vec(lo,la);m.push(v[0],v[1],v[2])}
LX=new Float32Array(a);NL=a.length/3;MX=new Float32Array(m);NM=m.length/3;
Object.keys(DEST).forEach(function(k){var d=vec(DEST[k][0],DEST[k][1]);DV[k]=d;var dot=Math.max(-1,Math.min(1,HV[0]*d[0]+HV[1]*d[1]+HV[2]*d[2])),om=Math.acos(dot),so=Math.sin(om),h=.05+.2*om/Math.PI,pts=[];
for(var i=0;i<=56;i++){var t=i/56,s1=Math.sin((1-t)*om)/so,s2=Math.sin(t*om)/so,r=1+h*Math.sin(Math.PI*t);pts.push((s1*HV[0]+s2*d[0])*r,(s1*HV[1]+s2*d[1])*r,(s1*HV[2]+s2*d[2])*r)}AR[k]=pts})}
build();
var W=1,H=1,D=1,cx=0,cy=0,R=1,lam=-5,phi=18,sel=null,follow=false,vis=false,run=false,drag=false,lx=0,ly=0,vl=0,moved=0,nodes=[];
var bx=[],by=[];for(var b=0;b<4;b++){bx.push(new Float32Array(NL));by.push(new Float32Array(NL))}
function size(){D=Math.min(window.devicePixelRatio||1,W<600?1.5:2);W=gl.clientWidth;H=gl.clientHeight;cv.width=W*D;cv.height=H*D;g.setTransform(D,0,0,D,0,0);R=Math.min(W*.46,H*.46);cx=W/2;cy=H/2;req()}
new ResizeObserver(size).observe(gl);
function rot(p,cl,sl,cp,sp){var x1=p[0]*cl-p[2]*sl,z1=p[0]*sl+p[2]*cl;return[x1,p[1]*cp-z1*sp,p[1]*sp+z1*cp]}
function draw(t){var dark=true,cl=Math.cos(lam*RAD),sl=Math.sin(lam*RAD),cp=Math.cos(phi*RAD),sp=Math.sin(phi*RAD),i,k,j,cnt=[0,0,0,0];
g.clearRect(0,0,W,H);
var gr=g.createRadialGradient(cx,cy,R*.92,cx,cy,R*1.28);gr.addColorStop(0,'rgba(76,141,255,.28)');gr.addColorStop(1,'rgba(76,141,255,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R*1.28,0,6.2832);g.fill();
gr=g.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);gr.addColorStop(0,'#1d4f9f');gr.addColorStop(.6,'#0b2a63');gr.addColorStop(1,'#051634');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,6.2832);g.fill();
g.strokeStyle='rgba(120,170,255,.09)';g.lineWidth=1;g.beginPath();
for(var lo=-180;lo<180;lo+=30){var up=false;for(var la=-80;la<=80;la+=8){var q=rot(vec(lo,la),cl,sl,cp,sp);if(q[2]>0){var X=cx+R*q[0],Y=cy-R*q[1];up?g.lineTo(X,Y):g.moveTo(X,Y);up=true}else up=false}}
for(var la2=-60;la2<=60;la2+=30){up=false;for(lo=-180;lo<=180;lo+=8){q=rot(vec(lo,la2),cl,sl,cp,sp);if(q[2]>0){X=cx+R*q[0];Y=cy-R*q[1];up?g.lineTo(X,Y):g.moveTo(X,Y);up=true}else up=false}}g.stroke();
for(i=0;i<NL;i++){var px=LX[i*3],py=LX[i*3+1],pz=LX[i*3+2],x1=px*cl-pz*sl,z1=px*sl+pz*cl,z2=py*sp+z1*cp;if(z2>0){var bk=z2*4|0;if(bk>3)bk=3;bx[bk][cnt[bk]]=cx+R*x1;by[bk][cnt[bk]++]=cy-R*(py*cp-z1*sp)}}
var s=R/300;for(k=0;k<4;k++){g.fillStyle='rgba(165,200,255,'+(.22+k*.2).toFixed(2)+')';g.beginPath();var rr=(.7+k*.3)*s*1.25;for(j=0;j<cnt[k];j++){g.moveTo(bx[k][j]+rr,by[k][j]);g.arc(bx[k][j],by[k][j],rr,0,6.2832)}g.fill()}
g.fillStyle='rgba(255,84,104,.95)';g.beginPath();for(i=0;i<NM;i++){px=MX[i*3];py=MX[i*3+1];pz=MX[i*3+2];x1=px*cl-pz*sl;z1=px*sl+pz*cl;z2=py*sp+z1*cp;if(z2>0){X=cx+R*x1;Y=cy-R*(py*cp-z1*sp);g.moveTo(X+1.5*s*1.3,Y);g.arc(X,Y,1.5*s*1.3,0,6.2832)}}g.fill();
nodes=[];var keys=Object.keys(DEST);
for(i=0;i<keys.length;i++){k=keys[i];var A=AR[k],on=k===sel,up2=false,n=A.length/3;g.strokeStyle=on?'rgba(180,212,255,.95)':'rgba(110,165,255,.5)';g.lineWidth=on?2.6:1.4;g.beginPath();
for(j=0;j<n;j++){var r0=Math.sqrt(A[j*3]*A[j*3]+A[j*3+1]*A[j*3+1]+A[j*3+2]*A[j*3+2]),qq=rot([A[j*3],A[j*3+1],A[j*3+2]],cl,sl,cp,sp),vv=qq[2]>0||(qq[0]*qq[0]+qq[1]*qq[1])>1;if(vv){X=cx+R*qq[0];Y=cy-R*qq[1];up2?g.lineTo(X,Y):g.moveTo(X,Y);up2=true}else up2=false}g.stroke();
if(!reduce){var tt=((t/2800)+i*.17)%1,jj=tt*(n-1)|0,pp=rot([A[jj*3],A[jj*3+1],A[jj*3+2]],cl,sl,cp,sp);if(pp[2]>0||(pp[0]*pp[0]+pp[1]*pp[1])>1){g.fillStyle='rgba(255,84,104,.95)';g.beginPath();g.arc(cx+R*pp[0],cy-R*pp[1],2.6,0,6.2832);g.fill()}}
var nq=rot(DV[k],cl,sl,cp,sp);if(nq[2]>.02){X=cx+R*nq[0];Y=cy-R*nq[1];nodes.push([k,X,Y]);g.fillStyle='#fff';g.beginPath();g.arc(X,Y,on?5.5:4,0,6.2832);g.fill();
if(!reduce){var pr=((t/30)+i*40)%60;g.strokeStyle='rgba(120,175,255,'+(1-pr/60).toFixed(2)+')';g.lineWidth=1.6;g.beginPath();g.arc(X,Y,4+pr/3,0,6.2832);g.stroke()}
if(nq[2]>.3||on){g.font='600 '+(on?14:12)+'px Inter,system-ui,sans-serif';g.lineWidth=4;g.strokeStyle='rgba(5,22,52,.9)';g.strokeText(REG[k],X+10,Y+4);g.fillStyle=on?'#fff':'#bcd0f3';g.fillText(REG[k],X+10,Y+4)}}}
var hq=rot(HV,cl,sl,cp,sp);if(hq[2]>0){X=cx+R*hq[0];Y=cy-R*hq[1];g.fillStyle='#D7263D';g.beginPath();g.arc(X,Y,6.5,0,6.2832);g.fill();if(!reduce){pr=(t/26)%64;g.strokeStyle='rgba(215,38,61,'+(1-pr/64).toFixed(2)+')';g.lineWidth=2;g.beginPath();g.arc(X,Y,6+pr/2.2,0,6.2832);g.stroke()}
g.font='700 14px Inter,system-ui,sans-serif';g.lineWidth=4;g.strokeStyle='rgba(5,22,52,.9)';g.strokeText('Morocco',X-62,Y+22);g.fillStyle='#fff';g.fillText('Morocco',X-62,Y+22)}
g.strokeStyle='rgba(130,180,255,.55)';g.lineWidth=1.4;g.beginPath();g.arc(cx,cy,R,0,6.2832);g.stroke()}
function dl(a,b){var d=((b-a+540)%360)-180;return d}
var lt=0;function loop(t){if(!vis||document.hidden){run=false;return}var dt=Math.min(t-lt,50);lt=t;
if(!drag){if(Math.abs(vl)>.002){lam+=vl*dt;vl*=.94}else if(follow&&sel){lam+=dl(lam,DEST[sel][0])*Math.min(1,dt*.005);phi+=(Math.max(-35,Math.min(45,DEST[sel][1]*.6))-phi)*Math.min(1,dt*.005)}else if(!sel&&!reduce)lam+=dt*.006}
draw(t);if(reduce&&Math.abs(vl)<.002&&!drag){run=false;return}requestAnimationFrame(loop)}
function req(){if(vis&&!run){run=true;lt=performance.now();requestAnimationFrame(loop)}}
new IntersectionObserver(function(es){vis=es[0].isIntersecting&&!gl.hidden;req()},{threshold:.05}).observe(gl);
cv.addEventListener('pointerdown',function(e){drag=true;follow=false;moved=0;lx=e.clientX;ly=e.clientY;vl=0;cv.setPointerCapture(e.pointerId);req()});
cv.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);var k=57.3/R;lam-=dx*k;phi=Math.max(-70,Math.min(70,phi+dy*k));vl=-dx*k/16;req()});
cv.addEventListener('pointerup',function(e){drag=false;if(moved<6){var r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,best=null,bd=24;nodes.forEach(function(n){var d=Math.hypot(n[1]-x,n[2]-y);if(d<bd){bd=d;best=n[0]}});if(best)pick(best)}req()});
gp=function(k){sel=k;follow=true;vl=0;req()};
$$('.sg').forEach(function(b){b.addEventListener('click',function(){var g3=b.dataset.v==='globe';$$('.sg').forEach(function(x){x.setAttribute('aria-pressed',x===b)});gl.hidden=!g3;flat.hidden=g3;vis=g3;if(g3)req()})});
})();

/* 3D tilt cards + hero depth */
(function(){if(reduce||window.matchMedia('(hover:none)').matches)return;
function tilt(el,max){var raf=0,ev;el.classList.add('t3');el.addEventListener('pointermove',function(e){ev=e;if(!raf)raf=requestAnimationFrame(function(){raf=0;var r=el.getBoundingClientRect(),px=(ev.clientX-r.left)/r.width,py=(ev.clientY-r.top)/r.height;el.style.transform='perspective(900px) rotateX('+((.5-py)*max*2).toFixed(2)+'deg) rotateY('+((px-.5)*max*2).toFixed(2)+'deg)';el.style.setProperty('--gx',(px*100).toFixed(0)+'%');el.style.setProperty('--gy',(py*100).toFixed(0)+'%')})});el.addEventListener('pointerleave',function(){el.style.transform=''})}
$$('.nav-card').forEach(function(e){tilt(e,4)});$$('.of,.cd').forEach(function(e){tilt(e,6)});$$('.pn').forEach(function(e){tilt(e,3)});$$('.fks').forEach(function(e){tilt(e,10)});
var hero=$('.hero'),hr=0,hv;hero.addEventListener('pointermove',function(e){hv=e;if(!hr)hr=requestAnimationFrame(function(){hr=0;var r=hero.getBoundingClientRect();hero.style.setProperty('--mx',((hv.clientX-r.left)/r.width-.5).toFixed(3));hero.style.setProperty('--my',((hv.clientY-r.top)/r.height-.5).toFixed(3))})},{passive:true})})();

/* contact form */
var f=$('#cf'),msg=$('#fmsg');
function prefill(offer,region){var s=$('#f-need');if(offer){$$('option',s).forEach(function(o){if(o.value===offer)s.value=offer})}var r=$('#f-reg');if(region){$$('option',r).forEach(function(o){if(o.value===region)r.value=region})}
var m=$('#f-msg');if(!m.value||m.dataset.auto){m.value='I am interested in '+(offer||'an engagement')+(region?' for '+region:'')+'. ';m.dataset.auto='1'}}
$('#f-msg').addEventListener('input',function(){this.dataset.auto=''});
function show(t,c){msg.className='msg '+c;msg.textContent=t}
f.addEventListener('submit',function(e){e.preventDefault();show('','');
if(f.website.value)return show('Thank you. We will reply within two working days.','ok');
var n=f.name.value.trim(),em=f.email.value.trim(),m=f.message.value.trim();
if(!n||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)||!m||!f.consent.checked)return show('Please complete the required fields with a valid email and accept the consent box.','er');
var ep=f.dataset.endpoint;var b=f.querySelector('button');
if(!ep||ep.indexOf('YOUR_FORM_ID')>-1){window.location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('Kabvisor enquiry from '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+'\n'+em+'\n'+f.company.value);return show('Opening your email app. (Form endpoint not configured yet.)','ok')}
b.disabled=true;b.textContent='Sending…';
fetch(ep,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;f.reset();show('Thank you. We received your brief and will reply within two working days.','ok')}).catch(function(){show('Sending failed. Please email us at '+f.dataset.mail+'.','er')}).then(function(){b.disabled=false;b.textContent='Send my brief'})});
})();
