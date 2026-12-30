import {U,buildM} from '../lib/moteur.js';
import {P,TOUS as ALL,fam,C,adr,TITRE,TITRE_A} from '../data/site.js';
import {src,liste,livre,ratio} from '../lib/rendu.js';
import {inject} from '@vercel/analytics';
inject();
/* Hors de la page À propos, son contenu attend dans un modèle */
{const m=document.querySelector('#modele');if(m)m.replaceWith(m.content)}
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], n=P.length, N=n*2, still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t, cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), sm=t=>{t=cl(t);return t*t*(3-2*t)}, io=t=>{t=cl(t);return t<.5?8*t**4:1-((-2*t+2)**4)/2}, mod=(a,b)=>((a%b)+b)%b;
const scl=(d,u)=>d.replace(/-?\d+(\.\d+)?/g,v=>(v*u).toFixed(1));
{const d=buildM(1,1,1).m;$$('#home path,[data-m] path').forEach(p=>p.setAttribute('d',d))}
const cv=$('#c'), x=cv.getContext('2d'), sec=$('#roue');
const im=P.map(p=>{const a=new Image(),b=new Image();if(innerWidth>759){a.src=src(p.w,1);b.src=src(p.w)}a.onload=b.onload=()=>kick();let v=null;
  if(p.l){v=document.createElement('video');v.src='/img/'+p.l+'.mp4';v.muted=v.loop=v.playsInline=true;v.preload=innerWidth<760?'none':'auto'}return {a,b,v}});

let W,H,dpr,L,mode='side',rot=0,an=null,intro=still?1:0,zoom=0,zTo=0,wait=0,last=0,raf=0,open=false,drag=null,hot=-1,then=null,cur=-1,geo=[];
const peek=new Array(N).fill(0);
function size(){
  W=innerWidth;H=sec.clientHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;
  const mob=W<760, top=mob||mode==='top';sec.className=top?'top':'side';
  let m,r0,Lc,wd,ln,x0;
  if(top){const lh=mob?112:$('#names').offsetHeight;x0=mob?92:84;ln=Math.min(H*(mob?.7:.58),H-x0-lh-(mob?26:110));wd=mob?Math.min(W*.6,ln*.62):Math.min(W*.4,ln*1.35);m=mob?W*.11:Math.max(46,H*.066);r0=wd*(mob?2.3:1.05);Lc=ln*.82}
  else{wd=Math.min(H*.45,W*.33);ln=Math.min(wd*1.7,W*.54);m=Math.max(42,H*.066);r0=Math.max(wd*.98,230);Lc=H*.4;x0=W-ln-Math.max(24,W*.03)}
  L={top,m,r0,Lc,wd,ln,x0,base:top?0:-90,cx:top?W/2:x0-r0,cy:top?x0-r0:H/2};
  L.push=Math.asin(cl((wd/2+m/2+(mob?14:24))/r0,0,.97))*180/Math.PI;
  $('#names').style.left=top?'':Math.max(W*.016+10,L.cx-r0+40)+'px';
}
function zs(z){const a=L.top?L.wd:L.ln,b=L.top?L.ln:L.wd;return lerp(1,Math.max(W/(a*.8),H/(b*.72)),z)}
function slat(k,ang,o,z,cx,cy,sc){
  const i=mod(k,n), p=P[i], q=im[i], vid=q.v&&o>.3&&q.v.readyState>1, s0=vid?q.v:o>.05&&q.b.naturalWidth?q.b:q.a;
  const nw=vid?s0.videoWidth:s0.naturalWidth, nh=vid?s0.videoHeight:s0.naturalHeight;
  const w=lerp(L.m,L.wd,o), h=lerp(L.Lc,L.ln,o), md=lerp(L.m,L.wd/3,o), u=md/U, M=buildM(w/md,h/md,lerp(.82,.3,sm(o*3)));
  geo.push({k,r:(L.base-ang)*Math.PI/180,w,h,cx,cy,sc,o});
  x.save();x.translate(cx,cy);x.scale(sc,sc);x.rotate((L.base-ang)*Math.PI/180);x.translate(-w/2,L.r0);
  x.save();x.scale(u,u);x.clip(new Path2D(M.hull));x.scale(1/u,1/u);
  if(nw){
    const bw=L.top?w:h, bh=L.top?h:w;
    let s=Math.max(lerp(L.top?L.m*2.2:L.Lc,bw,sm(o*2))/nw,bh/nh);
    if(z>0) s=lerp(s,Math.max(W/nw,H/nh)/zs(1),z);
    const iw=nw*s, ih=nh*s, vh=lerp(bh,H/zs(1),z);
    x.translate(w/2,h/2);x.rotate(-L.base*Math.PI/180);x.drawImage(s0,-iw/2,-(ih-vh)*p.f-vh/2,iw,ih);
  }else{x.fillStyle='#ddd';x.fillRect(0,0,w,h)}
  x.restore();x.scale(u,u);x.fillStyle='#0b0b0b';x.fill(new Path2D(M.m));x.restore();
}
function draw(){
  if(!H)return;
  x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#fff';x.fillRect(0,0,W,H);geo=[];
  const fan=io((intro-.1)/.5), go=io((intro-.56)/.44), near=Math.round(rot), o=go*(1-sm((Math.abs(rot-near)-.02)/.4)), z=io(zoom);
  const s0=Math.min(1,H*.41/(L.r0+L.Lc),W*.46/(L.r0+L.Lc)), sc=lerp(s0,1,go);
  const cx=lerp(W/2,L.cx,go), cy=lerp(lerp(H/2-(L.r0+L.Lc/2)*s0,H/2,fan),L.cy,go), spin=(1-go)*(L.top?0:-90);
  if(z>0){const ax=L.top?W/2:L.x0+L.ln/2, ay=L.top?L.x0+L.ln/2:H/2, q=zs(z), t=sm(z*1.6);x.translate(W/2,H/2);x.scale(q,q);x.translate(-lerp(W/2,ax,t),-lerp(H/2,ay,t))}
  const all=[];
  for(let k=0;k<N;k++){
    let d=mod(k-rot,N);if(d>N/2)d-=N;
    const a=Math.abs(d), op=a<1?a*L.push:L.push+(a-1)*(180-L.push)/(N/2-1);
    all.push([k,(d*360/N*(1-o)+Math.sign(d)*op*o)*fan+spin,mod(k-near,N)===0?o:0,a]);
  }
  all.sort((a,b)=>b[3]-a[3]);
  for(const [k,a,q] of all) if(z<.5||q>0) slat(k,a,Math.max(q,peek[k]*.1*go),q>0?z:0,cx,cy,sc);
  const c=mod(near,n);if(c!==cur){cur=c;$$('#names button').forEach((b,i)=>b.parentNode.classList.toggle('on',i===c));im.forEach((q,i)=>{if(q.v)i===c?q.v.play().catch(()=>{}):q.v.pause()})}
}
const HOLD=4200;
/* Tourner : to = position visée, d = durée */
function turn(to,d,cb){an={a:rot,b:to,t:0,d:still?1:d||Math.min(1700,950+Math.abs(to-rot)*160)};then=cb||null;wait=0}
function near(i){const c=Math.round(rot);let d=mod(i-c,n);if(d>n/2)d-=n;return c+d}
function tick(t){
  raf=0;const dt=Math.min(50,t-last||16);last=t;
  const seen=scrollY<H*.95&&!document.hidden&&!$('#page').classList.contains('on')&&!$('#about').classList.contains('on');
  if(intro<1&&im[0].a.complete)intro=Math.min(1,intro+dt/3000);
  if(an&&!drag){an.t=Math.min(1,an.t+dt/an.d);rot=lerp(an.a,an.b,io(an.t));if(an.t===1){rot=an.b;an=null;if(then){const f=then;then=null;f()}}}
  let mv=false;for(let k=0;k<N;k++){const g=k===hot?1:0;if(Math.abs(peek[k]-g)>.004){peek[k]+=(g-peek[k])*(1-Math.exp(-dt/80));mv=true}else peek[k]=g}
  if(zoom!==zTo){zoom=still?zTo:cl(zoom+Math.sign(zTo-zoom)*dt/900);if(zoom===1)$('#page').classList.add('on')}
  if(intro===1&&!an&&!drag&&!zTo&&!open&&!still&&seen){wait+=dt;if(wait>(hot>=0?HOLD*2.5:HOLD))turn(Math.round(rot)+1,1300)}
  if(seen){draw();if(!still||mv||an||zoom!==zTo||intro<1)kick()}
}
function kick(){if(!raf)raf=requestAnimationFrame(tick)}
/* Attraper la roue */
function hit(e){
  const r=cv.getBoundingClientRect(), px=e.clientX-r.left, py=e.clientY-r.top;
  for(let i=geo.length-1;i>=0;i--){const g=geo[i], dx=(px-g.cx)/g.sc, dy=(py-g.cy)/g.sc, c=Math.cos(-g.r), s=Math.sin(-g.r), lx=dx*c-dy*s+g.w/2, ly=dx*s+dy*c-L.r0;if(lx>-6&&lx<g.w+6&&ly>-6&&ly<g.h+6)return g}
  return null;
}
const ang=e=>{const r=cv.getBoundingClientRect();return Math.atan2(e.clientY-r.top-L.cy,e.clientX-r.left-L.cx)};
cv.addEventListener('pointerdown',e=>{if(intro<1||zTo||e.button)return;const g=hit(e);drag={a:ang(e),r:rot,mv:0,x:e.clientX,y:e.clientY,g,v:0,t:performance.now()};an=null;then=null;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{
  if(!drag){const g=hit(e);hot=g&&e.pointerType==='mouse'?g.k:-1;cv.classList.toggle('on',!!g);kick();return}
  drag.mv=Math.max(drag.mv,Math.hypot(e.clientX-drag.x,e.clientY-drag.y));if(drag.mv<6)return;
  let d=ang(e)-drag.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;
  const r=drag.r+d*180/Math.PI/(360/N), now=performance.now();drag.v=lerp(drag.v,(r-rot)/Math.max(1,now-drag.t),.5);drag.t=now;rot=r;hot=-1;cv.classList.add('drag');kick();
});
const up=e=>{if(!drag)return;const d=drag;drag=null;cv.classList.remove('drag');
  if(d.mv<6){if(d.g)enter(mod(d.g.k,n),d.g.k);else turn(Math.round(rot),500)}
  else turn(Math.round(rot+cl(d.v*260,-3,3)),700);kick()};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{if(drag){drag=null;turn(Math.round(rot),500);cv.classList.remove('drag');kick()}});
cv.addEventListener('pointerleave',()=>{if(!drag)hot=-1});
/* Cliquer : la roue amène le projet, puis on rentre dedans */
function enter(i,k){
  let to=near(i);if(k!==undefined){let d=mod(k-Math.round(rot),N);if(d>N/2)d-=N;to=Math.round(rot)+d}
  const f=()=>aller(adr(P[i].k));if(Math.abs(rot-to)<.02){rot=to;f()}else turn(to,0,f);kick();
}
$('#names').innerHTML=P.map(p=>`<li><button>${p.t}<span>${p.g}</span></button></li>`).join('');
$$('#names button').forEach((b,i)=>{b.onclick=()=>enter(i);b.onpointerenter=e=>{if(e.pointerType==='mouse'&&intro===1&&!zTo&&!open&&mod(Math.round(rot),n)!==i){turn(near(i),900);kick()}wait=-3000}});

/* Téléphone : pas de roue. Un doigt sur un projet l'ouvre, un deuxième entre dedans. */
const mobile=()=>innerWidth<760, pile=$('#pile'), pl=[...pile.children];let po=0,pw=pl.map((_,i)=>+(i===0)),pr=0;
function plie(){
  if(!mobile())return;const A=pile.clientWidth;if(!A)return;
  pl.forEach((li,i)=>{const o=pw[i], v=li.querySelector('.vi'), r=ratio(li.dataset.k), full=Math.min(A/r,A*.6), w=lerp(92,A,o), h=lerp(40,full,o), nm=li.querySelector('.nm'), ph=li.querySelector('.ph');
    v.style.width=w+'px';v.style.height=h+'px';v.style.top=lerp(6,nm.offsetHeight+4,o)+'px';slab(v.children[0],v.children[1],h,w,lerp(h/1.7,h/1.7,o),lerp(.62,.36,o),true);
    ph.style.opacity=sm(o*2-1);ph.style.top=nm.offsetHeight+full+16+'px';
    li.style.height=lerp(52,nm.offsetHeight+full+22+ph.offsetHeight+14,o)+'px';li.classList.toggle('on',i===po);li.firstElementChild.setAttribute('aria-expanded',i===po)});
}
function deplie(j){if(j===po)return;po=j;cancelAnimationFrame(pr);const a=pw.slice(),t0=performance.now(),D=still?1:420;const f=t=>{const q=io((t-t0)/D);pw=a.map((v,i)=>lerp(v,+(i===j),q));if(t-t0>=D)pw=pw.map((_,i)=>+(i===j));plie();if(t-t0<D)pr=requestAnimationFrame(f)};pr=requestAnimationFrame(f)}
pl.forEach((li,j)=>li.firstElementChild.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopPropagation();if(j!==po)return deplie(j);far=false;abY=0;entre(P[j],li.querySelector('.vi'),'/img/m-'+P[j].w+'.webp',P[j].w,.36)}));
$$('#barre button').forEach(b=>b.onclick=()=>{const v=+b.dataset.v;v?leaf(v):shut()});
/* Ouverture sur téléphone : les M sortent en roue, tournent, puis se rangent dans la pile. Un appui ou un défilement passe l'animation. */
let ouv=null;
function ouverture(){
  if(ouv||!mobile()||still||ou()!=='/')return;
  cancelAnimationFrame(pr);po=0;pw=pw.map(()=>0);plie();pile.classList.add('attend');scrollTo(0,0);
  const o=document.createElement('div');o.id='ouverture';o.append(...pl.map(l=>{const c=l.querySelector('.vi').cloneNode(true);c.style.top=0;return c}));document.body.append(o);
  const n8=pl.length, k=1.12, w=92, h=40, cx=innerWidth/2, cy=(innerHeight+60)/2-10, R=Math.min(innerWidth/2-14,230)-w*k/2, t0=performance.now();
  const but=pl.map(l=>{const b=l.querySelector('.vi').getBoundingClientRect();return [b.left+w/2,b.top+h/2]});
  const fin=()=>{if(!ouv)return;cancelAnimationFrame(ouv);ouv=null;o.remove();pile.classList.remove('attend');pl.forEach(l=>l.style.removeProperty('--n'));removeEventListener('scroll',vite);removeEventListener('resize',vite);po=-1;deplie(0)};
  const vite=()=>fin();o.onclick=vite;setTimeout(()=>{addEventListener('scroll',vite,{passive:true});addEventListener('resize',vite)},120);
  const f=t=>{const T=t-t0, ap=sm(T/350), fan=io((T-150)/1000), tour=io((T-500)/1900);
    let fini=true;
    [...o.children].forEach((c,i)=>{
      const v=io((T-2150-i*70)/850);if(v<1)fini=false;
      /* l'angle finit à plat, creux à gauche, comme dans la pile */
      const a=(-90+i*360/n8*fan+tour*180)*Math.PI/180, r=R*lerp(.55,1,fan), px=cx+Math.cos(a)*r, py=cy+Math.sin(a)*r;
      let d=a*180/Math.PI%360;if(d>180)d-=360;
      c.style.opacity=ap;c.style.transform=`translate(${lerp(px,but[i][0],v)-w/2}px,${lerp(py,but[i][1],v)-h/2}px) rotate(${d*(1-v)}deg) scale(${lerp(k,1,v)})`;
      pl[i].style.setProperty('--n',sm((v-.55)/.45));
    });
    if(fini)return fin();ouv=requestAnimationFrame(f)};
  ouv=requestAnimationFrame(f);
}
$('#home').addEventListener('click',e=>{if(mobile()&&ou()==='/'){e.preventDefault();e.stopPropagation();ouverture()}});

const lit=(k,on)=>$$(`kbd[data-k="${k}"]`).forEach(b=>b.classList.toggle('hit',on));
const leaf=d=>{const i=ici();aller(adr((i<n?P[mod(i+d,n)]:P[d>0?0:n-1]).k),d)};
addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return;lit(e.key,true);
  const inPage=$('#page').classList.contains('on'), ab=$('#about').classList.contains('on');
  if(e.key==='Escape'&&(open||ab))return shut();
  const d={ArrowRight:1,ArrowLeft:-1}[e.key];
  if(inPage){const y={ArrowDown:1,ArrowUp:-1}[e.key];if(y&&down()){e.preventDefault();book.scrollBy({top:y*book.clientHeight*.7,behavior:still?'auto':'smooth'});return}if(d&&innerWidth>759){e.preventDefault();leaf(d)}return}
  if(ab||open||intro<1||scrollY>H*.5)return;
  if(d){e.preventDefault();document.activeElement?.blur?.();turn(Math.round(an?an.b:rot)+d,650);wait=-4000;kick()}
  else if(e.key==='Enter'&&document.activeElement===document.body){e.preventDefault();enter(mod(Math.round(an?an.b:rot),n))}
});
addEventListener('keyup',e=>lit(e.key,false));addEventListener('blur',()=>$$('.hit').forEach(b=>b.classList.remove('hit')));

const put=(s,M)=>{s.setAttribute('viewBox',`0 0 ${M.W} ${M.H}`);s.setAttribute('preserveAspectRatio','none');s.querySelector('path').setAttribute('d',M.m)};
/* turnM : le même tracé, couché sur le côté (ses creux à gauche) */
const turnM=(d,W,u)=>d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,a,b)=>(b*u).toFixed(1)+','+((W-a)*u).toFixed(1));
/* Un M de t (sens des creux) sur l (longueur des jambes), couché ou debout, posé sur une image */
function slab(f,v,t,l,md,g,lie){
  const M=buildM(t/md,l/md,g), u=md/U, w=lie?l:t, h=lie?t:l, hu=lie?turnM(M.hull,M.W,u):scl(M.hull,u), m=lie?turnM(M.m,M.W,u):scl(M.m,u);
  f.style.width=w+'px';f.style.height=h+'px';f.style.clipPath=`path("${hu}")`;v.style.width=w+'px';v.style.height=h+'px';v.setAttribute('viewBox',`0 0 ${w} ${h}`);v.firstChild.setAttribute('d',m);
}
const box=$('#cartes');let ff='Tous';
$('#fil').innerHTML=Object.keys(fam).map(t=>`<button data-f="${t}">${t}</button>`).join('');
const sift=()=>{const w=fam[ff].split(' ').filter(Boolean);$$('.ca').forEach(c=>c.classList.toggle('off',w.length>0&&!w.some(v=>C[c.dataset.k][3].split(' ').includes(v))));$$('#fil button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===ff))};
$('#fil').onclick=e=>{const b=e.target.closest('button');if(b){ff=b.dataset.f===ff?'Tous':b.dataset.f;sift()}};
let lk=null;
function lay(){const q=innerWidth<760;if(lk!==q){lk=q;box.innerHTML=liste(q);sift()}}
const solid=()=>$('header').classList.toggle('solid',!open&&($('#about').classList.contains('on')?$('#about').scrollTop>4:scrollY>H*.9));
addEventListener('scroll',solid,{passive:true});$('#about').addEventListener('scroll',solid,{passive:true});
function wall(){lay();plie();
  const b=$('#in').getBoundingClientRect(), u=Math.min(b.width/3,b.height*.8);put($('#moi>svg'),buildM(b.width/u,b.height/u,.42));
  trade();road();
}
/* Parcours : tous les M sont à l'échelle du temps. Sur téléphone, la frise descend et les M sont couchés. */
const lie=(v,w,h,md,g)=>{const M=buildM(h/md,w/md,g), u=md/U;v.setAttribute('viewBox',`0 0 ${w} ${h}`);v.removeAttribute('preserveAspectRatio');v.querySelector('path').setAttribute('d',turnM(M.m,M.W,u));return turnM(M.hull,M.W,u)};
function road(){
  const big=innerWidth>900;
  $$('.gm').forEach((g,i)=>{const w=g.clientWidth,h=g.clientHeight,v=g.firstElementChild;if(!w)return;if(!big)return void lie(v,w,h,i?h/1.5:h/4,.34);const u=$('.bu').clientWidth/4;put(v,buildM(w/u,h/u,.34))});
  $$('.ded .mm').forEach(m=>{const w=m.clientWidth,h=m.clientHeight,v=m.querySelector('svg'),k=m.querySelector('i');if(!w)return;let c;
    if(!big)c=lie(v,w,h,k?h:h/1.6,k?.8:.4);
    else{const thin=w<h*.7, u=thin?w:Math.min(h,w/1.6), M=buildM(w/u,h/u,thin?.8:.42);put(v,M);c=scl(M.hull,u/U)}
    if(k)k.style.clipPath=`path("${c}")`})}
function trade(){$$('.mv').forEach(v=>{const w=v.clientWidth,h=v.clientHeight;if(w)slab(v.children[0],v.children[1],w,h,Math.min(w/2.2,h),.36,false)})}
{const t=$('.tir');let d=null;t.onpointerdown=e=>{if(e.pointerType==='mouse'){d=[e.clientX,t.scrollLeft];t.setPointerCapture(e.pointerId);t.classList.add('prise')}};t.onpointermove=e=>{if(d)t.scrollLeft=d[1]-(e.clientX-d[0])};t.onpointerup=t.onpointercancel=()=>{d=null;t.classList.remove('prise')}}
const see=new IntersectionObserver(l=>l.forEach(e=>{const v=e.target;e.isIntersecting&&!still?v.play().catch(()=>{}):v.pause()}),{threshold:.25});

/* Page projet : un livre qu'on feuillette */
const book=$('#book'), dock=$('#dock');
/* Vignettes : un M par image, celui qu'on regarde s'ouvre. À droite ils sont couchés, en bas ils sont debout. */
function spines(){
  if(!down()||!dock.children.length)return;
  const side=true, bh=book.clientHeight, th=Math.max(6,Math.min(17,(bh-(dock.children.length>18?420:190))/dock.children.length-4)), mid=book.scrollTop+bh/2;
  $$('#dock button').forEach(b=>{
    const e=b.pg, h=e.offsetHeight, q=e.offsetWidth/h, o=sm(1.3-Math.abs(e.offsetTop+h/2-mid)/(h/2+bh*.12)), [i,v]=b.children;
    const t=side?lerp(th,cl(80/q,40,dock.children.length>18?44:th<17?64:96),o):lerp(17,Math.min(130,64*q),o), l=side?80:64;
    slab(i,v,t,l,lerp(th,Math.max(17,Math.min(t/2,l)),o),lerp(.8,.42,o),side);b.style[side?'height':'width']=t+'px';b.style[side?'width':'height']=l+'px';b.setAttribute('aria-current',o>.6);
  });
}
const down=()=>innerWidth>759;
const home0=()=>down()?$('#flow').children[1].offsetTop:0;
/* Aller à une image : au milieu, ou calée en haut si elle est plus grande que l'écran */
const stop=e=>e.offsetTop-Math.max(0,(book.clientHeight-e.offsetHeight)/2);
/* Vers le bas : on range les images par lignes, une large seule, les affiches côte à côte */
function rows(p){
  const e=$$('.pg'), L=[];let c=[],t=0;if(p.r)p.r.forEach(q=>{const t=2, bits=down()?[q]:q.some(i=>p.m[i][2])?q.map(i=>[i]):Array.from({length:Math.ceil(q.length/t)},(_,i)=>q.slice(i*t,i*t+t));bits.forEach(q=>L.push([q,q.reduce((a,i)=>a+p.m[i][1],0)]))});else p.m.forEach((m,i)=>{c.push(i);t+=m[1];if(t>=1.2){L.push([c,t]);c=[];t=0}});
  if(c.length){const z=L[L.length-1];if(z&&t<1&&z[1]+t<2.6){z[0].push(...c);z[1]+=t}else L.push([c,t])}
  L.forEach(([ids,t])=>{const d=document.createElement('div');const hd=$(`.hd[data-j="${ids[0]}"]`);if(hd)$('#end').before(hd);d.className='rw'+(t<1.3?' solo':'');$('#end').before(d);ids.forEach(i=>d.append(e[i]))});
}
function bind(p){
  const bas=down();$('#page').className=($('#page').classList.contains('on')?'on ':'')+(bas?'bas cote':'');book.style.setProperty('--bh',book.clientHeight+'px');
  book.innerHTML=livre(p);
  rows(p);
  /* Sur téléphone, on voit d'abord une image, puis on lit */
  if(!bas){const r=$('.rw');r.classList.add('large');$('#cover').before(r)}
  $$('.go').forEach(b=>{if(!bas){if(b.id==='prev')return;const k=ALL.find(q=>adr(q.k)===b.getAttribute('href')), w=b.clientWidth-2*parseFloat(getComputedStyle(b).paddingLeft), h=Math.min(w/ratio(k.k),w*.62);b.querySelector('i').style.backgroundImage=`url(/img/m-${k.w}.webp)`;slab(b.querySelector('.fr'),b.querySelector('svg'),h,w,h/1.7,.36,true);return}const w=Math.min(300,innerWidth*.5,b.offsetWidth*.72);slab(b.querySelector('.fr'),b.querySelector('svg'),w*.6,w,w*.2,.42,true)});
  dock.innerHTML=p.m.map(([f],j)=>`<button aria-label="Page ${j+1}"><i style="background-image:url(/img/m-${f}.webp)"></i><svg aria-hidden="true"><path fill="#0b0b0b"/></svg></button>`).join('');
  const pg=$$('.pg');$$('#dock button').forEach((b,j)=>{b.pg=pg[j];b.onclick=()=>book.scrollTo({top:stop(pg[j]),behavior:still?'auto':'smooth'})});
  $$('#book video:not([controls])').forEach(v=>see.observe(v));
  $$('.son').forEach(b=>b.onclick=()=>{const v=b.previousElementSibling;v.muted=!v.muted;b.textContent=v.muted?'Activer le son':'Couper le son';if(!v.muted&&v.dataset.s!=='1'){v.dataset.s='1';v.currentTime=0}v.play().catch(()=>{})});
  cover();book.scrollTo(0,home0());spines();
}
function cover(){const c=$('#cover');if(!c)return;const s=c.firstElementChild,w=s.clientWidth,h=s.clientHeight;if(!w)return spines();const md=w/2.6,M=buildM(w/md,h/md,.3);s.setAttribute('viewBox',`0 0 ${M.W} ${M.H}`);s.setAttribute('preserveAspectRatio','none');s.firstChild.setAttribute('d',M.m);spines()}
book.addEventListener('scroll',spines,{passive:true});

let back=0,abY=0,far=false;
/* Les adresses : /, /projets/xxx et /a-propos. On change de page sans recharger. */
const ou=()=>location.pathname.replace(/\/$/,'')||'/', ici=()=>ALL.findIndex(p=>adr(p.k)===ou());
function va(u){if(u!==ou())history.pushState(null,'',u);route(false)}
/* D'un projet à l'autre : la page glisse un peu et s'efface, la suivante arrive de l'autre côté */
let glisse=false;
function aller(u,sens=1){
  const a=ici(), b=ALL.findIndex(p=>adr(p.k)===u);
  if(still||a<0||b<0||a===b||!$('#page').classList.contains('on'))return va(u);
  if(glisse)return;glisse=true;
  const d=28*sens, dk=[book,dock], o={duration:170,easing:'ease-in',fill:'forwards'}, A=dk.map((e,i)=>e.animate([{opacity:1,transform:'none'},{opacity:0,transform:i?'none':`translateX(${-d}px)`}],o));
  setTimeout(()=>{glisse=false;A.forEach(x=>x.cancel());va(u);dk.forEach((e,i)=>e.animate([{opacity:0,transform:i?'none':`translateX(${d}px)`},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.7,.2,1)'}))},175);
}
/* L'image touchée grandit jusqu'à sa place dans la page du projet, ou revient dans la pile quand on ferme */
function vole(de,vers,img,ga,gb,ms,fin){
  const o=document.createElement('div');o.id='vol';o.innerHTML='<b></b><span class="vi"><i></i><svg aria-hidden="true"><path fill="#0b0b0b"/></svg></span>';document.body.append(o);
  const v=o.lastChild, f=v.firstChild, t0=performance.now();f.style.backgroundImage=`url(${img})`;
  const pas=t=>{const q=cl((t-t0)/ms), e=io(q), w=lerp(de.width,vers.width,e), h=lerp(de.height,vers.height,e);
    v.style.transform=`translate(${lerp(de.left,vers.left,e)}px,${lerp(de.top,vers.top,e)}px)`;
    if(ga||gb){slab(f,v.children[1],h,w,h/1.7,lerp(ga||.02,gb||.02,e),true);v.children[1].style.opacity=lerp(ga?1:0,gb?1:0,sm(e))}else{f.style.width=w+'px';f.style.height=h+'px'}
    fin(q,o);if(q<1)requestAnimationFrame(pas)};requestAnimationFrame(pas);
}
function entre(p,src0,img,nom,ga){
  if(still)return aller(adr(p.k));
  const de=src0.getBoundingClientRect(), g=$('#page');va(adr(p.k));g.classList.add('passe');
  const e=p.m[0][0]===nom?$('.pg'):$('.rw'), r=e.getBoundingClientRect();
  vole(de,r,img,ga,0,560,(q,o)=>{o.firstChild.style.opacity=sm(q*1.6);if(q===1){g.classList.remove('passe');o.classList.add('fini');setTimeout(()=>o.remove(),340)}});
}
function entete(i,ab){document.title=i>=0?`${ALL[i].t}, par Maxime Mandin`:ab?TITRE_A:TITRE}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;const u=a.getAttribute('href');if(u.startsWith('/viser')||u.startsWith('/img'))return;e.preventDefault();
  if(a.classList.contains('ca')){far=false;abY=0;const p=P.find(p=>p.k===a.dataset.k),m=a.querySelector('img');return entre(p,m,m.currentSrc,C[p.k][0],0)}
  if(a.dataset.p){abY=$('#about').scrollTop;far=true}else if(!a.classList.contains('go')){far=false;abY=0}
  aller(u,a.id==='prev'?-1:1)});
let wasI=-1;
function route(first){
  const i=ici(), g=$('#page'), was=open, A=$('#about'), wasA=A.classList.contains('on'), ab=ou()==='/a-propos';open=i>=0;entete(i,ab);
  $('#site').inert=open||ab;document.body.style.overflow=open||ab?'hidden':'';A.classList.toggle('on',ab);A.inert=!ab;g.inert=!open;if(ab&&!wasA){if(!was)back=scrollY;A.scrollTop=abY;abY=0;A.focus({preventScroll:true})}
  if(open){
    bind(ALL[i]);if(!was&&!wasA)back=scrollY;
    const direct=mobile()||i>=n||first||was||wasA||scrollY>H*.4||intro<1;
    if(i<n&&(Math.abs(rot-near(i))>.02||mod(Math.round(rot),n)!==i)){rot=near(i);an=null}
    if(direct){intro=1;zoom=zTo=1;g.classList.add('on')}else zTo=1;
    g.focus({preventScroll:true});
  }else if(was){if(mobile()&&!ab){const j=wasI;if(j>=0&&j<n){po=j;pw=pw.map((_,q)=>+(q===j));plie()}}
    $$('#book video').forEach(v=>v.pause());g.classList.remove('on');zTo=0;wait=0;if(back>H*.4||mobile()){zoom=0;scrollTo(0,back)}
  }
  if(!open&&!ab){if(document.activeElement!==document.body)document.activeElement?.blur?.()}
  if(i>=0)wasI=i;solid();kick();
}
const shut=()=>{
  const j=ici(), r=j>=0&&j<n&&mobile()&&!still&&!far&&book.scrollTop<160&&$('.rw')?.getBoundingClientRect();
  if(r){const g=$('#page');abY=0;g.classList.add('vite');va('/');setTimeout(()=>g.classList.remove('vite'),400);requestAnimationFrame(()=>requestAnimationFrame(()=>{const v=pl[j].querySelector('.vi');v.style.visibility='hidden';vole(r,v.getBoundingClientRect(),'/img/m-'+P[j].w+'.webp',0,.36,480,(q,o)=>{o.firstChild.style.opacity=0;if(q===1){v.style.visibility='';o.remove()}})}));return}
  if(far&&open){far=false;aller('/a-propos');return}far=false;abY=0;aller('/')};$('#shut').onclick=shut;
$$('[data-go]').forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();
  far=false;abY=0;if(b.dataset.go==='moi'){aller('/a-propos');return}
  const y=()=>b.dataset.go==='0'||mobile()?0:$('#liste').offsetTop;
  if(open||$('#about').classList.contains('on')){back=0;shut();setTimeout(()=>{zoom=0;scrollTo(0,y())},40)}else scrollTo({top:y(),behavior:still?'auto':'smooth'})});
addEventListener('scroll',kick,{passive:true});addEventListener('popstate',()=>route(false));document.addEventListener('visibilitychange',kick);
let wd=down();const all=()=>{size();wall();if(open&&(wd!==down()||down())){const i=ici();if(i>=0){const y=book.scrollTop;bind(ALL[i]);if(wd===down()&&y)book.scrollTop=y}}wd=down();cover();draw();kick()};addEventListener('resize',all);document.fonts?.ready.then(all);
all();route(true);if(location.hash!=='#projets')Promise.all([document.fonts?.ready,...P.map(p=>{const i=new Image();i.src=mobile()?'/img/m-'+p.w+'.webp':'';return mobile()?i.decode().catch(()=>{}):0})]).then(()=>{if(scrollY<5)ouverture();document.documentElement.classList.remove('prep')});
if(location.hash==='#projets'){intro=1;setTimeout(()=>scrollTo(0,mobile()?0:$('#liste').offsetTop),60)}
