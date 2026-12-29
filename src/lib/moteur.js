/* Le logo M, redessiné à toutes les tailles. */
export const U = 317.29;
function tri(u,n){ if(n<1) return 0; const s=u*n-Math.floor(u*n+1e-9); return 1-Math.abs(2*s-1); }
function splitN(r){ const n0=Math.floor(r+1e-9); let t=r-n0; if(t<1e-6) t=0; t=t*t*(3-2*t); return {n0,t}; }
function dip(u,r){ const {n0,t}=splitN(r); return t===0 ? tri(u,n0) : (1-t)*tri(u,n0)+t*tri(u,n0+1); }
function breaks(r){
  const {n0,t}=splitN(r), set=[], add=n=>{ for(let k=1;k<2*n;k++) set.push(k/(2*n)); };
  add(n0); if(t>0) add(n0+1);
  set.sort((a,b)=>a-b);
  return set.filter((v,i)=>i===0||v-set[i-1]>1e-6);
}
function unit(x,y){ const l=Math.hypot(x,y)||1; return {x:x/l,y:y/l}; }
function chain(nodes,tStart,tEnd,hEnds,hMid){
  const segs=[], n=nodes.length;
  const tan=i=>{
    if(i===0) return tStart; if(i===n-1) return tEnd;
    const a=nodes[i-1], b=nodes[i], c=nodes[i+1];
    return (b.y-a.y)*(c.y-b.y)<=0 ? {x:1,y:0} : unit(c.x-a.x,c.y-a.y);
  };
  for(let i=0;i<n-1;i++){
    const a=nodes[i], b=nodes[i+1], lim=(b.x-a.x)*.5, ta=tan(i), tb=tan(i+1);
    const ha=Math.min(i===0?hEnds:hMid,lim), hb=Math.min(i===n-2?hEnds:hMid,lim);
    segs.push({p0:a,c1:{x:a.x+ta.x*ha,y:a.y+ta.y*ha},c2:{x:b.x-tb.x*hb,y:b.y-tb.y*hb},p1:b});
  }
  return segs;
}
const BASE={foot:.33067,sh:.10151,bar:.17933,dOut:.06955,dIn:.10952,hOut:.07036,hIn:.1099,cX:.19424,cY:.13198,hSh:.08279,hC1:.08772,hC2:.12449,lX:.10955,lY:.11927,hL:.07297,aim:.03451,legH2:.07126,rF:.11712,rFi:.1082,sl:.27133,kLeg1:.3658,gumB:.85};
/* Le moteur du logo : largeur et hauteur en modules, graisse 1 = M simple. Rend deux tracés : le M, et la silhouette pleine qui sert de masque à la photo. */
export function buildM(w,h,g){
  const p=BASE, W=w*U, H=h*U, r=Math.max(1,w-1), half=W/2-1;
  const cX=Math.min(p.cX*U,half), sh=Math.min(p.sh*g*U,half), foot=Math.min(Math.max(p.foot*g*U,sh),half);
  const lX=Math.max(0,Math.min(p.lX*U,half-sh)), lY=p.lY*U, bar=p.bar*g*U, dIn=(p.dOut+g*(p.dIn-p.dOut))*U;
  const sB=Math.min(1,Math.pow(w,-p.gumB)), bell=u=>Math.sin(Math.PI*u);
  const yOut=u=>p.dOut*U*dip(u,r), yIn=u=>Math.max(yOut(u)+2,bar*(1-(1-sB)*bell(u))+dIn*dip(u,r));
  const us=breaks(r), oN=[{x:cX,y:0}];
  us.forEach(u=>{ const x=u*W; if(x>cX+2&&x<W-cX-2) oN.push({x,y:yOut(u)}); });
  oN.push({x:W-cX,y:0});
  const tE=unit(1,-p.sl), outer=chain(oN,unit(1,p.sl),tE,p.hSh*U,p.hOut*U);
  const cY=p.cY*U, P1={x:W-cX,y:0}, P2={x:W,y:cY};
  const corner={p0:P1,c1:{x:P1.x+tE.x*p.hC1*U,y:P1.y+tE.y*p.hC1*U},c2:{x:W,y:cY-p.hC2*U},p1:P2};
  const top=-.0117*U, Hb=H+top;
  const yS=Math.min(bar+lY,Hb-4), rF=Math.max(0,Math.min(p.rF*U,foot/2,Hb-cY)), K=.5522847;
  const F1={x:W-rF,y:Hb}, side=[corner,{p0:P2,p1:{x:W,y:Hb-rF}},{p0:{x:W,y:Hb-rF},c1:{x:W,y:Hb-rF+K*rF},c2:{x:W-rF+K*rF,y:Hb},p1:F1}];
  const Vf={x:W-foot,y:Hb}, dL=unit(W-sh+p.aim*U-Vf.x,yS-Hb), th=Math.acos(Math.max(-1,Math.min(1,dL.x))), tn=Math.tan(th/2);
  const legLen=(Hb-yS)/Math.max(.05,-dL.y), d=Math.max(0,Math.min(p.rFi*U/tn,foot-rF,legLen*.6));
  const rr=d*tn, hl=4/3*Math.tan((Math.PI-th)/4)*rr, B={x:Vf.x+d,y:Hb}, T={x:Vf.x+dL.x*d,y:Vf.y+dL.y*d};
  side.push({p0:F1,p1:B},{p0:B,c1:{x:B.x-hl,y:Hb},c2:{x:T.x-dL.x*hl,y:T.y-dL.y*hl},p1:T});
  const S={x:W-sh,y:yS}, h1=p.kLeg1*(T.y-yS), h2=Math.min(p.legH2*U,(T.y-yS)*.9), hL=Math.min(p.hL*U,lX,lY), Lr={x:W-sh-lX,y:yS-lY};
  side.push({p0:T,c1:{x:T.x+dL.x*h1,y:T.y+dL.y*h1},c2:{x:S.x,y:yS+h2},p1:S},{p0:S,c1:{x:S.x,y:yS-hL},c2:{x:Lr.x+hL,y:Lr.y},p1:Lr});
  const lob=yS-lY, iN=[{x:sh+lX,y:lob}];
  us.forEach(u=>{ const x=u*W; if(x>sh+lX+2&&x<W-sh-lX-2) iN.push({x,y:Math.min(Hb-2,yIn(u)-bar+lob)}); });
  iN.push({x:W-sh-lX,y:lob});
  const inner=chain(iN,{x:1,y:0},{x:1,y:0},p.hIn*U,p.hIn*U);
  const rev=s=>s.c1?{p0:s.p1,c1:s.c2,c2:s.c1,p1:s.p0}:{p0:s.p1,p1:s.p0}, mir=q=>({x:W-q.x,y:q.y});
  const mirS=s=>s.c1?{p0:mir(s.p0),c1:mir(s.c1),c2:mir(s.c2),p1:mir(s.p1)}:{p0:mir(s.p0),p1:mir(s.p1)};
  const all=outer.concat(side,inner.slice().reverse().map(rev),side.slice().reverse().map(s=>rev(mirS(s))));
  const f=v=>Math.round(v*100)/100, pt=q=>f(q.x)+','+f(q.y-top);
  const str=a=>a.map(s=>s.c1?'C'+pt(s.c1)+' '+pt(s.c2)+' '+pt(s.p1):'L'+pt(s.p1)).join('');
  const start='M'+pt(all[0].p0), i=rF*.6;
  const hull=start+str(outer.concat([corner]))+'L'+pt({x:W-1,y:Hb-rF})+'L'+pt({x:W-rF,y:Hb-1})+'L'+pt({x:rF,y:Hb-1})+'L'+pt({x:1,y:Hb-rF})+'L'+pt(mir(P2))+str([rev(mirS(corner))])+'Z';
  return {m:start+str(all)+'Z',hull,W,H};
}
