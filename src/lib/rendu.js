/* Le HTML des projets et de la liste. Sert deux fois : à la fabrication du site (Google et les IA lisent le texte) et dans le navigateur. */
import {P,C,T,TOUS,alt,adr} from '../data/site.js';
export const src=(f,s)=>'/img/'+(s?'s-':'')+f+'.webp';
const q=t=>t.replace(/"/g,'&quot;');
/* sizes : l'image prend toute la largeur sur téléphone */
export const med=(f,a='',tot)=>f.startsWith('v-')?`<video src="/img/${f}.mp4" poster="${src(f)}" ${a==='controls'?'':'muted loop '}playsinline preload="none" aria-label="${q(alt(f))}" ${a}></video>`
  :`<img src="${src(f)}" srcset="/img/m-${f}.webp 800w, ${src(f)} 1700w" sizes="(max-width:759px) 100vw, 62vw" alt="${q(alt(f))}" ${tot?'fetchpriority="high"':'loading="lazy"'} decoding="async" ${a}>`;
/* Un nom devient un lien dès que l'adresse est connue */
export const who=b=>typeof b==='string'?b:b.map(x=>typeof x==='string'?`(${x})`:x[1]?`<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`:x[0]).join(', ').replaceAll(', (',' (');
export const card=p=>{const [f,r,o]=C[p.k];return `<a class="ca" href="${adr(p.k)}" data-k="${p.k}" style="--r:${r}"><span class="im"><img src="/img/m-${f}.webp" srcset="/img/m-${f}.webp 800w, ${src(f)} 1700w" sizes="(max-width:759px) 100vw, 40vw" alt="${q(alt(f)||p.t)}" loading="lazy" decoding="async" style="object-position:${o}"></span><span class="li2"><span>${p.t}</span><span class="ph">${p.g}</span></span></a>`};
/* Range les projets en lignes égales. Sur téléphone, un par ligne, et les formats debout par deux. */
export function lignes(mob){
  if(mob){const L=[];P.forEach(p=>{const d=C[p.k][1]<1, z=L[L.length-1];if(d&&z&&z.length===1&&C[z[0].k][1]<1)z.push(p);else L.push([p])});return L}
  const n=P.length, w=P.map(p=>C[p.k][1]), tot=w.reduce((a,b)=>a+b,0), nb=Math.max(1,Math.round(n/4)), aim=tot/nb, best=[{c:0}];
  for(let j=1;j<=n;j++){best[j]={c:1e9};for(let i=Math.max(0,j-6);i<j;i++){const t=w.slice(i,j).reduce((a,b)=>a+b,0), c=best[i].c+(aim/t-1)**2+(j-i===1?.5:0);if(c<best[j].c)best[j]={c,i}}}
  const L=[];for(let j=n;j>0;j=best[j].i)L.unshift(P.slice(best[j].i,j));return L;
}
export const liste=mob=>lignes(mob).map(l=>`<div class="lg" style="--s:${l.reduce((a,p)=>a+C[p.k][1],0)}">${l.map(card).join('')}</div>`).join('');
const noir='<svg aria-hidden="true"><path fill="#0b0b0b"/></svg>';
const RW={mue:2.179,rcj:1.834,print:1.5,viser:1.776,anna:2.721,sth:1.414,itw:1.789,pics:1.501,maron:1.897,graphit:1.78};
export const ratio=k=>RW[k];
/* Téléphone : les projets les uns sous les autres, un seul ouvert, avec son image en entier */
export const pile=()=>P.map(p=>`<li data-k="${p.k}" style="--r:${RW[p.k]}"><a href="${adr(p.k)}"><span class="nm">${p.t}</span><span class="vi"><i style="background-image:url(/img/m-${p.w}.webp)"></i>${noir}</span><span class="ph"><span>${p.g}</span><u>Voir le projet</u></span></a></li>`).join('');
const door=(id,d,p)=>`<a class="go" id="${id}" href="${adr(p.k)}"><span class="bx"><span class="fr"><i style="background-image:url(${src(p.w,1)})"></i></span>${noir}</span><span><span class="d">${d}</span>${p.t}</span></a>`;
export function voisins(p){const i=P.indexOf(p),n=P.length;return i<0?[P[0],P[n-1]]:[P[(i+1)%n],P[(i-1+n)%n]]}
export function livre(p){
  const [nx,pv]=voisins(p);
  return `<div id="strip"><div id="cover">${noir}<div id="ct" tabindex="0"><h1>${p.t}</h1>${p.b.map(b=>`<p>${b}</p>`).join('')}${p.u?`<p><a class="ext" href="${p.u[1]}" target="_blank" rel="noopener">${p.u[0]}</a></p>`:''}<dl>${p.i.map(([a,b])=>`<div><dt>${a}</dt><dd>${who(b)}</dd></div>`).join('')}</dl></div></div><div id="flow">`+door('prev','Précédent',pv)
   +p.m.map(([f,r,s],j)=>`${p.h&&p.h[j]?`<div class="hd" data-j="${j}"><h2>${p.h[j][0]}</h2><p>${p.h[j][1]}</p></div>`:''}<figure class="pg" style="--r:${r}">${p.go&&p.go.includes(f)?`<a class="lk" href="${p.u[1]}" target="_blank" rel="noopener"><span>${p.u[0]}</span></a>`:''}${med(f,s==='son'?'data-s':s?'controls':'',j===0)}${s==='son'?'<button class="son'+(f==='v-st-dep'?' dr':'')+'">Activer le son</button>':''}</figure>`).join('')
   +door('end','Suivant',nx)+'</div></div>';
}
/* Ce que je fais : quatre M, une image, un titre et une liste courte */
export const metiers=()=>`<p class="ba">L'identité, c'est la base. Tout le reste en part.</p><div class="mt4">${T.map(([t,l,k,f])=>`<a href="${adr(k)}" data-p="${k}"><span class="mv"><i style="background-image:url(/img/m-${f}.webp)"></i>${noir}</span><h3>${t}</h3><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul><u>${TOUS.find(p=>p.k===k).t}</u></a>`).join('')}</div>`;

/* Le HTML complet des deux parties fixes */
import {entete,accueil as A,apropos as B} from './morceaux.js';
export {entete};
export const accueil=l=>A.replace('%LISTE%',()=>l?liste(false):'').replace('%PILE%',pile);
export const apropos=()=>B.replace('%METIERS%',metiers);
